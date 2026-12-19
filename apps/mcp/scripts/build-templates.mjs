// Index of every Tailwind template page: its size, its swappable slots (with char offsets into the code) and
// the library parts each slot can be swapped for. Output: src/templates.generated.json
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { slotsOf, rootBox, barsOf, curvesOf, donutOf, ringsOf } from "./template-slots.mjs";
const LIB = JSON.parse(readFileSync(new URL("../src/library.generated.json", import.meta.url))).items;
const P = JSON.parse(readFileSync(new URL("../src/code-paths.generated.json", import.meta.url)));
const pub = new URL("../../web/public/c/", import.meta.url).pathname;
const read = (slug) => { const t = P["tw:" + slug]; const f = t && pub + t + ".txt"; return f && existsSync(f) ? readFileSync(f, "utf8") : null; };
const idOf = (s) => s.match(/-(\d+)$/)?.[1] ?? "";
import { readdirSync } from "node:fs";
const imgDir = new URL("../../web/public/library/", import.meta.url).pathname;
const imgs = {};
for (const sys of readdirSync(imgDir)) try { for (const f of readdirSync(imgDir + sys)) if (f.endsWith(".webp") && !f.includes(".dark")) imgs[sys + ":" + f.replace(/\.webp$/, "").replace("-", "")] = "/library/" + sys + "/" + f; } catch {}
const img = (l) => imgs[l.system + ":" + idOf(l.slug)] ?? null;

