// Deep variant (Vigil, Hue): run after harvest-deep.js. Small controls (buttons, chips, fields, menu rows) move to Atoms
// instead of being removed; only near-empty pieces and exact visual duplicates are removed.
// Run once after all harvest.js batches. QA removals, atoms from the "00" components section, naming, relayout.
const S = typeof args !== "undefined" && args.system ? args.system : "Loopo";
const LIB = figma.root.children.find((p) => p.name === "Foundry Library");
await figma.setCurrentPageAsync(LIB);
// 1. remove near-empty pieces and exact duplicates (same size + same text); small controls become Atoms
let removed = 0, atoms = 0;
const atomSec = (() => { const nm = S + " / Atoms"; let s = LIB.children.find((x) => x.type === "SECTION" && x.name === nm); if (!s) { s = figma.createSection(); s.name = nm; LIB.appendChild(s); } return s; })();
const dup = new Set();
for (const c of LIB.findAll((n) => n.type === "COMPONENT" && n.parent.type === "SECTION")) {
  const all = c.findAll(() => true);
  const texts = all.filter((x) => x.type === "TEXT");
  // colour and opacity are part of the key: a disabled or recoloured variant is not a duplicate
  const paints = all.map((x) => (x.visible ? "" : "h") + ("fills" in x && Array.isArray(x.fills) ? x.fills.filter((f) => f.type === "SOLID").map((f) => Math.round(f.color.r * 255) + "," + Math.round(f.color.g * 255) + "," + Math.round(f.color.b * 255)).join(";") : "")).join("/");
  const key = Math.round(c.width) + "x" + Math.round(c.height) + "|" + texts.map((x) => x.characters).join("|") + "|" + all.length + "|" + c.opacity + "|" + paints;
  // empty = nothing visible is drawn (a styled chip with one label, or a meter of plain rects, is not empty)
  const drawn = (x) => x.visible && (("fills" in x && Array.isArray(x.fills) && x.fills.some((f) => f.visible !== false && (f.opacity ?? 1) > 0)) || ("strokes" in x && Array.isArray(x.strokes) && x.strokes.some((f) => f.visible !== false)));
  const empty = all.length === 0 ? !drawn(c) : (texts.length === 0 && all.every((x) => x.type === "FRAME" || x.type === "RECTANGLE") && !drawn(c) && !all.some(drawn));
  if (empty || dup.has(key)) { c.remove(); removed++; continue; }
  dup.add(key);
  if (c.height <= 48 && c.width <= 360 && !/Templates|Navigation/.test(c.parent.name)) { atomSec.appendChild(c); atoms++; c.name = S + "/Atoms/" + c.name.split("/").pop(); }
}
// 2. names: "Panel X" -> "X card", "Modal X" -> "X modal", duplicates get their first text
const nice = (short) => {
  let s = short.replace(/ — UX Improved/, "").replace(/^(.+?) — 00 (Page|Overview)\b.*$/i, "$1 page");
  if (/^\d+\.0\b| — page\b/i.test(s)) s = s.replace(/^\d+\.0 ?·? ?/, "").replace(/ — page\b.*$/i, "").replace(/ — /g, ", ") + " page";
  s = s.replace(/^Panel (.+)$/, "$1 card").replace(/^Card (.+)$/, "$1 card").replace(/^KPI (.+)$/, "$1 KPI").replace(/^Chart (.+)$/, "$1 chart").replace(/^Table (.+)$/, "$1 table").replace(/^Modal (.+)$/, "$1 modal").replace(/^Drawer (.+)$/, "$1 drawer").replace(/^Menu (.+)$/, "$1 menu").replace(/^Popover (.+)$/, "$1 popover").replace(/^Integration (.+)$/, "$1 integration card").replace(/^Shell /, "").replace(/ · /g, ", ");
  return s.charAt(0).toUpperCase() + s.slice(1);
};
const firstText = (n) => n.findAll((x) => x.type === "TEXT").map((x) => x.characters.trim()).find((c) => c && c.length < 28) || "";
const seen = new Set();
for (const c of LIB.findAll((n) => (n.type === "COMPONENT" && n.parent.type === "SECTION") || n.type === "COMPONENT_SET")) {
  const cat = c.parent.name.split(" / ").slice(1).join(" / ");
  let nm = cat === "Atoms" ? c.name.split("/").pop() : nice(c.name.split("/").pop());
  // bare type names ("Modal", "Chart") take their own heading: "Invite members modal"
  const bare = nm.match(/^(Modal|Drawer|Menu|Popover|Chart|Widget|Card|Form|Table|Toolbar|Submenu|Tooltip card)$/);
  if (bare && firstText(c)) nm = firstText(c) + " " + bare[1].toLowerCase();
  if (seen.has(cat + "|" + nm)) nm += ", " + (firstText(c) || Math.round(c.width));
  seen.add(cat + "|" + nm);
  c.name = S + "/" + cat.replace("Overlays/", "Overlays - ") + "/" + nm;
}
// 3. light section backgrounds + shelf relayout, sections stacked in catalogue order
const order = ["Templates", "Navigation", "Headers", "KPI and stats", "Charts", "Tables and lists", "Cards and panels", "Forms", "Editors", "Overlays/Modals", "Overlays/Drawers", "Overlays/Menus", "Overlays/Popovers", "Feedback", "Atoms"];
const secs = LIB.children.filter((x) => x.type === "SECTION").sort((a, b) => order.indexOf(a.name.split(" / ").slice(1).join(" / ")) - order.indexOf(b.name.split(" / ").slice(1).join(" / ")));
let Y = 0; const counts = {};
for (const s of secs) {
  s.fills = [{ type: "SOLID", color: { r: 0.957, g: 0.957, b: 0.949 } }];
  const kids = [...s.children].sort((a, b) => b.height - a.height);
  let x = 80, y = 140, rowH = 0;
  for (const k of kids) { if (x + k.width > 6400 && x > 80) { x = 80; y += rowH + 64; rowH = 0; } k.x = x; k.y = y; x += k.width + 64; rowH = Math.max(rowH, k.height); }
  s.resizeWithoutConstraints(Math.max(...kids.map((k) => k.x + k.width)) + 80, y + rowH + 80); s.x = 0; s.y = Y; Y += s.height + 240;
  counts[s.name] = kids.length;
}
return { removed, atoms, counts };
