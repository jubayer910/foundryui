// Deep harvest (Vigil, Hue, 2026-12): same naming, categories and placement as harvest.js, but candidates are found
// recursively down to ARGS.depth (default 6) so cards, rows, fields and controls inside panels become components too.
// Small pieces (< 64px tall) dedupe by name + size only, so repeated menu items and rows collapse to one.
// Harvest: turns blocks inside a system's product screens into library components on an additive "Foundry Library" page.
// Nothing on the source pages is edited. After all batches, run cleanup.js (QA removals, naming, atoms, relayout). Run in batches: ARGS = {system, offset, limit, roles}.
const ARGS = typeof args !== "undefined" ? args : {};
const SYSTEM = ARGS.system || "Loopo";
// ARGS.page: name of the screens page (default: first page). ARGS.minW: smallest screen width (default 1280).
const SRC = (ARGS.page && figma.root.children.find((p) => p.name === ARGS.page)) || figma.root.children[0];
const MINW = ARGS.minW || 1280;
const CONTAINER = /^(Content card|Content|Body|Main|Page body)$/;
const TEMPLATE = /^\d+\.0\b| — page\b| — 00 (Page|Overview)\b/i;
await figma.setCurrentPageAsync(SRC);
let LIB = figma.root.children.find((p) => p.name === "Foundry Library");
if (!LIB && !ARGS.dry) { LIB = figma.createPage(); LIB.name = "Foundry Library"; }

const GENERIC = /^(Frame|Group|Rectangle|Vector|Ellipse|Line) ?\d*$/;
const SKIP_SUB = /^(Menu item|Body|Spacer|Inner|Actions|Footer|Rule|Head|Head text|Title block|Items|Results|Details|Steps|Node|Content|Wrap|Row|Left|Right|Labels?)\b/;
const sig = (n, d) => { let s = n.type[0] + (n.layoutMode ? n.layoutMode[0] : ""); if (d < 3 && "children" in n) s += "(" + n.children.filter((c) => c.visible).map((c) => sig(c, d + 1)).join(",") + ")"; return s; };
const norm = (s) => s.replace(/ \/ (Hover|Selected|Active|Open|Focus|Pressed|Disabled)$/i, "").replace(/\d+/g, "#");
const named = (s) => / · |\//.test(s);

const DEPTH = ARGS.depth || 6, MW = ARGS.mw || 80, MH = ARGS.mh || 24;
const SKIP_DEEP = /^(Body|Spacer|Inner|Rule|Head text|Items|Results|Node|Content|Wrap|Left|Right|Labels?|Text|Top|Foot|Stack|Thumb|Photo|icon|Icon|Vector|Logomark|Background|Bg|Mask)\b/i;
function candidates() {
  const secs = SRC.children.filter((n) => n.type === "SECTION" && /^\d\d · /.test(n.name) && !n.name.startsWith("00"));
  const seen = new Set(); const out = [];
  const add = (n, role, sec, scr) => {
    if (!n.visible || n.width < MW || n.height < MH) return;
    if (role !== "template" && n.width >= 1200 && n.height >= 1000) return;
    if (role !== "template" && (!("findAll" in n) || n.findAll(() => true).length < 3)) return;
    const size = Math.round(n.width / 60) + "x" + Math.round(n.height / 30);
    const fp = role + "|" + (ARGS.states ? n.name.replace(/\d+/g, "#") : norm(n.name)) + "|" + size + (named(n.name) || n.height < 64 ? "" : "|" + sig(n, 0));
    if (seen.has(fp)) return; seen.add(fp);
    out.push({ id: n.id, role, sec: sec.name, scr: scr.name });
  };
  const walk = (n, d, sec, scr) => {
    for (const c of n.children || []) {
      if (!c.visible) continue;
      const skip = SKIP_DEEP.test(c.name) || GENERIC.test(c.name) || CONTAINER.test(c.name);
      const role = /^Shell\//.test(c.name) ? "shell" : d === 1 ? "overlay" : "sub";
      if (!skip) add(c, role, sec, scr);
      if ("children" in c && c.type !== "INSTANCE" && d < DEPTH) walk(c, skip ? d : d + 1, sec, scr);
    }
  };
  for (const sec of secs) for (const scr of sec.children) {
    if (scr.type !== "FRAME" || scr.width < MINW || /^Notes\b/.test(scr.name)) continue;
    if (TEMPLATE.test(scr.name) || !/ — /.test(scr.name)) add(scr, "template", sec, scr);
    walk(scr, 1, sec, scr);
  }
  // the "00" kit section: atoms (buttons, status, inputs, overlays) and the source chart kit
  const kit = SRC.children.find((n) => n.type === "SECTION" && n.name.startsWith("00"));
  if (kit) for (const f of kit.children) {
    if (f.type === "FRAME" && /^(Components|Source chart kit|Src kit)\b/.test(f.name)) walk(f, 2, kit, f);
    // Hue keeps its kit on a board: "Board / Tokens & components" > "Block / Components"
    if (f.type === "FRAME" && /^Board\b/.test(f.name)) for (const b of f.children) if (b.type === "FRAME" && /^Block \/ Components\b/.test(b.name)) walk(b, 2, kit, b);
    // Nuvio keeps each kit group on its own board: "Board / Controls", "Board / Overlays", "Board / Status pills", "Board / Data & charts"
    if (f.type === "FRAME" && /^Board \/ (Controls|Overlays|Status pills|Data & charts)\b/.test(f.name)) walk(f, 2, kit, f);
  }
  return out;
}

