// dark-bind.js: Dark mode for a system's Figma file in one tool (Vigil, 2026-12; method = dark-mode/BRIEF.md,
// ladder = REVISION 2 LADDER FINAL + corrections, gotchas = side-session-notes dark-mode-learnings.md).
// Runs inside the Desktop Bridge via new Function. args: {file, phase: "plan"|"bind"|"inst", budget?, cursor?}
//  plan: walks every paint on Foundry Library mains, the mains they use on other pages and Foundry Icons, gives each
//        (hex, alpha, role) a variable in the local "Color" collection (Light = the exact original, Dark = from the
//        neutral ladder / lifted accent) -> nothing is bound yet. Returns counts.
//  bind: binds main-component paints (fills, strokes, text segments, effects) to those variables. Cursor + budget.
//  inst: binds instance sublayer paints that are still unbound (overrides). Cursor + budget.
// Light stays pixel-identical: the alpha lives in the variable (paint opacity then equals it), never re-applied.
if (figma.root.name.toLowerCase() !== String(args.file).toLowerCase()) throw new Error("wrong file " + figma.root.name);
figma.skipInvisibleInstanceChildren = false;
const T0 = Date.now(), BUDGET = args.budget || 25000;
const LIB = figma.root.children.find((p) => p.name === "Foundry Library");
await LIB.loadAsync();
const ICONS = figma.root.children.find((p) => p.name === "Foundry Icons");
if (ICONS) await ICONS.loadAsync();

// ---------- colour maths
const to255 = (c) => Math.round(c * 255);
const hexOf = (c) => "#" + [c.r, c.g, c.b].map((v) => to255(v).toString(16).padStart(2, "0")).join("");
const rgbOf = (h) => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 });
const hsl = ({ r, g, b }) => { const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0; if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; } return { h, s, l, c: mx - mn }; };
const fromHsl = (h, s, l) => { if (!s) return { r: l, g: l, b: l }; const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q; const f = (t) => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; }; return { r: f(h + 1 / 3), g: f(h), b: f(h - 1 / 3) }; };
const mix = (a, b, t) => ({ r: a.r + (b.r - a.r) * t, g: a.g + (b.g - a.g) * t, b: a.b + (b.b - a.b) * t });
const lum = ({ r, g, b }) => { const f = (v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)); return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const neutral = (c) => hsl(c).c < 0.06;

// ---------- the ladder (REVISION 2 FINAL + corrections)
const L = { shell: "#0b0b0b", page: "#101010", sunken: "#0d0d0d", card: "#161616", hover: "#1f1f1f", selected: "#232323", overlay: "#1c1c1c",
  divider: "#222222", border: "#262626", strong: "#333333", control: "#666666", t1: "#ededed", t2: "#b4b4b4", t3: "#999999", t4: "#8f8f8f", track: "#262626" };
const CARD = rgbOf(L.card);

