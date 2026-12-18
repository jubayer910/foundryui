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
import { dashboardPage, entitiesFor, requestedPages, type ShellTheme } from "./scaffold";
// Vue versions that matched their React original (written by apps/web/scripts/vue/build-vue.mjs)
import vueData from "./vue.generated.json";

interface Env {
  DB: D1Database;
  SITE_URL: string;
  SITE: Fetcher;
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

/** Where each registry file should be written in the user's project. */
function target(path: string) {
  return path.startsWith("tokens/") ? "styles/ingot/" + path.slice(7) : "components/ingot/" + path.split("/").pop();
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
  return [
    "## UI: Ingot UI (" + system + " system)",
    "",
    "This project's UI is built with the Ingot UI design system, served by the `ingot-ui` MCP server.",
    "",
    "- Build every screen from Ingot components in `components/ingot/`. Before writing a new component, call `search_components`; add what you need with `add_components`, or start a page with `scaffold_screen`.",
    "- Colours, radii and shadows come only from the `--fu-*` tokens through Tailwind utilities (`bg-fu-surface`, `text-fu-ink`, `border-fu-line`, `rounded-fu-lg`). Never write raw hex, rgb() or Tailwind palette colours (`bg-blue-500`), and never raw radii (`rounded-lg`).",
    "- Charts: use `get_chart` and the Ingot chart components. No recharts or chart.js, no plain single-series bar or smooth line.",
    "- Icons: `<Icon name=… />` from `components/ingot/icons`, or `search_icons`. Every icon must depict its label. No decorative dots before labels or as bullets.",
    "- Dashboards and app screens: call `scaffold_screen` first, even for a one-line request. Keep its shell (sidebar, topbar with breadcrumb, ⌘K search, notifications, account menu, page header with filters and a primary action), keep KPI cards and panels on the system's card surface, give every sidebar item a real page, and make every control work (tabs, search, sort, menus, create forms, detail drawers). Never ship a screen of loose components without the shell.",
    "- Before you finish any UI change, run `audit_ui` on each file you touched and fix every finding.",
    "- Missing a component? Use `send_feedback` instead of inventing one with custom styles.",
    "",
    "Docs: " + site + "/mcp",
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

function buildServer(env: Env, user: User) {
  const server = new McpServer({ name: "ingot-ui", version: "0.1.0" }, { instructions: "Ingot UI: design systems, React + Tailwind v4 components and charts, and real Figma layers. To design in Figma, call get_figma_design for a component or template slug (find them with search_components; templates are the \"<system>-<screen>-page-<id>\" items) and run each returned program, in order, with the Figma MCP tool use_figma on the user's Figma file. Call init_project once per project and write the rules files it returns (CLAUDE.md, AGENTS.md, .cursor/rules/ingot.mdc). When the user asks for a dashboard, admin, app or any screen, even in one short line, call scaffold_screen FIRST and build on what it returns: the system's full shell (sidebar, topbar with breadcrumb, ⌘K search, notifications, account menu, page header), KPI cards on the system's card surface, a working page for every sidebar item, and every control wired. Never hand-build a dashboard from loose components and never ship one without its shell. Use add_components for single pieces. Write files to the paths given; never invent colours — use the --fu-* tokens. Run audit_ui before finishing UI work." });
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
        const cut = css.search(/\[data-theme="dark"\]/);
        const vars = (block: string) => Object.fromEntries([...block.matchAll(/--fu-([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
        return json(cut < 0 ? { light: vars(css) } : { light: vars(css.slice(0, cut)), dark: vars(css.slice(cut)) });
      }
      return text(t["tokens/loopo.css"]);
    }),
  );

  server.registerTool(
    "search_components",
    {
      description: "Search components by meaning across all six systems, e.g. 'card that shows MRR with a trend', 'transactions table', 'agents list page'. Filter by system to keep a product in one look.",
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
    { description: "All source files a component needs (registry dependencies included), with the target path to write each file to. framework: 'vue' returns the Vue 3 version (<script setup>, TypeScript, Tailwind v4) where one exists. style (React library components): 'plain' (default) is one self-contained file with inline styles; 'tailwind' is the shadcn-style version (Tailwind classes, --fu-* tokens, cn()) where it passed the Figma check, returned with the token CSS and cn() it needs; components without one fall back to plain.", inputSchema: { slug: z.string(), framework: z.enum(["react", "vue"]).default("react").describe("react (default) or vue"), style: z.enum(["plain", "tailwind"]).default("plain").describe("plain (default) or tailwind (shadcn-style)") } },
    guard("get_component_code", async ({ slug, framework, style }: { slug: string; framework?: "react" | "vue"; style?: "plain" | "tailwind" }) => {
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
        if (code && style === "tailwind") return json({ style: "plain", files: [{ path: libTarget(l), content: code }], note: "No Tailwind version of " + slug + " yet (it hasn't passed the Figma check in that form), so this is the plain, self-contained version." });
        return code ? json([{ path: libTarget(l), content: code }]) : text("Could not load " + slug + " right now. Try again.");
      }
      if (locked(it)) return text(it.name + " is a Pro component. Pro or Lifetime unlocks it: " + site + "/pricing");
      return json(resolveFiles(slug).map((f) => ({ path: target(f.path), content: f.content })));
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
      const libFiles = got.filter((x) => x.code).map((x) => ({ path: libTarget(x.l), content: x.code as string }));
      const twSystems = got.filter((x) => x.code && x.tailwind).map((x) => x.l.system);
      const setup = twSystems.length ? await twSetup(env, twSystems) : null;
      const plainOnly = tw ? got.filter((x) => x.code && !x.tailwind).map((x) => x.l.slug) : [];
      const install = [...deps, ...(setup ? ["clsx", "tailwind-merge"] : [])];
      return json({ ...(tw ? { style: "tailwind" } : {}), files: [...files.map((f) => ({ path: target(f.path), content: f.content })), ...libFiles, ...(setup?.files ?? [])], install: install.length ? "npm install " + [...new Set(install)].join(" ") : null, missing, blocked, ...(tw ? { plainOnly } : {}), ...(setup ? { note: setup.note } : {}) });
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
          { path: "components/ingot/cx.ts", content: getItem("cx")!.code["components/cx.ts"], mode: "create" },
          { path: "components/ingot/icons.tsx", content: getItem("icons")!.code["components/icons.tsx"], mode: "create" },
          ...rulesFiles(sys, site, want),
        ],
        editFile: { path: css, prepend: '@import "tailwindcss";\n@import "../styles/ingot/theme.css";\n@import "../styles/ingot/loopo.css";' },
        install: "npm install @base-ui/react",
        requires: "React 19 + Tailwind CSS v4",
        next: "Write the files above (mode 'merge': keep what is already in the file and put the ingot-ui block in place of any older one). Then run audit_ui on the screens you build before you finish.",
      });
    }),
  );

  server.registerTool(
    "scaffold_screen",
    {
      description:
        "Build a dashboard or app screen from any brief, even a short or vague one ('make me a CRM dashboard', 'agentic platform, small table'). Returns a complete, working app on the chosen Ingot system: that system's own shell (sidebar, topbar with breadcrumb, ⌘K search, notifications, account menu, page header with filters and a primary action), KPI cards and panels in the system's card style, a page for every sidebar item (tables with tabs, search, sort, pagination, row menus, create modal, details drawer), settings, and demo data. Call it FIRST whenever the user asks for a dashboard, admin, app or screen, before writing any UI yourself. Pass `system` when the user named one; otherwise it picks the best fit and never one the brief rules out.",
      inputSchema: {
        description: z.string().describe("the user's request, in their words"),
        name: z.string().default("Dashboard").describe("product or app name for the sidebar brand"),
        system: z.string().optional().describe("system slug when the user chose one: loopo, mailpulse, auton, axon, veriq, vantage, montra, spendix, abotix, vigil, hue or nuvio"),
      },
    },
    guard("scaffold_screen", async ({ description, name, system }: { description: string; name: string; system?: string }) => {
      const plan = planScreen(description, system);
      if ("error" in plan) return text(plan.error ?? "Could not plan this screen.");
      const sys = SYSTEMS.find((x) => x.slug === plan.system)!;
      const kit = shellKit as { files: Record<string, string>; themes: Record<string, ShellTheme & { css: string }> };
      const theme = kit.themes[sys.slug] ?? kit.themes.abotix;
      const paid = isPaid(user.plan);
      // Sidebar: the brief's size ("3-4 features" → 4 incl. Overview), Settings pinned below.
      const asked = requestedPages(description);
      const slots = Math.max(2, Math.min(6, asked ? asked - 1 : plan.minimal ? 3 : 4));
      const entities = entitiesFor(description, slots);
      // One authentic system visual for the overview (graph or chart picked from this system's library), when allowed.
      const vis = plan.sections.find((x) => x.label === "Connections" || x.label === "Trend")?.picks[0];
      let visual: { name: string; importPath: string; label: string } | undefined;
      const files: { path: string; content: string }[] = [
        { path: "components/ingot/shell/kit.tsx", content: kit.files["kit.tsx"] },
        { path: "components/ingot/shell/icons.tsx", content: kit.files["icons.tsx"] },
        { path: "components/ingot/shell/shell.css", content: kit.files["shell.css"] },
        { path: "components/ingot/shell/theme.css", content: theme.css },
      ];
      if (vis && (libTier(vis) === "free" || paid)) {
        const code = await libCode(env, vis);
        if (code) {
          files.push({ path: libTarget(vis), content: code });
          visual = { name: pascal(vis.name), importPath: "@/" + libTarget(vis).replace(/\.tsx$/, ""), label: plan.sections.find((x) => x.picks[0] === vis)?.label === "Connections" ? "How everything connects" : "Trend" };
        }
      }
      const page = dashboardPage({ name, brief: description, systemName: sys.name, theme, entities, minimal: plan.minimal, smallTable: plan.smallTable, visual });
      const slug = name.toLowerCase().replace(/\W+/g, "-").replace(/^-|-$/g, "") || "dashboard";
      return json({
        system: { slug: sys.slug, name: sys.name, why: plan.why, alternatives: plan.alternatives, ruledOut: plan.excluded },
        app: {
          sidebar: ["Overview", ...entities.map((e) => e.label), "Settings (pinned)"],
          overview: [(plan.minimal ? 3 : 4) + " KPI cards", visual ? sys.name + " " + vis!.name : "Top " + entities[0].label.toLowerCase(), entities[1]?.label ?? entities[0].label, "small activity table (5 rows)"],
          shell: theme.layout + (theme.railOnly ? " + icon rail only" : theme.rail ? " + icon rail" : "") + (theme.dark ? ", dark" : ""),
        },
        page: { path: "app/" + slug + "/page.tsx", content: page },
        files,
        fonts: "Load these fonts once in the root layout: <link rel=\"stylesheet\" href=\"https://fonts.googleapis.com/css2?family=" + theme.fontLink + "&display=swap\" /> (or next/font).",
        moreFromTheSystem: plan.sections.flatMap((x) => x.picks).filter((l) => l !== vis).slice(0, 6).map((l) => ({ slug: l.slug, name: l.name, tier: libTier(l) })),
        templates: plan.templates.map((l) => ({ slug: l.slug, name: l.name })),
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
    "get_chart",
    { description: "Pick the right Ingot chart for a question and return its code plus how to pass data.", inputSchema: { question: z.string().describe("what the reader should learn, e.g. 'monthly revenue', 'share of traffic sources'"), series: z.number().int().min(1).max(3).default(1) } },
    guard("get_chart", async ({ question, series }: { question: string; series: number }) => {
      const q = question.toLowerCase();
      const slug = /share|split|source|breakdown|composition of one/.test(q) ? "donut" : /capacity|quota|progress|limit/.test(q) ? "pill-meter" : /rank|top|country|countries/.test(q) ? "ranked-list" : /method|percent of total|share of total/.test(q) ? "hatch-track-list" : series > 1 || /new vs|stack|parts/.test(q) ? "stacked-blocks" : /trend|daily|weekly|over time|users|line/.test(q) ? "line-highlight" : "capsule-bars";
      const it = getItem(slug)!;
      return json({ chart: slug, why: it.description, props: it.code[it.files[0]].match(/export interface \w+Props[\s\S]*?\n}/)?.[0] ?? null, files: resolveFiles(slug).map((f) => ({ path: target(f.path), content: f.content })) });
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
    { description: "Check UI code for off-system patterns: hard-coded colours, arbitrary values, decorative dots, plain chart libraries.", inputSchema: { code: z.string(), path: z.string().optional() } },
    guard("audit_ui", async ({ code, path }: { code: string; path?: string }) => {
      const findings: string[] = [];
      const lines = code.split("\n");
      lines.forEach((l, i) => {
        const at = (path ?? "file") + ":" + (i + 1);
        if (/#[0-9a-fA-F]{3,8}\b/.test(l) && !/--fu-/.test(l)) findings.push(at + " hard-coded colour → use a --fu-* token utility");
        if (/\b(bg|text|border)-(red|blue|green|gray|slate|zinc|neutral|purple|indigo)-\d{2,3}\b/.test(l)) findings.push(at + " Tailwind palette colour → use bg-fu-* / text-fu-* tokens");
        if (/list-disc|•|·\s/.test(l)) findings.push(at + " decorative dot / bullet → remove or use a meaningful icon");
        if (/from ["'](recharts|chart\.js|react-chartjs-2)["']/.test(l)) findings.push(at + " generic chart library → use a Ingot chart (get_chart)");
        if (/rounded-(sm|md|lg|xl|2xl)\b/.test(l) && !/rounded-fu-/.test(l)) findings.push(at + " raw radius → use rounded-fu-sm/md/lg/xl");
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

  return server;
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
    const server = buildServer(env, user);
    const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
    await server.connect(transport);
    const res = await transport.handleRequest(req);
    const headers = new Headers(res.headers);
    Object.entries(CORS).forEach(([k, v]) => headers.set(k, v));
    return new Response(res.body, { status: res.status, headers });
  },
};
