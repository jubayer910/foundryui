/**
 * Gives every library component 10 search tags (owner 2026-12-19): the words people type to find it, not the
 * words drawn inside it. Runs in `npm run build` after library-finalize, so new components are tagged automatically.
 *
 *   in : lib/figma-items.json (name, category, system, drawn keywords), lib/catalog.generated.json (coded items)
 *   out: public/search/tags.json  { slug: "tag one|tag two|…" }  fetched by the library search on first use
 *        lib/search-tags.generated.json  same data, for server code and the MCP build
 *
 * Tag order is priority: what the name says it is first (round-robin across matched concepts, so a
 * "Credit card widget" gets both "credit card" and "card widget" before any second synonym), then the
 * category, then what its drawn words are about, then the system's product domain.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CONCEPTS, CATEGORY_TAGS, SYSTEM_TAGS, STOP } from "../lib/search-concepts.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
const N = 10;

/** looser chart shapes, only for components filed under Charts (there "bars" alone means a bar chart) */
const CHART_SHAPES = [
  { re: /\bbars?\b|\bcolumns?\b|\bcapsules?\b/, tags: ["bar chart", "column chart"] },
  { re: /\blines?\b|\bcurve\b/, tags: ["line chart", "trend"] },
  { re: /\barea\b/, tags: ["area chart"] },
  { re: /\bstack(ed)?\b/, tags: ["stacked bar chart"] },
  { re: /\bcells?\b|\bgrid\b|\bmatrix\b/, tags: ["heatmap"] },
];

const roundRobin = (lists) => {
  const out = [];
  for (let i = 0; lists.some((l) => i < l.length); i++) for (const l of lists) if (i < l.length) out.push(l[i]);
  return out;
};

export function tagsFor({ name, category, system, keywords = "" }) {
  const n = name.toLowerCase().replace(/[_/·•|,()]+/g, " ");
  const k = String(keywords).toLowerCase().replace(/[_/·•|,()]+/g, " ");
  const fromName = CONCEPTS.filter((c) => c.re.test(n)).map((c) => c.tags);
  if (category === "Charts") fromName.unshift(...CHART_SHAPES.filter((c) => c.re.test(n)).map((c) => c.tags));
  const fromWords = CONCEPTS.filter((c) => !c.nameOnly && !c.re.test(n) && c.re.test(k)).map((c) => c.tags);
  const cat = CATEGORY_TAGS[category] ?? [];
  const sys = SYSTEM_TAGS[system] ?? [];
  // the name's own meaningful words (e.g. "harbor", "keyholder") stay findable too
  const own = n.split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w) && /^[a-z][a-z-]*$/.test(w));

  const out = [];
  const add = (t) => {
    const v = t.trim();
    if (v && !out.includes(v) && out.length < N) out.push(v);
  };
  const named = roundRobin(fromName);
  named.slice(0, 6).forEach(add);
  cat.slice(0, 2).forEach(add);
  roundRobin(fromWords).slice(0, 2).forEach(add);
  if (sys[0]) add(sys[0]);
  named.slice(6).forEach(add);
  cat.slice(2).forEach(add);
  roundRobin(fromWords).slice(2).forEach(add);
  sys.slice(1).forEach(add);
  own.forEach(add);
  return out;
}

const items = read("lib/figma-items.json");
const catalog = read("lib/catalog.generated.json");
const CODE_CATEGORY = { tokens: "Foundations", cx: "Foundations", icons: "Foundations", "chart-kit": "Foundations", button: "Atoms", "icon-button": "Atoms", badge: "Atoms", "delta-chip": "Atoms", "avatar-group": "Atoms", input: "Forms", "search-field": "Forms", select: "Forms", switch: "Forms", checkbox: "Forms", "segmented-control": "Forms", tabs: "Navigation", "sidebar-nav": "Navigation", tooltip: "Popovers", "dropdown-menu": "Menus", dialog: "Modals", "kpi-card": "KPI and stats", "ranked-list": "Tables and lists", "data-table": "Tables and lists", "empty-state": "Feedback" };

const map = {};
for (const i of catalog.items) {
  const category = CODE_CATEGORY[i.slug] ?? (i.category === "charts" ? "Charts" : "Cards and panels");
  // hand-written tags of the coded items lead, then the generated ones
  const own = (i.tags ?? []).map((t) => String(t).toLowerCase());
  map[i.slug] = [...new Set([...own, ...tagsFor({ name: i.name, category, system: "loopo", keywords: i.description })])].slice(0, N);
}
for (const f of items) map[f.slug] = tagsFor(f);

const short = Object.values(map).filter((t) => t.length < N).length;
const packed = Object.fromEntries(Object.entries(map).map(([s, t]) => [s, t.join("|")]));
fs.mkdirSync(path.join(root, "public/search"), { recursive: true });
fs.writeFileSync(path.join(root, "public/search/tags.json"), JSON.stringify(packed));
fs.writeFileSync(path.join(root, "lib/search-tags.generated.json"), JSON.stringify(packed));
console.log(`search-tags: ${Object.keys(map).length} components tagged, ${short} with fewer than ${N} tags`);
