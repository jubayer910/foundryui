// Runs inside the Desktop Bridge via new Function. args: {file, sec, scr, dry?}
// Nuvio AI elements (2026-12-19): the owner drew every AI element twice, light and dark. The light copies are main
// components in section args.sec; their dark twins (same layer tree) sit in section args.scr, each with plugin data
// "pair" = its light component id. Every light paint (solid fills/strokes, text ranges, gradient stops, shadow colours)
// gets bound to a "Color" variable whose Light value is the light drawing and whose Dark value is the twin's colour, so
// an instance set to the Dark mode reproduces the owner's dark drawing.
if (figma.root.name.toLowerCase() !== String(args.file).toLowerCase()) throw new Error("wrong file " + figma.root.name);
const coll = (await figma.variables.getLocalVariableCollectionsAsync()).find((c) => c.name === "Color");
const LIGHT = coll.modes.find((m) => m.name === "Light").modeId, DARK = coll.modes.find((m) => m.name === "Dark").modeId;
const hx = (c) => [c.r, c.g, c.b].map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("");
const al = (a) => Math.round((a ?? 1) * 100) / 100;
const key = (l, la, d, da) => hx(l) + "@" + al(la) + ">" + hx(d) + "@" + al(da);
const vars = new Map();
for (const id of coll.variableIds) {
  const v = await figma.variables.getVariableByIdAsync(id);
  const l = v.valuesByMode[LIGHT], d = v.valuesByMode[DARK];
  if (l && d && l.r !== undefined && d.r !== undefined) { const k = key(l, l.a, d, d.a); if (!vars.has(k)) vars.set(k, v); }
}
let made = 0;
function varFor(l, la, d, da, role) {
  const k = key(l, la, d, da);
  if (vars.has(k)) return vars.get(k);
  if (args.dry) { made++; vars.set(k, null); return null; }
  const v = figma.variables.createVariable("ai/" + role + "/" + hx(l) + (al(la) < 1 ? "-" + Math.round(al(la) * 100) : "") + "-" + hx(d) + (al(da) < 1 ? "-" + Math.round(al(da) * 100) : ""), coll, "COLOR");
  v.setValueForMode(LIGHT, { r: l.r, g: l.g, b: l.b, a: al(la) });
  v.setValueForMode(DARK, { r: d.r, g: d.g, b: d.b, a: al(da) });
  vars.set(k, v); made++;
  return v;
}
const sec = await figma.getNodeByIdAsync(args.sec), scr = await figma.getNodeByIdAsync(args.scr);
let solid = 0, grad = 0, eff = 0, segs = 0, same = 0;
const skip = [];
function bindPaints(pa, pb, role) {
  if (!Array.isArray(pa) || !Array.isArray(pb) || pa.length !== pb.length) return null;
  let ch = false;
  const out = pa.map((p, j) => {
    const q = pb[j];
    if (p.type === "SOLID" && q.type === "SOLID") {
      if (p.boundVariables && p.boundVariables.color) return p;
      const v = varFor(p.color, p.opacity, q.color, q.opacity, role); solid++;
      if (!v) return p;
      const b = figma.variables.setBoundVariableForPaint(p, "color", v); ch = true;
      return { ...b, opacity: p.opacity ?? 1 };
    }
    if (p.type.startsWith("GRADIENT") && q.type === p.type && p.gradientStops.length === q.gradientStops.length) {
      grad++;
      const stops = p.gradientStops.map((s, i) => {
        const t = q.gradientStops[i];
        const v = varFor(s.color, s.color.a, t.color, t.color.a, "gradient");
        return v ? { position: s.position, color: s.color, boundVariables: { color: figma.variables.createVariableAlias(v) } } : s;
      });
      if (!args.dry) ch = true;
      return { ...p, gradientStops: stops };
    }
    if (p.type !== "IMAGE") skip.push(p.type + ">" + q.type);
    return p;
  });
  return ch ? out : null;
}
for (const c of sec.children) {
  const b = scr.children.find((x) => x.getPluginData("pair") === c.id);
  if (!b) { skip.push("nopair " + c.name); continue; }
  const A = [c, ...c.findAll(() => true)], B = [b, ...b.findAll(() => true)];
  if (A.length !== B.length) { skip.push("tree " + c.name); continue; }
  for (let i = 0; i < A.length; i++) {
    const n = A[i], m = B[i];
    if (n.type === "TEXT" && (n.fills === figma.mixed || m.fills === figma.mixed)) {
      const sa = n.getStyledTextSegments(["fills"]), sb = m.getStyledTextSegments(["fills"]);
      if (sa.length !== sb.length) { skip.push("segs " + c.name); continue; }
      for (let s = 0; s < sa.length; s++) {
        const r = bindPaints(sa[s].fills, sb[s].fills, "text");
        if (r && !args.dry) n.setRangeFills(sa[s].start, sa[s].end, r);
        segs++;
      }
    } else {
      for (const k of ["fills", "strokes"]) {
        const r = bindPaints(n[k], m[k], n.type === "TEXT" ? "text" : k === "strokes" ? "border" : "fill");
        if (r && !args.dry) n[k] = r;
      }
    }
    if (Array.isArray(n.effects) && n.effects.length && Array.isArray(m.effects) && m.effects.length === n.effects.length) {
      let ch = false;
      const arr = n.effects.map((e, j) => {
        const f = m.effects[j];
        if (!e.color || !f.color || e.type !== f.type || (e.boundVariables && e.boundVariables.color)) return e;
        const v = varFor(e.color, e.color.a, f.color, f.color.a, "effect"); eff++;
        if (!v) return e;
        const bnd = figma.variables.setBoundVariableForEffect(e, "color", v); ch = true;
        const keep = { ...bnd }; if (e.spread !== undefined) keep.spread = e.spread; if (e.showShadowBehindNode !== undefined) keep.showShadowBehindNode = e.showShadowBehindNode;
        return keep;
      });
      if (ch) n.effects = arr;
    }
  }
}
return { solid, grad, eff, segs, made, vars: vars.size, skip: skip.slice(0, 12), nskip: skip.length };
