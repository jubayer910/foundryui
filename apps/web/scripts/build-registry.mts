/**
 * Builds every distributable from registry/catalog.ts:
 *  - lib/catalog.generated.json      (site + API: metadata + source code)
 *  - public/r/index.json, public/r/<slug>.json  (shadcn-compatible registry, FREE items only)
 *  - ../mcp/src/catalog.generated.json (MCP server)
 * Run: node scripts/build-registry.mts   (SITE_URL=https://… to set registry dependency URLs)
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { CATALOG, CATEGORIES, SYSTEMS } from "../registry/catalog.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = (process.env.SITE_URL ?? "https://ingotui.com").replace(/\/$/, "");

const items = CATALOG.map((it) => ({
  ...it,
  dependencies: it.dependencies ?? [],
  registryDependencies: it.registryDependencies ?? [],
  code: Object.fromEntries(it.files.map((f) => [f, readFileSync(join(root, "registry", f), "utf8")])),
}));

const generated = { generatedAt: new Date().toISOString(), site: SITE, systems: SYSTEMS, categories: CATEGORIES, items };
writeFileSync(join(root, "lib/catalog.generated.json"), JSON.stringify(generated));

const mcpDir = join(root, "../mcp/src");
if (existsSync(mcpDir)) writeFileSync(join(mcpDir, "catalog.generated.json"), JSON.stringify(generated));

// Token CSS → the registry `cssVars` field, so `shadcn add` writes the variables into the user's globals.css
// (light → :root, dark → .dark, theme → @theme inline) instead of dropping files nobody imports.
function cssVarsOf(sources: string[]) {
  const out: { theme: Record<string, string>; light: Record<string, string>; dark: Record<string, string> } = { theme: {}, light: {}, dark: {} };
  for (const src of sources) {
    const css = src.replace(/\/\*[\s\S]*?\*\//g, "");
    for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const sel = m[1].trim();
      const bucket = sel.startsWith("@theme") ? out.theme : /dark/.test(sel) ? out.dark : out.light;
      for (const d of m[2].matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)) bucket[d[1]] = d[2].trim().replace(/\s+/g, " ");
    }
  }
  return out;
}

const outDir = join(root, "public/r");
mkdirSync(outDir, { recursive: true });
const index = [];
for (const it of items) {
  if (it.tier !== "free") continue;
  const files = it.files.map((f) => {
    const css = f.endsWith(".css");
    // shadcn layout: ui/<name>.tsx → components/ui/<name>.tsx, lib/utils.ts → lib/utils.ts (the CLI maps both to the
    // user's aliases); older components still install to components/ingot/
    if (f.startsWith("ui/")) return { path: "registry/ingot/" + f, type: "registry:ui", content: it.code[f] };
    if (f.startsWith("lib/")) return { path: "registry/ingot/" + f, type: "registry:lib", content: it.code[f] };
    return {
      path: "registry/ingot/" + f,
      type: css ? "registry:file" : "registry:component",
      target: css ? "styles/ingot/" + basename(f) : "components/ingot/" + basename(f),
      content: it.code[f],
    };
  });
  const entry = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: it.slug,
    type: it.slug === "tokens" ? "registry:style" : it.files.every((f) => f.startsWith("ui/")) ? "registry:ui" : it.files.every((f) => f.startsWith("lib/")) ? "registry:lib" : "registry:component",
    title: it.name,
    description: it.description,
    dependencies: it.dependencies,
    registryDependencies: it.registryDependencies.map((d) => SITE + "/r/" + d + ".json"),
    files,
    ...(it.slug === "tokens" ? { cssVars: cssVarsOf(it.files.filter((f) => f.endsWith(".css")).map((f) => it.code[f])) } : {}),
    meta: { system: "loopo", category: it.category, tier: it.tier },
  };
  writeFileSync(join(outDir, it.slug + ".json"), JSON.stringify(entry, null, 2));
  index.push({ name: it.slug, type: entry.type, title: it.name, description: it.description, category: it.category });
}
writeFileSync(
  join(outDir, "index.json"),
  JSON.stringify({ $schema: "https://ui.shadcn.com/schema/registry.json", name: "ingot-ui", homepage: SITE, items: index }, null, 2),
);
console.log("registry: " + items.length + " items, " + index.length + " public registry files → " + SITE);
