// Parity check for the shadcn-structured core components: renders old (registry/components) and new (registry/ui)
// side by side in headless Chrome with Tailwind v4, then pixel-diffs each pair.
//   SBX=<dir with deps: react, radix, base-ui, clsx, tailwind-merge, cva, tailwindcss, @tailwindcss/cli, esbuild,
//   puppeteer-core, pngjs, pixelmatch, tw-animate-css> node scripts/ui-parity/run.mjs <out dir>
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const REG = join(HERE, "../../registry");
const SBX = process.env.SBX;
const OUT = process.argv[2] || join(HERE, "out");
mkdirSync(OUT, { recursive: true });
const req = createRequire(join(SBX, "package.json"));
const puppeteer = req("puppeteer-core");
const { PNG } = req("pngjs");
const pixelmatch = req("pixelmatch").default || req("pixelmatch");

writeFileSync(join(OUT, "entry.tsx"), `
import { createRoot } from "react-dom/client";
import { CASES, DIALOG_OLD, DIALOG_NEW } from ${JSON.stringify(join(HERE, "cases.tsx"))};
const mode = location.hash.slice(1);
const App = () => mode === "dialog-old" ? DIALOG_OLD : mode === "dialog-new" ? DIALOG_NEW : (
  <div className="flex flex-col gap-8 p-8">{CASES.map((c) => (
    <div key={c.id} className="flex flex-col items-start gap-8">
      <div id={c.id + "-old"} className="inline-block bg-card p-4">{c.old}</div>
      <div id={c.id + "-new"} className="inline-block bg-card p-4">{c.next}</div>
    </div>))}
  </div>);
createRoot(document.getElementById("root")).render(<App />);`);
await build({
  entryPoints: [join(OUT, "entry.tsx")], bundle: true, outfile: join(OUT, "app.js"), format: "iife", jsx: "automatic",
  nodePaths: [join(SBX, "node_modules")], define: { "process.env.NODE_ENV": '"production"' },
  alias: { react: join(SBX, "node_modules/react"), "react-dom": join(SBX, "node_modules/react-dom"), "@base-ui/react": join(SBX, "node_modules/@base-ui/react"), "@/lib/utils": join(REG, "lib/utils.ts"), "@/components/ui/icons": join(REG, "components/icons.tsx") }, logLevel: "error",
});
writeFileSync(join(SBX, "in.css"), `@import "tailwindcss";
@import "tw-animate-css";
@import "${join(REG, "tokens/theme.css")}";
@import "${join(REG, "tokens/loopo.css")}";
@import "${join(REG, "tokens/shadcn.css")}";
@source "${REG}";
@source "${HERE}";
body { font-family: var(--fu-font); background: var(--fu-page); -webkit-font-smoothing: antialiased; }`);
execFileSync(join(SBX, "node_modules/.bin/tailwindcss"), ["-i", join(SBX, "in.css"), "-o", join(OUT, "app.css")], { cwd: SBX, stdio: "pipe" });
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
for (const id of ["button", "badge", "input", "tabs"]) {
  const a = await (await page.$("#" + id + "-old")).screenshot({ path: join(OUT, id + ".old.png") });
  const b = await (await page.$("#" + id + "-new")).screenshot({ path: join(OUT, id + ".new.png") });
  res[id] = diffPair(Buffer.from(a), Buffer.from(b), id);
}
const shots = {};
for (const m of ["dialog-old", "dialog-new"]) {
  await page.goto("about:blank"); await page.goto("file://" + join(OUT, "index.html") + "#" + m, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);
  await page.click("#open");
  await new Promise((r) => setTimeout(r, 700));
  shots[m] = await page.screenshot({ path: join(OUT, m + ".png"), clip: { x: 520, y: 250, width: 560, height: 400 } });
}
res.dialog = diffPair(Buffer.from(shots["dialog-old"]), Buffer.from(shots["dialog-new"]), "dialog");
await page.goto("file://" + join(OUT, "index.html"), { waitUntil: "networkidle0" });
await page.screenshot({ path: join(OUT, "sheet.png"), fullPage: true });
await browser.close();
writeFileSync(join(OUT, "parity.json"), JSON.stringify(res, null, 1));
console.log(JSON.stringify(res, null, 1));
