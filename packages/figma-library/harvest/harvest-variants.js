// harvest-variants.js // Variants (Vigil, Hue, 2026-12): clones a system's own atoms (from its "00" kit board or its Foundry Library page)
// into the "<System> / Atoms" section as new components, with text and colour changes taken from the system itself.
// Nothing on the source pages is edited. args: {system, specs: [{base, name, texts?, dots?, opacity?, desc?}]}
//   base: node id to clone; texts: {"<layer name or #index>": "new text"} (index = nth TEXT in the clone)
//   dots: hex colour for layers named Dot/Rect (status colour); opacity: whole-component opacity (disabled state)
const ARGS = typeof args !== "undefined" ? args : {};
const S = ARGS.system;
const LIB = figma.root.children.find((p) => p.name === "Foundry Library");
await LIB.loadAsync();
const nm = S + " / Atoms";
let sec = LIB.children.find((x) => x.type === "SECTION" && x.name === nm);
if (!sec) { sec = figma.createSection(); sec.name = nm; LIB.appendChild(sec); }
const have = new Set(sec.children.map((c) => c.name.split("/").pop()));
const hex = (h) => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 });
const kw = (n) => { const t = []; for (const x of n.findAll((x) => x.type === "TEXT")) { const c = x.characters.trim(); if (c && c.length < 32 && !t.includes(c)) t.push(c); if (t.length >= 8) break; } return t.join(", "); };
let x = 80, y = Math.max(140, ...sec.children.map((k) => k.y + k.height)) + 64, rowH = 0;
const made = [], skipped = [], errors = [];
// load every font the clones will need in one go: awaiting inside the loop is very slow in a background plugin
const fontSet = new Map();
for (const sp of ARGS.specs || []) { if (!sp.texts) continue; const src = await figma.getNodeByIdAsync(sp.base); if (!src) continue; for (const t of src.findAll((n) => n.type === "TEXT")) for (const f of t.getRangeAllFontNames(0, t.characters.length)) fontSet.set(f.family + "|" + f.style, f); }
await Promise.all([...fontSet.values()].map((f) => figma.loadFontAsync(f)));
const bases = new Map(); for (const sp of ARGS.specs || []) if (!bases.has(sp.base)) bases.set(sp.base, await figma.getNodeByIdAsync(sp.base));
for (const sp of ARGS.specs || []) {
  if (have.has(sp.name)) { skipped.push(sp.name); continue; }
  try {
    const src = bases.get(sp.base);
    let cl = src.clone();
    if (cl.type === "INSTANCE") cl = cl.detachInstance();
    if (cl.type === "COMPONENT") { const f = figma.createFrame(); f.fills = []; f.resize(cl.width, cl.height); for (const k of [...cl.children]) f.appendChild(k); f.fills = cl.fills; f.strokes = cl.strokes; f.cornerRadius = cl.cornerRadius; f.effects = cl.effects; cl.remove(); cl = f; }
    sec.appendChild(cl);
    const texts = cl.findAll((n) => n.type === "TEXT");
    for (const [k, v] of Object.entries(sp.texts || {})) {
      const t = k.startsWith("#") ? texts[Number(k.slice(1))] : texts.find((n) => n.name === k);
      if (!t) continue;
      t.characters = v;
      if (t.name !== "Label" && t.name !== "Count" && !/^(Value|Field label|Tray title)$/.test(t.name)) t.name = v.slice(0, 40);
    }
    if (sp.dots) for (const d of cl.findAll((n) => /^(Dot|Rect)$/.test(n.name) && "fills" in n)) d.fills = [{ type: "SOLID", color: hex(sp.dots) }];
    if (sp.opacity != null) cl.opacity = sp.opacity;
    const comp = figma.createComponentFromNode(cl);
    comp.name = S + "/Atoms/" + sp.name;
    comp.description = "Atoms. " + (sp.desc || "A " + S + " part built from the system's own kit board.") + " Content: " + kw(comp);
    if (x + comp.width > 6400 && x > 80) { x = 80; y += rowH + 64; rowH = 0; }
    comp.x = x; comp.y = y; x += comp.width + 64; rowH = Math.max(rowH, comp.height);
    have.add(sp.name); made.push(sp.name);
  } catch (e) { errors.push(sp.name + ": " + String(e).slice(0, 100)); }
}
sec.resizeWithoutConstraints(Math.max(sec.width, ...sec.children.map((k) => k.x + k.width + 80)), Math.max(...sec.children.map((k) => k.y + k.height + 80)));
let Y = 0; for (const s of LIB.children.filter((n) => n.type === "SECTION")) { s.y = Y; Y += s.height + 240; }
return { made: made.length, skipped, errors, total: sec.children.length };