// dark value + semantic name for one (colour, alpha, role, ctx)
function darkOf(c, a, role, ctx) {
  const { h, s, l } = hsl(c);
  if (neutral(c)) {
    if (role === "on-brand" || role === "image") return [c, a, role === "image" ? "image/keep" : "on-brand/keep"];
    if (role === "text" || role === "icon") {
      if (l < 0.25) return [rgbOf(L.t1), a, role + "/primary"];
      if (l < 0.45) return [rgbOf(L.t2), a, role + "/secondary"];
      if (l < 0.62) return [rgbOf(L.t3), a, role + "/muted"];
      if (l < 0.9) return [rgbOf(L.t4), a, role + "/faint"];
      return [rgbOf(L.t1), a, role + "/inverse"];
    }
    if (role === "border") {
      if (l > 0.9) return [rgbOf(ctx.overlay ? "#2e2e2e" : L.divider), a, "border/subtle"];
      if (l > 0.8) return [rgbOf(L.border), a, "border/default"];
      if (l > 0.62) return [rgbOf(L.strong), a, "border/strong"];
      if (l > 0.3) return [rgbOf(L.control), a, "border/control"];
      return [rgbOf("#8f8f8f"), a, "border/inverse"];
    }
    if (role === "effect") return l > 0.6 ? [c, Math.min(a, 0.04), "effect/highlight"] : [{ r: 0, g: 0, b: 0 }, Math.min(1, a * 2.2), "effect/shadow"];
    // fills (bg / surface / chart)
    if (a < 1 && l < 0.2) return [c, a, "overlay/scrim"]; // black scrims over camera images stay
    if (a < 1 && l > 0.9) return [{ r: 1, g: 1, b: 1 }, Math.min(a, 0.08), "overlay/sheen"];
    if (l >= 0.985) {
      if (ctx.overlay) return [rgbOf(L.overlay), a, "bg/overlay"];
      if (ctx.big) return [rgbOf(L.page), a, "bg/panel"];
      if (ctx.knob) return [rgbOf("#ededed"), a, "surface/knob"];
      return [rgbOf(L.card), a, "bg/card"];
    }
    if (l >= 0.94) return ctx.big ? [rgbOf(L.page), a, "bg/page"] : ctx.root ? [rgbOf(L.card), a, "bg/card-tint"] : [rgbOf(L.hover), a, "surface/subtle"];
    if (l >= 0.86) return [rgbOf(L.track), a, "surface/track"];
    if (l >= 0.65) return [rgbOf("#3a3a3a"), a, "surface/strong"];
    if (l >= 0.35) return [rgbOf("#5c5c5c"), a, "surface/mid"];
    return [rgbOf("#2e2e2e"), a, "surface/inverse"]; // dark tooltips / dark chips lift one step above the overlay
  }
  // coloured
  if (role === "text" || role === "icon" || role === "border") {
    const nl = Math.max(l, role === "border" ? 0.55 : 0.7);
    return [fromHsl(h, Math.min(1, s * (l < 0.5 ? 1 : 0.95)), nl), a, role + "/accent"];
  }
  if (role === "effect") return [c, a, "effect/glow"];
  if (role === "on-brand") return [c, a, "on-brand/accent"];
  if (a <= 0.35) return [c, Math.min(0.35, a * 1.6 + 0.02), "tint/accent"]; // soft tints: same hue, a little stronger on dark
  if (l > 0.82) return [mix(CARD, fromHsl(h, s, 0.55), 0.2), a, "tint/solid"]; // pastel solid tints become deep tints
  if (l < 0.32) return [fromHsl(h, s, 0.45), a, "accent/lifted"];
  return [c, a, role === "chart" ? "chart/series" : "brand/fill"];
}

