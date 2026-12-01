#!/usr/bin/env node
/**
 * Builds the Vue versions (pilot list: registry-vue/catalog.json).
 *  1. Converts each generated library component in the list with jsx-to-vue.mjs:
 *     public/library-code/<sys>/<slug>.txt → <slug>.vue.txt (git-ignored like the React file;
 *     scripts/code-gate.mjs puts it behind its own token under the key "vue:<slug>").
 *  2. Publishes only what passed the side-by-side pixel check (registry-vue/qa.json, made by apps/vue-check):
 *     - lib/vue.generated.json        site: which slugs have Vue + the hand-ported registry source
 *     - ../mcp/src/vue.generated.json MCP: same data
 *     - public/r/vue/<slug>.json      CLI (npx ingotui add <slug> --vue), free registry items only
 * Run: node scripts/vue/build-vue.mjs   (then, in apps/vue-check: npm run dev + npm run check, then this again)
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { jsxToVue } from "./jsx-to-vue.mjs";

const WEB = join(dirname(fileURLToPath(import.meta.url)), "../..");
const SITE = (process.env.SITE_URL ?? "https://ingotui.com").replace(/\/$/, "");
const cat = JSON.parse(readFileSync(join(WEB, "registry-vue/catalog.json"), "utf8"));
const qaFile = join(WEB, "registry-vue/qa.json");
const qa = existsSync(qaFile) ? JSON.parse(readFileSync(qaFile, "utf8")) : {};
const react = JSON.parse(readFileSync(join(WEB, "lib/catalog.generated.json"), "utf8"));
const reactItem = (s) => react.items.find((i) => i.slug === s);

// 1. convert generated components
let converted = 0;
for (const slug of cat.generated) {
  const file = join(WEB, "public/library-code", slug.split("-")[0], slug + ".txt");
  if (!existsSync(file)) {
    console.warn("skip " + slug + ": no React code at " + file);
    continue;
  }
  writeFileSync(file.slice(0, -4) + ".vue.txt", jsxToVue(readFileSync(file, "utf8")).sfc);
  converted++;
}

// 2. publish what passed: an item passes when every check of it (closed + open) passed
const passed = (slug) => {
  const runs = Object.entries(qa).filter(([id]) => id === slug || id.startsWith(slug + "@"));
  return runs.length > 0 && runs.every(([, r]) => r.pass);
};
const DEMO_OF = { "chart-kit": "stacked-blocks" }; // chart-kit has no picture of its own
const target = (p) => (p.endsWith(".css") ? "styles/ingot/" : "components/ingot/") + basename(p);
const registry = {};
for (const [slug, v] of Object.entries(cat.registry)) {
  if (!v.same && !passed(DEMO_OF[slug] ?? slug)) continue;
  const it = reactItem(slug);
  if (!it) continue;
  const files = v.files.map((f) => ({ path: f, target: target(f), content: readFileSync(join(WEB, v.same ? "registry" : "registry-vue", f), "utf8") }));
  registry[slug] = { files, dependencies: v.dependencies ?? [], registryDependencies: it.registryDependencies ?? [], tier: it.tier };
}
const generated = cat.generated.filter(passed);
const data = { generatedAt: new Date().toISOString(), stack: "Vue 3.5 (<script setup>, TypeScript), Tailwind CSS v4, Reka UI for overlays and form controls", registry, generated };
writeFileSync(join(WEB, "lib/vue.generated.json"), JSON.stringify(data));
const mcp = join(WEB, "../mcp/src");
if (existsSync(mcp)) writeFileSync(join(mcp, "vue.generated.json"), JSON.stringify(data));

const out = join(WEB, "public/r/vue");
mkdirSync(out, { recursive: true });
for (const [slug, r] of Object.entries(registry)) {
  if (r.tier !== "free") continue;
  const it = reactItem(slug);
  writeFileSync(
    join(out, slug + ".json"),
    JSON.stringify({ name: slug, title: it.name, description: it.description, framework: "vue", dependencies: r.dependencies, registryDependencies: r.registryDependencies.map((d) => SITE + "/r/vue/" + d + ".json"), files: r.files.map(({ target, content }) => ({ target, content })) }, null, 2),
  );
}
console.log("vue: converted " + converted + " generated, published " + Object.keys(registry).length + " registry + " + generated.length + " generated (" + Object.keys(qa).length + " QA runs)");
