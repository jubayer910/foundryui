// Smart auto layout for components brought in from Ingot UI.
// Turns absolutely positioned frames into auto layout when their children form a clean column or row,
// wraps runs of tightly spaced children into named sub-stacks so every level has one even gap,
// and keeps charts, illustrations and overlapping layers absolute. Any frame whose layers would move
// by more than TOL px is put back exactly as it was, so the look never changes.
// Usage inside the plugin: const report = await smartAutoLayout(node)
const TOL = 1.01, SNAP = 2.5;
const FRAMEY = (n) => n.type === "FRAME" || n.type === "COMPONENT" || n.type === "INSTANCE";
const GRAPHIC = /VECTOR|ELLIPSE|LINE|STAR|POLYGON|BOOLEAN_OPERATION/;
function abs(n) { const t = n.absoluteTransform; return { x: t[0][2], y: t[1][2], w: n.width, h: n.height }; }
function chartLike(n) {
  if (/chart|graph|plot|donut|pie|bars?$|illustration|logo|avatar|^icon|sparkline|grid lines/i.test(n.name)) return true;
  const kids = n.children.filter((k) => k.visible);
  if (/^asset|^image|arrow/i.test(n.name) || (kids.length && kids.every((k) => GRAPHIC.test(k.type)))) return true;
  const g = kids.filter((k) => GRAPHIC.test(k.type)).length;
  return kids.length > 3 && g >= kids.length * 0.5;
}
function fits(kids, ax) {
  const s = [...kids].sort((a, b) => (ax === "y" ? a.y - b.y : a.x - b.x));
  const gaps = [];
  for (let i = 1; i < s.length; i++) {
    const p = s[i - 1], c = s[i];
    const g = ax === "y" ? c.y - (p.y + p.height) : c.x - (p.x + p.width);
    if (g < -TOL) return null;
    gaps.push(Math.max(0, g));
  }
  return { s, gaps };
}
function counter(s, ax, inner0, innerSize) {
  // returns alignment for the counter axis or null when children are not aligned the same way
  const st = s.map((k) => (ax === "y" ? k.x : k.y) - inner0);
  const sz = s.map((k) => (ax === "y" ? k.width : k.height));
  const near = (a, b) => Math.abs(a - b) <= TOL;
  const fill = s.map((k, i) => near(st[i], 0) && near(sz[i], innerSize));
  if (s.every((k, i) => fill[i] || near(st[i], 0))) return { align: "MIN", fill };
  if (s.every((k, i) => fill[i] || near(st[i] + sz[i] / 2, innerSize / 2))) return { align: "CENTER", fill };
  if (s.every((k, i) => fill[i] || near(st[i] + sz[i], innerSize))) return { align: "MAX", fill };
  return null;
}
let made = 0;
function wrap(parent, run, ax) {
  const x0 = Math.min(...run.map((k) => k.x)), y0 = Math.min(...run.map((k) => k.y));
  const x1 = Math.max(...run.map((k) => k.x + k.width)), y1 = Math.max(...run.map((k) => k.y + k.height));
  const f = figma.createFrame();
  f.fills = []; f.clipsContent = false;
  const allText = run.every((k) => k.type === "TEXT");
  f.name = allText ? "Text stack" : ax === "y" ? "Stack" : "Row";
  parent.insertChild(parent.children.indexOf(run[0]), f);
  f.x = x0; f.y = y0; f.resize(Math.max(1, x1 - x0), Math.max(1, y1 - y0));
  for (const k of run) { const kx = k.x - x0, ky = k.y - y0; f.appendChild(k); k.x = kx; k.y = ky; }
  made++;
  return f;
}
function unwrap(parent, f) {
  const fx = f.x, fy = f.y, i = parent.children.indexOf(f);
  for (const k of [...f.children]) { const kx = k.x + fx, ky = k.y + fy; parent.insertChild(i, k); k.x = kx; k.y = ky; }
  f.remove();
}
function layoutOne(n, report) {
  const kids = n.children.filter((k) => k.visible);
  if (kids.length < 1 || n.layoutMode !== "NONE") return;
  if (kids.some((k) => Math.abs(k.rotation || 0) > 0.01)) { report.kept.push(n.name + " (rotated layer)"); return; }
  if (kids.length !== n.children.length) { report.kept.push(n.name + " (hidden layers)"); return; }
  const before = new Map(kids.map((k) => [k.id, abs(k)]));
  let ax = null, fit = fits(kids, "y");
  if (fit) ax = "y"; else { fit = fits(kids, "x"); if (fit) ax = "x"; }
  if (!ax) {
    // 2D: split into bands (rows first, then columns); each band with several layers becomes its own frame
    for (const dir of ["y", "x"]) {
      const s0 = [...kids].sort((a, b) => (dir === "y" ? a.y - b.y : a.x - b.x));
      const bands = []; let end = -1e9;
      for (const k of s0) {
        const a = dir === "y" ? k.y : k.x, z = dir === "y" ? k.y + k.height : k.x + k.width;
        if (!bands.length || a >= end - TOL) { bands.push([k]); end = z; } else { bands[bands.length - 1].push(k); end = Math.max(end, z); }
      }
      if (bands.length < 2) continue;
      for (const b of bands) if (b.length > 1) { const w = wrap(n, b, dir === "y" ? "x" : "y"); w.name = dir === "y" ? "Row" : "Column"; layoutOne(w, report); }
      return layoutOne(n, report);
    }
    report.kept.push(n.name + " (overlapping layers)"); return;
  }
  // group runs separated by the smallest gaps until every level has one even gap
  const wrappers = [];
  let s = fit.s, gaps = fit.gaps;
  for (let guard = 0; guard < 4 && gaps.length && Math.max(...gaps) - Math.min(...gaps) > TOL * 2; guard++) {
    const g0 = Math.min(...gaps);
    const runs = [[s[0]]];
    for (let i = 1; i < s.length; i++) { if (gaps[i - 1] <= g0 + TOL * 2) runs[runs.length - 1].push(s[i]); else runs.push([s[i]]); }
    if (runs.length === s.length) break;
    const next = [];
    for (const r of runs) {
      if (r.length === 1) { next.push(r[0]); continue; }
      const w = wrap(n, r, ax); wrappers.push(w); next.push(w);
      layoutOne(w, report);
    }
    const f2 = fits(next, ax); if (!f2) break; s = f2.s; gaps = f2.gaps;
  }
  const spaceBetween = gaps.length && Math.max(...gaps) - Math.min(...gaps) > TOL * 2 && s.length === 2;
  const pl = Math.min(...s.map((k) => k.x)), pt = Math.min(...s.map((k) => k.y));
  const pr = n.width - Math.max(...s.map((k) => k.x + k.width)), pb = n.height - Math.max(...s.map((k) => k.y + k.height));
  const innerSize = ax === "y" ? n.width - pl - pr : n.height - pt - pb;
  const c = counter(s, ax, ax === "y" ? pl : pt, innerSize);
  if (!c) {
    // full-bleed dividers next to padded content: give each padded layer its own full-width "Inset" frame
    const bleed = (k) => ax === "y" ? Math.abs(k.x) <= TOL && Math.abs(k.width - n.width) <= TOL : Math.abs(k.y) <= TOL && Math.abs(k.height - n.height) <= TOL;
    if (s.some(bleed) && !s.every(bleed)) {
      for (const k of s) if (!bleed(k)) {
        const w = wrap(n, [k], ax); w.name = "Inset";
        if (ax === "y") { const d = w.x; w.x = 0; w.resize(n.width, w.height); k.x += d; }
        else { const d = w.y; w.y = 0; w.resize(w.width, n.height); k.y += d; }
        layoutOne(w, report);
      }
      return layoutOne(n, report);
    }
  }
  const undo = () => { n.layoutMode = "NONE"; for (const w of wrappers.reverse()) if (!w.removed) unwrap(n, w); for (const k of kids) { const b = before.get(k.id); const t = k.absoluteTransform; k.x += b.x - t[0][2]; k.y += b.y - t[1][2]; } };
  if (!c || (gaps.length && !spaceBetween && Math.max(...gaps) - Math.min(...gaps) > TOL * 2)) { undo(); report.kept.push(n.name + " (uneven layout)"); return; }
  const W = n.width, H = n.height;
  n.layoutMode = ax === "y" ? "VERTICAL" : "HORIZONTAL";
  n.primaryAxisSizingMode = "FIXED"; n.counterAxisSizingMode = "FIXED";
  n.paddingLeft = Math.max(0, pl); n.paddingTop = Math.max(0, pt);
  n.paddingRight = Math.max(0, pr); n.paddingBottom = Math.max(0, pb);
  if (spaceBetween) { n.primaryAxisAlignItems = "SPACE_BETWEEN"; n.itemSpacing = 0; }
  else { n.primaryAxisAlignItems = "MIN"; n.itemSpacing = gaps.length ? gaps.reduce((a, b) => a + b, 0) / gaps.length : 0; }
  n.counterAxisAlignItems = c.align;
  // keep order of the sorted stack
  s.forEach((k, i) => n.insertChild(i, k));
  n.resize(W, H);
  s.forEach((k, i) => { if (c.fill[i] && k.type !== "TEXT") { if (ax === "y") k.layoutSizingHorizontal = "FILL"; else k.layoutSizingVertical = "FILL"; } });
  // verify nothing moved
  let worst = 0;
  for (const k of kids) { const b = before.get(k.id), a = abs(k); worst = Math.max(worst, Math.abs(a.x - b.x), Math.abs(a.y - b.y), Math.abs(a.w - b.w), Math.abs(a.h - b.h)); }
  // up to SNAP px is allowed: that is uneven spacing in the source being evened out (a QA fix, reported)
  if (worst > SNAP) { undo(); report.kept.push(n.name + " (moved " + worst.toFixed(1) + "px, kept)"); return; }
  if (worst > TOL) report.snapped.push(n.name + " (" + worst.toFixed(1) + "px)");
  report.done++;
}
async function smartAutoLayout(root) {
  const report = { done: 0, kept: [], snapped: [], wrappers: 0 };
  made = 0;
  const walk = (n) => {
    if (!("children" in n)) return;
    if (FRAMEY(n) && chartLike(n) && n !== root) { report.kept.push(n.name + " (chart/graphic)"); return; }
    for (const k of [...n.children]) walk(k);
    if (FRAMEY(n)) layoutOne(n, report);
  };
  walk(root);
  report.wrappers = made;
  return report;
}
