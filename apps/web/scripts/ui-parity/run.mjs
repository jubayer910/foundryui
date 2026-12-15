// Parity check for the shadcn-structured core components: renders old (registry/components) and new (registry/ui)
// side by side in headless Chrome with Tailwind v4, then pixel-diffs each pair.
//   SBX=<dir with deps: react, radix, base-ui, clsx, tailwind-merge, cva, tailwindcss, @tailwindcss/cli, esbuild,
//   puppeteer-core, pngjs, pixelmatch, tw-animate-css> node scripts/ui-parity/run.mjs <out dir> [cases file]
// A cases file exports CASES ({ id, old, next, open? }[]). A case with `open` is an overlay: the page renders it alone,
// clicks the element whose id is `open`, waits, and screenshots the `clip` region.
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, dirname, resolve, basename } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const REG = join(HERE, "../../registry");
const SBX = process.env.SBX;
const OUT = resolve(process.argv[2] || join(HERE, "out"));
const CASES_FILE = resolve(process.argv[3] || join(HERE, "cases.tsx"));
mkdirSync(OUT, { recursive: true });
const req = createRequire(join(SBX, "package.json"));
const puppeteer = req("puppeteer-core");
const { PNG } = req("pngjs");
const pixelmatch = req("pixelmatch").default || req("pixelmatch");

writeFileSync(join(OUT, "entry.tsx"), `
import { createRoot } from "react-dom/client";
import { CASES } from ${JSON.stringify(CASES_FILE)};
const mode = location.hash.slice(1);
const solo = CASES.find((c) => mode === c.id + "-old" || mode === c.id + "-new");
const App = () => solo ? (mode.endsWith("-old") ? solo.old : solo.next) : (
  <div className="flex flex-col gap-8 p-8">{CASES.filter((c) => !c.open).map((c) => (
    <div key={c.id} className="flex flex-col items-start gap-8">
      <div id={c.id + "-old"} className="inline-block bg-card p-4">{c.old}</div>
      <div id={c.id + "-new"} className="inline-block bg-card p-4">{c.next}</div>
    </div>))}
  </div>);
createRoot(document.getElementById("root")).render(<App />);`);
await build({
  entryPoints: [join(OUT, "entry.tsx")], bundle: true, outfile: join(OUT, "app.js"), format: "iife", jsx: "automatic",
  nodePaths: [join(SBX, "node_modules")], define: { "process.env.NODE_ENV": '"production"' },
  alias: { react: join(SBX, "node_modules/react"), "react-dom": join(SBX, "node_modules/react-dom"), "@base-ui/react": join(SBX, "node_modules/@base-ui/react"), "@/lib/utils": join(REG, "lib/utils.ts"), "@/components/ui": join(REG, "ui") }, logLevel: "error",
});
const IN_CSS = join(SBX, "in-" + basename(OUT) + ".css");
writeFileSync(IN_CSS, `@import "tailwindcss";
@import "tw-animate-css";
@import "${join(REG, "tokens/theme.css")}";
@import "${join(REG, "tokens/loopo.css")}";
@import "${join(REG, "tokens/shadcn.css")}";
@source "${REG}";
@source "${HERE}";
@source "${dirname(CASES_FILE)}";
body { font-family: var(--fu-font); background: var(--fu-page); -webkit-font-smoothing: antialiased; }`);
execFileSync(join(SBX, "node_modules/.bin/tailwindcss"), ["-i", IN_CSS, "-o", join(OUT, "app.css")], { cwd: SBX, stdio: "pipe" });
writeFileSync(join(OUT, "index.html"), `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@300..800&display=block"><link rel="stylesheet" href="app.css"></head><body><div id="root"></div><script src="app.js"></script></body></html>`);

const browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--allow-file-access-from-files", "--font-render-hinting=none"] });
const page = await browser.newPage();
await page.setViewport({ width: 1600, height: 900, deviceScaleFactor: 2 });
const diffPair = (a, b, name) => {
  const A = PNG.sync.read(a), B = PNG.sync.read(b);
  const w = Math.min(A.width, B.width), h = Math.min(A.height, B.height);
  const crop = (P) => { const o = new PNG({ width: w, height: h }); PNG.bitblt(P, o, 0, 0, w, h, 0, 0); return o; };
  const a2 = crop(A), b2 = crop(B), d = new PNG({ width: w, height: h });
  const bad = pixelmatch(a2.data, b2.data, d.data, w, h, { threshold: 0.1, includeAA: false });
  writeFileSync(join(OUT, name + ".diff.png"), PNG.sync.write(d));
  return { size: [A.width, A.height, B.width, B.height], diffPx: bad, match: Math.round((1 - bad / (w * h)) * 10000) / 100 };
};
const res = {};
await page.goto("file://" + join(OUT, "index.html"), { waitUntil: "networkidle0" });
await page.evaluate(() => document.fonts.ready);
const ids = await page.$$eval("[id$='-old']", (els) => els.map((e) => e.id.slice(0, -4)));
for (const id of ids) {
  const a = await (await page.$("#" + id + "-old")).screenshot({ path: join(OUT, id + ".old.png") });
  const b = await (await page.$("#" + id + "-new")).screenshot({ path: join(OUT, id + ".new.png") });
  res[id] = diffPair(Buffer.from(a), Buffer.from(b), id);
}
// overlays (cases with `open`): bundle the cases for node once to read their settings
await build({ entryPoints: [CASES_FILE], bundle: true, outfile: join(OUT, "cases-meta.mjs"), format: "esm", platform: "node", jsx: "automatic",
  nodePaths: [join(SBX, "node_modules")], alias: { "@/lib/utils": join(REG, "lib/utils.ts"), "@/components/ui": join(REG, "ui") }, logLevel: "error" });
const overlays = Object.fromEntries((await import(join(OUT, "cases-meta.mjs") + "?" + Date.now())).CASES.filter((c) => c.open).map((c) => [c.id, c]));
for (const [id, o] of Object.entries(overlays)) {
  const shots = {};
  for (const m of [id + "-old", id + "-new"]) {
    await page.goto("about:blank"); await page.goto("file://" + join(OUT, "index.html") + "#" + m, { waitUntil: "networkidle0" });
    await page.evaluate(() => document.fonts.ready);
    if (o.hover) await page.hover("#" + o.open); else await page.click("#" + o.open);
    await new Promise((r) => setTimeout(r, o.wait || 700));
    // full-viewport capture, cropped here: a clipped capture can resize the viewport, which drops hover and closes Radix Select
    const c = o.clip || { x: 0, y: 0, width: 800, height: 600 }, full = PNG.sync.read(Buffer.from(await page.screenshot()));
    const crop = new PNG({ width: c.width * 2, height: c.height * 2 });
    PNG.bitblt(full, crop, c.x * 2, c.y * 2, c.width * 2, c.height * 2, 0, 0);
    shots[m] = PNG.sync.write(crop);
    writeFileSync(join(OUT, m + ".png"), shots[m]);
  }
  res[id] = diffPair(Buffer.from(shots[id + "-old"]), Buffer.from(shots[id + "-new"]), id);
}
await page.goto("file://" + join(OUT, "index.html"), { waitUntil: "networkidle0" });
await page.screenshot({ path: join(OUT, "sheet.png"), fullPage: true });
await browser.close();
writeFileSync(join(OUT, "parity.json"), JSON.stringify(res, null, 1));
console.log(JSON.stringify(res, null, 1));
