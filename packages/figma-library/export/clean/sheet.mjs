// Visual-check images for the clean-code gate.
//   SBX=<deps dir> node clean/sheet.mjs <qa-clean out dir> [--fails]
// Writes <slug>/compare.png (Figma | current | clean | diff, over white) for every component, and
// sheet-<n>.png contact sheets (Figma | clean pairs, scaled to fit 600px, 12 per sheet) for the owner to skim.
// With --fails the sheets hold only the components gate.mjs failed.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
const req = createRequire(join(process.env.SBX, "package.json"));
const { PNG } = req("pngjs");
const [dir] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const read = (f) => (existsSync(f) ? PNG.sync.read(readFileSync(f)) : null);
const blit = (o, im, ox, oy, scale = 1) => {
  const w = Math.floor(im.width * scale), h = Math.floor(im.height * scale);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (Math.floor(y / scale) * im.width + Math.floor(x / scale)) * 4, j = ((oy + y) * o.width + ox + x) * 4;
    if (ox + x >= o.width || oy + y >= o.height) continue;
    const a = im.data[i + 3] / 255;
    for (let c = 0; c < 3; c++) o.data[j + c] = im.data[i + c] * a + 255 * (1 - a);
    o.data[j + 3] = 255;
  }
};
const blank = (w, h, v = 255) => { const o = new PNG({ width: w, height: h }); o.data.fill(v); return o; };
const { results } = JSON.parse(readFileSync(join(dir, "results.json"), "utf8"));
const gate = existsSync(join(dir, "gate.json")) ? JSON.parse(readFileSync(join(dir, "gate.json"), "utf8")).rows : [];
const failed = new Set(gate.filter((r) => !r.pass).map((r) => r.slug));
const picks = [];
for (const r of results) {
  const d = join(dir, r.slug), ims = ["figma", "before", "after", "diff-after"].map((n) => read(join(d, n + ".png")));
  if (!ims[0] || !ims[2]) continue;
  const W = ims[0].width, H = ims[0].height, G = 12;
  const o = blank(W * 4 + G * 3, H, 230);
  ims.forEach((im, k) => im && blit(o, im, k * (W + G), 0));
  writeFileSync(join(d, "compare.png"), PNG.sync.write(o));
  if (!process.argv.includes("--fails") || failed.has(r.slug)) picks.push([r, ims[0], ims[2]]);
}
const CW = 600, PER = 12, G = 16;
for (let s = 0; s * PER < picks.length; s++) {
  const part = picks.slice(s * PER, (s + 1) * PER);
  const rows = part.map(([r, f, a]) => { const sc = Math.min(1, (CW / 2 - G) / f.width, 400 / f.height); return { r, f, a, sc, h: Math.ceil(f.height * sc) }; });
  const o = blank(CW + G, rows.reduce((t, x) => t + x.h + G, G), 255);
  let y = G;
  for (const x of rows) { blit(o, x.f, 0, y, x.sc); blit(o, x.a, CW / 2 + G, y, x.sc); for (let xx = 0; xx < o.width; xx++) { const j = ((y + x.h + G / 2) * o.width + xx) * 4; o.data[j] = o.data[j + 1] = o.data[j + 2] = 200; } y += x.h + G; }
  writeFileSync(join(dir, `sheet-${s + 1}.png`), PNG.sync.write(o));
}
console.log(`compare.png × ${results.length}, ${Math.ceil(picks.length / PER)} sheet(s) of ${picks.length}`);