function inIcon(x, root) { let p = x.parent; while (p && p !== root) { if (/^(Icon|icon|Nav icon|Rail icon)\b/.test(p.name) || (p.width <= 32 && p.height <= 32)) return true; p = p.parent; } return false; }
function category(n, role) {
  const nm = n.name.toLowerCase();
  if (role === "template") return "Templates";
  if (role === "shell" || /sidebar|top bar|tab bar|breadcrumb|toolbar|editor bar|bulk action|tabs/.test(nm)) return "Navigation";
  if (/^modal/.test(nm)) return "Overlays/Modals";
  if (/^drawer/.test(nm)) return "Overlays/Drawers";
  if (/^menu|dropdown/.test(nm)) return "Overlays/Menus";
  if (/^popover|command palette|tooltip|annotation/.test(nm)) return "Overlays/Popovers";
  if (/toast|empty|banner|alert|helpful|callout/.test(nm)) return "Feedback";
  if (/kpi|stat|metric/.test(nm)) return "KPI and stats";
  if (/table|all |list|people|posts|top |up next|articles|flows$|checklist|matrix|invoices|transactions|members/.test(nm)) return "Tables and lists";
  if (/canvas|builder|editor|paper|tools|preview|zoom/.test(nm)) return "Editors";
  if (/your forms|form cards|suggest|plan card/.test(nm)) return "Cards and panels";
  // icon vectors do not count: only drawn chart geometry
  const vec = "findAll" in n ? n.findAll((x) => (x.type === "VECTOR" || x.type === "LINE") && !inIcon(x, n)).length : 0;
  const bars = "findAll" in n ? n.findAll((x) => /^bar/i.test(x.name)).length : 0;
  if (/chart|trend|heatmap|graph|cohort|retention|comparison|volume|bars|growth|revenue|best time|breakdown|sources|channels|plans|funnel/.test(nm) || bars >= 5 || vec >= 6) return "Charts";
  const rows = "findAll" in n ? n.findAll((x) => /^(row|source|item)\b/i.test(x.name)).length : 0;
  if (rows >= 3) return "Tables and lists";
  if (/header|title|head$/.test(nm)) return "Headers";
  if (/form|field|input|search|settings|select|toggle|format/.test(nm)) return "Forms";
  return "Cards and panels";
}

function keywords(n) {
  if (!("findAll" in n)) return "";
  const t = []; for (const x of n.findAll((x) => x.type === "TEXT")) { const c = x.characters.trim(); if (c && c.length < 32 && !t.includes(c)) t.push(c); if (t.length >= 8) break; }
  return t.join(", ");
}

