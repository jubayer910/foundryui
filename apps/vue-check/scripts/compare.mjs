#!/usr/bin/env node
/**
 * Side-by-side visual check of every Vue port against its React original.
 *   npm run check                 all pilot items (apps/web/registry-vue/catalog.json)
 *   npm run check -- button donut only these slugs
 * Needs the harness running (npm run dev, port 5199). For generated items it first copies the React file
 * and its Vue port (apps/web/public/library-code/<sys>/<slug>.txt and .vue.txt) into .gen/.
 * Output: out/<slug>.png (React | Vue | diff), out/report.html, and apps/web/registry-vue/qa.json
 * ({ slug: { diff: % of drawn pixels that differ, pass } }). Pass = under 0.5% of the drawn (non-white) pixels, anti-aliasing ignored.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const HERE = join(dirname(fileURLToPath(import.meta.url)), "..");
const WEB = join(HERE, "../web");
const BASE = process.env.CHECK_URL ?? "http://localhost:5199/";
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const PASS = 0.5;
const cat = JSON.parse(readFileSync(join(WEB, "registry-vue/catalog.json"), "utf8"));
const only = process.argv.slice(2);

// Interactive pieces are also compared open, so the popup/overlay itself is checked.
const OPEN = {
  select: { click: "button" },
  "dropdown-menu": { click: "button" },
  dialog: { click: "button" },
  tooltip: { hover: "button" },
};

const cases = [];
for (const slug of Object.keys(cat.registry)) {
  if (cat.registry[slug].same) continue; // CSS shared as is
  cases.push({ slug, kind: "registry" });
  if (OPEN[slug]) cases.push({ slug, kind: "registry", open: OPEN[slug], id: slug + "@open" });
}
for (const slug of cat.generated) cases.push({ slug, kind: "gen" });
const todo = only.length ? cases.filter((c) => only.includes(c.slug)) : cases;

mkdirSync(join(HERE, ".gen/react"), { recursive: true });
mkdirSync(join(HERE, ".gen/vue"), { recursive: true });
mkdirSync(join(HERE, "out"), { recursive: true });
for (const c of todo.filter((c) => c.kind === "gen")) {
  const sys = c.slug.split("-")[0];
  const src = join(WEB, "public/library-code", sys, c.slug);
  if (!existsSync(src + ".vue.txt")) throw new Error("no Vue port yet for " + c.slug + ": run node scripts/vue/build-vue.mjs in apps/web");
  copyFileSync(src + ".txt", join(HERE, ".gen/react", c.slug + ".tsx"));
  copyFileSync(src + ".vue.txt", join(HERE, ".gen/vue", c.slug + ".vue"));
}

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--font-render-hinting=none", "--force-color-profile=srgb"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 2 });

async function shot(f, c) {
  await page.goto(BASE + "?f=" + f + "&kind=" + c.kind + "&slug=" + c.slug, { waitUntil: "networkidle0" });
  await page.waitForSelector("body[data-ready]");
  const err = await page.$eval("#stage", (e) => (e.textContent.startsWith("ERROR") ? e.textContent : null));
  if (err) throw new Error(f + " " + c.slug + ": " + err);
  if (c.open?.click) await page.click("#stage " + c.open.click);
  if (c.open?.hover) await page.hover("#stage " + c.open.hover);
  if (c.open) await new Promise((r) => setTimeout(r, c.open.hover ? 900 : 500));
  if (!c.open?.hover) await page.mouse.move(0, 999);
  if (c.open) {
    // overlays render in a portal: take the stage plus whatever floats over it
    const box = await page.evaluate(() => {
      const els = [document.getElementById("stage"), ...document.querySelectorAll("[role=dialog],[role=menu],[role=listbox],[role=tooltip],[data-reka-popper-content-wrapper],[data-side]")];
      const rs = els.filter(Boolean).map((e) => e.getBoundingClientRect()).filter((r) => r.width && r.height);
      const x = Math.min(...rs.map((r) => r.left)), y = Math.min(...rs.map((r) => r.top));
      return { x: Math.max(0, x - 8), y: Math.max(0, y - 8), width: Math.max(...rs.map((r) => r.right)) - x + 16, height: Math.max(...rs.map((r) => r.bottom)) - y + 16 };
    });
    return PNG.sync.read(await page.screenshot({ clip: box }));
  }
  const el = await page.$("#stage");
  return PNG.sync.read(await el.screenshot());
}

const qaFile = join(WEB, "registry-vue/qa.json");
const qa = existsSync(qaFile) ? JSON.parse(readFileSync(qaFile, "utf8")) : {};
const rows = [];
for (const c of todo) {
  const id = c.id ?? c.slug;
  try {
    const a = await shot("react", c);
    const b = await shot("vue", c);
    const w = Math.max(a.width, b.width), h = Math.max(a.height, b.height);
    const pad = (img) => {
      const o = new PNG({ width: w, height: h });
      o.data.fill(255);
      PNG.bitblt(img, o, 0, 0, img.width, img.height, 0, 0);
      return o;
    };
    const A = pad(a), B = pad(b), D = new PNG({ width: w, height: h });
    const n = pixelmatch(A.data, B.data, D.data, w, h, { threshold: 0.1, includeAA: false });
    // measure against the drawn pixels (not the white margin), so a missing tooltip or a shifted label can't hide
    let ink = 0;
    for (let i = 0; i < A.data.length; i += 4) if (A.data[i] < 250 || A.data[i + 1] < 250 || A.data[i + 2] < 250 || B.data[i] < 250 || B.data[i + 1] < 250 || B.data[i + 2] < 250) ink++;
    const diff = +((n / Math.max(ink, 1)) * 100).toFixed(3);
    const sizeOk = a.width === b.width && a.height === b.height;
    const pass = diff < PASS && sizeOk;
    // React | Vue | diff, 24px apart
    const G = 24, out = new PNG({ width: w * 3 + G * 2, height: h });
    out.data.fill(255);
    PNG.bitblt(A, out, 0, 0, w, h, 0, 0);
    PNG.bitblt(B, out, 0, 0, w, h, w + G, 0);
    PNG.bitblt(D, out, 0, 0, w, h, 2 * (w + G), 0);
    writeFileSync(join(HERE, "out", id.replace("@", "--") + ".png"), PNG.sync.write(out));
    qa[id] = { diff, size: sizeOk ? a.width / 2 + "×" + a.height / 2 : "react " + a.width / 2 + "×" + a.height / 2 + " vs vue " + b.width / 2 + "×" + b.height / 2, pass, checkedAt: new Date().toISOString().slice(0, 10) };
    rows.push({ id, ...qa[id] });
    console.log((pass ? "✓ " : "✗ ") + id.padEnd(48) + String(diff).padStart(7) + "%  " + qa[id].size);
  } catch (e) {
    qa[id] = { diff: null, pass: false, error: String(e.message).slice(0, 200) };
    rows.push({ id, ...qa[id] });
    console.log("✗ " + id + "  " + e.message);
  }
}
await browser.close();
writeFileSync(qaFile, JSON.stringify(Object.fromEntries(Object.entries(qa).sort()), null, 2) + "\n");

const all = readdirSync(join(HERE, "out")).filter((f) => f.endsWith(".png"));
writeFileSync(
  join(HERE, "out/report.html"),
  `<!doctype html><meta charset="utf-8"><title>Vue vs React</title><style>body{font:14px/1.4 system-ui;margin:24px;background:#fafafa}h2{font-size:14px;margin:28px 0 6px}img{max-width:100%;background:#fff;border:1px solid #e4e4e4}.k{color:#777}.bad{color:#c4282e}</style><h1>Vue ports vs React originals</h1><p class="k">Each row: React | Vue | pixel diff (red = differs). Pass under ${PASS}% and same size.</p>` +
    Object.entries(qa).filter(([id]) => all.includes(id.replace("@", "--") + ".png")).map(([id, r]) => `<h2>${r.pass ? "✓" : '<span class="bad">✗</span>'} ${id} <span class="k">${r.diff}% · ${r.size ?? ""}</span></h2><img src="${id.replace("@", "--")}.png">`).join(""),
);
const failed = rows.filter((r) => !r.pass).length;
console.log("\n" + (rows.length - failed) + "/" + rows.length + " pass · out/report.html");
process.exit(failed ? 1 : 0);
