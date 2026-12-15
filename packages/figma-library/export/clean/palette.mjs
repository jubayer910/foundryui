// Per-system colour tokens for the clean printer.
// Every solid colour used across a system's Figma trees is counted. Colours the system's measured shell theme names
// (apps/mcp/shell-kit/themes.json, --ig-*) get that semantic name (ink, muted, line, accent …); other colours used in
// at least MIN components get a scale name from their OKLCH hue and lightness (neutral-500, blue-600 …). The rest stay
// literal hex in the output, so a rare one-off colour is visible in review instead of hiding behind a fake token.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const IG_TO_FU = [
  ["card", "surface"], ["surface", "surface"], ["canvas", "page"], ["main", "page"], ["sidebar", "sidebar"],
  ["ink", "ink"], ["body", "body"], ["muted", "muted"], ["faint", "faint"], ["label", "label"],
  ["line", "line"], ["line-soft", "line-soft"], ["hover", "hover"], ["chip", "chip"], ["thead", "thead"], ["row-hover", "row-hover"],
  ["accent", "accent"], ["badge-bg", "accent-soft"], ["badge-ink", "accent-text"], ["nav-active-bg", "selected"],
  ["pos", "positive"], ["pos-soft", "positive-soft"], ["pos-ink", "positive-text"],
  ["neg", "negative"], ["neg-soft", "negative-soft"], ["neg-ink", "negative-text"],
  ["warn-soft", "warning-soft"], ["warn-ink", "warning-text"], ["info-soft", "info-soft"], ["info-ink", "info-text"],
  ["switch-off", "switch-off"], ["nav-ink", "nav-ink"], ["nav-icon", "nav-icon"],
];
const MIN = 3;

function oklch(hex) {
  const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const [r, g, b] = [1, 3, 5].map((i) => lin(parseInt(hex.slice(i, i + 2), 16) / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(A, B), ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360];
}
const HUES = [[20, "red"], [45, "orange"], [70, "amber"], [100, "yellow"], [130, "lime"], [150, "green"], [165, "emerald"], [185, "teal"], [205, "cyan"], [230, "sky"], [262, "blue"], [280, "indigo"], [300, "violet"], [315, "purple"], [335, "fuchsia"], [355, "pink"], [361, "rose"]];
const STEPS = [[0.985, 25], [0.97, 50], [0.93, 100], [0.88, 200], [0.8, 300], [0.7, 400], [0.6, 500], [0.5, 600], [0.42, 700], [0.34, 800], [0.26, 900], [0, 950]];
const scaleName = (hex) => {
  const [L, C, h] = oklch(hex);
  if (hex === "#ffffff") return "white";
  if (hex === "#000000") return "black";
  const fam = C < 0.025 ? "neutral" : HUES.find(([max]) => h < max)[1];
  return fam + "-" + STEPS.find(([min]) => L >= min)[1];
};

/** colours used in a tree: fills, strokes, text fills, icon colours, gradient stops */
function collect(n, add) {
  if (!n || typeof n !== "object") return;
  for (const p of [...(n.f || []), ...(n.s || [])]) {
    if (p && p.k === "s" && p.c) add(p.c.toLowerCase());
    if (p && p.st) for (const s of p.st) add(String(s[0]).toLowerCase());
  }
  if (n.ic) add(n.ic.toLowerCase());
  for (const g of n.seg || []) if (g && g.f && g.f.c) add(g.f.c.toLowerCase());
  for (const k of n.k || []) collect(k, add);
}

const okDist = (a, b) => {
  const [L1, C1, h1] = oklch(a), [L2, C2, h2] = oklch(b);
  const A = (C, h) => [C * Math.cos((h * Math.PI) / 180), C * Math.sin((h * Math.PI) / 180)];
  const [a1, b1] = A(C1, h1), [a2, b2] = A(C2, h2);
  return Math.hypot(L1 - L2, a1 - a2, b1 - b2);
};

/** merge: colours closer than this OKLab distance to an already-named token reuse it (0 = exact only) */
export function systemPalette(sys, dataDir, themesFile, { merge = 0 } = {}) {
  const themes = JSON.parse(readFileSync(themesFile, "utf8"));
  const th = themes[sys] || {};
  const vars = th.vars || Object.fromEntries([...(th.css || "").matchAll(/--ig-([\w-]+):\s*([^;]+);/g)].map((m) => ["--ig-" + m[1], m[2].trim()]));
  const used = new Map(); // hex -> number of components using it
  for (const f of readdirSync(dataDir)) {
    if (!/^\d+-\d+\.json$/.test(f)) continue;
    const seen = new Set();
    try { collect(JSON.parse(readFileSync(join(dataDir, f), "utf8")), (c) => seen.add(c)); } catch {}
    for (const c of seen) if (/^#[0-9a-f]{6}$/.test(c)) used.set(c, (used.get(c) || 0) + 1);
  }
  const hexToToken = new Map(), tokens = new Map();
  for (const [ig, fu] of IG_TO_FU) {
    const v = (vars["--ig-" + ig] || "").toLowerCase();
    if (!/^#[0-9a-f]{6}$/.test(v) || hexToToken.has(v) || tokens.has(fu)) continue;
    hexToToken.set(v, fu); tokens.set(fu, v);
  }
  for (const [hex, n] of [...used].sort((a, b) => b[1] - a[1])) {
    if (hexToToken.has(hex)) continue;
    if (merge) {
      let best = null, bd = merge;
      for (const [name, v] of tokens) { const d = okDist(hex, v); if (d < bd) { bd = d; best = name; } }
      if (best) { hexToToken.set(hex, best); continue; }
    }
    if (n < MIN) continue;
    let name = scaleName(hex), i = 2;
    while (tokens.has(name)) name = scaleName(hex) + "-" + i++;
    hexToToken.set(hex, name); tokens.set(name, hex);
  }
  const css = `/* ${sys} colour tokens, generated by clean/palette.mjs from the ${sys} Figma trees + shell theme. */\n[data-system="${sys}"], :root {\n${[...tokens].map(([k, v]) => `  --fu-${k}: ${v};`).join("\n")}\n}\n@theme inline {\n${[...tokens].map(([k]) => `  --color-fu-${k}: var(--fu-${k});`).join("\n")}\n}\n`;
  const total = [...used.values()].reduce((a, b) => a + b, 0);
  const covered = [...used].filter(([h]) => hexToToken.has(h)).reduce((a, [, n]) => a + n, 0);
  return { hexToToken, tokens, css, coverage: Math.round((covered / Math.max(total, 1)) * 1000) / 10, colours: used.size };
}
