#!/usr/bin/env node
/**
 * Per-system token install for the Tailwind (shadcn-style) library code:
 * out-clean/<sys>/tokens.css → apps/web/public/r/<sys>-tokens.json (a shadcn registry:style item).
 *   npx shadcn@latest add https://ingotui.com/r/<sys>-tokens.json
 * adds the system's --fu-* colours, the Tailwind v4 utilities that read them (bg-fu-*, text-fu-*, font-fu)
 * and cn() (@/lib/utils), which every generated file imports.
 * Usage: node clean/tokens-registry.mjs   (after `regen.mjs all --clean`)
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "../out-clean");
const WEB = join(HERE, "../../../../apps/web");
const FONTS = Object.fromEntries([...readFileSync(join(WEB, "registry/catalog.ts"), "utf8").matchAll(/slug: "(\w+)", name: "([^"]+)", status: "[^"]+", tier: "(\w+)", tagline: "[^"]*", description: "[^"]*", accent: "[^"]*", font: "([^"]+)"/g)].map((m) => [m[1], { name: m[2], tier: m[3], font: m[4].split(" + ")[0] }]));

for (const sys of readdirSync(OUT)) {
  const f = join(OUT, sys, "tokens.css");
  if (!existsSync(f)) continue;
  const css = readFileSync(f, "utf8");
  const vars = (block) => Object.fromEntries([...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
  const root = css.slice(css.indexOf("{"), css.indexOf("}"));
  const theme = css.slice(css.indexOf("@theme"));
  const meta = FONTS[sys] ?? { name: sys, tier: "pro", font: "Geist" };
  const light = { "fu-font": `"${meta.font}", ui-sans-serif, system-ui, sans-serif`, ...vars(root) };
  const item = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: sys + "-tokens",
    type: "registry:style",
    title: meta.name + " tokens",
    description: `${meta.name} colours (--fu-*) and the Tailwind v4 utilities that read them (bg-fu-*, text-fu-*, font-fu), plus cn(). Install once before pasting ${meta.name} components in the Tailwind version.`,
    dependencies: [],
    registryDependencies: ["https://ingotui.com/r/utils.json"],
    cssVars: { theme: { "font-fu": "var(--fu-font)", ...Object.fromEntries(Object.entries(vars(theme)).map(([k, v]) => [k, v])) }, light },
    meta: { system: sys, category: "foundations", tier: meta.tier },
  };
  writeFileSync(join(WEB, "public/r", sys + "-tokens.json"), JSON.stringify(item, null, 2) + "\n");
  console.log(sys, Object.keys(light).length, "vars,", Object.keys(item.cssVars.theme).length, "utilities");
}
