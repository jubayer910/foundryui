// Rewrites out/<sys>/<slug>.tsx from the saved Figma trees with the current converter, without re-rendering QA.
// Use after a converter change that cannot alter the look at rest (e.g. interaction roles).
//   node regen.mjs [systems=all] [category filter regex]
// Pictures point at their hosted copies (public/library-img), exactly as publish-images.mjs writes them.
// --dark: the same from data-dark/<sys> (Dark-mode trees) into out-dark/<sys>/<slug>.dark.tsx.
// --clean: shadcn-style code (clean/clean.mjs: Tailwind classes, --fu-* tokens, typed data prop) into
//   out-clean/<sys>/<slug>.tsx plus out-clean/<sys>/tokens.css. Writes next to the shipped code, never over it;
//   a file ships only after clean/gate.mjs passes it (docs/CODEGEN-QUALITY.md). DATA_ROOT overrides the data dir.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { mkdirSync } from "node:fs";
import { toTSX, setAbsStroke, setImageUrl, assignRoles } from "./convert.mjs";
import { toCleanTSX } from "./clean/clean.mjs";
import { systemPalette } from "./clean/palette.mjs";

const HERE = new URL("./", import.meta.url).pathname;
const WEB = new URL("../../../apps/web/", import.meta.url).pathname;
const SITE = "https://ingotui.com";
const ALL = ["loopo", "auton", "mailpulse", "axon", "veriq", "vantage", "montra", "spendix", "abotix", "vigil", "hue", "nuvio"];
const DARK = process.argv.includes("--dark");
const CLEAN = process.argv.includes("--clean");
const ARGV = process.argv.filter((a) => !a.startsWith("--"));
const DATA = DARK ? "data-dark/" : "data/", OUTD = CLEAN ? "out-clean/" : DARK ? "out-dark/" : "out/", EXT = DARK ? ".dark.tsx" : ".tsx";
const DATA_ROOT = process.env.DATA_ROOT ? process.env.DATA_ROOT.replace(/\/?$/, "/") : HERE + DATA;
const FONTS = Object.fromEntries([...readFileSync(WEB + "registry/catalog.ts", "utf8").matchAll(/slug: "(\w+)", name: "[^"]+", status: "[^"]+", tier: "\w+", tagline: "[^"]*", description: "[^"]*", accent: "[^"]*", font: "([^"]+)"/g)].map((m) => [m[1], m[2].split(" + ")[0]]));
const systems = ARGV[2] && ARGV[2] !== "all" ? ARGV[2].split(",") : ALL;
const cat = ARGV[3] ? new RegExp(ARGV[3], "i") : null;
const ABS = new Set(JSON.parse(readFileSync((process.env.DATA_ROOT ? process.env.DATA_ROOT.replace(/\/?$/, "/") : HERE + "data/") + "abs-stroke.json", "utf8")));
const items = JSON.parse(readFileSync(WEB + "lib/figma-items.json", "utf8"));
const showcase = JSON.parse(readFileSync(HERE + "showcase.json", "utf8"));
const hosted = new Map(readdirSync(WEB + "public/library-img").map((f) => [f.split(".")[0], f]));
setImageUrl((h) => (hosted.has(h) ? `'${SITE}/library-img/${hosted.get(h)}'` : null));

let written = 0, interactive = 0;
const byRole = {};
for (const sys of systems) {
  const qa = JSON.parse(readFileSync(DATA_ROOT + `${sys}/qa.json`, "utf8"));
  let palette = null;
  if (CLEAN) {
    palette = systemPalette(sys, DATA_ROOT + sys, WEB + "../mcp/shell-kit/themes.json", { merge: 0.01 });
    mkdirSync(HERE + OUTD + sys, { recursive: true });
    writeFileSync(HERE + OUTD + `${sys}/tokens.css`, palette.css);
  }
  for (const r of qa) {
    if (r.score === undefined) continue;
    const m = items.find((i) => i.system === sys && i.id.replace(/[:;]/g, "-") === r.id) || showcase.find((i) => i.system === sys && i.id.replace(/[:;]/g, "-") === r.id);
    if (!m || (cat && !cat.test(m.category))) continue;
    const file = DATA_ROOT + `${sys}/${r.id}.json`;
    if (!existsSync(file)) continue;
    const tree = JSON.parse(readFileSync(file, "utf8"));
    setAbsStroke(ABS.has(sys + ":" + r.id));
    const code = CLEAN ? toCleanTSX(tree, m, { palette, font: FONTS[sys] || "Geist", merge: 0.01, compose: true, snap: false, dropTextMinWidth: false }).code : toTSX(tree, {}, m);
    if (code.includes("function fuInteract(")) {
      interactive++;
      for (const x of code.matchAll(/data-fu="(\w+)"/g)) byRole[x[1]] = (byRole[x[1]] || 0) + 1;
    }
    writeFileSync(HERE + OUTD + `${sys}/${r.slug}` + EXT, code);
    written++;
  }
}
console.log(JSON.stringify({ written, interactive, byRole }));
