// Runs inside the Desktop Bridge (via new Function). args: {sys, file, url}
// Maps every Foundry Library main component to its instance on the "Foundry Library · Dark" page (frames set to the
// Dark mode) and dumps the colour variables (light/dark values per mode name) -> data-dark/<sys>/pairs.json, vars.json.
if (figma.root.name.toLowerCase() !== args.file.toLowerCase()) throw new Error("wrong file " + figma.root.name);
const D = figma.root.children.find((p) => p.name === "Foundry Library · Dark");
if (!D) throw new Error("no Foundry Library · Dark page");
await D.loadAsync();
await figma.root.children.find((p) => p.name === "Foundry Library").loadAsync();
const COLS = new Map((await figma.variables.getLocalVariableCollectionsAsync()).map((c) => [c.id, c]));
const pairs = [], seen = new Set(), dup = [], size = [];
for (const f of D.children) {
  // only the per-category frames that set the Dark mode themselves (the hero pair mixes Light and Dark copies)
  if (!("findAll" in f) || !Object.keys(f.explicitVariableModes || {}).length) continue;
  for (const i of f.findAll((n) => n.type === "INSTANCE" && !n.id.startsWith("I"))) {
    // compare frames hold Light / Original copies too: keep only instances that really resolve to the mode named "Dark"
    const rm = i.resolvedVariableModes || {};
    if (!Object.keys(rm).some((cid) => { const col = COLS.get(cid); return col && col.modes.some((m) => m.modeId === rm[cid] && m.name === "Dark"); })) continue;
    const mc = await i.getMainComponentAsync(); if (!mc) continue;
    let p = mc.parent; while (p && p.type !== "PAGE") p = p.parent;
    if (!p || p.name !== "Foundry Library") continue;
    if (seen.has(mc.id)) { dup.push(mc.id); continue; }
    seen.add(mc.id); pairs.push([mc.id, i.id]);
    if (Math.abs(i.width - mc.width) > 0.5 || Math.abs(i.height - mc.height) > 0.5) size.push(mc.id);
  }
}
const hex = (c) => "#" + [c.r, c.g, c.b].map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("");
const vars = [];
for (const v of await figma.variables.getLocalVariablesAsync("COLOR")) {
  const col = await figma.variables.getVariableCollectionByIdAsync(v.variableCollectionId);
  const m = {}; for (const md of col.modes) { const x = v.valuesByMode[md.modeId]; if (x && x.r !== undefined) m[md.name] = [hex(x), Math.round((x.a ?? 1) * 100) / 100]; }
  vars.push({ n: v.name, m });
}
// sanity check: paints on the dark instances must already hold the Dark values (resolveForConsumer) and the
// variable alpha must equal the paint opacity; otherwise the serializer would need to resolve them itself
const vc = new Map(), gv = async (id) => { if (!vc.has(id)) vc.set(id, await figma.variables.getVariableByIdAsync(id)); return vc.get(id); };
let checked = 0, mismatch = 0;
const near = (a, b) => Math.abs(a.r - b.r) + Math.abs(a.g - b.g) + Math.abs(a.b - b.b) < 0.01;
for (const [, iid] of pairs) {
  if (checked > (args.checkLimit || 6000)) break;
  const inst = await figma.getNodeByIdAsync(iid);
  for (const n of [inst, ...inst.findAll(() => true)]) for (const k of ["fills", "strokes"]) {
    if (!Array.isArray(n[k])) continue;
    for (const p of n[k]) if (p.type === "SOLID" && p.boundVariables && p.boundVariables.color) {
      const v = await gv(p.boundVariables.color.id); if (!v) continue;
      const r = v.resolveForConsumer(n).value; checked++;
      if (!near(r, p.color) || Math.abs((r.a ?? 1) - (p.opacity ?? 1)) > 0.01) mismatch++;
    }
  }
}
await fetch(args.url + "/pairs?system=" + args.sys, { method: "POST", body: JSON.stringify(pairs) });
await fetch(args.url + "/vars?system=" + args.sys, { method: "POST", body: JSON.stringify(vars) });
return { pairs: pairs.length, dup, size, vars: vars.length, checked, mismatch };
