import { SITE_URL, getItem, getSystem, items, resolveFiles } from "./catalog";
import { catArticle, catWord, figmaQA, getFigmaItem, isFreeTemplate } from "./library";
import demos from "./v0-demos.generated.json";

/**
 * "Open in v0": v0 fetches a shadcn registry item from /r/v0/<slug>.json and starts a chat with it.
 * Free components only. v0 fetches the URL with no account, and the files end up in a v0 chat that can be shared
 * or forked, so a Pro item would leak its source. Pro members still have Copy code, the CLI and the MCP.
 */
export function v0Kind(slug: string): "hand" | "generated" | null {
  const it = getItem(slug);
  if (it) return it.tier === "free" ? "hand" : null;
  const f = getFigmaItem(slug);
  if (!f || !figmaQA(slug)) return null;
  return getSystem(f.system)?.tier === "free" || isFreeTemplate(slug) ? "generated" : null;
}

export const v0RegistryUrl = (slug: string, site = SITE_URL) => site.replace(/\/$/, "") + "/r/v0/" + slug + ".json";
export const v0OpenUrl = (slug: string, site = SITE_URL) => "https://v0.dev/chat/api/open?url=" + encodeURIComponent(v0RegistryUrl(slug, site));

const decls = (css: string) => Object.fromEntries([...css.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));

/** The Loopo --fu-* tokens and the Tailwind v4 theme bridge, as shadcn cssVars (theme → @theme inline, light → :root). */
function tokenVars() {
  const t = getItem("tokens");
  if (!t) return undefined;
  const css = (name: string) => Object.entries(t.code).find(([p]) => p.endsWith(name))?.[1] ?? "";
  return { theme: decls(css("theme.css")), light: decls(css("loopo.css")) };
}

const base = (slug: string, title: string, description: string) => ({
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: slug,
  type: "registry:block",
  title,
  description,
  author: "Ingot UI <" + SITE_URL + ">",
  docs: "From Ingot UI: " + SITE_URL + "/components/" + slug,
});

/** Registry item for a hand-built Loopo component: its files and every file it uses, the tokens, and a demo page. */
export function handBuiltItem(slug: string) {
  const it = getItem(slug)!;
  const page = (demos as Record<string, string>)[slug];
  // The demo may use other components too (a dropdown menu needs a Button to open it): ship those as well.
  const seen = new Set<string>();
  const used = [...(page ?? "").matchAll(/@\/components\/ingot\/([\w-]+)"/g)].map((m) => m[1]);
  const owners = used.map((name) => items.find((i) => i.files.some((f) => f.split("/").pop()!.replace(/\.tsx?$/, "") === name))?.slug).filter((s): s is string => !!s);
  const files = [slug, ...owners].flatMap((s) => resolveFiles(s, seen)).filter((f) => !f.path.endsWith(".css"));
  const deps = [...new Set(files.flatMap((f) => getItem(f.slug)?.dependencies ?? []))];
  return {
    ...base(slug, it.name, it.description),
    dependencies: deps,
    cssVars: tokenVars(),
    // Menus and dialogs render in a portal on <body>, outside the demo page: give body the system font too.
    css: { "@layer base": { body: { "font-family": "var(--fu-font)", color: "var(--fu-ink)" } } },
    files: [
      ...files.map((f) => ({ path: "components/ingot/" + f.path.split("/").pop(), type: "registry:component", target: "components/ingot/" + f.path.split("/").pop(), content: f.content })),
      ...(page ? [{ path: "app/page.tsx", type: "registry:page", target: "app/page.tsx", content: page }] : []),
    ],
    meta: { system: "loopo", tier: "free" },
  };
}

/** Registry item for a component generated from a system's Figma (one self-contained file) plus a page that shows it. */
export function generatedItem(slug: string, code: string) {
  const f = getFigmaItem(slug)!;
  const sys = getSystem(f.system);
  const fn = code.match(/export (?:default )?function (\w+)/)?.[1] ?? "Component";
  const file = "components/ingot/" + f.system + "/" + fn + ".tsx";
  const bg = f.system === "vantage" ? "#1a1a1a" : "#f5f5f5";
  const page = [
    '"use client";',
    "import { " + fn + ' } from "@/components/ingot/' + f.system + "/" + fn + '";',
    "",
    "export default function Page() {",
    "  return (",
    '    <main className="flex min-h-screen items-start justify-center overflow-auto p-8" style={{ background: "' + bg + '" }}>',
    "      <" + fn + " />",
    "    </main>",
    "  );",
    "}",
    "",
  ].join("\n");
  return {
    ...base(slug, f.name, f.name + ", " + catArticle(f.category) + " " + catWord(f.category) + " component from the " + (sys?.name ?? f.system) + " dashboard design system (React + Tailwind v4, checked against Figma)."),
    dependencies: [],
    files: [
      { path: file, type: "registry:component", target: file, content: code },
      { path: "app/page.tsx", type: "registry:page", target: "app/page.tsx", content: page },
    ],
    meta: { system: f.system, tier: "free" },
  };
}
