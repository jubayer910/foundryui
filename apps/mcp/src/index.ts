/**
 * Ingot UI — remote MCP server (Streamable HTTP, stateless) on Cloudflare Workers.
 * Auth: `Authorization: Bearer …` with either an API key (fu_…, created at <site>/account) or an OAuth access token
 * (ia_…, MCP OAuth: the agent signs in through the browser; authorization server in apps/web/lib/oauth.ts).
 * Both resolve to the same user, plan and daily limit. Usage is logged to D1.
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";
import catalog from "./catalog.generated.json";
import library from "./library.generated.json";
// slug -> token of the code file at <site>/c/<token>.txt (git-ignored; written by apps/web/scripts/code-gate.mjs)
import codePaths from "./code-paths.generated.json";
// Figma build runtime + steps per slug (written by apps/web/scripts/figma-steps-export.mjs)
import figmaBuild from "./figma-runtime.generated.json";
// App shell kit + one theme per system, packed by scripts/build-shell-kit.mjs from shell-kit/.
import shellKit from "./shell-kit.generated.json";
// How to call each core component, from the site's demos (scripts/build-examples.mjs).
import examples from "./examples.generated.json";
const EXAMPLES = examples as Record<string, string>;
import { dashboardPage, entitiesFor, pageKind, recipeFor, requestedPages, type ShellTheme } from "./scaffold";
import { DESIGN_GUIDE, INSTRUCTIONS, PROMPTS, systemsGuide } from "./guide";
import { TEMPLATES, PARTS, SHELLS, TEMPLATE_APP, appPage, domainSystems, fileOf, optionsFor, pageCardOptions, pagesFor, slotify, systemScores } from "./templates";

/** One sentence on what each tool does and when to reach for it (agents pick tools by these). */
const DESCRIPTIONS: Record<string, string> = {
  list_design_systems: "List the 12 Ingot systems: slug, what each is for, tier, accent, font and component count. Use when the user wants to choose a system; scaffold_screen already picks one for screens.",
  get_design_system: "One system's foundations and rules (colours, type, how its components are built). Read it before hand-building anything in a named system.",
  search_components: "Find components by meaning, e.g. 'MRR card with a trend', 'date range picker', 'agents table'. Returns slugs with system, category and Figma match; pass system to keep one look. Then add them with add_components.",
  get_component: "Details of one component (files, dependencies, frameworks, styles). Usually you can skip this and call add_components directly.",
  add_components: "Add one or more components to the project: every file with its target path, the npm install command, and a `usage` example for core components. Very large files come as a download command. Prefer this over get_component_code. framework 'vue' and style 'tailwind' where available.",
  get_chart: "Pick the right Ingot chart for a question ('revenue by month', 'share of revenue by plan', 'top countries') and get its code, its props and a usage example. Pass your own data.",
  audit_ui: "Check code you wrote for off-system patterns: hard-coded colours, Tailwind palette classes, raw radii, decorative dots, generic chart libraries. Ingot's own files are skipped. Run it on each file you changed before you finish.",
  get_usage: "The signed-in plan, today's MCP calls and the daily limit.",
  send_feedback: "Ask for a component, icon or screen Ingot doesn't have yet, or report a problem. Requested items are built first.",
};
// Vue versions that matched their React original (written by apps/web/scripts/vue/build-vue.mjs)
import vueData from "./vue.generated.json";

interface Env {
  DB: D1Database;
  SITE_URL: string;
  SITE: Fetcher;
  /** HMAC key for short-lived download links of large files (wrangler secret put DL_SECRET). Optional. */
  DL_SECRET?: string;
}

type Item = {
  slug: string; name: string; category: string; tier: "free" | "pro"; description: string; files: string[];
  dependencies: string[]; registryDependencies: string[]; tags: string[]; code: Record<string, string>;
};
type User = { id: string; email: string; plan: string };

const ITEMS = catalog.items as unknown as Item[];

/** Generated components (Figma → React, checked against Figma), one self-contained file each, served from the site. */
type Lib = { slug: string; name: string; system: string; category: string; keywords: string; score: number; free?: boolean };
const LIB = (library as { items: Lib[] }).items;
const getLib = (s: string) => LIB.find((i) => i.slug === s);
/** A system is live as soon as it has published code. */
const SYSTEMS = catalog.systems.map((s) => ({ ...s, status: s.status === "live" || LIB.some((i) => i.system === s.slug) ? "live" : s.status, components: LIB.filter((i) => i.system === s.slug).length }));
/** Dashboard templates are free for everyone; other components follow their system's tier. */
const libTier = (l: Lib) => (l.free ? "free" : SYSTEMS.find((s) => s.slug === l.system)?.tier ?? "pro") as "free" | "pro";
const pascal = (name: string) => name.replace(/[^A-Za-z0-9 ]/g, " ").split(/\s+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join("") || "Component";
const libTarget = (l: Lib) => "components/ingot/" + l.system + "/" + pascal(l.name) + ".tsx";
function libScore(l: Lib, q: string) {
  const words = q.toLowerCase().split(/\W+/).filter((w) => w.length > 1);
  const name = l.name.toLowerCase();
  const hay = (l.name + " " + l.category + " " + l.keywords + " " + l.system).toLowerCase();
  return words.reduce((s, w) => s + (name.includes(w) ? 3 : 0) + (l.category.toLowerCase().includes(w) ? 2 : 0) + (hay.includes(w) ? 1 : 0), 0);
}
async function libCode(env: Env, l: Lib) {
  const token = (codePaths as Record<string, string>)[l.slug];
  if (!token) return null;
  return siteText(env, "/c/" + token + ".txt");
}

/** Tailwind (shadcn-style) version of a library component, where it passed the pixel gate (key "tw:<slug>"). */
const hasTw = (slug: string) => !!(codePaths as Record<string, string>)["tw:" + slug];
async function libTwCode(env: Env, l: Lib) {
  const token = (codePaths as Record<string, string>)["tw:" + l.slug];
  return token ? siteText(env, "/c/" + token + ".txt") : null;
}
/** What the Tailwind files need once per project: cn() and each system's colour tokens as a CSS file (from /r/<sys>-tokens.json). */
async function twSetup(env: Env, systems: string[]) {
  const files: { path: string; content: string }[] = [{ path: "lib/utils.ts", content: getItem("utils")!.code["lib/utils.ts"] }];
  for (const sys of [...new Set(systems)]) {
    const raw = await siteText(env, "/r/" + sys + "-tokens.json");
    if (!raw) continue;
    const v = JSON.parse(raw).cssVars as { theme: Record<string, string>; light: Record<string, string> };
    const block = (o: Record<string, string>) => Object.entries(o).map(([k, x]) => "  --" + k + ": " + x + ";").join("\n");
    files.push({ path: "styles/ingot/" + sys + "-tokens.css", content: "/* " + sys + " colour tokens for the Tailwind version of Ingot components (" + site0 + "/r/" + sys + "-tokens.json). */\n[data-system=\"" + sys + "\"], :root {\n" + block(v.light) + "\n}\n@theme inline {\n" + block(v.theme) + "\n}\n" });
  }
  const css = [...new Set(systems)].map((sys) => '@import "./styles/ingot/' + sys + '-tokens.css";').join(" ");
  return { files, install: "npm install clsx tailwind-merge", note: "Tailwind version: import the token file(s) in your global CSS right after @import \"tailwindcss\" (" + css + ", adjust the path to where you write them), and make sure the @/ alias points at the folder holding lib/utils.ts. Or run npx shadcn@latest add " + site0 + "/r/<system>-tokens.json in a shadcn project." };
}

/** Names a file exports (export function X / export const X / export { X, Y }), types left out. */
function exportsOf(code: string) {
  const names = new Set<string>();
  for (const m of code.matchAll(/export (?:function|const) (\w+)/g)) names.add(m[1]);
  for (const m of code.matchAll(/export \{([^}]*)\}/g)) m[1].split(",").map((x) => x.trim()).filter((x) => x && !x.startsWith("type ")).forEach((x) => names.add(x.split(" as ").pop()!.trim()));
  return [...names];
}

/** One command that writes the shell kit (kit.tsx, icons.tsx, shell.css, and the system's theme.css) into the project. */
function kitSetup(origin: string, system: string) {
  const files = ["kit.tsx", "icons.tsx", "shell.css", "theme.css"];
  const cmd = "mkdir -p components/ingot/shell && " + files.map((f) => 'curl -fsSL "' + origin + "/kit/" + f + (f === "theme.css" ? "?system=" + system : "") + '" -o components/ingot/shell/' + f).join(" && ");
  return { run: cmd, writes: files.map((f) => "components/ingot/shell/" + f), note: "Run this once per project before opening the page: it writes the shared app shell (sidebar, topbar, tables, dialogs) and the " + system + " theme. If you cannot run shell commands, call scaffold_screen again with inline_kit: true." };
}

/** Files bigger than this go out as a short-lived download link instead of inline (agents cap MCP answers ~25k tokens). */
const INLINE_MAX = 40_000;
const DL_TTL = 15 * 60;
async function hmac(secret: string, msg: string) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(msg));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("").slice(0, 40);
}
/** A link that serves one library component's code for 15 minutes, signed for this user (route /dl/<slug>). */
async function downloadLink(env: Env, origin: string, slug: string, style: "plain" | "tailwind" | "template", userId: string) {
  if (!env.DL_SECRET) return null;
  const e = Math.floor(Date.now() / 1000) + DL_TTL;
  const s = await hmac(env.DL_SECRET, [slug, style, userId, e].join("|"));
  return origin + "/dl/" + encodeURIComponent(slug) + "?st=" + style + "&u=" + encodeURIComponent(userId) + "&e=" + e + "&s=" + s;
}
/** A large file as instructions instead of content: path, size and one command that writes it. */
function asDownload(path: string, content: string, url: string) {
  const dir = path.includes("/") ? path.slice(0, path.lastIndexOf("/")) : ".";
  return {
    path,
    bytes: content.length,
    download: url,
    command: 'mkdir -p "' + dir + '" && curl -fsSL "' + url + '" -o "' + path + '"',
    note: "This file is " + Math.round(content.length / 1000) + "k characters, too big to send inline without filling your context. Run the command to write it (the link works for 15 minutes). If you cannot run shell commands, call again with inline: true.",
  };
}