function sectionFor(cat) {
  const name = SYSTEM + " / " + cat;
  let s = LIB.children.find((x) => x.type === "SECTION" && x.name === name);
  if (!s) { s = figma.createSection(); s.name = name; LIB.appendChild(s); s.resizeWithoutConstraints(800, 400); }
  return s;
}
function place(sec, node) {
  const PAD = 80, MAXW = 6400, GAP = 64;
  const kids = sec.children.filter((k) => k !== node);
  if (!kids.length) { node.x = PAD; node.y = PAD + 40; return; }
  const last = kids[kids.length - 1];
  let x = last.x + last.width + GAP, y = last.y;
  if (x + node.width > MAXW) { x = PAD; y = Math.max(...kids.map((k) => k.y + k.height)) + GAP; }
  node.x = x; node.y = y;
}
function fitSections() {
  let y = 0;
  const order = ["Templates", "Navigation", "Headers", "KPI and stats", "Charts", "Tables and lists", "Cards and panels", "Forms", "Editors", "Overlays/Modals", "Overlays/Drawers", "Overlays/Menus", "Overlays/Popovers", "Feedback", "Atoms"];
  const secs = LIB.children.filter((x) => x.type === "SECTION").sort((a, b) => order.indexOf(a.name.split(" / ").slice(1).join(" / ")) - order.indexOf(b.name.split(" / ").slice(1).join(" / ")));
  for (const s of secs) {
    const w = Math.max(800, ...s.children.map((k) => k.x + k.width + 80)), h = Math.max(400, ...s.children.map((k) => k.y + k.height + 80));
    s.resizeWithoutConstraints(w, h); s.x = 0; s.y = y; y += h + 240;
  }
}

// ARGS.recat: re-sort components already on the library page with the current category rules
if (ARGS.recat) {
  const moved = {};
  for (const c of LIB.findAll((n) => n.type === "COMPONENT" && n.parent.type === "SECTION")) {
    const cur = c.parent.name.split(" / ").slice(1).join(" / ");
    if (cur !== "Charts") continue;
    const full = c.name; c.name = full.split("/").pop();
    const cat = category(c, "sub"); c.name = full;
    if (cat !== cur) { const sec = sectionFor(cat); sec.appendChild(c); c.name = SYSTEM + "/" + cat.replace("Overlays/", "") + "/" + c.name.split("/").pop(); moved[cur + ">" + cat] = (moved[cur + ">" + cat] || 0) + 1; }
  }
  return moved;
}
const all = candidates();
if (ARGS.dry) { const by = {}; for (const c of all) by[c.role] = (by[c.role] || 0) + 1; const cats = {}; for (const c of all) { const k = category(await figma.getNodeByIdAsync(c.id), c.role); cats[k] = (cats[k] || 0) + 1; } return { cats, total: all.length, by, screens: new Set(all.map((c) => c.scr)).size }; }
const off = ARGS.offset || 0, lim = ARGS.limit || 20;
const done = [], errors = [];
for (const c of all.slice(off, off + lim)) {
  try {
    const src = await figma.getNodeByIdAsync(c.id);
    let cl = src.clone();
    if (cl.type === "INSTANCE") cl = cl.detachInstance();
    if (cl.type === "GROUP") { const f = figma.createFrame(); f.fills = []; f.resize(cl.width, cl.height); f.appendChild(cl); cl.x = 0; cl.y = 0; cl = f; }
    const cat = category(src, c.role);
    const sec = sectionFor(cat);
    sec.appendChild(cl);
    const comp = figma.createComponentFromNode(cl);
    const nm = src.name.replace(/ \/ (Hover|Selected|Active|Open)$/i, "").replace(/^(Panel|Modal|Drawer|Menu|Popover|Integration) (·|\/) /, "$1 ").replace(/ ?\/ ?/g, " ");
    comp.name = SYSTEM + "/" + cat.replace("Overlays/", "") + "/" + nm;
    comp.description = cat.replace("/", ", ") + ". From the " + SYSTEM + " " + c.sec.replace(/^\d\d · /, "") + " screen \"" + c.scr + "\". Content: " + keywords(src);
    place(sec, comp);
    done.push(cat);
  } catch (e) { errors.push({ src: c.id, e: String(e).slice(0, 120) }); }
}
fitSections();
const by = {}; for (const k of done) by[k] = (by[k] || 0) + 1;
return { total: all.length, offset: off, created: done.length, next: off + lim < all.length ? off + lim : null, by, errors };