// ---------- walk
const isIconNode = (n) => { let p = n; for (let i = 0; i < 6 && p; i++, p = p.parent) { if (/^(Icon|icon|Foundry)\//.test(p.name) || p.getPluginData && p.getPluginData("fu-icon") === "1") return true; if (p.type === "COMPONENT" && p.parent && p.parent.type === "SECTION") break; } return n.type === "VECTOR" && n.width <= 32 && n.height <= 32; };
const rootOf = (n) => { let p = n; while (p.parent && !(p.parent.type === "SECTION" || p.parent.type === "PAGE")) p = p.parent; return p; };
const overlayRoot = (r) => r && r.parent && r.parent.type === "SECTION" && /Overlays|Popovers|Menus|Modals|Drawers/.test(r.parent.name);
function backdrop(n) { let p = n.parent; while (p && p.type !== "SECTION" && p.type !== "PAGE") { if ("fills" in p && Array.isArray(p.fills)) { const f = p.fills.find((x) => x.visible !== false && (x.type === "SOLID" || x.type === "IMAGE")); if (f) return f; } if (p.type === "COMPONENT" && p.parent && p.parent.type === "SECTION") break; p = p.parent; } return null; }
function roleOf(n, kind) {
  if (kind === "effect") return "effect";
  if (kind === "stroke") return isIconNode(n) ? "icon" : n.type === "TEXT" ? "text" : "border";
  if (n.type === "TEXT") { const b = backdrop(n); if (b && b.type === "IMAGE") return "image"; if (b && b.type === "SOLID") { const bh = hsl(b.color); if ((bh.c > 0.25 && bh.l < 0.75 && (b.opacity ?? 1) > 0.6) || (bh.l < 0.3 && (b.opacity ?? 1) > 0.5)) return "on-brand"; } return "text"; }
  if (isIconNode(n)) { const b = backdrop(n); if (b && b.type === "SOLID") { const bh = hsl(b.color); if ((bh.c > 0.25 && bh.l < 0.75 && (b.opacity ?? 1) > 0.6) || (bh.l < 0.3 && (b.opacity ?? 1) > 0.5)) return "on-brand"; } return "icon"; }
  if (n.type === "VECTOR" || n.type === "LINE" || n.type === "ELLIPSE" || /^(bar|line|area|series|cell|dot|seg)/i.test(n.name)) return "chart";
  return "fill";
}
const ctxOf = (n) => { const r = rootOf(n); return { root: n === r, overlay: overlayRoot(r) && n === r, big: n.width >= 900 && n.height >= 500, knob: n.width <= 22 && n.height <= 22 && n.type === "ELLIPSE" }; };

// targets: mains on Foundry Library, Foundry Icons, and every main their instances use (any page)
async function mains() {
  const out = new Set(), queue = [];
  for (const s of LIB.children) if (s.type === "SECTION") for (const c of s.children) if (c.type === "COMPONENT") queue.push(c);
  if (ICONS) for (const c of ICONS.findAll((n) => n.type === "COMPONENT")) queue.push(c);
  while (queue.length) {
    const c = queue.pop(); if (out.has(c)) continue; out.add(c);
    const ins = c.findAll((n) => n.type === "INSTANCE");
    const ms = await Promise.all(ins.map((i) => i.getMainComponentAsync()));
    for (const m of ms) if (m && !m.remote && !out.has(m)) queue.push(m);
  }
  return [...out];
}
// own (non-instance-sublayer) nodes of a main
const own = (c) => { const r = [c]; const walk = (n) => { for (const k of n.children || []) { r.push(k); if (k.type !== "INSTANCE") walk(k); } }; walk(c); return r; };

const COLL_NAME = "Color";
let coll = (await figma.variables.getLocalVariableCollectionsAsync()).find((c) => c.name === COLL_NAME);
const vars = new Map(); // key -> Variable
if (coll) for (const v of await Promise.all(coll.variableIds.map((id) => figma.variables.getVariableByIdAsync(id)))) if (v) vars.set(v.description.split(" · ")[0], v);
const keyOf = (c, a, role, ctx) => hexOf(c) + "|" + Math.round(a * 100) + "|" + role + "|" + (ctx.overlay ? "o" : ctx.big ? "b" : ctx.knob ? "k" : ctx.root ? "r" : "");
const SCOPES = { text: ["TEXT_FILL"], icon: ["SHAPE_FILL", "STROKE_COLOR"], border: ["STROKE_COLOR"], effect: ["EFFECT_COLOR"], fill: ["FRAME_FILL", "SHAPE_FILL"], chart: ["SHAPE_FILL", "FRAME_FILL", "STROKE_COLOR"], "on-brand": ["TEXT_FILL", "SHAPE_FILL", "STROKE_COLOR"], image: ["TEXT_FILL", "SHAPE_FILL"] };

function paintsOf(n) {
  const out = [];
  if ("fills" in n) {
    if (n.type === "TEXT" && n.fills === figma.mixed) { for (const seg of n.getStyledTextSegments(["fills"])) seg.fills.forEach((p, i) => out.push({ kind: "seg", seg, i, p })); }
    else if (Array.isArray(n.fills)) n.fills.forEach((p, i) => out.push({ kind: "fill", i, p }));
  }
  if ("strokes" in n && Array.isArray(n.strokes)) n.strokes.forEach((p, i) => out.push({ kind: "stroke", i, p }));
  if ("effects" in n && Array.isArray(n.effects)) n.effects.forEach((e, i) => { if (e.color && (e.type === "DROP_SHADOW" || e.type === "INNER_SHADOW")) out.push({ kind: "effect", i, p: e }); });
  return out;
}
const bound = (p) => !!(p.boundVariables && p.boundVariables.color);

if (args.phase === "plan") {
  if (!coll) { coll = figma.variables.createVariableCollection(COLL_NAME); coll.renameMode(coll.modes[0].modeId, "Light"); coll.addMode("Dark"); }
  const LIGHT = coll.modes.find((m) => m.name === "Light").modeId, DARK = coll.modes.find((m) => m.name === "Dark").modeId;
  const ms = await mains(); const count = new Map(); const names = new Set([...vars.values()].map((v) => v.name));
  // every node: own layers and instance sublayers (their overrides need variables too)
  for (const c of ms) for (const n of [c, ...c.findAll(() => true)]) for (const x of paintsOf(n)) {
    if (x.p.type !== "SOLID" && x.kind !== "effect") continue;
    if (x.p.visible === false || bound(x.p)) continue;
    const role = roleOf(n, x.kind === "seg" ? "fill" : x.kind), ctx = ctxOf(n);
    const col = x.kind === "effect" ? x.p.color : x.p.color, a = x.kind === "effect" ? x.p.color.a : (x.p.opacity ?? 1);
    const k = keyOf(col, a, role, ctx); count.set(k, (count.get(k) || 0) + 1);
    if (vars.has(k)) continue;
    const [dc, da, sem] = darkOf({ r: col.r, g: col.g, b: col.b }, a, role, ctx);
    let nm = sem + "-" + hexOf(col).slice(1) + (a < 1 ? "-a" + Math.round(a * 100) : ""); while (names.has(nm)) nm += "x"; names.add(nm);
    const v = figma.variables.createVariable(nm, coll, "COLOR");
    v.scopes = SCOPES[role] || ["ALL_FILLS", "STROKE_COLOR"];
    v.setValueForMode(LIGHT, { r: col.r, g: col.g, b: col.b, a });
    v.setValueForMode(DARK, { r: dc.r, g: dc.g, b: dc.b, a: da });
    v.description = k;
    vars.set(k, v);
  }
  for (const [k, v] of vars) v.description = k + " · " + (count.get(k) || 0) + " uses";
  return { mains: ms.length, vars: vars.size, uses: [...count.values()].reduce((a, b) => a + b, 0) };
}

// ---------- bind (mains) / inst (instance sublayers)
function bindNode(n) {
  let done = 0, miss = 0;
  const ctx = ctxOf(n);
  const pick = (p, kind) => { const col = p.color, a = kind === "effect" ? p.color.a : (p.opacity ?? 1); return vars.get(keyOf(col, a, roleOf(n, kind === "seg" ? "fill" : kind), ctx)); };
  if ("fills" in n && n.type === "TEXT" && n.fills === figma.mixed) {
    for (const seg of n.getStyledTextSegments(["fills"])) {
      const arr = seg.fills.slice(); let ch = false;
      arr.forEach((p, i) => { if (p.type !== "SOLID" || bound(p) || p.visible === false) return; const v = pick(p, "seg"); if (!v) { miss++; return; } arr[i] = figma.variables.setBoundVariableForPaint(p, "color", v); ch = true; done++; });
      if (ch) n.setRangeFills(seg.start, seg.end, arr);
    }
  } else if ("fills" in n && Array.isArray(n.fills)) {
    const arr = n.fills.slice(); let ch = false;
    arr.forEach((p, i) => { if (p.type !== "SOLID" || bound(p) || p.visible === false) return; const v = pick(p, "fill"); if (!v) { miss++; return; } arr[i] = figma.variables.setBoundVariableForPaint(p, "color", v); ch = true; done++; });
    if (ch) n.fills = arr;
  }
  if ("strokes" in n && Array.isArray(n.strokes)) {
    const arr = n.strokes.slice(); let ch = false;
    arr.forEach((p, i) => { if (p.type !== "SOLID" || bound(p) || p.visible === false) return; const v = pick(p, "stroke"); if (!v) { miss++; return; } arr[i] = figma.variables.setBoundVariableForPaint(p, "color", v); ch = true; done++; });
    if (ch) n.strokes = arr;
  }
  if ("effects" in n && Array.isArray(n.effects) && n.effects.length) {
    const arr = n.effects.slice(); let ch = false;
    arr.forEach((e, i) => { if (!e.color || !(e.type === "DROP_SHADOW" || e.type === "INNER_SHADOW") || (e.boundVariables && e.boundVariables.color)) return; const v = pick(e, "effect"); if (!v) { miss++; return; }
      const b = figma.variables.setBoundVariableForEffect(e, "color", v); const keep = { ...b }; if (e.spread !== undefined) keep.spread = e.spread; if (e.showShadowBehindNode !== undefined) keep.showShadowBehindNode = e.showShadowBehindNode; arr[i] = keep; ch = true; done++; });
    if (ch) n.effects = arr;
  }
  return [done, miss];
}
const ms = await mains();
let nodes = [];
if (args.phase === "bind") for (const c of ms) nodes.push(...own(c));
else for (const c of ms) for (const i of c.findAll((n) => n.type === "INSTANCE")) nodes.push(...i.findAll(() => true));
// fonts for text fill changes, all at once
const fonts = new Map(); for (const n of nodes) if (n.type === "TEXT" && n.characters.length) for (const f of n.getRangeAllFontNames(0, n.characters.length)) fonts.set(f.family + "|" + f.style, f);
await Promise.all([...fonts.values()].map((f) => figma.loadFontAsync(f).catch(() => null)));
let i = args.cursor || 0, done = 0, miss = 0, err = [];
for (; i < nodes.length; i++) {
  if ((i & 127) === 0 && Date.now() - T0 > BUDGET) break;
  const n = nodes[i];
  if (n.type === "TEXT" && n.hasMissingFont) continue;
  try { const [d, m] = bindNode(n); done += d; miss += m; } catch (e) { if (err.length < 8) err.push(n.id + ": " + String(e).slice(0, 100)); }
}
return { phase: args.phase, total: nodes.length, next: i < nodes.length ? i : null, bound: done, miss, err };