/** Drops the `export const X = icon(…)` lines nobody references (I.X in code, or "X" as an icon name in page data). */
function shakeIcons(src: string, users: string) {
  const used = new Set([...users.matchAll(/\bI\.([A-Z]\w*)/g), ...users.matchAll(/"icon":\s*"([A-Z]\w*)"/g)].map((m) => m[1]));
  return src.split("\n").filter((l) => { const m = l.match(/^export const (\w+) = icon\(/); return !m || used.has(m[1]); }).join("\n");
}

/** A file from the site through the service binding, or straight over the network if the binding can't serve it. */
async function siteText(env: Env, path: string) {
  const r = await env.SITE.fetch(env.SITE_URL + path).catch(() => null);
  if (r?.ok) return r.text();
  const d = await fetch(env.SITE_URL + path).catch(() => null);
  return d?.ok ? d.text() : null;
}
/** Vue versions (pilot): hand-ported registry items carry their files here; generated ones sit behind "vue:<slug>" tokens. */
type VueReg = { files: { target: string; content: string }[]; dependencies: string[]; registryDependencies: string[] };
const VUE_REG = vueData.registry as Record<string, VueReg>;
const VUE_GEN = new Set(vueData.generated as string[]);
const hasVue = (s: string) => s in VUE_REG || VUE_GEN.has(s);
const noVue = (s: string) => "No Vue version of " + s + " yet. Vue covers " + (Object.keys(VUE_REG).length + VUE_GEN.size) + " components so far (the Loopo set and the most-used ones); use framework 'react', or vote for it at " + site0 + "/components/" + s + ".";
const site0 = "https://ingotui.com";
function vueRegFiles(slug: string, seen = new Set<string>()): { path: string; content: string }[] {
  if (seen.has(slug)) return [];
  seen.add(slug);
  const it = VUE_REG[slug];
  if (!it) return [];
  return [...it.registryDependencies.flatMap((d) => vueRegFiles(d, seen)), ...it.files.map((f) => ({ path: f.target, content: f.content }))];
}
const vueInstall = (slugs: string[]) => {
  const all = new Set<string>();
  const walk = (s: string) => {
    if (all.has(s)) return;
    all.add(s);
    VUE_REG[s]?.registryDependencies.forEach(walk);
  };
  slugs.forEach(walk);
  const deps = [...new Set([...all].flatMap((s) => VUE_REG[s]?.dependencies ?? []))];
  return deps.length ? "npm install " + deps.join(" ") : null;
};
const vueLibTarget = (l: Lib) => "components/ingot/" + l.system + "/" + pascal(l.name) + ".vue";
async function vueLibCode(env: Env, l: Lib) {
  const token = (codePaths as Record<string, string>)["vue:" + l.slug];
  if (!token) return null;
  const r = await env.SITE.fetch(env.SITE_URL + "/c/" + token + ".txt");
  return r.ok ? r.text() : null;
}
const FREE_DAILY_CALLS = 50;
/** Same rule as apps/web lib/plans.ts isPaid(): Pro, Team and Lifetime all unlock everything. */
const isPaid = (plan: string | null | undefined) => plan === "pro" || plan === "team" || plan === "lifetime";

/** Same rule as apps/web lib/plans.ts getEffectivePlan(): a joined Team member gets "team" while the owner's Team is live. */
async function effectivePlan(env: Env, userId: string, plan: string) {
  if (isPaid(plan)) return plan;
  try {
    const r = await env.DB.prepare(
      `SELECT 1 AS ok FROM team_member m JOIN team t ON t.id = m.teamId JOIN user o ON o.id = t.ownerId
       WHERE m.userId = ? AND m.role = 'member' AND m.joinedAt IS NOT NULL AND (
         o.plan = 'team'
         OR EXISTS (SELECT 1 FROM subscription s WHERE s.userId = t.ownerId AND s.plan = 'team' AND (s.status IN ('active','on_trial','past_due') OR (s.status = 'cancelled' AND (s.endsAt IS NULL OR s.endsAt > ?))))
         OR EXISTS (SELECT 1 FROM purchase p WHERE p.userId = t.ownerId AND p.plan = 'team' AND p.status = 'granted')
       ) LIMIT 1`,
    )
      .bind(userId, Math.floor(Date.now() / 1000))
      .first<{ ok: number }>();
    return r ? "team" : plan;
  } catch {
    return plan; // team tables not migrated yet
  }
}

const text = (t: string) => ({ content: [{ type: "text" as const, text: t }] });
const json = (v: unknown) => text(JSON.stringify(v, null, 2));
const getItem = (s: string) => ITEMS.find((i) => i.slug === s);

function resolveFiles(slug: string, seen = new Set<string>()): { slug: string; path: string; content: string }[] {
  if (seen.has(slug)) return [];
  seen.add(slug);
  const it = getItem(slug);
  if (!it) return [];
  return [...it.registryDependencies.flatMap((d) => resolveFiles(d, seen)), ...it.files.map((f) => ({ slug, path: f, content: it.code[f] }))];
}

/**
 * Where each registry file should be written in the user's project. The registry uses the shadcn layout
 * (ui/x.tsx → components/ui/x.tsx, lib/utils.ts → lib/utils.ts) and its files import "@/components/ui/…" and
 * "@/lib/utils", so the paths must match those imports or the code does not compile.
 */
function target(path: string) {
  if (path.startsWith("tokens/")) return "styles/ingot/" + path.slice(7);
  if (path.startsWith("ui/")) return "components/" + path;
  if (path.startsWith("lib/")) return path;
  return "components/ingot/" + path.split("/").pop();
}

function score(it: Item, q: string) {
  const words = q.toLowerCase().split(/\W+/).filter((w) => w.length > 1);
  const hay = (it.name + " " + it.description + " " + it.tags.join(" ") + " " + it.category).toLowerCase();
  return words.reduce((s, w) => s + (it.tags.some((t) => t.includes(w)) ? 3 : 0) + (it.name.toLowerCase().includes(w) ? 3 : 0) + (hay.includes(w) ? 1 : 0), 0);
}

async function sha256Hex(input: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** null = no credential sent; "invalid" = a credential that is unknown, expired or revoked. */
async function authenticate(req: Request, env: Env): Promise<User | "invalid" | null> {
  const raw = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "").trim() || (req.headers.get("x-api-key") ?? "").trim();
  if (!raw) return null;
  const t = Math.floor(Date.now() / 1000);
  if (raw.startsWith("ia_")) {
    // OAuth access token (apps/web/lib/oauth.ts). A token minted for another resource is refused (RFC 8707).
    const row = await env.DB.prepare(
      "SELECT u.id, u.email, u.plan, g.id AS grantId, tk.resource FROM oauth_token tk JOIN oauth_grant g ON g.id = tk.grantId JOIN user u ON u.id = g.userId WHERE tk.hash = ? AND tk.kind = 'access' AND tk.expiresAt > ?",
    )
      .bind(await sha256Hex(raw), t)
      .first<{ id: string; email: string; plan: string; grantId: string; resource: string | null }>()
      .catch(() => null);
    if (!row) return "invalid";
    if (row.resource && row.resource.replace(/\/$/, "") !== resourceUrl(req)) return "invalid";
    await env.DB.prepare("UPDATE oauth_grant SET lastUsedAt = ? WHERE id = ?").bind(t, row.grantId).run();
    return { id: row.id, email: row.email, plan: await effectivePlan(env, row.id, row.plan) };
  }
  if (!raw.startsWith("fu_")) return "invalid";
  const row = await env.DB.prepare("SELECT u.id, u.email, u.plan, k.id AS keyId FROM api_key k JOIN user u ON u.id = k.userId WHERE k.hash = ?")
    .bind(await sha256Hex(raw))
    .first<{ id: string; email: string; plan: string; keyId: string }>();
  if (!row) return "invalid";
  await env.DB.prepare("UPDATE api_key SET lastUsedAt = ? WHERE id = ?").bind(t, row.keyId).run();
  return { id: row.id, email: row.email, plan: await effectivePlan(env, row.id, row.plan) };
}

/** This server's canonical resource URL (RFC 8707 / MCP authorization): https://mcp.ingotui.com/mcp */
const resourceUrl = (req: Request) => new URL(req.url).origin + "/mcp";

/** RFC 9728 protected resource metadata: tells the agent which authorization server to sign in with. */
function resourceMetadata(req: Request, env: Env) {
  return {
    resource: resourceUrl(req),
    authorization_servers: [env.SITE_URL],
    bearer_methods_supported: ["header"],
    scopes_supported: ["mcp"],
    resource_name: "Ingot UI",
    resource_documentation: env.SITE_URL + "/mcp",
  };
}

/** RFC 8414 metadata, also served here for clients that look for it on the MCP host (MCP spec 2025-03-26). */
function authServerMetadata(env: Env) {
  const iss = env.SITE_URL;
  return {
    issuer: iss,
    authorization_endpoint: iss + "/oauth/authorize",
    token_endpoint: iss + "/api/oauth/token",
    registration_endpoint: iss + "/api/oauth/register",
    revocation_endpoint: iss + "/api/oauth/revoke",
    response_types_supported: ["code"],
    grant_types_supported: ["authorization_code", "refresh_token"],
    code_challenge_methods_supported: ["S256"],
    token_endpoint_auth_methods_supported: ["none"],
    scopes_supported: ["mcp"],
  };
}

async function callsToday(env: Env, user: User) {
  const start = Math.floor(new Date().setUTCHours(0, 0, 0, 0) / 1000);
  const r = await env.DB.prepare("SELECT count(*) AS n FROM usage_event WHERE userId = ? AND client = 'mcp' AND createdAt >= ?").bind(user.id, start).first<{ n: number }>();
  return Number(r?.n ?? 0);
}

/** Markers around the Ingot block in shared files (CLAUDE.md, AGENTS.md) so re-running init_project replaces it in place. */
const RULES_START = "<!-- ingot-ui:start -->";
const RULES_END = "<!-- ingot-ui:end -->";

/** Short, concrete rules every agent reads at the start of a session. */
function rulesBody(system: string, site: string) {
  const loopo = system === "loopo";
  return [
    "## UI: Ingot UI (" + system + " system)",
    "",
    "This project's UI is built with the Ingot UI design system, served by the `ingot-ui` MCP server. Keep every screen on the " + system + " system.",
    "",
    "- New screens, pages or a whole app: call `scaffold_screen` first, even for a one-line request, and keep what it returns: the app shell in `components/ingot/shell/` (sidebar, topbar with ⌘K, notifications, theme toggle), KPIs with trends, charts, loading/empty/error states and a working page per sidebar item. To add a page later, don't scaffold again: add a NAV item and a page built from the kit's parts (EntityPage, DataTable, Modal, Drawer, KpiCard, AreaTrend, Donut) in the existing page file.",
    "- Single components: `search_components` (system: '" + system + "'), then `add_components`; use its `usage` example for props. Charts: `get_chart` or the kit's AreaTrend, BarTrend, Donut and BarList. Icons: `search_icons`.",
    loopo
      ? "- Colours, radii and shadows only from the `--fu-*` tokens (`bg-fu-surface`, `text-fu-ink`, `border-fu-line`, `rounded-fu-lg`); in shell-kit pages use the `--ig-*` variables. Never raw hex, rgb() or Tailwind palette colours."
      : "- Colours come from the system: `--ig-*` variables in shell-kit pages, and the colours already inside " + system + " components (don't restyle those). Never add raw hex, rgb() or Tailwind palette colours in your own code.",
    "- No recharts or chart.js. No decorative dots before labels or as bullets. Icons must depict their label.",
    "- Every control works (tabs filter, search searches, menus act, Create adds a row) and every data view has loading, empty and error states.",
    "- Before you finish any UI change, run `audit_ui` on each file you touched and fix every finding.",
    "- Missing a component? Use `send_feedback` instead of inventing one with custom styles.",
    "",
    "Design checklist: resource `ingot://guide/dashboards`. Docs: " + site + "/mcp",
  ].join("\n");
}

function rulesFiles(system: string, site: string, want: Set<string>) {
  const body = rulesBody(system, site);
  const block = RULES_START + "\n" + body + "\n" + RULES_END + "\n";
  const files: { path: string; content: string; mode: "create" | "merge"; markers?: { start: string; end: string } }[] = [
    // kept for projects set up before the rules files existed
    { path: "INGOT.md", content: "# " + body.slice(3) + "\n", mode: "create" },
  ];
  if (want.has("claude")) files.push({ path: "CLAUDE.md", content: block, mode: "merge", markers: { start: RULES_START, end: RULES_END } });
  if (want.has("codex")) files.push({ path: "AGENTS.md", content: block, mode: "merge", markers: { start: RULES_START, end: RULES_END } });
  if (want.has("cursor"))
    files.push({ path: ".cursor/rules/ingot.mdc", content: "---\ndescription: Ingot UI design system rules for all UI code\nglobs:\nalwaysApply: true\n---\n\n" + body + "\n", mode: "create" });
  return files;
}

/** What every dashboard built through Ingot must have, said up front so agents keep to it even for one-line prompts. */
const DASHBOARD_RULES = [
  "A dashboard always uses the chosen system's full shell: sidebar (brand, grouped nav, active state, counts, collapse), topbar (breadcrumb, ⌘K search, notifications, account menu) and a page header with filters and a primary action. scaffold_screen returns it; never build screens without it.",
  "KPI cards and panels sit on the system's card surface (its background, border and radius), never bare text on the page.",
  "Every sidebar item opens a real page. Every control works: tabs filter, search searches, sort sorts, menus act, Create opens a form that adds a row, rows open details. Demo data is fine; dead buttons are not.",
  "Follow the brief for what goes where (sidebar size, sections, a small table), and fill in what a real product needs even when the user didn't say it.",
  "One system per product. Use its components and colours only; no raw hex outside the theme, no other UI kits.",
];

/** Words that describe layout, not the product, so they don't steer component matching. */
const LAYOUT_WORDS = new Set("a an and the of to for in on with my our me i want need please make build design create give dashboard screen page style system look sidebar side bar table small short little compact minimal simple clean only just few some feature features item items link links more less extra content not no without other than instead except below bottom top under also each every one two three four five six will should would be is are has have can it its this that these those their there very too lot much many".split(" "));

type Planned = { label: string; picks: Lib[]; others: Lib[]; note?: string };

/**
 * scaffold_screen's planner: reads the brief, chooses the system (asked > named > best match, never one the brief rules
 * out), the sidebar items, and the closest component per section from that one system. Pure, no I/O.
 */
function planScreen(brief: string, asked?: string) {
  const d = brief.toLowerCase();
  const slugs = SYSTEMS.map((x) => x.slug);
  const excluded = slugs.filter((sl) => new RegExp("(not|no|without|except|other than|instead of|than)\\s+(the\\s+)?(an?\\s+)?" + sl + "\\b").test(d));
  const named = slugs.filter((sl) => new RegExp("\\b" + sl + "\\b").test(d) && !excluded.includes(sl));
  const words = d.split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !LAYOUT_WORDS.has(w) && !slugs.includes(w));
  const topic = [...new Set(words)].join(" ");
  const live = SYSTEMS.filter((x) => x.status === "live" && !excluded.includes(x.slug));
  const fit = live
    .map((x) => {
      const scores = LIB.filter((l) => l.system === x.slug).map((l) => libScore(l, topic)).sort((a, b) => b - a).slice(0, 25);
      const desc = libScore({ name: x.name, category: "", keywords: (x.tagline ?? "") + " " + (x.description ?? ""), system: x.slug } as Lib, topic);
      return { x, s: scores.reduce((a, b) => a + b, 0) + desc * 4 };
    })
    .sort((a, b) => b.s - a.s);
  let system = asked && slugs.includes(asked) ? asked : named[0] ?? fit[0]?.x.slug ?? "loopo";
  if (asked && !slugs.includes(asked)) return { error: "Unknown system '" + asked + "'. Available: " + slugs.join(", ") };
  if (excluded.includes(system) && !asked) system = fit[0]?.x.slug ?? "loopo";
  const sysName = SYSTEMS.find((x) => x.slug === system)!.name;
  const why = asked
    ? "You chose " + sysName + "."
    : named[0]
      ? "The brief names " + sysName + "."
      : "No system was named, so " + sysName + " was picked: its components match the brief best (" + topic.split(" ").slice(0, 6).join(", ") + ")." + (excluded.length ? " Ruled out by the brief: " + excluded.join(", ") + "." : "");
  const alternatives = fit.filter((f) => f.x.slug !== system).slice(0, 3).map((f) => f.x.slug);

  const minimal = /minimal|simple|clean|no extra|not too much|less content|few|kom|choto|chhoto|ato beshi na/.test(d);
  const smallTable = /small table|short table|compact table|little table|few rows|choto table|chhoto table|table.{0,20}(small|short|compact)/.test(d) || (minimal && /table/.test(d));
  // Sidebar: "3-4 features" → 4 items; else 5 (4 when minimal). Items named after what the brief is about.
  const m = d.match(/(\d)\s*(?:-|to|or)?\s*(\d)?\s*(?:features?|items?|links?|pages?|menus?|tabs?)/);
  const count = Math.min(8, Math.max(2, m ? Number(m[2] ?? m[1]) : minimal ? 4 : 5));
  const NAV: [RegExp, string][] = [
    [/agent/, "Agents"],
    [/automat|workflow|trigger|pipeline/, "Automations"],
    [/connect|integrat|graph|network|link/, "Connections"],
    [/\brun|log|history|activity/, "Runs"],
    [/customer|user|member|people/, "Customers"],
    [/invoice|billing|payment/, "Billing"],
    [/analytic|report|insight/, "Analytics"],
    [/campaign|newsletter|email/, "Campaigns"],
    [/security|threat|risk/, "Security"],
  ];
  const sidebar = ["Overview", ...NAV.filter(([re]) => re.test(d)).map(([, n]) => n), "Settings"].filter((v, i, a) => a.indexOf(v) === i);
  while (sidebar.length > count) sidebar.splice(sidebar.length - 2, 1); // keep Overview first and Settings last
  if (sidebar.length > count) sidebar.length = count;
  // Too few from the brief: fill with common pages so the sidebar is never just Overview + Settings.
  for (const extra of ["Analytics", "Reports"]) if (sidebar.length < Math.min(count, 4) && !sidebar.includes(extra)) sidebar.splice(sidebar.length - 1, 0, extra);

  // Strong domain words in a component's name (copied from its Figma demo) that the brief never asked for: "Attack graph"
  // in an agents dashboard reads wrong, so those rank lower. Words the brief uses are never penalised.
  const OFF_TOPIC = ["attack", "threat", "vulnerab", "incident", "breach", "pentest", "invoice", "refund", "revenue", "subscriber", "newsletter", "cash", "payroll", "tax"];
  const fitBonus = (l: Lib, label: string) => {
    const n = l.name.toLowerCase();
    let b = -8 * OFF_TOPIC.filter((w) => n.includes(w) && !d.includes(w)).length;
    if (label === "Key numbers" && /kpi|total|stat/.test(n)) b += 3;
    if (label === "Key numbers" && /run|progress|step|live/.test(n)) b -= 6;
    return b;
  };
  const tableLike = (l: Lib) => l.category === "Tables and lists" || /table|list|runs\b|log/i.test(l.name);
  const pool = LIB.filter((l) => l.system === system && l.category !== "Templates" && !/^template\b/i.test(l.name));
  const used = new Set<string>();
  const pick = (label: string, query: string, cats: string[], n: number, note?: string): Planned => {
    const ranked = pool
      .filter((l) => cats.includes(l.category) && !used.has(l.slug))
      .map((l) => ({ l, s: libScore(l, query) * 3 + libScore(l, topic) + fitBonus(l, label) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s || b.l.score - a.l.score);
    const picks: Lib[] = [];
    for (const r of ranked) {
      if (picks.length >= n) break;
      if (picks.some((p) => p.name === r.l.name)) continue;
      picks.push(r.l);
      used.add(r.l.slug);
      // A strip or "metrics" card already holds several numbers: one is enough.
      if (label === "Key numbers" && /strip|metrics|stats row/i.test(r.l.name)) break;
    }
    const others = ranked.filter((r) => !picks.includes(r.l)).slice(0, 3).map((r) => r.l);
    return { label, picks, others, note: picks.length ? note : "No " + label.toLowerCase() + " component in " + sysName + " fits this brief; try search_components in another system." };
  };
  const sections: Planned[] = [];
  if (!/no (kpi|stats|numbers)/.test(d)) sections.push(pick("Key numbers", "kpi stat metric total count", ["KPI and stats"], minimal ? 3 : 4));
  if (/connect|graph|network|node|linked|relation|each other/.test(d)) sections.push(pick("Connections", "graph flow map connections node path", ["Charts", "Cards and panels"], 1));
  if (/automat|workflow|trigger|pipeline/.test(d)) {
    // With one small table asked for, the automations block must not be a second table.
    const before = new Set(used);
    const a = pick("Automations", "workflow automation trigger runs", ["Cards and panels", "Charts"], 3);
    const keep = smallTable ? a.picks.filter((l) => !tableLike(l)).slice(0, 1) : a.picks.slice(0, 1);
    a.picks.filter((l) => !keep.includes(l) && !before.has(l.slug)).forEach((l) => used.delete(l.slug));
    sections.push({ ...a, picks: keep, note: keep.length ? a.note : "No non-table automations component in " + sysName + "; the table below covers runs." });
  }
  if (/trend|over time|usage|volume|chart|graph of|cost|calls/.test(d) && sections.length < (minimal ? 3 : 5)) sections.push(pick("Trend", "chart over time trend", ["Charts"], 1));
  if (/table|list|rows/.test(d) || !minimal)
    sections.push(pick("Table", (smallTable ? "compact recent " : "") + "table list rows", ["Tables and lists"], 1, smallTable ? "Keep it to about 5 rows." : undefined));
  const templates = LIB.filter((l) => l.system === system && l.category === "Templates")
    .map((l) => ({ l, s: libScore(l, topic) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 2)
    .map((x) => x.l);
  return { system, why, alternatives, excluded, sidebar, minimal, smallTable, sections, templates };
}

function buildServer(env: Env, user: User, origin = "https://mcp.ingotui.com") {
  const server = new McpServer({ name: "ingot-ui", version: "0.2.0" }, { instructions: INSTRUCTIONS });
  // Every tool gets a "use it when…" description and read-only annotations (clients then ask for permission less).
  // Descriptions live in DESCRIPTIONS so they can be tuned in one place, with the eval (apps/mcp/eval) as the check.
  {
    const register = server.registerTool.bind(server) as (name: string, cfg: Record<string, unknown>, cb: unknown) => unknown;
    (server as unknown as { registerTool: typeof register }).registerTool = (name, cfg, cb) =>
      register(name, { ...cfg, description: DESCRIPTIONS[name] ?? cfg.description, annotations: { readOnlyHint: name !== "send_feedback", openWorldHint: false, ...(cfg.annotations as object) } }, cb);
  }
  const site = env.SITE_URL;

  /** wraps every tool: quota + usage log */
  const guard = <A,>(tool: string, fn: (a: A) => Promise<ReturnType<typeof text>> | ReturnType<typeof text>) => async (a: A) => {
    if (!isPaid(user.plan) && (await callsToday(env, user)) >= FREE_DAILY_CALLS)
      return text("Daily limit reached (" + FREE_DAILY_CALLS + " MCP calls on the Free plan). Upgrade for unlimited calls: " + site + "/pricing");
    await env.DB.prepare("INSERT INTO usage_event (userId, action, target, client, createdAt) VALUES (?, 'mcp_call', ?, 'mcp', ?)").bind(user.id, tool, Math.floor(Date.now() / 1000)).run();
    return fn(a);
  };
  const locked = (it: Item) => it.tier === "pro" && !isPaid(user.plan);

  server.registerTool("list_design_systems", { description: "List the Ingot UI design systems with status (live / in-progress), tier, accent colour and font." }, guard("list_design_systems", async () => json(SYSTEMS)));

  server.registerTool(
    "get_design_system",
    { description: "Foundations of one design system: token CSS, theme bridge, typography, icon rules and usage rules for agents.", inputSchema: { system: z.string().describe("system slug, e.g. loopo") } },
    guard("get_design_system", async ({ system }: { system: string }) => {
      const s = SYSTEMS.find((x) => x.slug === system);
      if (!s) return text("Unknown system. Available: " + SYSTEMS.map((x) => x.slug).join(", "));
      if (s.status !== "live") return text(s.name + " is still being built. Use loopo for now; every component is token-driven and will adapt when " + s.name + " ships.");
      if (s.slug !== "loopo")
        return json({ ...s, howToBuild: "Every " + s.name + " component is a self-contained React + Tailwind file with the system's own colours, type and Ingot icons baked in. Find them with search_components (system: '" + s.slug + "'), then get_component_code or add_components. Use init_project for the base tokens and rules files.", rules: ["Build screens from " + s.name + " components; don't restyle them with other colours.", "Icons: Ingot Icons only. No decorative dots before labels or as bullets.", "Light mode only for now."] });
      const tokens = getItem("tokens")!;
      return json({ ...s, tokens: tokens.code, rules: ["Use only --fu-* tokens (bg-fu-surface, text-fu-ink, border-fu-line, rounded-fu-md …); no hard-coded hex colours.", "Icons: Ingot Icons via <Icon name=… /> (1.5px stroke). No decorative dots before labels or as bullets.", "Charts: never a plain single-series bar or smooth line; use capsule-bars, stacked-blocks, line-highlight, donut, pill-meter, hatch-track-list.", "Light mode only for now."] });
    }),
  );

  server.registerTool(
    "get_tokens",
    {
      description: "Design tokens (--fu-* CSS variables) in a chosen format. Only Loopo has a token file; every other system has its colours and type built into each component.",
      inputSchema: { system: z.string().default("loopo"), format: z.enum(["css", "tailwind", "json"]).default("css") },
    },
    guard("get_tokens", async ({ system, format }: { system: string; format: "css" | "tailwind" | "json" }) => {
      const slug = (system || "loopo").trim().toLowerCase();
      const s = SYSTEMS.find((x) => x.slug === slug);
      if (!s) return text("Unknown system. Available: " + SYSTEMS.map((x) => x.slug).join(", "));
      // Never hand back Loopo's tokens under another system's name: only Loopo has a token file today.
      if (s.slug !== "loopo")
        return text(
          s.name + " has no separate token file. Its colours, type, radii and shadows are built into each " + s.name + " component, so components pulled with search_components (system: '" + s.slug + "'), get_component_code or add_components already look like " + s.name + ". " +
            "Only Loopo ships --fu-* tokens (get_tokens with system 'loopo'); use them for Loopo and for the shared core components, not as " + s.name + "'s palette.",
        );
      const t = getItem("tokens")!.code;
      if (format === "tailwind") return text(t["tokens/theme.css"]);
      if (format === "json") {
        // light and dark kept apart: one flat object let the dark block overwrite every light value
        const css = t["tokens/loopo.css"];
        const cut = css.search(/^\[data-theme="dark"\]/m);
        const vars = (block: string) => Object.fromEntries([...block.matchAll(/--fu-([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
        return json(cut < 0 ? { light: vars(css) } : { light: vars(css.slice(0, cut)), dark: vars(css.slice(cut)) });
      }
      return text(t["tokens/loopo.css"]);
    }),
  );

  server.registerTool(
    "search_components",
    {
      description: "Search components by meaning across all Ingot systems, e.g. 'card that shows MRR with a trend', 'transactions table', 'agents list page'. Filter by system to keep a product in one look.",
      inputSchema: { query: z.string(), system: z.string().optional().describe("system slug: loopo, mailpulse, auton, axon, veriq, vantage, montra, spendix, abotix, vigil, hue or nuvio"), category: z.string().optional(), limit: z.number().int().min(1).max(30).default(8) },
    },
    guard("search_components", async ({ query, system, category, limit }: { query: string; system?: string; category?: string; limit: number }) => {
      const cat = category?.toLowerCase();
      const core = (system && system !== "loopo" ? [] : ITEMS)
        .filter((i) => !cat || i.category.toLowerCase() === cat)
        .map((i) => ({ s: score(i, query), r: { slug: i.slug, name: i.name, system: "loopo", category: i.category, tier: i.tier, description: i.description, url: site + "/components/" + i.slug } }));
      const lib = LIB.filter((l) => (!system || l.system === system) && (!cat || l.category.toLowerCase().includes(cat)))
        .map((l) => ({ s: libScore(l, query), r: { slug: l.slug, name: l.name, system: l.system, category: l.category, tier: libTier(l), figmaMatch: l.score + "%", url: site + "/components/" + l.slug } }));
      const hits = [...core, ...lib]
        .filter((x) => x.s > 0)
        .sort((a, b) => b.s - a.s)
        .slice(0, limit)
        .map((x) => x.r);
      return hits.length ? json(hits) : text("No match. Categories: " + catalog.categories.map((c) => c.slug).join(", ") + ". Use send_feedback to request it.");
    }),
  );

  server.registerTool(
    "get_component",
    { description: "Metadata, dependencies and usage notes for one component.", inputSchema: { slug: z.string() } },
    guard("get_component", async ({ slug }: { slug: string }) => {
      const it = getItem(slug);
      if (!it) {
        const l = getLib(slug);
        if (!l) return text("Unknown component: " + slug);
        return json({ ...l, tier: libTier(l), figmaMatch: l.score + "%", url: site + "/components/" + slug, file: libTarget(l), frameworks: hasVue(slug) ? ["react", "vue"] : ["react"], styles: hasTw(slug) ? ["plain", "tailwind"] : ["plain"], note: "Self-contained file: React + Tailwind v4, Ingot icons inlined, no extra packages." + (hasTw(slug) ? " A shadcn-style version (Tailwind classes, --fu-* tokens, cn()) is also available: get_component_code with style 'tailwind'." : "") });
      }
      const { code: _code, ...meta } = it;
      return json({ ...meta, url: site + "/components/" + slug, install: "npx ingotui add " + slug, files: it.files.map(target), frameworks: hasVue(slug) ? ["react", "vue"] : ["react"] });
    }),
  );

  server.registerTool(
    "get_component_code",
    { description: "All source files a component needs (registry dependencies included), with the target path to write each file to. framework: 'vue' returns the Vue 3 version (<script setup>, TypeScript, Tailwind v4) where one exists. style (React library components): 'plain' (default) is one self-contained file with inline styles; 'tailwind' is the shadcn-style version (Tailwind classes, --fu-* tokens, cn()) where it passed the Figma check, returned with the token CSS and cn() it needs; components without one fall back to plain.", inputSchema: { slug: z.string(), framework: z.enum(["react", "vue"]).default("react").describe("react (default) or vue"), style: z.enum(["plain", "tailwind"]).default("plain").describe("plain (default) or tailwind (shadcn-style)"), inline: z.boolean().optional().describe("true to get a very large file (a full page template) inline instead of as a download command") } },
    guard("get_component_code", async ({ slug, framework, style, inline }: { slug: string; framework?: "react" | "vue"; style?: "plain" | "tailwind"; inline?: boolean }) => {
      const it = getItem(slug);
      if (framework === "vue") {
        const l = !it ? getLib(slug) : undefined;
        if (!it && !l) return text("Unknown component: " + slug);
        if (!hasVue(slug)) return text(noVue(slug));
        if (it && locked(it)) return text(it.name + " is a Pro component. Pro or Lifetime unlocks it: " + site + "/pricing");
        if (l && libTier(l) === "pro" && !isPaid(user.plan)) return text(l.name + " is in a Pro system. Pro, Team or Lifetime unlocks it: " + site + "/pricing");
        if (it) return json({ files: vueRegFiles(slug), install: vueInstall([slug]) });
        const code = await vueLibCode(env, l!);
        return code ? json([{ path: vueLibTarget(l!), content: code }]) : text("Could not load " + slug + " right now. Try again.");
      }
      if (!it) {
        const l = getLib(slug);
        if (!l) return text("Unknown component: " + slug);
        if (libTier(l) === "pro" && !isPaid(user.plan)) return text(l.name + " is in a Pro system. Pro, Team or Lifetime unlocks it: " + site + "/pricing");
        if (style === "tailwind" && hasTw(slug)) {
          const tw = await libTwCode(env, l);
          if (tw) {
            const setup = await twSetup(env, [l.system]);
            return json({ style: "tailwind", files: [{ path: libTarget(l), content: tw }, ...setup.files], install: setup.install, note: setup.note });
          }
        }
        const code = await libCode(env, l);
        if (code && code.length > INLINE_MAX && !inline) {
          const link = await downloadLink(env, origin, slug, "plain", user.id);
          if (link) return json({ files: [asDownload(libTarget(l), code, link)] });
        }
        if (code && style === "tailwind") return json({ style: "plain", files: [{ path: libTarget(l), content: code }], note: "No Tailwind version of " + slug + " yet (it hasn't passed the Figma check in that form), so this is the plain, self-contained version." });
        return code ? json([{ path: libTarget(l), content: code }]) : text("Could not load " + slug + " right now. Try again.");
      }
      if (locked(it)) return text(it.name + " is a Pro component. Pro or Lifetime unlocks it: " + site + "/pricing");
      return json({
        files: resolveFiles(slug).map((f) => ({ path: target(f.path), content: f.content })),
        ...(EXAMPLES[slug] ? { usage: EXAMPLES[slug] } : {}),
        import: "import { " + exportsOf(it.code[it.files[0]] ?? "").join(", ") + ' } from "@/' + target(it.files[0]).replace(/\.tsx?$/, "") + '";',
        install: it.dependencies.length ? "npm install " + it.dependencies.join(" ") : undefined,
        setup: "Needs Tailwind v4, the @/ alias at the project root, and the token CSS imported in your global stylesheet (styles/ingot/theme.css and loopo.css).",
      });
    }),
  );

  server.registerTool(
    "get_figma_design",
    {
      description:
        "Build a component or a whole dashboard template in Figma as real, editable layers (auto layout, text, colours, Ingot icons). Returns one JavaScript program per step: run each, in order, with the Figma MCP tool use_figma (pass the user's fileKey), all on the same Figma page. Small designs are one step; full dashboards take several. Call with step = 1, then step = 2, and so on until done is true.",
      inputSchema: { slug: z.string().describe("component or template slug, from search_components"), step: z.number().int().min(1).optional().describe("1-based step, default 1") },
    },
    guard("get_figma_design", async ({ slug, step }: { slug: string; step?: number }) => {
      const l = getLib(slug);
      if (!l) return text("Unknown component: " + slug + ". Use search_components to find Ingot slugs.");
      if (libTier(l) === "pro" && !isPaid(user.plan)) return text(l.name + " is in a Pro system. Pro, Team or Lifetime unlocks Figma builds: " + site + "/pricing");
      const total = (figmaBuild.steps as Record<string, number>)[slug];
      const token = (codePaths as Record<string, string>)["steps:" + slug];
      if (!total || !token) return text("The Figma build for " + l.name + " is not ready yet. Its React code is available with get_component_code.");
      const n = Math.min(Math.max(step ?? 1, 1), total);
      const r = await env.SITE.fetch(env.SITE_URL + "/c/" + token + ".json");
      if (!r.ok) return text("Could not load the Figma build for " + slug + " right now. Try again.");
      const steps = (await r.json()) as unknown[];
      const program = figmaBuild.runtime + "\nreturn await runStep(" + JSON.stringify(steps[n - 1]) + ");";
      return json({
        slug,
        name: l.name,
        system: l.system,
        step: n,
        steps: total,
        done: n === total,
        run: "Pass `program` unchanged as the code argument of the Figma MCP tool use_figma on the user's file" + (n < total ? ", then call get_figma_design again with step " + (n + 1) + "." : ". The design is then complete and selected on the current page."),
        program,
      });
    }),
  );

  server.registerTool(
    "add_components",
    { description: "Everything needed to add several components: deduped files with target paths plus the npm install command. Write every file, then run the command. framework: 'vue' adds the Vue 3 versions; components without one are listed under noVue. style: 'tailwind' gives library components their shadcn-style version (plus token CSS and cn()) where one exists; the rest stay plain and are listed under plainOnly.", inputSchema: { slugs: z.array(z.string()).min(1), framework: z.enum(["react", "vue"]).default("react").describe("react (default) or vue"), style: z.enum(["plain", "tailwind"]).default("plain").describe("plain (default) or tailwind (shadcn-style)") } },
    guard("add_components", async ({ slugs, framework, style }: { slugs: string[]; framework?: "react" | "vue"; style?: "plain" | "tailwind" }) => {
      const seen = new Set<string>();
      if (framework === "vue") {
        const missing = slugs.filter((s) => !getItem(s) && !getLib(s));
        const noVue = slugs.filter((s) => !missing.includes(s) && !hasVue(s));
        const ok = slugs.filter((s) => hasVue(s));
        const blocked = ok.filter((s) => {
          const it = getItem(s), l = getLib(s);
          return it ? locked(it) : !!l && libTier(l) === "pro" && !isPaid(user.plan);
        });
        const reg = ok.filter((s) => getItem(s) && !blocked.includes(s));
        const regFiles = reg.flatMap((s) => vueRegFiles(s, seen));
        const libFiles = (await Promise.all(ok.filter((s) => !getItem(s) && !blocked.includes(s)).map(async (s) => ({ l: getLib(s)!, code: await vueLibCode(env, getLib(s)!) }))))
          .filter((x) => x.code)
          .map((x) => ({ path: vueLibTarget(x.l), content: x.code as string }));
        return json({ framework: "vue", files: [...regFiles, ...libFiles], install: vueInstall(reg), missing, blocked, noVue, ...(noVue.length ? { note: "No Vue version yet for " + noVue.join(", ") + ". Use framework 'react' for those, or vote for them at " + site + "/components/<slug>." } : {}) });
      }
      const libs = slugs.map(getLib).filter((l): l is Lib => !!l && !getItem(l.slug));
      const missing = slugs.filter((s) => !getItem(s) && !getLib(s));
      const blocked = [
        ...slugs.map(getItem).filter((i): i is Item => !!i && locked(i)).map((i) => i.slug),
        ...libs.filter((l) => libTier(l) === "pro" && !isPaid(user.plan)).map((l) => l.slug),
      ];
      const files = slugs.filter((s) => getItem(s) && !blocked.includes(s)).flatMap((s) => resolveFiles(s, seen));
      const deps = [...new Set(files.flatMap((f) => getItem(f.slug)?.dependencies ?? []))];
      const tw = style === "tailwind";
      const got = await Promise.all(libs.filter((l) => !blocked.includes(l.slug)).map(async (l) => {
        const t = tw && hasTw(l.slug) ? await libTwCode(env, l) : null;
        return { l, code: t ?? (await libCode(env, l)), tailwind: !!t };
      }));
      const libFiles = await Promise.all(got.filter((x) => x.code).map(async (x) => {
        const f = { path: libTarget(x.l), content: x.code as string };
        if (f.content.length <= INLINE_MAX) return f;
        const link = await downloadLink(env, origin, x.l.slug, x.tailwind ? "tailwind" : "plain", user.id);
        return link ? asDownload(f.path, f.content, link) : f;
      }));
      const twSystems = got.filter((x) => x.code && x.tailwind).map((x) => x.l.system);
      const setup = twSystems.length ? await twSetup(env, twSystems) : null;
      const plainOnly = tw ? got.filter((x) => x.code && !x.tailwind).map((x) => x.l.slug) : [];
      const install = [...deps, ...(setup ? ["clsx", "tailwind-merge"] : [])];
      const usage = Object.fromEntries(slugs.filter((x) => EXAMPLES[x]).map((x) => [x, EXAMPLES[x]]));
      return json({ ...(tw ? { style: "tailwind" } : {}), ...(Object.keys(usage).length ? { usage } : {}), files: [...files.map((f) => ({ path: target(f.path), content: f.content })), ...libFiles, ...(setup?.files ?? [])], install: install.length ? "npm install " + [...new Set(install)].join(" ") : null, missing, blocked, ...(tw ? { plainOnly } : {}), ...(setup ? { note: setup.note } : {}) });
    }),
  );

  server.registerTool(
    "init_project",
    {
      description:
        "Set up a project for an Ingot system: token files, the globals.css imports, required packages and agent rules files (CLAUDE.md, AGENTS.md, .cursor/rules/ingot.mdc, plus INGOT.md) so every later session keeps using the system. Write every file; for files with mode 'merge', keep the existing content and replace or append only the block between the ingot-ui markers.",
      inputSchema: {
        system: z.string().default("loopo"),
        framework: z.enum(["next", "vite", "remix", "other"]).default("next"),
        agents: z.array(z.enum(["claude", "codex", "cursor"])).optional().describe("which agent rules files to return; default all three"),
      },
    },
    guard("init_project", async ({ system, framework, agents }: { system: string; framework: string; agents?: ("claude" | "codex" | "cursor")[] }) => {
      const t = getItem("tokens")!.code;
      const css = framework === "next" ? "app/globals.css" : "src/index.css";
      const sys = SYSTEMS.find((x) => x.slug === system) ? system : "loopo";
      const want = new Set(agents?.length ? agents : ["claude", "codex", "cursor"]);
      return json({
        files: [
          { path: "styles/ingot/theme.css", content: t["tokens/theme.css"], mode: "create" },
          { path: "styles/ingot/loopo.css", content: t["tokens/loopo.css"], mode: "create" },
          { path: "lib/utils.ts", content: getItem("utils")!.code["lib/utils.ts"], mode: "create" },
          { path: "components/ui/icons.tsx", content: getItem("icons")!.code["ui/icons.tsx"], mode: "create" },
          ...rulesFiles(sys, site, want),
        ],
        editFile: { path: css, prepend: '@import "tailwindcss";\n@import "../styles/ingot/theme.css";\n@import "../styles/ingot/loopo.css";' },
        install: "npm install @base-ui/react clsx tailwind-merge",
        requires: "React 19 + Tailwind CSS v4, and the @/ import alias pointing at the project root (tsconfig paths)",
        next: "Write the files above (mode 'merge': keep what is already in the file and put the ingot-ui block in place of any older one). Then run audit_ui on the screens you build before you finish.",
      });
    }),
  );

  server.registerTool(
    "scaffold_screen",
    {
      description:
        "Build a dashboard or app screen from any brief, even a short or vague one ('make me a CRM dashboard', 'agentic platform, small table'). Makes a NEW app each call: to add a page to an app you already scaffolded, extend its page file with the kit's parts instead. Returns a complete, working app on the chosen Ingot system: that system's own shell (sidebar, topbar with breadcrumb, ⌘K search, notifications, account menu, page header with filters and a primary action), KPI cards and panels in the system's card style, a page for every sidebar item (tables with tabs, search, sort, pagination, row menus, create modal, details drawer), settings, and demo data. Call it FIRST whenever the user asks for a dashboard, admin, app or screen, before writing any UI yourself. Pass `system` when the user named one; otherwise it picks the best fit and never one the brief rules out.",
      inputSchema: {
        description: z.string().describe("the user's request, in their words"),
        name: z.string().default("Dashboard").describe("product or app name for the sidebar brand"),
        system: z.string().optional().describe("system slug when the user chose one: loopo, mailpulse, auton, axon, veriq, vantage, montra, spendix, abotix, vigil, hue or nuvio"),
        include_kit: z.boolean().optional().describe("false when components/ingot/shell/ already exists in the project (a later screen in the same app): no kit setup at all"),
        inline_kit: z.boolean().optional().describe("true only if you cannot run shell commands: the kit files come inside the answer instead of as one download command"),
        preview: z.boolean().optional().describe("true to get only the plan (system, pages, overview sections) in a few lines, to confirm with the user before building"),
        engine: z.enum(["templates", "kit"]).optional().describe("templates (default): the system's real template pages. kit: the older generated shell, only if the user asks for it"),
      },
    },
    guard("scaffold_screen", async ({ description, name, system, include_kit, inline_kit, preview, engine }: { description: string; name: string; system?: string; include_kit?: boolean; inline_kit?: boolean; preview?: boolean; engine?: "templates" | "kit" }) => {
      // Template-first (v3): the system's real template pages, text through DATA, cards swappable. engine "kit" = the older generated shell.
      if (engine !== "kit") {
        const r = await templateScaffold(env, origin, user, { description, name, system: system?.toLowerCase(), preview, kind: pageKind(description), recipeSystems: domainSystems(description) });
        if (r) return json(r);
      }
      const plan = planScreen(description, system);
      if ("error" in plan) return text(plan.error ?? "Could not plan this screen.");
      // What kind of product and screen this is decides the metrics, charts and the system that suits it.
      const recipe = recipeFor(description);
      const kind = pageKind(description);
      const dark = /\bdark\b/.test(description.toLowerCase());
      const named = !!system || plan.why.startsWith("The brief names");
      let sysSlug = plan.system;
      let why = plan.why;
      if (!named) {
        const pick = recipe.systems.find((sl) => !plan.excluded.includes(sl) && SYSTEMS.some((x) => x.slug === sl && x.status === "live"));
        if (pick) { sysSlug = pick; why = "No system was named. " + SYSTEMS.find((x) => x.slug === pick)!.name + " suits " + recipe.key + " products best" + (plan.excluded.length ? " (ruled out by the brief: " + plan.excluded.join(", ") + ")" : "") + "."; }
      }
      const sys = SYSTEMS.find((x) => x.slug === sysSlug)!;
      // Suggestions and templates must come from the system actually used, not the keyword guess.
      const planned = sysSlug === plan.system ? plan : planScreen(description, sysSlug);
      const sections = "error" in planned ? plan.sections : planned.sections;
      const templates = "error" in planned ? plan.templates : planned.templates;
      if (preview) {
        const ents = entitiesFor(description, Math.max(2, Math.min(6, (requestedPages(description) ?? (plan.minimal ? 4 : 5)) - 1)));
        return json({
          system: { slug: sys.slug, name: sys.name, why },
          kind,
          ...(kind === "auth" ? { screens: ["Log in", "Create account"] } : {
            sidebar: ["Overview", ...ents.map((e) => e.label), "Settings"],
            overview: { kpis: recipe.kpis.slice(0, plan.minimal ? 3 : 4).map((k) => k.label), charts: [recipe.main.title, recipe.share.title], list: recipe.list.title },
          }),
          theme: dark ? "dark" : "light",
          next: "Show this plan to the user if useful, then call scaffold_screen again without preview to build it.",
        });
      }
      const kit = shellKit as { files: Record<string, string>; themes: Record<string, ShellTheme & { css: string }> };
      const theme = kit.themes[sys.slug] ?? kit.themes.abotix;
      const paid = isPaid(user.plan);
      // Sidebar: the brief's size ("3-4 features" → 4 incl. Overview), Settings pinned below.
      const asked = requestedPages(description);
      const slots = Math.max(2, Math.min(6, asked ? asked - 1 : plan.minimal ? 3 : 4));
      const entities = entitiesFor(description, slots);
      // One authentic system visual for the overview (graph or chart picked from this system's library), when allowed.
      // Only when the brief is about connections (a graph or a network): the kit's own charts cover trends.
      const vis = sysSlug === plan.system && /connect|graph|network|node|relation|each other/.test(description.toLowerCase()) ? plan.sections.find((x) => x.label === "Connections")?.picks[0] : undefined;
      let visual: { name: string; importPath: string; label: string } | undefined;
      const files: { path: string; content: string }[] = [
        // The shared kit is ~60k characters: by default it is fetched with one command (served by this worker at
        // /kit/…), so the answer stays small. inline_kit sends it in the answer for agents that cannot run commands.
        ...(include_kit !== false && inline_kit ? [
          { path: "components/ingot/shell/kit.tsx", content: kit.files["kit.tsx"] },
          { path: "components/ingot/shell/icons.tsx", content: kit.files["icons.tsx"] },
          { path: "components/ingot/shell/shell.css", content: kit.files["shell.css"] },
          { path: "components/ingot/shell/theme.css", content: theme.css },
        ] : []),
      ];
      if (vis && (libTier(vis) === "free" || paid)) {
        const code = await libCode(env, vis);
        if (code) {
          files.push({ path: libTarget(vis), content: code });
          visual = { name: pascal(vis.name), importPath: "@/" + libTarget(vis).replace(/\.tsx$/, ""), label: plan.sections.find((x) => x.picks[0] === vis)?.label === "Connections" ? "How everything connects" : "Trend" };
        }
      }
      const page = dashboardPage({ name, brief: description, systemName: sys.name, theme, entities, minimal: plan.minimal, smallTable: plan.smallTable, visual, recipe, kind, dark });
      // Keep the answer small: only the icons the kit and this page use (the full set is ~40 icons).
      const iconsFile = files.find((f) => f.path === "components/ingot/shell/icons.tsx") as { content: string } | undefined;
      if (iconsFile) iconsFile.content = shakeIcons(iconsFile.content, kit.files["kit.tsx"] + page);
      const slug = name.toLowerCase().replace(/\W+/g, "-").replace(/^-|-$/g, "") || "dashboard";
      return json({
        system: { slug: sys.slug, name: sys.name, why, alternatives: plan.alternatives.filter((a) => a !== sys.slug), ruledOut: plan.excluded },
        app: {
          kind,
          recipe: recipe.key,
          ...(kind === "auth" ? { screens: ["Log in", "Create account"] } : {
            sidebar: ["Overview", ...entities.map((e) => e.label), "Settings (pinned)"],
            opensOn: kind === "settings" ? "Settings" : kind === "list" ? entities[0].label : "Overview",
            overview: [(plan.minimal ? 3 : 4) + " KPI cards with trends (" + recipe.kpis.slice(0, plan.minimal ? 3 : 4).map((k) => k.label).join(", ") + ")", recipe.main.title + " chart", recipe.share.title + " donut", "recent table", visual ? sys.name + " " + vis!.name : recipe.list.title],
            states: "loading skeletons, empty and error (with retry) on every page",
            theme: theme.dark ? "dark only" : dark ? "starts dark, toggle in the topbar" : "light, toggle in the topbar",
          }),
          shell: theme.layout + (theme.railOnly ? " + icon rail only" : theme.rail ? " + icon rail" : "") + (theme.dark ? ", dark" : ""),
        },
        ...(include_kit !== false && !inline_kit ? { setup: kitSetup(origin, sys.slug) } : {}),
        page: { path: "app/" + slug + "/page.tsx", content: page },
        files,
        fonts: "Load these fonts once in the root layout: <link rel=\"stylesheet\" href=\"https://fonts.googleapis.com/css2?family=" + theme.fontLink + "&display=swap\" /> (or next/font).",
        moreFromTheSystem: sections.flatMap((x) => x.picks).filter((l) => l !== vis).slice(0, 6).map((l) => ({ slug: l.slug, name: l.name, tier: libTier(l) })),
        templates: templates.map((l) => ({ slug: l.slug, name: l.name })),
        rules: DASHBOARD_RULES,
        next: [
          "Write every file and the page exactly at the paths given, add the font link, then open the page: it already works.",
          "Rewrite the demo rows, labels and KPI names so they fit the user's product, keeping the shell, the card styles and every control working.",
          "Add charts or panels the brief asks for inside <Card> (get_chart, or the moreFromTheSystem components). Never drop the shell.",
          "Run audit_ui on the page before you finish.",
        ],
      });
    }),
  );

  server.registerTool(
    "swap_part",
    {
      description: "Swap one card (KPI, chart, table or list) on a template page for another Ingot part of the same system. Use the slot ids and part slugs from scaffold_screen's customise.swap, or call with only page + slot to list the options with images.",
      inputSchema: {
        page: z.string().describe("template page name or slug, e.g. 'Analytics'"),
        system: z.string().optional().describe("the app's system, if the page name is ambiguous"),
        slot: z.string().optional().describe("slot id ('chart-5') or the card's title as the user says it ('Runs over time'); leave out to list the page's cards"),
        part: z.string().optional().describe("part slug to put in the slot; leave out to list options"),
      },
    },
    guard("swap_part", async ({ page, system, slot, part }: { page: string; system?: string; slot?: string; part?: string }) => {
      const t = TEMPLATES.find((x) => x.slug === page) ?? TEMPLATES.find((x) => x.name.toLowerCase() === page.toLowerCase() && (!system || x.system === system.toLowerCase()));
      if (!t) return text("No template page called '" + page + "'" + (system ? " in " + system : "") + ". Use a page name from scaffold_screen's pages.");
      const cards = t.slots.map((x) => ({ slot: x.id, title: x.title, kind: x.kind }));
      if (!slot) return json({ page: t.name, cards, next: "Ask the user which card to change: use your question/choice tool if you have one (options = the card titles), else list them. Then call swap_part with that slot." });
      const q = slot.toLowerCase().trim();
      const sl = t.slots.find((x) => x.id === q) ?? t.slots.find((x) => x.title?.toLowerCase() === q) ?? t.slots.find((x) => x.title && (x.title.toLowerCase().includes(q) || q.includes(x.title.toLowerCase())));
      if (!sl) return json({ error: "No card '" + slot + "' on " + t.name + ".", cards });
      // only parts that fit the slot's size, so a swap never breaks the layout
      const options = [...optionsFor(sl, t.system, 8, t), ...pageCardOptions(sl, t.system, t, 8)].map((x) => ({ ...x, image: x.image ? site0 + x.image : null }));
      if (!options.length) return text("No other " + t.system + " " + sl.kind + " fits this slot's size (" + sl.w + "x" + sl.h + "). Keep the template's card, or ask for it with send_feedback.");
      if (!part) {
        if (!part) return json({ page: t.name, slot: sl.id, title: sl.title, kind: sl.kind, size: (sl.w === "fill" ? "fills its row" : sl.w + "px") + " x " + sl.h + "px", options, next: "Let the user choose: use your question/choice tool if you have one (Claude Code: AskUserQuestion, one option per part with its name and size, image link in the description), else list names with image links. Then call swap_part again with part." });
      }
      if (part.startsWith("page:")) {
        // a card from another page of the same app: its page file is already in the project (setup downloaded it)
        const [from, id] = part.slice(5).split("#");
        const src = TEMPLATES.find((x) => x.system === t.system && x.name === from);
        const card = src?.slots.find((x) => x.id === id);
        if (!src || !card) return text("No card '" + part + "'. Pick one of: " + options.map((o) => o.slug).join(", "));
        return json({
          import: "import { " + src.exp + "Cards } from \"@/" + fileOf(src).replace(/\.tsx$/, "") + "\"; (already in the project if " + src.name + " is one of the app's pages; otherwise run scaffold_screen's setup for it)",
          use: "In the app page, set SLOTS[\"" + t.name + "\"] = { ...SLOTS[\"" + t.name + "\"], \"" + sl.id + "\": " + src.exp + "Cards({ data: { /* rename its text: keys from " + src.def + " */ } }).find((c) => c.id === \"" + id + "\")?.node }.",
          card: { title: card.title, from: src.name, size: card.w + "x" + card.h },
        });
      }
      const p = getLib(part);
      if (!p || p.system !== t.system) return text("'" + part + "' is not a " + t.system + " part. Pick one of: " + options.map((o) => o.slug).join(", "));
      const code = await libTwCode(env, p);
      if (!code) return text("That part has no Tailwind version yet. Pick another: " + options.map((o) => o.slug).join(", "));
      const exp = code.match(/export function (\w+)/)?.[1] ?? pascal(p.name);
      const path = libTarget(p);
      const file = code.length > INLINE_MAX ? asDownload(path, code, (await downloadLink(env, origin, p.slug, "tailwind", user.id)) ?? "") : { path, content: code };
      return json({
        file,
        import: "import { " + exp + " } from \"@/" + path.replace(/\.tsx$/, "") + "\";",
        use: "In the app page, set SLOTS[\"" + t.name + "\"] = { ...SLOTS[\"" + t.name + "\"], \"" + slot + "\": <" + exp + " /> }. It takes the card's place and size; rename its text with data={{…}}.",
        fits: (() => { const pp = PARTS.find((x) => x.slug === p.slug); return pp ? p.name + " is " + pp.w + "x" + pp.h + "px; the slot is " + (sl.w === "fill" ? "its row's width" : sl.w + "px") + " x " + sl.h + "px" : p.name; })(),
      });
    }),
  );

  server.registerTool(
    "get_chart",
    { description: "Pick the right Ingot chart for a question and return its code plus how to pass data.", inputSchema: { question: z.string().describe("what the reader should learn, e.g. 'monthly revenue', 'share of traffic sources'"), series: z.number().int().min(1).max(3).default(1) } },
    guard("get_chart", async ({ question, series }: { question: string; series: number }) => {
      const q = question.toLowerCase();
      const slug = /share|split|source|breakdown|composition of one/.test(q) ? "donut" : /capacity|quota|progress|limit/.test(q) ? "pill-meter" : /rank|top|country|countries/.test(q) ? "ranked-list" : /method|percent of total|share of total/.test(q) ? "hatch-track-list" : series > 1 || /new vs|stack|parts/.test(q) ? "stacked-blocks" : /trend|daily|weekly|over time|users|line/.test(q) ? "line-highlight" : "capsule-bars";
      const it = getItem(slug)!;
      return json({ chart: slug, why: it.description, props: (it.code[it.files[0]].match(/(?:export )?interface \w+Props[\s\S]*?\n}/) ?? it.code[it.files[0]].match(/type \w+Props = [\s\S]*?\n};/))?.[0] ?? null, usage: EXAMPLES[slug] ?? "<" + pascal(slug) + " data={[…]} /> (pass your own series; the defaults are demo data)", files: resolveFiles(slug).map((f) => ({ path: target(f.path), content: f.content })) });
    }),
  );

  server.registerTool(
    "search_icons",
    {
      description: "Search the Ingot icon library (16,000+ icons, AI icons included, on a 24px grid, each in six styles: stroke-rounded, stroke-sharp, solid, duotone, twotone, bulk) by name or meaning. Returns names, JSX from ingotui-icons/react/<style>, and the SVG. stroke-rounded and stroke-sharp work on every plan; solid, duotone, twotone and bulk need Pro, Team or Lifetime.",
      inputSchema: { query: z.string(), style: z.enum(["stroke-rounded", "stroke-sharp", "solid", "duotone", "twotone", "bulk"]).optional(), limit: z.number().int().min(1).max(50).optional() },
    },
    guard("search_icons", async ({ query, style = "stroke-rounded", limit = 12 }: { query: string; style?: string; limit?: number }) => {
      // Free plans get the stroke styles (public files); the other styles sit behind a token (apps/web/scripts/code-gate.mjs).
      const freeStyle = style === "stroke-rounded" || style === "stroke-sharp";
      if (!freeStyle && !isPaid(user.plan)) return text("The " + style + " icon style needs Pro, Team or Lifetime. stroke-rounded and stroke-sharp work on every plan. Upgrade: " + site + "/pricing#lifetime");
      const styleToken = freeStyle ? null : (codePaths as Record<string, string>)["icons:" + style];
      if (!freeStyle && !styleToken) return text("The " + style + " icons are not available right now. Try stroke-rounded.");
      const styleUrl = freeStyle ? site + "/icons/" + style + ".json" : site + "/c/" + styleToken + ".json";
      const [index, bodies] = (await Promise.all([env.SITE.fetch(site + "/icons/index.json").then((r) => r.json()), env.SITE.fetch(styleUrl).then((r) => r.json())])) as [
        { n: string; c: string; t: string[] }[],
        Record<string, string>,
      ];
      const words = query.toLowerCase().split(/\W+/).filter(Boolean);
      const score = (i: { n: string; t: string[] }) =>
        words.reduce((s, w) => s + (i.n === w ? 5 : i.n.split("-").includes(w) ? 3 : w.length > 3 && i.n.includes(w) ? 2 : i.t.some((t) => t === w || (w.length > 3 && t.includes(w))) ? 1 : 0), 0);
      const hits = index
        .map((i) => ({ i, s: score(i) }))
        .filter((x) => x.s > 0)
        .sort((a, b) => b.s - a.s || a.i.n.length - b.i.n.length)
        .slice(0, limit);
      const pascal = (n: string) => (/^\d/.test(n) ? "I" : "") + n.replace(/(^|-)([a-z0-9])/g, (_m, _d, c: string) => c.toUpperCase());
      const root = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">';
      return json({
        install: "npm i ingotui-icons",
        matches: hits.map(({ i }) => ({ name: i.n, category: i.c, jsx: `import { ${pascal(i.n)} } from "ingotui-icons/react/${style}";  <${pascal(i.n)} size={20} />`, svg: root + bodies[i.n] + "</svg>" })),
        total: index.length,
        note: hits.length ? undefined : "No match. Try a simpler word (e.g. 'invoice', 'upload', 'chart').",
      });
    }),
  );

  server.registerTool(
    "audit_ui",
    { description: "Check UI code for off-system patterns: hard-coded colours, arbitrary values, decorative dots, plain chart libraries, card rows that leave empty space.", inputSchema: { code: z.string(), path: z.string().optional() } },
    guard("audit_ui", async ({ code, path }: { code: string; path?: string }) => {
      const findings: string[] = [];
      const lines = code.split("\n");
      // Files Ingot ships (library components, tokens, the shell kit) carry their system's exact colours on purpose:
      // only the agent's own code is checked for colours and radii, or agents "fix" our components and break them.
      const ours = /(^|\/)(components\/ingot\/|styles\/ingot\/)/.test(path ?? "") || /from Ingot UI \(ingotui\.com\)|Ingot UI shell kit|shell theme, measured/.test(code.slice(0, 600));
      if (ours) return json({ ok: true, count: 0, findings: [], note: "Ingot-owned file (library component, tokens or shell kit): colours are the system's own, not checked. Check the files you wrote." });
      lines.forEach((l, i) => {
        const at = (path ?? "file") + ":" + (i + 1);
        if (/(^|[\s"'`(:,=])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/.test(l) && (/#[0-9]*[a-fA-F]/.test(l) || /colou?r|fill|stroke|background|border|bg|shadow/i.test(l)) && !/--fu-/.test(l)) findings.push(at + " hard-coded colour → use a --fu-* token utility");
        if (/\b(bg|text|border)-(red|blue|green|gray|slate|zinc|neutral|purple|indigo)-\d{2,3}\b/.test(l)) findings.push(at + " Tailwind palette colour → use bg-fu-* / text-fu-* tokens");
        // TEXT entries quote the template's own wording ({ "Total · April": "Total · May" }): its separators are the template's, not the agent's
        const textEntry = /^\s*"([^"]*)"\s*:\s*"([^"]*)"\s*,?\s*$/.exec(l);
        const keeps = textEntry && (textEntry[2].match(/·/g) ?? []).length <= (textEntry[1].match(/·/g) ?? []).length;
        if (/list-disc|•|·\s/.test(l) && !keeps) findings.push(at + " decorative dot / bullet → remove or use a meaningful icon");
        if (/from ["'](recharts|chart\.js|react-chartjs-2)["']/.test(l)) findings.push(at + " generic chart library → use a Ingot chart (get_chart)");
        if (/rounded-(sm|md|lg|xl|2xl)\b/.test(l) && !/rounded-fu-/.test(l)) findings.push(at + " raw radius → use rounded-fu-sm/md/lg/xl");
        // the owner's "no empty space" rule: cards in one row share the row height and their content grows into it
        if (/\bgrid\b/.test(l) && /\bitems-(start|center|end|baseline)\b/.test(l)) findings.push(at + " card row not stretched → drop items-*; cards in a row must share the row height (h-full flex-col, body flex-1) so no card leaves empty space");
        if (/\bself-(start|center|end)\b/.test(l) && /<(Card|PanelCard|section|DataTable)\b/.test(l)) findings.push(at + " card pulled out of its row height → remove self-*; let it stretch and grow its body");
      });
      return json({ ok: findings.length === 0, count: findings.length, findings: findings.slice(0, 100) });
    }),
  );

  server.registerTool("get_usage", { description: "Your plan, today's MCP calls and limits." }, async () => {
    const n = await callsToday(env, user);
    return json({ email: user.email, plan: user.plan, mcpCallsToday: n, dailyLimit: !isPaid(user.plan) ? FREE_DAILY_CALLS : "unlimited", upgrade: site + "/pricing" });
  });

  server.registerTool(
    "send_feedback",
    { description: "Request a component or report a problem to the Ingot team.", inputSchema: { message: z.string().min(3).max(2000) } },
    guard("send_feedback", async ({ message }: { message: string }) => {
      await env.DB.prepare("INSERT INTO usage_event (userId, action, target, client, createdAt) VALUES (?, 'feedback', ?, 'mcp', ?)").bind(user.id, message.slice(0, 2000), Math.floor(Date.now() / 1000)).run();
      return text("Thanks — logged. Requests with the most votes are built first.");
    }),
  );

  // Slash commands (Claude Code shows them as /mcp__ingot-ui__<name>; other clients list them as prompts).
  server.registerPrompt("dashboard", { title: "Build a dashboard or app with Ingot UI", description: "One line about the product is enough, e.g. 'CRM for a small agency'.", argsSchema: { brief: z.string().describe("what to build, in your words"), system: z.string().optional().describe("an Ingot system, if you want one") } },
    ({ brief, system }) => ({ messages: [{ role: "user", content: { type: "text", text: PROMPTS.dashboard(brief, system) } }] }));
  server.registerPrompt("page", { title: "Add a page to an Ingot app", description: "e.g. 'settings', 'customers list', 'sign in'.", argsSchema: { page: z.string().describe("which page"), product: z.string().optional().describe("the app it belongs to") } },
    ({ page, product }) => ({ messages: [{ role: "user", content: { type: "text", text: PROMPTS.page(page, product ?? "") } }] }));
  server.registerPrompt("component", { title: "Add an Ingot component", description: "e.g. 'KPI card for MRR with a trend'.", argsSchema: { what: z.string().describe("the component you need") } },
    ({ what }) => ({ messages: [{ role: "user", content: { type: "text", text: PROMPTS.component(what) } }] }));
  server.registerPrompt("review", { title: "Review UI against Ingot's design checklist", description: "Checks shell, metrics, charts, states, accessibility and the system rules, then fixes them.", argsSchema: { path: z.string().optional().describe("file or folder to review") } },
    ({ path }) => ({ messages: [{ role: "user", content: { type: "text", text: PROMPTS.review(path ?? "") } }] }));

  // Design knowledge as resources: read on demand, so it never fills the context unless needed.
  server.registerResource("design-guide", "ingot://guide/dashboards", { title: "What every dashboard needs", description: "Shell, overview by product type, pages, states and quality checklist.", mimeType: "text/markdown" },
    async (uri) => ({ contents: [{ uri: uri.href, mimeType: "text/markdown", text: DESIGN_GUIDE }] }));
  server.registerResource("systems-guide", "ingot://guide/systems", { title: "Which Ingot system to use", description: "Every system, what it suits and its tier.", mimeType: "text/markdown" },
    async (uri) => ({ contents: [{ uri: uri.href, mimeType: "text/markdown", text: systemsGuide(SYSTEMS) }] }));

  return server;
}

/** A template page's text keys and their default values (from its *Defaults object), for renaming. */
function defaultsOf(code: string, max = 80) {
  const m = code.match(/export const \w+Defaults: \w+ = \{([\s\S]*?)\n\};/);
  if (!m) return {};
  const out: Record<string, string> = {};
  for (const x of m[1].matchAll(/^\s+(\w+): ("(?:[^"\\]|\\.)*"),?$/gm)) { if (Object.keys(out).length >= max) break; try { out[x[1]] = JSON.parse(x[2]); } catch { /* skip */ } }
  return out;
}

/** Screens from Ingot's own templates (Tailwind versions), wired into one app. See src/templates.ts. */
async function templateScaffold(env: Env, origin: string, user: User, o: { description: string; name: string; system?: string; preview?: boolean; kind: "dashboard" | "auth" | "settings" | "list"; recipeSystems: string[] }) {
  const withTpl = new Set(TEMPLATES.map((t) => t.system));
  const named = o.system && withTpl.has(o.system) ? o.system : undefined;
  if (o.system && !named) return null; // a system without Tailwind templates yet: the kit path handles it
  let sys = named, why = named ? "You asked for " + o.system + "." : "";
  if (!sys) {
    const sc = systemScores(o.description);
    o.recipeSystems.forEach((x, i) => sc.set(x, (sc.get(x) ?? 0) + 100 - i * 10));
    sys = [...withTpl].sort((a, b) => (sc.get(b) ?? 0) - (sc.get(a) ?? 0))[0];
    const its = TEMPLATES.filter((t) => t.system === sys).map((t) => t.name).slice(0, 5).join(", ");
    why = "No system was named. " + sys + " is Ingot's system for this kind of product (its pages: " + its + "…). Pass `system` to use another.";
  }
  const pages = pagesFor(sys!, o.description, o.kind);
  if (!pages.length) return null;
  const img = (u: string | null) => (u ? site0 + u : null);
  const head = pages[0];
  const swap = Object.fromEntries(head.slots.map((sl) => [sl.id, { title: sl.title, kind: sl.kind, options: [...optionsFor(sl, sys!, 3, head), ...pageCardOptions(sl, sys!, head, 3).filter((x) => pages.some((p) => p.name === x.from))].map((x) => ({ ...x, image: img(x.image) })) }]));
  if (o.preview) return { system: { slug: sys, why }, kind: o.kind, pages: pages.map((t) => ({ name: t.name, image: img(t.img) })), swappable: Object.fromEntries(Object.entries(swap).map(([k, v]) => [k, v.kind + " (" + v.options.length + " options)"])), next: "Show the user the page list (and images), then call scaffold_screen again without preview." };
  const links = await Promise.all(pages.map(async (t) => ({ t, url: await downloadLink(env, origin, t.slug, "template", user.id) })));
  const headCode = await libTwCode(env, getLib(head.slug)!);
  const tw = await twSetup(env, [sys!]);
  const dirs = [...new Set([...pages.map((t) => fileOf(t)), "components/ingot/shell/x"].map((f) => f.slice(0, f.lastIndexOf("/"))))];
  const run = "mkdir -p " + dirs.join(" ") + " && " + links.map(({ t, url }) => 'curl -fsSL "' + url + '" -o ' + fileOf(t)).join(" && ") + ' && curl -fsSL "' + origin + '/kit/template-app.tsx" -o components/ingot/shell/template-app.tsx';
  const appPath = "app/" + (o.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "app") + "/page.tsx";
  return {
    system: { slug: sys, why },
    kind: o.kind,
    pages: pages.map((t) => ({ name: t.name, file: fileOf(t), image: img(t.img) })),
    opensOn: head.name,
    setup: { run, install: tw.install, note: "Run once: writes every page (Ingot " + sys + " templates, Figma-checked) and the template app. " + tw.note + (links.some((x) => !x.url) ? " Download links are off on this server: fetch each page with get_component_code (style tailwind) instead." : "") },
    page: { path: appPath, content: appPage({ name: o.name, pages, system: sys! }) },
    files: tw.files,
    customise: {
      shell: { how: "First rename the brand, sidebar items and group labels ONCE in SHELL in " + appPath + " as { \"current wording\": \"new wording\" }: it applies to every page, and clicks on renamed items still open the right page. Do not rename these per page in DATA. Keep each label about as long as the current one.", text: SHELLS[sys!] ?? [] },
      text: { page: head.name, how: "Then rename this page's content to the user's product in DATA[\"" + head.name + "\"]: override any of these keys (current text shown), keeping each text about as long as the current one (longer text can overlap a number or label next to it). Do the same for every other page the user will open (its keys are in its *Defaults object). Any other visible text (axis labels, pills, legends, numbers inside charts) goes in TEXT[page] as { \"current wording\": \"new wording\" }. Never edit the files in components/ingot/: change words, numbers and chart data only, through DATA, TEXT and CHARTS.", keys: headCode ? defaultsOf(headCode) : {} },
      charts: pages.some((t) => t.slots.some((x) => x.bars || x.curves || x.donut || x.rings)) ? {
        how: "These charts draw from data you put in CHARTS[page][slot] = { series, max?, min? }. Bars: series bottom-up in the colours listed, one value per column. Lines: one array per line; the points are spread evenly from the first to the last x-axis label, so give one point per label (or an even multiple) to keep labels and points aligned. Lines marked fitted scale to the card; the others use max/min = the values at the top/bottom grid lines (min defaults to 0, so relabel the bottom line or pass min), and set the axis labels to match through DATA or TEXT. Donut: series[0] = one value per segment, in the colours listed. Bars whose cards have a background track: max = a full track (100%). Charts not listed keep their designed shape: if the user needs real data there, swap the card for one that is listed.",
        list: pages.flatMap((t) => t.slots.flatMap((x): Record<string, unknown>[] => x.bars && x.curves ? [{ page: t.name, slot: x.id, title: x.title, type: "line + bars", lines: x.curves.series.length, scale: x.curves.grid ? "grid (max/min)" : "fitted", bars: { columns: x.bars.cols, series: x.bars.series, note: (x.bars.series === 1 && x.bars.colors.length > 1 ? "one series, highlighted columns keep their colour; " : "") + "put them in `bars` (not series); barMax = the value of the tallest designed bar, default = your largest bar; relabel the bar axis through TEXT" } }] : x.bars ? [{ page: t.name, slot: x.id, title: x.title, type: "bars", columns: x.bars.cols, series: x.bars.series, colours: x.bars.series === 1 && x.bars.colors.length > 1 ? "one series; the highlighted columns keep their designed colour" : x.bars.colors.map((c) => c.replace(/^(bg-fu-|grad-)/, "")) }]
          : x.curves ? [{ page: t.name, slot: x.id, title: x.title, type: "line", lines: x.curves.series.length, colours: x.curves.series.map((c) => c.replace(/var\(--fu-|\)/g, "")), scale: x.curves.grid ? "grid (max/min)" : "fitted" }]
          : x.donut ? [{ page: t.name, slot: x.id, title: x.title, type: "donut", segments: x.donut.segs.length, colours: x.donut.segs.map((g) => g.color.replace(/var\(--fu-|\)/g, "")) }]
          : x.rings ? [x.rings[0].segs.length > 1 ? { page: t.name, slot: x.id, title: x.title, type: "donut", segments: x.rings[0].segs.length, note: "max = the full ring (default: the sum); a larger max leaves the rest as the empty track, e.g. spent of budget" }
            : { page: t.name, slot: x.id, title: x.title, type: "progress ring", rings: x.rings.length, note: "series[k] = [value]; max = 100% (default 100)" }] : [])),
      } : undefined,
      swap: { page: head.name, how: "Each card on this page can be swapped for another Ingot " + sys + " part: call swap_part with the page, slot id and a part slug below. Show the user 2-3 images to choose from.", slots: swap },
    },
    rules: "All UI comes from Ingot templates and parts: never hand-build cards, charts, tables or a shell, never add colours or spacing of your own, never leave empty space. To add a page later, call scaffold_screen with that page's name and the same system. Run audit_ui on " + appPath + " when done.",
    css: 'Add to your global CSS right after @import "tailwindcss": @import "./styles/ingot/' + sys + '-tokens.css"; (adjust the path). Without it the pages have no colours.',
    next: "1. Run setup.run. 2. Write page and files. 3. Add the css line above to the global CSS. 4. Fill DATA for " + head.name + " (and any page you rename) with the user's product: text, numbers and row lists; put real series into CHARTS for every chart in customise.charts. 5. Offer swaps (2-3 option images per slot) if the user wants changes. 6. audit_ui.",
  };
}

/** GET /kit/<file>: the free shell kit files; theme.css takes ?system=<slug>. Public, cached. */
function serveKit(url: URL) {
  if (url.pathname === "/kit/template-app.tsx") return new Response(TEMPLATE_APP, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=300" } });
  const kit = shellKit as { files: Record<string, string>; themes: Record<string, { css: string }> };
  const f = url.pathname.slice(5);
  const body = f === "theme.css" ? kit.themes[url.searchParams.get("system") ?? ""]?.css : kit.files[f];
  if (!body) return new Response("Not found", { status: 404 });
  const type = f.endsWith(".css") ? "text/css" : "text/plain";
  return new Response(body, { headers: { "content-type": type + "; charset=utf-8", "cache-control": "public, max-age=300", "access-control-allow-origin": "*" } });
}

/** GET /dl/<slug>?st&u&e&s: the file behind a downloadLink(), checked against its signature and expiry. */
async function serveDownload(url: URL, env: Env) {
  const slug = decodeURIComponent(url.pathname.slice(4));
  const st0 = url.searchParams.get("st");
  const st = st0 === "tailwind" || st0 === "template" ? st0 : "plain";
  const u = url.searchParams.get("u") ?? "", e = Number(url.searchParams.get("e") ?? 0), s = url.searchParams.get("s") ?? "";
  if (!env.DL_SECRET || !u || !e || e < Date.now() / 1000) return new Response("This download link has expired. Ask your agent to fetch the component again.", { status: 410 });
  if ((await hmac(env.DL_SECRET, [slug, st, u, e].join("|"))) !== s) return new Response("Invalid link", { status: 403 });
  const l = getLib(slug);
  if (!l) return new Response("Unknown component", { status: 404 });
  const tpl = st === "template" ? TEMPLATES.find((t) => t.slug === slug) : undefined;
  const raw = st === "plain" ? await libCode(env, l) : await libTwCode(env, l);
  const code = raw && tpl ? slotify(raw, tpl) : raw;
  return code ? new Response(code, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "private, no-store" } }) : new Response("Could not load the file. Try again.", { status: 502 });
}

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "authorization, content-type, mcp-session-id, mcp-protocol-version, x-api-key",
  "access-control-allow-methods": "GET, POST, DELETE, OPTIONS",
  "access-control-expose-headers": "www-authenticate, mcp-session-id",
};

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
    if (url.pathname === "/" || url.pathname === "/health") return Response.json({ name: "ingot-ui-mcp", ok: true, endpoint: "/mcp", tools: 15, docs: env.SITE_URL + "/mcp" });
    if (url.pathname === "/.well-known/oauth-protected-resource" || url.pathname === "/.well-known/oauth-protected-resource/mcp")
      return Response.json(resourceMetadata(req, env), { headers: { ...CORS, "cache-control": "public, max-age=3600" } });
    if (url.pathname === "/.well-known/oauth-authorization-server")
      return Response.json(authServerMetadata(env), { headers: { ...CORS, "cache-control": "public, max-age=3600" } });
    if (url.pathname.startsWith("/dl/")) return serveDownload(url, env);
    if (url.pathname.startsWith("/kit/")) return serveKit(url);
    if (url.pathname !== "/mcp") return new Response("Not found", { status: 404 });
    const user = await authenticate(req, env);
    // No credential (or a bad one) → 401 with resource_metadata, as the MCP authorization spec says. That is what
    // makes Claude Code, Cursor and VS Code open the browser sign-in on their own. API keys still work as before.
    if (!user || user === "invalid") {
      const meta = url.origin + "/.well-known/oauth-protected-resource/mcp";
      const challenge = 'Bearer realm="ingot-ui", resource_metadata="' + meta + '"' + (user === "invalid" ? ', error="invalid_token", error_description="The key or token is unknown, expired or revoked"' : "");
      return Response.json(
        {
          jsonrpc: "2.0",
          error: { code: -32001, message: "Sign in to Ingot UI: your agent opens the browser to approve it. Or create an API key at " + env.SITE_URL + "/account and send it as 'Authorization: Bearer fu_…'." },
          id: null,
        },
        { status: 401, headers: { ...CORS, "www-authenticate": challenge } },
      );
    }
    const server = buildServer(env, user, url.origin);
    const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
    await server.connect(transport);
    const res = await transport.handleRequest(req);
    const headers = new Headers(res.headers);
    Object.entries(CORS).forEach(([k, v]) => headers.set(k, v));
    return new Response(res.body, { status: res.status, headers });
  },
};