// parts that can fill a slot, by system and kind
const partKind = (l, b) => l.category === "KPI and stats" ? "kpi" : l.category === "Charts" ? (b.h && b.h <= 190 ? "kpi" : "chart") : l.category === "Tables and lists" ? (b.h && b.h > 260 ? "table" : "list") : null;
const parts = [];
for (const l of LIB) {
  if (!["KPI and stats", "Charts", "Tables and lists"].includes(l.category)) continue;
  if (/menu|popover|tooltip|picker|toolbar|row \d|^row|stack|columns|inspector|palette|filter/i.test(l.name)) continue;
  const code = read(l.slug); if (!code) continue;
  const b = rootBox(code); if (!b.w || !b.h || b.w < 150 || b.h < 80) continue;
  const k = partKind(l, b); if (!k) continue;
  parts.push({ slug: l.slug, name: l.name, system: l.system, kind: k, w: Math.round(b.w), h: Math.round(b.h), img: img(l) });
}
const shellStrs = {};
const templates = [];
for (const l of LIB.filter((x) => x.category === "Templates")) {
  const code = read(l.slug); if (!code) continue;
  const b = rootBox(code);
  const defs = {};
  const dm = code.match(/export const \w+Defaults: \w+ = \{([\s\S]*?)\n\};/);
  if (dm) for (const x of dm[1].matchAll(/^\s+(\w+): ("(?:[^"\\]|\\.)*"),?$/gm)) try { defs[x[1]] = JSON.parse(x[2]); } catch {}
  // a slot's title: its first text that reads like a label (not a number)
  const titleOf = (keys) => keys.map((k) => defs[k]).find((v) => v && /[a-z]{3}/i.test(v) && !/^[\d$€£%.,+\-\s]+$/.test(v)) ?? null;
  const isNum = (v) => typeof v === "string" && /^[\s$€£+\-−]*[\d.,]+\s*(%|k|m|h|ms|s|x|pts?)?$/i.test(v.trim());
  const slots = slotsOf(code).map((s, i) => ({ id: s.kind + "-" + (i + 1), title: titleOf(s.keys), num: s.keys.some((k) => isNum(defs[k])), ...s }));
  // cards that fill their row (flex-1) have no width in the code: work it out from the page, sidebar and neighbour
  const side = +(code.match(/absolute left-0 top-0 w-\[([\d.]+)px\] h-/)?.[1] ?? 0);
  const contentW = (b.w ?? 1440) - (side > 0 && side < 330 ? side : 0) - 38;
  slots.forEach((s, i) => {
    if (s.w !== "fill") return;
    // a card in a row of KPI cards is one of them: same width as its neighbours
    const twin = [slots[i + 1], slots[i - 1]].find((x) => x && x.w !== "fill" && x.kind === "kpi" && Math.abs(x.h - s.h) <= s.h * 0.1);
    if (twin) { s.w = twin.w; s.kind = "kpi"; s.fill = true; return; }
    const nb = [slots[i + 1], slots[i - 1]].find((x) => x && x.w !== "fill" && x.kind !== "kpi");
    s.w = Math.round(contentW - (nb ? nb.w + 16 : 0)); s.fill = true;
  });
  for (const sl of slots) if (sl.kind === "chart" || sl.kind === "kpi") { const b = barsOf(code, sl.at); if (b) sl.bars = b; }
  for (const sl of slots) {
    const c = curvesOf(code, sl.at); if (c) sl.curves = c;
    // bars under a line (weekly signups under total contacts): their own data (charts.bars), scaled so the tallest keeps its designed height
    if (c && sl.bars) { sl.bars.alt = true; sl.bars.plot = sl.bars.tall; }
    const dn = donutOf(code, sl.at); if (dn) sl.donut = dn;
    else { const rg = ringsOf(code, sl.at); if (rg) sl.rings = rg; }
  }
  // every short text in the page's defaults (top level and row lists), to find the shell text all pages share
  if (dm && !/sign[ -]?in|sign[ -]?up|forgot|reset password/i.test(l.name)) {
    const strs = [...new Set([...dm[1].matchAll(/(\w+):\s*("(?:[^"\\]|\\.)*")/g)].filter((x) => !/^icon/i.test(x[1])).map((x) => { try { return JSON.parse(x[2]); } catch { return ""; } }).filter((v) => v.length >= 2 && v.length <= 40 && /[a-z]/i.test(v)))];
    (shellStrs[l.system] ??= []).push(strs);
  }
  templates.push({ slug: l.slug, name: l.name.replace(/ page$/, ""), exp: code.match(/export function (\w+)/)?.[1], def: code.match(/export const (\w+Defaults)\b/)?.[1], system: l.system, img: img(l), keywords: l.keywords, free: !!l.free, w: Math.round(b.w ?? 1440), h: Math.round(b.h ?? 1024), slots: slots.map(({ lines, ...s }) => s) });
}
// the shell (brand, sidebar items, group labels): text found on at least 70% of a system's pages, in the first page's order
const shells = Object.fromEntries(Object.entries(shellStrs).filter(([, l]) => l.length >= 3).map(([sys, l]) => {
  const count = new Map(); for (const strs of l) for (const v of strs) count.set(v, (count.get(v) ?? 0) + 1);
  const order = [...new Set(l.flat())];
  return [sys, order.filter((v) => count.get(v) >= l.length * 0.7)];
}));
writeFileSync(new URL("../src/templates.generated.json", import.meta.url), JSON.stringify({ templates, parts, shells }));
console.log("shell text", Object.entries(shells).map(([k, v]) => k + ":" + v.length).join(" "));
const n = templates.reduce((a, t) => a + t.slots.length, 0);
console.log("templates", templates.length, "slots", n, "parts", parts.length, "by kind", JSON.stringify(parts.reduce((a, p) => ((a[p.kind] = (a[p.kind] ?? 0) + 1), a), {})));
console.log("images", parts.filter((p) => p.img).length + "/" + parts.length, templates.filter((t) => t.img).length + "/" + templates.length);
console.log("line/area charts", templates.reduce((a, t) => a + t.slots.filter((x) => x.curves).length, 0), "donuts", templates.reduce((a, t) => a + t.slots.filter((x) => x.donut).length, 0), "rings", templates.reduce((a, t) => a + t.slots.reduce((b, x) => b + (x.rings?.length ?? 0), 0), 0));
console.log("bar charts", templates.reduce((a, t) => a + t.slots.filter((x) => x.bars).length, 0));
console.log("templates with 0 slots:", templates.filter((t) => !t.slots.length).length);
