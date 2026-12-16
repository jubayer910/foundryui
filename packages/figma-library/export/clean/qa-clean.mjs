// Prototype QA for the clean printer: for each picked component, render the CURRENT generated code (convert.mjs toTSX)
// and the CLEAN code (clean.mjs) through React + Tailwind v4 in headless Chrome, and score both against the Figma PNG
// with the same metrics as qa.mjs (score = soft perceptual, strict = 1x pixelmatch over ink, layout = 1/3-size match).
//   SBX=<deps dir> DATA_ROOT=<…/export/data> node clean/qa-clean.mjs <picks.json> <out dir>
// picks.json: [{ sys, id, slug, name }]. Writes <out>/<slug>/{figma,before,after,diff-after}.png, before.tsx, after.tsx,
// and <out>/results.json.
import { readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { basename, join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { toTSX, setAbsStroke, setImageUrl } from "../convert.mjs";
import { toCleanTSX } from "./clean.mjs";
import { systemPalette } from "./palette.mjs";
import { align, expectedBleed, ssim, setPad } from "./qa-score.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const SBX = process.env.SBX;
const MAIN = process.env.MAIN || join(process.env.HOME, "Documents/FoundryUI");
const DATA_ROOT = process.env.DATA_ROOT || join(MAIN, "packages/figma-library/export/data");
const [picksFile, OUT] = process.argv.slice(2);
const req = createRequire(join(SBX, "package.json"));
const puppeteer = req("puppeteer-core");
const { PNG } = req("pngjs");
const pixelmatch = req("pixelmatch").default || req("pixelmatch");
const sharp = req("sharp");
const { build: esbuild } = req("esbuild");
const OPTS = { merge: Number(process.env.MERGE ?? 0.01), compose: process.env.COMPOSE !== "0", snap: process.env.SNAP === "1", dropTextMinWidth: process.env.DROP_MINW === "1" };

const picks = JSON.parse(readFileSync(picksFile, "utf8"));
const items = JSON.parse(readFileSync(join(MAIN, "apps/web/lib/figma-items.json"), "utf8"));
const SYSTEMS = Object.fromEntries([...readFileSync(join(HERE, "../../../../apps/web/registry/catalog.ts"), "utf8").matchAll(/slug: "(\w+)", name: "[^"]+", status: "[^"]+", tier: "\w+", tagline: "[^"]*", description: "[^"]*", accent: "[^"]*", font: "([^"]+)"/g)].map((m) => [m[1], m[2].split(" + ")[0]]));
const ABS = new Set(JSON.parse(readFileSync(join(DATA_ROOT, "abs-stroke.json"), "utf8")));
const FONTS = { Geist: "Geist:wght@300..800", "Geist Mono": "Geist+Mono:wght@400..600", Inter: "Inter:wght@300..800", "Inter Display": "Inter:wght@300..800", "DM Sans": "DM+Sans:wght@300..800", Manrope: "Manrope:wght@300..800", "JetBrains Mono": "JetBrains+Mono:wght@400..700" };
mkdirSync(OUT, { recursive: true });

// palettes + per-system token CSS
const palettes = {};
for (const sys of new Set(picks.map((p) => p.sys))) palettes[sys] = systemPalette(sys, join(DATA_ROOT, sys), join(MAIN, "apps/mcp/shell-kit/themes.json"), { merge: OPTS.merge });

// 1. generate both versions
const WORK = join(OUT, "_build");
mkdirSync(WORK, { recursive: true });
const jobs = [];
for (const p of picks) {
  const dir = join(DATA_ROOT, p.sys);
  setImageUrl((h) => { const f = join(dir, "img", h + ".bin"); return existsSync(f) ? "'data:image/png;base64," + readFileSync(f).toString("base64") + "'" : null; });
  const tree = JSON.parse(readFileSync(join(dir, p.id + ".json"), "utf8"));
  const meta = items.find((i) => i.system === p.sys && i.id.replace(/[:;]/g, "-") === p.id) || { ...p, system: p.sys, category: "" };
  setAbsStroke(ABS.has(p.sys + ":" + p.id));
  // "before" = the file users copy today (library-finalize output: icons inlined); falls back to a fresh toTSX
  const shipped = join(MAIN, "apps/web/public/library-code", p.sys, p.slug + ".txt");
  const before = existsSync(shipped) ? readFileSync(shipped, "utf8") : toTSX(tree, {}, meta);
  const { code: after, stats } = toCleanTSX(tree, meta, { ...OPTS, palette: palettes[p.sys], font: SYSTEMS[p.sys] || "Geist" });
  const d = join(OUT, p.slug);
  mkdirSync(d, { recursive: true });
  writeFileSync(join(d, "before.tsx"), before);
  writeFileSync(join(d, "after.tsx"), after);
  copyFileSync(join(dir, p.id + ".png"), join(d, "figma.png"));
  const fonts = [...new Set((JSON.stringify(tree).match(/"ff":"[^"]+"/g) || []).map((s) => s.slice(6, -1)))];
  jobs.push({ ...p, tree, meta, before, after, stats, fonts, d, exportName: (after.match(/export function (\w+)/) || [])[1] });
}

// 2. one bundle + one stylesheet for everything
writeFileSync(join(WORK, "entry.tsx"), `import { createRoot } from "react-dom/client";
${jobs.map((j, i) => `import { ${j.exportName} as A${i} } from ${JSON.stringify(join(j.d, "after.tsx"))};\nimport * as B${i} from ${JSON.stringify(join(j.d, "before.tsx"))};`).join("\n")}
const A = [${jobs.map((_, i) => "A" + i).join(", ")}];
const B = [${jobs.map((_, i) => `Object.values(B${i}).find((x) => typeof x === "function")`).join(", ")}];
const [, which, n] = location.hash.match(/#(a|b)(\\d+)/) || [];
const C = (which === "a" ? A : B)[Number(n)];
createRoot(document.getElementById("c")).render(<C />);`);
await esbuild({
  entryPoints: [join(WORK, "entry.tsx")], bundle: true, outfile: join(WORK, "app.js"), format: "iife", jsx: "automatic", logLevel: "error",
  nodePaths: [join(SBX, "node_modules")], define: { "process.env.NODE_ENV": '"production"' },
  alias: {
    react: join(SBX, "node_modules/react"), "react-dom": join(SBX, "node_modules/react-dom"),
    "@/lib/utils": join(HERE, "../../../../apps/web/registry/lib/utils.ts"),
    "@/components/ui/button": join(HERE, "../../../../apps/web/registry/ui/button.tsx"),
    "@/components/ui/badge": join(HERE, "../../../../apps/web/registry/ui/badge.tsx"),
    "@radix-ui/react-slot": join(SBX, "node_modules/@radix-ui/react-slot"),
    "class-variance-authority": join(SBX, "node_modules/class-variance-authority"),
    "ingotui-icons/react": process.env.ICONS || join(MAIN, "packages/icons/react"),
  },
});
const sysCss = Object.entries(palettes).map(([sys, p]) => p.css.replace(`[data-system="${sys}"], :root`, `[data-system="${sys}"]`) + `[data-system="${sys}"] { --fu-font: "${SYSTEMS[sys] || "Geist"}", ui-sans-serif, system-ui, sans-serif; }\n`).join("\n");
for (const [sys, p] of Object.entries(palettes)) writeFileSync(join(OUT, `tokens-${sys}.css`), p.css);
writeFileSync(join(SBX, "clean-in-" + basename(OUT) + ".css"), `@import "tailwindcss";\n@import "${join(HERE, "../../../../apps/web/registry/tokens/theme.css")}";\n@import "${join(HERE, "../../../../apps/web/registry/tokens/loopo.css")}";\n@import "${join(HERE, "../../../../apps/web/registry/tokens/shadcn.css")}";\n${sysCss}\n@source "${OUT}";\n@source "${join(HERE, "../../../../apps/web/registry/ui")}";\nbody { -webkit-font-smoothing: antialiased; }\n`);
execFileSync(join(SBX, "node_modules/.bin/tailwindcss"), ["-i", join(SBX, "clean-in-" + basename(OUT) + ".css"), "-o", join(WORK, "app.css")], { cwd: SBX, stdio: "pipe" });

// 3. render + score
// Chrome can crash on long runs ("Target closed"): relaunch it and retry the component.
let browser, page;
const errors = [];
const launch = async () => {
  try { await Promise.race([browser?.close(), new Promise((r) => setTimeout(r, 5000))]); } catch {}
  try { browser?.process()?.kill("SIGKILL"); } catch {}
  for (let t = 0; ; t++) try {
    browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, timeout: 90000, protocolTimeout: 120000, args: ["--font-render-hinting=none", "--allow-file-access-from-files"] });
    page = await browser.newPage();
    page.setDefaultNavigationTimeout(90000);
    page.on("pageerror", (e) => errors.push(e.message));
    return;
  } catch (e) { if (t >= 4) throw e; console.log(`Chrome did not start (${e.message}); retrying`); await new Promise((r) => setTimeout(r, 10000)); }
};
await launch();
const soft = async (png, div, blur) => {
  const { data, info } = await sharp(PNG.sync.write(png)).resize(Math.max(1, Math.round(png.width / div)), Math.max(1, Math.round(png.height / div))).blur(blur).removeAlpha().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, w: info.width, h: info.height };
};
const isInk = (d, i) => d[i] + d[i + 1] + d[i + 2] < 750;
async function score(ref, shot, diffOut) {
  const diff = new PNG({ width: ref.width, height: ref.height });
  const bad = pixelmatch(ref.data, shot.data, diff.data, ref.width, ref.height, { threshold: 0.2, includeAA: false });
  let ink = 0; for (let i = 0; i < ref.data.length; i += 4) if (isInk(ref.data, i) || isInk(shot.data, i)) ink++;
  const A = await soft(ref, 2, 0.8), B = await soft(shot, 2, 0.8);
  const badSoft = pixelmatch(A.data, B.data, null, A.w, A.h, { threshold: 0.12, includeAA: false });
  let inkSoft = 0; for (let i = 0; i < A.data.length; i += 4) if (isInk(A.data, i) || isInk(B.data, i)) inkSoft++;
  const A3 = await soft(ref, 3, 0.6), B3 = await soft(shot, 3, 0.6);
  const bad3 = pixelmatch(A3.data, B3.data, null, A3.w, A3.h, { threshold: 0.1, includeAA: false });
  let ink3 = 0; for (let i = 0; i < A3.data.length; i += 4) if (isInk(A3.data, i) || isInk(B3.data, i)) ink3++;
  if (diffOut) writeFileSync(diffOut, PNG.sync.write(diff));
  const r = (x) => Math.round(x * 1000) / 10;
  return { score: r(1 - badSoft / Math.max(inkSoft, 1)), strict: r(1 - bad / Math.max(ink, 1)), layout: r(1 - bad3 / Math.max(ink3, 1)), ssim: ssim(ref, shot), ...tiles(ref, shot, diff) };
}

/** Small-region checks the whole-image scores average away (a 1,000px table hides a wrong-colour badge):
 *  tile = worst 24px tile's pixel match over its ink; tileColor = largest shift of a tile's mean ink colour (RGB distance). */
export function tiles(ref, shot, diff, T = 24) {
  let worst = 1, worstColor = 0, at = null, atColor = null;
  for (let ty = 0; ty < ref.height; ty += T) for (let tx = 0; tx < ref.width; tx += T) {
    let ink = 0, bad = 0; const m = [0, 0, 0, 0, 0, 0];
    for (let y = ty; y < Math.min(ty + T, ref.height); y++) for (let x = tx; x < Math.min(tx + T, ref.width); x++) {
      const i = (y * ref.width + x) * 4;
      // over white: transparent corners of the Figma PNG must not read as black ink
      const ov = (d, c) => (d[i + c] * d[i + 3] + 255 * (255 - d[i + 3])) / 255;
      const a = [ov(ref.data, 0), ov(ref.data, 1), ov(ref.data, 2)], b = [ov(shot.data, 0), ov(shot.data, 1), ov(shot.data, 2)];
      if (!(a[0] + a[1] + a[2] < 750 || b[0] + b[1] + b[2] < 750)) continue;
      ink++;
      if (diff.data[i] === 255 && diff.data[i + 1] === 0 && diff.data[i + 2] === 0) bad++;
      for (let c = 0; c < 3; c++) { m[c] += a[c]; m[c + 3] += b[c]; }
    }
    if (ink < 40) continue;
    const match = 1 - bad / ink;
    if (match < worst) { worst = match; at = [tx, ty]; }
    const dist = Math.hypot(m[0] - m[3], m[1] - m[4], m[2] - m[5]) / ink;
    if (dist > worstColor) { worstColor = dist; atColor = [tx, ty]; }
  }
  return { tile: Math.round(worst * 1000) / 10, tileAt: at, tileColor: Math.round(worstColor * 10) / 10, tileColorAt: atColor };
}
// resume: components already scored in <out>/partial.json are kept, not rendered again
const PARTIAL = join(OUT, "partial.json");
const results = existsSync(PARTIAL) ? JSON.parse(readFileSync(PARTIAL, "utf8")) : [];
const done = new Set(results.map((r) => r.slug));
for (const [i, j] of jobs.entries()) for (let attempt = 0; !done.has(j.slug); attempt++) try {
  const bl = expectedBleed(j.tree);
  const PAD = Math.max(bl[0], bl[1]) + Number(process.env.PADX || 40); // room for children that stick out past the root (a dragged row), not only its shadow
  setPad(PAD, [PAD - bl[0], PAD - bl[1]]);
  const ref = PNG.sync.read(readFileSync(join(j.d, "figma.png")));
  let clear = false;
  for (let k = 3; k < ref.data.length; k += 4) if (ref.data[k] < 250) { clear = true; break; }
  for (let k = 0; k < ref.data.length; k += 4) { const a = ref.data[k + 3] / 255; for (let c = 0; c < 3; c++) ref.data[k + c] = Math.round(ref.data[k + c] * a + 255 * (1 - a)); ref.data[k + 3] = 255; }
  const links = j.fonts.filter((f) => FONTS[f]).map((f) => `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${FONTS[f]}&display=block">`).join("");
  writeFileSync(join(WORK, `p${i}.html`), `<!doctype html><html><head><meta charset="utf-8">${links}<link rel="stylesheet" href="app.css"><style>html,body{margin:0;background:${clear ? "transparent" : "#fff"}}#root{display:inline-block}</style></head><body><div id="root" data-system="${j.sys}" style="padding:${PAD}px"><div id="c" style="display:inline-block"></div></div><script src="app.js"></script></body></html>`);
  const res = { sys: j.sys, slug: j.slug, name: j.name, size: [ref.width, ref.height], stats: j.stats, lines: { before: j.before.split("\n").length, after: j.after.split("\n").length }, bytes: { before: j.before.length, after: j.after.length } };
  const shots = {};
  for (const w of ["b", "a"]) {
    await page.setViewport({ width: Math.max(ref.width + 2 * PAD, 50), height: Math.max(ref.height + 2 * PAD, 50), deviceScaleFactor: 1 });
    await page.goto("about:blank");
    await page.goto("file://" + join(WORK, `p${i}.html#${w}${i}`), { waitUntil: "networkidle0" });
    // a page shot before its web font arrived scores a fallback serif: wait up to 25s, else retry the component
    const fontsOk = await page.evaluate(async (fams) => { const t0 = Date.now(); while (Date.now() - t0 < 25000) { await document.fonts.ready; if (fams.every((f) => [...document.fonts].some((ff) => ff.family.replace(/["']/g, "") === f && ff.status === "loaded") && document.fonts.check(`16px "${f}"`))) return true; await new Promise((r) => setTimeout(r, 150)); } return false; }, j.fonts.filter((f) => FONTS[f]));
    if (!fontsOk) throw new Error("web font did not load");
    await new Promise((r) => setTimeout(r, 150));
    const big = PNG.sync.read(await page.screenshot({ clip: { x: 0, y: 0, width: ref.width + 2 * PAD, height: ref.height + 2 * PAD }, omitBackground: clear }));
    if (clear) for (let k = 0; k < big.data.length; k += 4) { const a = big.data[k + 3] / 255; for (let c = 0; c < 3; c++) big.data[k + c] = Math.round(big.data[k + c] * a + 255 * (1 - a)); big.data[k + 3] = 255; }
    const [ox, oy] = align(ref, big);
    const shot = new PNG({ width: ref.width, height: ref.height });
    PNG.bitblt(big, shot, ox, oy, ref.width, ref.height, 0, 0);
    shots[w] = shot;
    writeFileSync(join(j.d, w === "a" ? "after.png" : "before.png"), PNG.sync.write(shot));
    res[w === "a" ? "after" : "before"] = await score(ref, shot, w === "a" ? join(j.d, "diff-after.png") : null);
    const box = await page.$eval("#c", (e) => { const r = e.getBoundingClientRect(); return [Math.round(r.width * 100) / 100, Math.round(r.height * 100) / 100]; });
    res[w === "a" ? "afterBox" : "beforeBox"] = box;
  }
  // how far the clean code moved from the current code (render vs render)
  const dd = new PNG({ width: ref.width, height: ref.height });
  const moved = pixelmatch(shots.b.data, shots.a.data, dd.data, ref.width, ref.height, { threshold: 0.1, includeAA: false });
  writeFileSync(join(j.d, "diff-vs-before.png"), PNG.sync.write(dd));
  res.changedPx = moved; res.changedPct = Math.round((moved / (ref.width * ref.height)) * 10000) / 100;
  results.push(res);
  if (results.length % 20 === 0) writeFileSync(PARTIAL, JSON.stringify(results));
  console.log(`${j.sys}/${j.name}: before ${res.before.score}/${res.before.strict}/${res.before.layout} tile ${res.before.tile}/${res.before.tileColor}  after ${res.after.score}/${res.after.strict}/${res.after.layout} tile ${res.after.tile}/${res.after.tileColor}  changed ${res.changedPct}%  lines ${res.lines.before}→${res.lines.after}`);
  break;
} catch (e) {
  if (attempt >= 2) { console.log(`${j.sys}/${j.name}: SKIPPED after 3 render errors: ${e.message}`); break; }
  console.log(`${j.sys}/${j.name}: render error, relaunching Chrome: ${e.message}`);
  await launch();
}
await browser.close();
if (errors.length) console.log("page errors:", [...new Set(errors)].slice(0, 5).join(" | "));
writeFileSync(join(OUT, "results.json"), JSON.stringify({ opts: OPTS, palettes: Object.fromEntries(Object.entries(palettes).map(([s, p]) => [s, { colours: p.colours, tokens: p.tokens.size, coverage: p.coverage }])), results }, null, 1));
