// Finds the swappable cards ("slots") in a Tailwind template page: KPI tiles, charts, tables, lists.
// A slot is a card-like element (rounded + surface/ring/shadow, at least 150x80) not inside another slot.
import { createRequire } from "node:module";
const ts = createRequire(import.meta.url)("../../web/node_modules/typescript/lib/typescript.js");
const num = (v) => { if (!v) return null; if (v.startsWith("[")) return parseFloat(v.slice(1)); const n = parseFloat(v); return isNaN(n) ? null : n * 4; };
const dim = (cls, k) => { const m = cls.match(new RegExp("(?:^|\\s)" + k + "-(\\[[\\d.]+px\\]|[\\d.]+)(?=\\s|$)")); return m ? num(m[1]) : null; };
export function slotsOf(code) {
  const sf = ts.createSourceFile("t.tsx", code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const out = [];
  const clsOf = (n) => { const o = n.openingElement ?? n; const a = o.attributes?.properties?.find((p) => p.name?.getText() === "className"); return a?.initializer ? a.initializer.getText().replace(/^["{]|["}]$/g, "") : ""; };
  const texts = (n) => [...n.getText().matchAll(/\{d\.(\w+)\}/g)].map((m) => m[1]);
  function kind(n, w, h) {
    const t = n.getText();
    const svgs = (t.match(/<svg/g) || []).length, rows = (t.match(/<tr\b/g) || []).length, paths = (t.match(/<path/g) || []).length;
    const bars = (t.match(/rounded-[^"]*"\s*\/>/g) || []).length;
    if (rows >= 3) return "table";
    if (h <= 190 && w <= 420) return "kpi";
    if (paths >= 6 || bars >= 12 || /<circle|<polyline|strokeDasharray/.test(t)) return h <= 190 ? "kpi" : "chart";
    if (svgs >= 1 && t.length > 6000 && /chart|over time|trend|by /i.test(t)) return "chart";
    return "list";
  }
  function walk(n, depth) {
    if (ts.isJsxElement(n) || ts.isJsxSelfClosingElement(n)) {
      const c = clsOf(n), w = dim(c, "w"), h = dim(c, "h");
      const isCard = (cl, W, H) => /rounded/.test(cl) && /(bg-fu-(surface|selected|neutral-25|card)|ring-|shadow)/.test(cl) && (W ?? (/flex-1/.test(cl) ? 400 : 0)) >= 150 && (H ?? 0) >= 80 && (W ?? 0) < 1300;
      const card = isCard(c, w, h);
      // a card holding other cards (a page panel) is a container: look inside it instead
      const inner = card ? [...n.getText().matchAll(/className=(?:"|\{cn\(")([^"]+)"/g)].slice(1).filter((m) => isCard(m[1], dim(m[1], "w"), dim(m[1], "h"))).length : 0;
      if (card && depth > 0 && inner < 2) {
        const s = sf.getLineAndCharacterOfPosition(n.getStart()).line + 1, e = sf.getLineAndCharacterOfPosition(n.getEnd()).line + 1;
        out.push({ kind: kind(n, w ?? 700, h), w: w ? Math.round(w) : "fill", h: Math.round(h), at: [n.getStart(), n.getEnd()], lines: [s, e], keys: texts(n).slice(0, 6) });
        return;
      }
      if (ts.isJsxElement(n)) for (const k of n.children) walk(k, depth + 1);
      return;
    }
    ts.forEachChild(n, (k) => walk(k, depth));
  }
  const fn = sf.statements.find((s) => ts.isFunctionDeclaration(s) && s.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword));
  walk(fn, 0);
  if (out.length >= 2) return out;
  // Flat systems (no card frames, cells split by lines): take the smallest sized blocks that hold text and
  // don't contain two or more such blocks themselves. The sidebar (tall, at the left edge) is left out.
  out.length = 0;
  const blocks = [];
  function collect(n, depth) {
    if (ts.isJsxElement(n)) {
      const c = clsOf(n), w = dim(c, "w"), h = dim(c, "h");
      if (w && h && w <= 300 && h >= 500) return; // the sidebar
      const ok = depth > 1 && w && h && w >= 150 && h >= 80 && w < 1300 && /\{d\.\w+\}/.test(n.getText()) && !(/left-0\b/.test(c) && h > 600) && !/\bh-\[1px\]|\bw-\[1px\]/.test(c);
      const before = blocks.length;
      for (const k of n.children) collect(k, depth + 1);
      const inner = blocks.length - before;
      if (ok && inner < 2) { blocks.splice(before); blocks.push({ n, w, h }); }
      return;
    }
    ts.forEachChild(n, (k) => collect(k, depth));
  }
  collect(fn, 0);
  for (const { n, w, h } of blocks) {
    const s = sf.getLineAndCharacterOfPosition(n.getStart()).line + 1, e = sf.getLineAndCharacterOfPosition(n.getEnd()).line + 1;
    out.push({ kind: kind(n, w, h), w: Math.round(w), h: Math.round(h), at: [n.getStart(), n.getEnd()], lines: [s, e], keys: texts(n).slice(0, 6) });
  }
  return out;
}

/** Root box of a component: its width and height in px from the data-slot element's classes. */
export function rootBox(code) {
  const m = code.match(/data-slot="[^"]+" className=\{cn\("([^"]+)"/);
  return m ? { w: dim(m[1], "w"), h: dim(m[1], "h") } : { w: null, h: null };
}
export { dim };

/**
 * Vertical bar charts inside a slot: every bar is a text-less absolute div with left/top/w/h and a bg colour.
 * Returns the bars with column and series (bottom-up) indexes, the baseline and the plot height, so the
 * served template can size them from data. null when the slot has no clear bar chart.
 */
export function barsOf(code, at) {
  const seg = code.slice(at[0], at[1]);
  const px = (v) => (v.startsWith("[") ? parseFloat(v.slice(1)) : parseFloat(v) * 4);
  // a bar: a text-less absolute div with a token colour (bg-fu-* or a gradient of --fu-* vars)
  const re = /<div className="absolute left-(\[[\d.]+px\]|[\d.]+) top-(\[[\d.]+px\]|[\d.]+) w-(\[[\d.]+px\]|[\d.]+) h-(\[[\d.]+px\]|[\d.]+)([^"]*)"( \/)?>/g;
  let all = [];
  for (const m of seg.matchAll(re)) {
    // a bar with children is fine only if they are decoration (a hatch svg), never text or images
    if (!m[6]) { const e = m.index + m[0].length; const inner = seg.slice(e, seg.indexOf("</div>", e)); if (/<p\b|<span|<img|<div|\{d\./.test(inner)) continue; }
    const l = px(m[1]), t = px(m[2]), w = px(m[3]), h = px(m[4]);
    const color = m[5].match(/\bbg-fu-[\w-]+/)?.[0] ?? (m[5].match(/\[background:[^\]]*?var\(--fu-([\w-]+)\)/) ? "grad-" + m[5].match(/\[background:[^\]]*?var\(--fu-([\w-]+)\)/)[1] : null);
    if (!color || w > 60 || w < 2) continue;
    all.push({ at: [at[0] + m.index, at[0] + m.index + m[0].length], l, t, w, h, bottom: t + h, color });
  }
  if (all.length < 6) return null;
  const base = Math.max(...all.map((b) => b.bottom));
  // columns are the left edges that have a bar standing on the baseline (legend swatches and caps are not columns)
  const lefts = [...new Set(all.filter((b) => Math.abs(b.bottom - base) < 1.5 && b.h > 3.5).map((b) => Math.round(b.l)))].sort((a, b) => a - b);
  if (lefts.length < 4) return null;
  all = all.filter((b) => lefts.includes(Math.round(b.l)));
  // caps: thin pills (<= 3.5px) sitting just above a column's stack, they ride on top of it
  const stackTop = (l) => Math.min(...all.filter((b) => Math.round(b.l) === l && b.h > 3.5).map((b) => b.t));
  const caps = all.filter((b) => b.h <= 3.5 && b.bottom <= stackTop(Math.round(b.l)) + 0.5 && stackTop(Math.round(b.l)) - b.bottom < 8);
  let bars = all.filter((b) => !caps.includes(b)); let track = 0;
  // tracks: one same-height bar behind every column (the empty part of a meter), not data; they stay as designed
  for (const c of [...new Set(bars.map((b) => b.color))]) {
    const own = bars.filter((b) => b.color === c), hs = own.map((b) => b.h);
    const others = bars.filter((b) => b.color !== c);
    if (own.length >= lefts.length * 0.9 && Math.max(...hs) - Math.min(...hs) < 1 && others.length && own.every((b) => others.filter((o) => Math.round(o.l) === Math.round(b.l)).every((o) => o.h <= b.h + 0.5))) { bars = others; track = Math.max(...hs); }
  }
  if (bars.length < 4) return null;
  if (new Set(bars.map((b) => b.color)).size > 5) return null; // heatmaps and legends, not bar series
  // a stacked column has no gaps: every bar touches the baseline or the bar below it
  const colors = [];
  for (const b of [...bars].sort((a, b) => b.bottom - a.bottom)) if (!colors.includes(b.color)) colors.push(b.color);
  // plot top: the highest horizontal grid line above the bars, else the tallest bar
  const lines = [...seg.matchAll(/className="absolute left-[^ ]+ top-(\[[\d.]+px\]|[\d.]+) w-[^ ]+ h-\[1px\]/g)].map((m) => px(m[1]) + 0.5).filter((y) => y < base - 10);
  const top = track ? base - track : lines.length ? Math.min(...lines) : Math.min(...bars.map((b) => b.t));
  const r = (n) => Math.round(n * 100) / 100;
  // one bar per column in different colours = one series with highlighted columns, not a stack
  const perCol = lefts.map((l) => bars.filter((b) => Math.round(b.l) === l).length);
  const single = colors.length > 1 && perCol.every((n) => n <= 1);
  return {
    cols: lefts.length, series: single ? 1 : colors.length, colors, base: r(base), plot: r(base - top), tall: r(base - Math.min(...bars.map((b) => b.t))),
    bars: bars.map((b) => ({ at: b.at, c: lefts.indexOf(Math.round(b.l)), s: single ? 0 : colors.indexOf(b.color), t: b.t, h: b.h })),
    caps: caps.map((b) => ({ at: b.at, c: lefts.indexOf(Math.round(b.l)), gap: r(stackTop(Math.round(b.l)) - b.t) })),
  };
}

// ---- line / area / donut charts -------------------------------------------------------------
const pxv = (v) => (v.startsWith("[") ? parseFloat(v.slice(1)) : parseFloat(v) * 4);
const r2 = (n) => Math.round(n * 100) / 100;
function svgsIn(code, at) {
  const seg = code.slice(at[0], at[1]);
  const out = [];
  for (const m of seg.matchAll(/<svg\b[^>]*?className="([^"]*)"[^>]*?viewBox="([^"]*)"[^>]*>([\s\S]*?)<\/svg>/g)) {
    const cls = m[1];
    const left = cls.match(/(-?)left-(\[[\d.]+px\]|[\d.]+)/), top = cls.match(/(-?)top-(\[[\d.]+px\]|[\d.]+)/);
    const [, , w, h] = m[2].split(/\s+/).map(Number);
    const bodyAt = at[0] + m.index + m[0].indexOf(">") + 1;
    const paths = [];
    for (const p of m[3].matchAll(/<path\b([^>]*?)\/>/g)) {
      const a = p[1];
      const d = a.match(/ d="([^"]*)"/);
      const tr = a.match(/matrix\(1 0 0 1 (-?[\d.]+) (-?[\d.]+)\)/);
      paths.push({ at: [bodyAt + p.index, bodyAt + p.index + p[0].length], dAt: d ? [bodyAt + p.index + p[0].indexOf(d[0]) + 1, bodyAt + p.index + p[0].indexOf(d[0]) + d[0].length] : null,
        d: d?.[1] ?? "", fill: a.match(/fill="([^"]*)"/)?.[1] ?? "", op: parseFloat(a.match(/fillOpacity="([\d.]+)"/)?.[1] ?? "1"), tx: tr ? +tr[1] : 0, ty: tr ? +tr[2] : 0 });
    }
    const grads = Object.fromEntries([...m[3].matchAll(/<linearGradient id="([^"]+)"[\s\S]*?stopColor="(var\([^)]+\))"/g)].map((g) => [g[1], g[2]]));
    out.push({ open: at[0] + m.index, cls, left: left ? (left[1] ? -1 : 1) * pxv(left[2]) : null, top: top ? (top[1] ? -1 : 1) * pxv(top[2]) : null, w, h, paths, grads });
  }
  return out;
}
const ptsOf = (d) => {
  const nums = (d.match(/-?[\d.]+(?:e-?\d+)?/g) ?? []).map(Number);
  const cmds = d.match(/[MLCZ]/g) ?? [];
  const pts = []; let i = 0;
  for (const c of cmds) { if (c === "Z") continue; const n = c === "C" ? 6 : 2; const s = nums.slice(i, i + n); i += n; if (s.length === n) pts.push([s[n - 2], s[n - 1]]); }
  return pts;
};

/** Area and line charts inside a slot, grouped into series by colour. null when there are none. */
export function curvesOf(code, at) {
  const svgs = svgsIn(code, at);
  const series = [], els = [];
  const sIdx = (c) => { let i = series.indexOf(c); if (i < 0) { series.push(c); i = series.length - 1; } return i; };
  // areas: one closed subpath, soft fill (gradient or low opacity), top edge then a flat bottom
  for (const s of svgs) for (const p of s.paths) {
    if (s.w < 100 || s.h < 18 || !p.dAt || / Z M/.test(p.d) || !/Z\s*$/.test(p.d)) continue;
    const color = p.fill.startsWith("url(#") ? s.grads[p.fill.slice(5, -1)] : p.op < 0.5 && p.fill.startsWith("var(") ? p.fill : null;
    if (!color) continue;
    const pts = ptsOf(p.d); if (pts.length < 5) continue;
    const maxX = Math.max(...pts.map((q) => q[0])), minX = Math.min(...pts.map((q) => q[0]));
    const k = pts.findIndex((q) => q[0] >= maxX - 0.01);
    const edge = pts.slice(0, k + 1), bottom = Math.max(...pts.map((q) => q[1]));
    if (edge.length < 6 || edge.some((q, k) => k > 0 && q[0] < edge[k - 1][0] - 0.01) || maxX - minX < s.w * 0.6 || Math.max(...edge.map((q) => q[1])) > bottom - 0.5) continue;
    els.push({ type: "area", edge, s: sIdx(color), at: p.dAt, x0: r2(minX), x1: r2(maxX), gx: r2((s.left ?? 0) + p.tx), top: r2((s.top ?? 0) + p.ty), base: r2(bottom), y0: r2(Math.min(...edge.map((q) => q[1]))), y1: r2(Math.max(...edge.map((q) => q[1]))), left: s.left, w: s.w });
  }
  if (!els.length) return null;
  // lines: outlined strokes in the same colour as an area (Figma exports strokes as filled outlines)
  for (const s of svgs) for (const p of s.paths) {
    if (s.w < 100 || !p.fill.startsWith("var(") || p.op < 0.5 || !series.includes(p.fill)) continue;
    if (els.some((e) => e.at[0] >= p.at[0] && e.at[1] <= p.at[1])) continue;
    const pts = ptsOf(p.d); if (pts.length < 8) continue;
    const xs = pts.map((q) => q[0]);
    if (Math.max(...xs) - Math.min(...xs) < s.w * 0.6) continue;
    const first = pts[0], l = p.d.match(/ L(-?[\d.]+) (-?[\d.]+)/);
    const sw = l ? Math.min(4, Math.max(1, 2 * Math.hypot(first[0] - +l[1], first[1] - +l[2]))) : 1.5;
    els.push({ type: "line", s: series.indexOf(p.fill), at: p.at, color: p.fill, sw: r2(sw), x0: r2(Math.min(...xs) + sw / 2), x1: r2(Math.max(...xs) - sw / 2), gx: r2((s.left ?? 0) + p.tx), top: r2((s.top ?? 0) + p.ty), left: s.left, w: s.w });
  }
  // one area and at most one line per series; more pieces (actual + forecast band + dashed forecast) would only half-move
  for (let i = 0; i < series.length; i++) if (els.filter((e) => e.s === i && e.type === "area").length > 1 || els.filter((e) => e.s === i && e.type === "line").length > 1) return null;
  // grid: horizontal 1px lines across the plot give the value scale (top line = max, lowest = 0)
  const seg = code.slice(at[0], at[1]);
  const wide = Math.max(...els.map((e) => e.w));
  const ys = [...seg.matchAll(/className="absolute left-[^ ]+ top-(\[[\d.]+px\]|[\d.]+) w-(\[[\d.]+px\]|[\d.]+) h-(?:\[1px\]|px)/g)].filter((m) => pxv(m[2]) >= wide * 0.8).map((m) => pxv(m[1]) + 0.5);
  let grid = null;
  if (ys.length >= 3) {
    const g = { top: Math.min(...ys), base: Math.max(...ys) };
    const inside = els.every((e) => e.type !== "area" || (e.top + e.y0 >= g.top - 4 && e.top + e.y1 <= g.base + 4));
    if (inside && g.base - g.top > 30) grid = { top: r2(g.top), base: r2(g.base) };
  }
  // without a grid the data is fitted into the range the design used, per series
  const fit = series.map((_, i) => {
    const a = els.filter((e) => e.s === i && e.type === "area");
    return a.length ? [r2(Math.min(...a.map((e) => e.top + e.y0))), r2(Math.max(...a.map((e) => e.top + e.y1)))] : null;
  });
  // markers sitting on a curve (end dots, highlighted points): small SVGs within 6px of the drawn line move with it
  const curve = series.map((_, i) => els.filter((e) => e.s === i && e.type === "area").flatMap((e) => e.edge.map(([x, y]) => [e.gx + x, e.top + y])).sort((a, b) => a[0] - b[0]));
  const yAt = (c, x) => { for (let k = 0; k < c.length - 1; k++) if (x >= c[k][0] && x <= c[k + 1][0]) { const t = (x - c[k][0]) / (c[k + 1][0] - c[k][0] || 1); return c[k][1] + t * (c[k + 1][1] - c[k][1]); } return null; };
  const dots = [];
  const near = (cx, cy) => { for (let i = 0; i < curve.length; i++) { const y = yAt(curve[i], cx); if (y != null && Math.abs(y - cy) <= 6) return [i, y]; } return null; };
  for (const sv of svgs) {
    // a whole small SVG (dot, ring) placed on the line
    if (sv.w <= 16 && sv.h <= 16 && sv.left != null && sv.top != null && !/style=/.test(code.slice(sv.open, sv.open + 300).split(">")[0])) {
      const hit = near(sv.left + sv.w / 2, sv.top + sv.h / 2);
      if (hit) dots.push({ kind: "svg", at: [sv.open, sv.open + 4], s: hit[0], x: r2(sv.left + sv.w / 2), oy: r2(hit[1]), top: r2(sv.top), cy: sv.top + sv.h / 2 });
      continue;
    }
    // a small shape inside a chart SVG (the end dot drawn with the line)
    for (const p of sv.paths) {
      if (els.some((e) => e.at[0] <= p.at[0] && e.at[1] >= p.at[1] || e.at[0] >= p.at[0] && e.at[1] <= p.at[1])) continue;
      const pts = ptsOf(p.d); if (pts.length < 3) continue;
      const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
      if (Math.max(...xs) - Math.min(...xs) > 14 || Math.max(...ys) - Math.min(...ys) > 14) continue;
      const cx = (sv.left ?? 0) + p.tx + (Math.max(...xs) + Math.min(...xs)) / 2, cy = (sv.top ?? 0) + p.ty + (Math.max(...ys) + Math.min(...ys)) / 2;
      const hit = near(cx, cy);
      const el = code.slice(p.at[0], p.at[1]), tr = el.indexOf('transform="matrix(1 0 0 1 ');
      if (hit && tr >= 0) dots.push({ kind: "path", at: [p.at[0] + tr, p.at[0] + el.indexOf('"', tr + 11) + 1], s: hit[0], x: r2(cx), oy: r2(hit[1]), tx: p.tx, ty: p.ty, cy });
    }
  }
  // note pills next to a marker ("Summer low +52", "Goal reached") move with that marker
  const seg2 = code.slice(at[0], at[1]);
  for (const m of seg2.matchAll(/<div className="([^"]*\babsolute\b[^"]*)">/g)) {
    const c = m[1], g = (k) => c.match(new RegExp("(?:^|\\s)(-?)" + k + "-(\\[[\\d.]+px\\]|[\\d.]+)(?:\\s|$)"));
    const L = g("left"), T = g("top"), W = g("w"), H = g("h");
    if (!L || !T || !W || !H) continue;
    const left = (L[1] ? -1 : 1) * pxv(L[2]), top = (T[1] ? -1 : 1) * pxv(T[2]), w = pxv(W[2]), h = pxv(H[2]);
    if (h < 12 || h > 36 || w < 30 || w > 260) continue;
    const inner = seg2.slice(m.index + m[0].length, m.index + m[0].length + 600).split("</div>")[0];
    if (!/\{d\.\w+\}|>[^<>{}]*[A-Za-z0-9][^<>{}]*</.test(inner)) continue;
    const cx = left + w / 2;
    const dot = dots.filter((d) => d.cy != null && Math.abs(d.x - cx) <= w / 2 + 40 && Math.min(Math.abs(d.cy - top), Math.abs(d.cy - (top + h))) <= 50)
      .sort((a, b) => { const v = (d) => Math.min(Math.abs(d.cy - top), Math.abs(d.cy - (top + h))); return v(a) - v(b) || Math.abs(a.x - cx) - Math.abs(b.x - cx); })[0];
    if (!dot) continue;
    dots.push({ kind: "svg", tag: "div", at: [at[0] + m.index, at[0] + m.index + 4], s: dot.s, x: dot.x, oy: dot.oy, top: r2(top) });
    // the pill's pointer: a tiny svg touching its top or bottom edge
    for (const sv of svgs) {
      if (sv.left == null || sv.top == null || sv.w > 14 || sv.h > 8 || dots.some((d) => d.at[0] === sv.open)) continue;
      if (sv.left < left - 1 || sv.left + sv.w > left + w + 1) continue;
      if (Math.abs(sv.top - (top + h)) > 2 && Math.abs(sv.top + sv.h - top) > 2) continue;
      dots.push({ kind: "svg", at: [sv.open, sv.open + 4], s: dot.s, x: dot.x, oy: dot.oy, top: r2(sv.top) });
    }
  }
  dots.forEach((d) => delete d.cy);
  // the x range each series spans across all its pieces (an actual line and its forecast continue each other)
  const span = series.map((_, i) => { const e = els.filter((x) => x.s === i); return [r2(Math.min(...e.map((x) => x.gx + x.x0))), r2(Math.max(...e.map((x) => x.gx + x.x1)))]; });
  return { series, grid, fit, span, dots, els: els.map(({ left, w, y0, y1, edge, ...e }) => e) };
}

/** Donut charts: three or more square SVGs stacked at one spot, each a filled ring segment. */
export function donutOf(code, at) {
  const groups = {};
  for (const s of svgsIn(code, at)) if (Math.abs(s.w - s.h) < 0.5 && s.w >= 40 && s.paths.length === 1 && s.paths[0].dAt && s.paths[0].fill.startsWith("var(")) (groups[s.cls + s.w] ??= []).push(s);
  const g = Object.values(groups).find((x) => x.length >= 3);
  if (!g) return null;
  const w = g[0].w, c = w / 2;
  const isTrack = (s) => / Z M/.test(s.paths[0].d);
  const segs = g.filter((s) => !isTrack(s));
  if (segs.length < 2) return null;
  const pts = segs.flatMap((s) => ptsOf(s.paths[0].d));
  const dist = pts.map((p) => Math.hypot(p[0] - c, p[1] - c));
  const R = r2(Math.max(...dist)), r = r2(Math.min(...dist));
  if (r < 4 || R - r < 3) return null;
  const p0 = ptsOf(segs[0].paths[0].d)[0];
  const a0 = Math.atan2(p0[1] - c, p0[0] - c);
  const gap = Math.max(0, Math.min(0.12, 2 * Math.abs(((a0 + Math.PI / 2 + Math.PI) % (2 * Math.PI)) - Math.PI)));
  return { c: r2(c), R, r, gap: Math.round(gap * 1000) / 1000, segs: segs.map((s) => ({ at: s.paths[0].dAt, color: s.paths[0].fill })) };
}

const maxGap = (ang) => { const a = [...ang].sort((x, y) => x - y); let g = a[0] + 2 * Math.PI - a[a.length - 1]; for (let i = 1; i < a.length; i++) g = Math.max(g, a[i] - a[i - 1]); return g; };
/** Progress rings: a full track and an arc (outlined round-cap stroke) in the same square box. The arc is redrawn from data. */
export function ringsOf(code, at) {
  const all = svgsIn(code, at).filter((s) => s.left != null && s.top != null && s.paths.length === 1 && s.paths[0].d);
  const rings = [], used = new Set();
  for (const tr of all) {
    if (Math.abs(tr.w - tr.h) > 0.5 || tr.w < 30 || used.has(tr.open)) continue;
    const c = tr.w / 2, pts = ptsOf(tr.paths[0].d);
    const dist = pts.map((p) => Math.hypot(p[0] - c, p[1] - c));
    const R = Math.max(...dist), r = Math.min(...dist), band = R - r;
    if (band < 2 || band > tr.w * 0.3 || r < 4) continue;
    const quads = new Set(pts.map((p) => Math.floor(((Math.atan2(p[1] - c, p[0] - c) + Math.PI) / (Math.PI / 2)) % 4)));
    if (quads.size < 4 || !/ Z M/.test(tr.paths[0].d)) continue;
    // arcs: drawn after the track, box inside the track's (cropped to the arc), every point on the band
    const arcs = all.filter((a) => {
      if (a.open <= tr.open || used.has(a.open) || a === tr) return false;
      const dx = a.left - tr.left, dy = a.top - tr.top;
      if (dx < -1 || dy < -1 || dx + a.w > tr.w + 1 || dy + a.h > tr.h + 1 || Math.max(a.w, a.h) < 1) return false;
      const ad = ptsOf(a.paths[0].d).map((p) => Math.hypot(p[0] + dx - c, p[1] + dy - c));
      return Math.max(...ad) <= R + band * 0.3 && Math.min(...ad) >= r - band * 0.3;
    });
    if (!arcs.length) continue;
    const segs = arcs.map((a) => {
      const dx = a.left - tr.left, dy = a.top - tr.top;
      const first = ptsOf(a.paths[0].d.split(" Z")[0]);
      const mx = first.reduce((q, p) => q + p[0], 0) / first.length + dx, my = first.reduce((q, p) => q + p[1], 0) / first.length + dy;
      used.add(a.open);
      return { at: a.paths[0].at, cx: r2(c - dx), cy: r2(c - dy), a0: Math.atan2(my - c, mx - c), paint: a.paths[0].fill };
    });
    used.add(tr.open);
    // segments start at 12 o'clock plus the designed offset (half the gap and the round cap)
    const off = segs.length > 1 ? Math.max(0, Math.min(0.6, ((segs[0].a0 + Math.PI / 2 + 3 * Math.PI) % (2 * Math.PI)) - Math.PI)) : 0;
    rings.push({ rad: r2((R + r) / 2), sw: r2(band), a0: Math.round(segs[0].a0 * 1000) / 1000, off: Math.round(off * 1000) / 1000,
      segs: segs.map(({ a0, ...x }) => x) });
  }
  return rings.length ? rings : null;
}
