// Packs shell-kit/ (kit.tsx, icons.tsx, shell.css, themes.json) into src/shell-kit.generated.json for scaffold_screen.
import { readFileSync, writeFileSync } from "node:fs";
const dir = new URL("../shell-kit/", import.meta.url);
const read = (f) => readFileSync(new URL(f, dir), "utf8");
const t = JSON.parse(read("themes.json"));
const common = t._common;
const themes = {};
for (const [slug, v] of Object.entries(t)) {
  if (slug.startsWith("_")) continue;
  const vars = { ...common, ...v.vars };
  const css = "/* " + slug + " shell theme, measured from the " + slug + " templates (Ingot UI). */\n.ig-app {\n" + Object.entries(vars).map(([k, x]) => "  " + k + ": " + x + ";").join("\n") + "\n}\n";
  themes[slug] = { layout: v.layout, rail: !!v.rail, dark: !!v.dark, fontLink: v.fontLink, css };
}
// CSS ships without its comments and blank lines (the agent reads every character of it).
const css = read("shell.css").replace(/\/\*[\s\S]*?\*\//g, "").split("\n").map((l) => l.trimEnd()).filter(Boolean).join("\n");
const out = { files: { "kit.tsx": read("kit.tsx"), "icons.tsx": read("icons.tsx"), "shell.css": "/* Ingot UI shell kit: structure only; colours come from theme.css. */\n" + css + "\n" }, themes };
writeFileSync(new URL("../src/shell-kit.generated.json", import.meta.url), JSON.stringify(out));
console.log("shell kit:", Object.keys(themes).length, "themes,", Object.values(out.files).reduce((s, x) => s + x.length, 0), "chars");
