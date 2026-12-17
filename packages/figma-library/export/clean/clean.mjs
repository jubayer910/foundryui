// Clean printer for generated components: the same intermediate tree as convert.mjs (build()), printed as
// shadcn-style code instead of inline styles.
//   - Tailwind classes instead of style={{}}            - colours → the system's --fu-* tokens (palette.mjs)
//   - spacing snapped to a 2px grid, sizes to whole px  - width fixed on the outer frame only, fluid inside
//   - semantic tags: table/thead/tbody/tr/th/td, ul/li, button, role="tab"
//   - text moved into a typed `data` prop whose defaults are the Figma values; repeated rows become arrays + .map()
//   - icons as plain JSX <svg> components (no dangerouslySetInnerHTML)
//   - parts that really are a core button or badge compose components/ui (opt-in: compose)
// Usage: toCleanTSX(tree, meta, { palette, font }) → string
import { build, iconBody, componentName } from "../convert.mjs";

const pascal = (n) => n.split(/[-_\s]+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join("");
const camel = (n) => { const p = pascal(String(n).replace(/\b([A-Z]{2,})\b/g, (w) => w[0] + w.slice(1).toLowerCase())); return p ? p[0].toLowerCase() + p.slice(1) : ""; };
const num = (v) => (typeof v === "number" ? v : parseFloat(v));
const isPx = (v) => typeof v === "number" || (typeof v === "string" && /^-?[\d.]+px$/.test(v));

// ---------- value → class helpers ----------
const fmt = (n) => String(Math.round(n * 100) / 100);
/** whole px unless the value is really fractional (scaled Figma files): then tenths, so repeated parts don't drift */
// PRECISION=2 keeps hundredths (17.53px): tenths drift ~1px across a long text line on 0.91-scaled files.
const PREC = process.env.PRECISION === "1" ? 1 : 2;
const q = (n) => (process.env.ROUND_INT === "1" || Math.abs(n - Math.round(n)) <= (PREC === 2 ? 0.02 : 0.15) ? Math.round(n) : Math.round(n * 10 ** PREC) / 10 ** PREC);
/** spacing (padding, gap, margin, inset): nearest even px, written on Tailwind's 4px scale (p-3.5 = 14px) */
const sp = (v, snap) => {
  let n = num(v);
  n = snap ? Math.round(n / 2) * 2 : q(n);
  if (n === 0) return "0";
  if (n === 1) return "px";
  return n % 2 === 0 ? fmt(n / 4) : `[${n}px]`;
};
const neg = (cls, v) => (num(v) < 0 ? "-" + cls : cls);
/** box sizes: whole px; written on the scale when they land on it */
const sz = (v) => { const n = q(num(v)); return n % 4 === 0 ? fmt(n / 4) : `[${n}px]`; };
const arb = (s) => String(s).replace(/_/g, "\\_").replace(/\s+/g, "_");
const FONT_SIZES = { 12: "xs", 14: "sm", 16: "base", 18: "lg", 20: "xl", 24: "2xl", 30: "3xl", 36: "4xl" };
const WEIGHTS = { 100: "thin", 200: "extralight", 300: "light", 400: "normal", 500: "medium", 600: "semibold", 700: "bold", 800: "extrabold", 900: "black" };

export function makeColor(palette) {
  const rgbaRe = /rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/g;
  const hexOf = (r, g, b) => "#" + [r, g, b].map((x) => Number(x).toString(16).padStart(2, "0")).join("");
  const stats = { token: 0, literal: 0 };
  /** a colour as a class suffix: fu-ink, fu-ink/40, black/10, [#123456] */
  const suffix = (c) => {
    c = String(c).trim().toLowerCase();
    let m = /^#[0-9a-f]{6}$/.test(c) ? [c, 1] : null;
    if (!m) { const r = /^rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)$/.exec(c); if (r) m = [hexOf(r[1], r[2], r[3]), Number(r[4])]; }
    if (!m) return null;
    const [hex, a] = m;
    const t = palette.hexToToken.get(hex);
    const base = t ? "fu-" + t : hex === "#000000" ? "black" : hex === "#ffffff" ? "white" : `[${hex}]`;
    t || base === "black" || base === "white" ? stats.token++ : stats.literal++;
    if (a >= 0.999) return base;
    const pct = Math.round(a * 100);
    return base.startsWith("[") ? `[${c.replace(/\s+/g, "")}]` : `${base}/${pct}`;
  };
  /** colours inside a CSS value (gradients, shadows) → var(--fu-…) where a token exists */
  const inValue = (v) =>
    String(v)
      .replace(/#[0-9a-fA-F]{6}\b/g, (h) => { const t = palette.hexToToken.get(h.toLowerCase()); t ? stats.token++ : stats.literal++; return t ? `var(--fu-${t})` : h; })
      .replace(rgbaRe, (all, r, g, b, a) => { const t = palette.hexToToken.get(hexOf(r, g, b)); if (!t) { stats.literal++; return all; } stats.token++; return `color-mix(in srgb, var(--fu-${t}) ${Math.round(a * 100)}%, transparent)`; });
  return { suffix, inValue, stats };
}

// ---------- style object → class list ----------
function classes(el, ctx, color, opts) {
  const st = { ...el.st };
  const out = [];
  const push = (...c) => out.push(...c.filter(Boolean));
  const snap = opts.snap !== false;
  // text min-width (Figma's measured width, kept as a floor in the raw output) goes: text sizes itself
  if (el.tag === "p" && st.minWidth && st.minWidth !== 0 && opts.dropTextMinWidth !== false) delete st.minWidth;
  // fluid inside: a child as wide as its column parent's content box stretches instead of fixing a width
  if (!ctx.root && ctx.parent && isPx(st.width)) {
    const p = ctx.parent.st;
    const [pt, pr, pb, pl] = (p.padding || "0 0 0 0").split(" ").map(num);
    if (p.flexDirection === "column" && isPx(p.width) && Math.abs(num(p.width) - pl - pr - num(st.width)) < 1 && !st.position) { delete st.width; st.alignSelf = "stretch"; }
    else if (p.flexDirection === "row" && ctx.fillRow === el) { delete st.width; st.flex = "1 1 0"; st.minWidth = 0; }
  }
  const W = st.width, H = st.height;
  // layout
  if (st.display === "flex") push("flex"); else if (st.display === "-webkit-box") {} else if (st.display === "block" && !el.svg && !el.icon) push("block");
  if (st.flexDirection === "column") push("flex-col");
  if (st.flexWrap === "wrap") push("flex-wrap");
  const J = { center: "justify-center", "flex-end": "justify-end", "space-between": "justify-between" };
  if (J[st.justifyContent]) push(J[st.justifyContent]); else if (opts.explicit && st.justifyContent) push("justify-start");
  const A = { "flex-start": "items-start", center: "items-center", "flex-end": "items-end", baseline: "items-baseline" };
  if (st.display === "flex" && A[st.alignItems]) push(A[st.alignItems]);
  const S = { stretch: "self-stretch", "flex-start": "self-start", center: "self-center", "flex-end": "self-end" };
  if (S[st.alignSelf]) push(S[st.alignSelf]);
  if (st.flex === "1 1 0") push("flex-1"); else if (st.flex === "1 1 auto") push("flex-auto");
  if (st.flexShrink === 0 && st.flex === undefined && ctx.inFlex) push("shrink-0");
  if (st.minWidth === 0) push("min-w-0"); else if (isPx(st.minWidth)) push(`min-w-${sz(st.minWidth)}`);
  if (st.minHeight === 0) push("min-h-0");
  if (st.gap !== undefined) push(`gap-${sp(st.gap, snap)}`);
  if (st.rowGap !== undefined) push(`gap-y-${sp(st.rowGap, snap)}`);
  if (st.columnGap !== undefined) push(`gap-x-${sp(st.columnGap, snap)}`);
  if (st.padding) {
    const [t, r, b, l] = st.padding.split(" ").map((v) => sp(v, snap));
    if (t === r && r === b && b === l) { if (t !== "0") push(`p-${t}`); }
    else {
      if (l === r && l !== "0") push(`px-${l}`); else { if (l !== "0") push(`pl-${l}`); if (r !== "0") push(`pr-${r}`); }
      if (t === b && t !== "0") push(`py-${t}`); else { if (t !== "0") push(`pt-${t}`); if (b !== "0") push(`pb-${b}`); }
    }
  } else if (opts.explicit) push("p-0");
  for (const [k, c] of [["marginLeft", "ml"], ["marginTop", "mt"], ["marginRight", "mr"], ["marginBottom", "mb"]]) if (st[k] !== undefined && num(st[k]) !== 0) push(neg(`${c}-${sp(Math.abs(num(st[k])), snap)}`, st[k]));
  if (st.margin && el.tag !== "p" && st.margin !== 0) push(`[margin:${arb(st.margin)}]`);
  if (st.position === "absolute") push("absolute"); else if (st.position === "relative") push("relative");
  if (st.left !== undefined) push(neg(`left-${sz(Math.abs(num(st.left)))}`, st.left));
  if (st.top !== undefined) push(neg(`top-${sz(Math.abs(num(st.top)))}`, st.top));
  // size
  if (isPx(W) && isPx(H) && Math.round(num(W)) === Math.round(num(H)) && (el.icon || el.tag === "svg")) push(`size-${sz(W)}`);
  else { if (isPx(W)) push(`w-${sz(W)}`); if (isPx(H)) push(`h-${sz(H)}`); }
  // box
  if (st.borderRadius !== undefined) {
    const parts = String(st.borderRadius).split(" ").map(num);
    const minSide = Math.min(num(W) || 1e9, num(H) || 1e9);
    if (parts.length === 1 && parts[0] * 2 >= minSide - 0.5) push("rounded-full");
    else if (parts.length === 1) push(`rounded-[${Math.round(parts[0])}px]`);
    else push(`rounded-[${parts.map((p) => Math.round(p) + "px").join("_")}]`);
  }
  if (st.background !== undefined) {
    const s = color.suffix(st.background);
    if (s) push(`bg-${s}`); else push(`[background:${arb(color.inValue(st.background))}]`);
  }
  if (st.boxShadow) {
    // a lone inset ring is a stroke: ring-1 ring-inset is the same box-shadow
    const ring = /^inset 0 0 0 ([\d.]+)px (.+)$/.exec(st.boxShadow);
    const rc = ring && color.suffix(ring[2]);
    if (ring && rc) push(num(ring[1]) === 1 ? "ring-1" : `ring-[${Math.round(num(ring[1]) * 10) / 10}px]`, "ring-inset", `ring-${rc}`);
    else push(`shadow-[${arb(color.inValue(st.boxShadow).replace(/(-?\d+\.\d+)px/g, (m, n) => Math.round(num(n) * 10) / 10 + "px"))}]`);
  }
  if (st.outline) { const m = /^([\d.]+)px dashed (.+)$/.exec(st.outline); if (m) push("outline-dashed", `outline-[${Math.round(num(m[1]))}px]`, `outline-${color.suffix(m[2]) || `[${m[2]}]`}`); }
  if (st.outlineOffset !== undefined) push(neg(`outline-offset-[${Math.abs(Math.round(num(st.outlineOffset)))}px]`, st.outlineOffset));
  if (st.overflow === "hidden" && !(st.textOverflow === "ellipsis")) push("overflow-hidden"); else if (st.overflow === "visible" && el.tag === "svg") push("overflow-visible");
  if (st.opacity !== undefined) push(`opacity-${Math.round(num(st.opacity) * 100)}`);
  if (st.filter) push(`[filter:${arb(color.inValue(st.filter))}]`);
  if (st.backdropFilter) { const m = /^blur\(([\d.]+)px\)$/.exec(st.backdropFilter); push(m ? `backdrop-blur-[${Math.round(num(m[1]))}px]` : `[backdrop-filter:${arb(st.backdropFilter)}]`); }
  if (st.transform) { const m = /rotate\((-?[\d.]+)deg\)/.exec(st.transform); if (m) push(neg(`rotate-[${Math.abs(num(m[1]))}deg]`, m[1])); }
  if (st.transformOrigin === "top left") push("origin-top-left");
  // text
  if (st.fontFamily) { const f = st.fontFamily.replace(/'/g, ""); push(f === opts.font ? "font-fu" : `font-[${arb(f)}]`); }
  if (st.fontSize !== undefined) { const n = q(num(st.fontSize)); push(FONT_SIZES[n] && st.lineHeight !== undefined ? `text-${FONT_SIZES[n]}` : `text-[${n}px]`); }
  if (st.fontWeight !== undefined) push(`font-${WEIGHTS[st.fontWeight] || `[${st.fontWeight}]`}`);
  if (st.lineHeight !== undefined && !el.svg) { if (isPx(st.lineHeight)) { const n = q(num(st.lineHeight)); push(n % 4 === 0 ? `leading-${n / 4}` : `leading-[${n}px]`); } else push(`leading-[${st.lineHeight}]`); }
  if (st.letterSpacing !== undefined) push(`tracking-[${st.letterSpacing}]`);
  if (st.textAlign === "center") push("text-center"); else if (st.textAlign === "right") push("text-right"); else if (st.textAlign === "justify") push("text-justify");
  if (st.WebkitLineClamp) push(`line-clamp-${st.WebkitLineClamp}`);
  else if (st.textOverflow === "ellipsis") push("truncate");
  // rich text keeps its words in <span> children: judge the spaces on the whole run
  const allText = el.text ?? ((el.kids || []).some((k) => k.text !== undefined) ? (el.kids || []).map((k) => k.text ?? "").join("") : undefined);
  if (st.whiteSpace === "pre") push(/^\S(.*\S)?$/s.test(allText ?? "x") && !/\s{2}|\n/.test(allText ?? "") ? "whitespace-nowrap" : "whitespace-pre");
  else if (st.whiteSpace === "pre-wrap" && /\n|\s{2}/.test(allText ?? "")) push("whitespace-pre-wrap");
  if (st.textTransform) push(st.textTransform === "uppercase" ? "uppercase" : st.textTransform === "lowercase" ? "lowercase" : "capitalize");
  if (st.textDecoration) push(st.textDecoration === "underline" ? "underline" : "line-through");
  if (st.textBox) push(`[text-box:${arb(st.textBox)}]`);
  if (st.WebkitBackgroundClip === "text") push("bg-clip-text", "text-transparent");
  else if (st.color) { const s = color.suffix(st.color); push(s ? `text-${s}` : `text-[${st.color}]`); }
  return out;
}

// ---------- structure ----------
const flowKids = (el) => (el.kids || []).filter((k) => !k.st.position || k.st.position !== "absolute");
const isRow = (el) => el.st.display === "flex" && el.st.flexDirection !== "column";
const isCol = (el) => el.st.display === "flex" && el.st.flexDirection === "column";
const texts = (el, acc = []) => { if (el.text !== undefined && el.tag !== "span") acc.push(el); for (const k of el.kids || []) texts(k, acc); return acc; };

/** structure + classes, ignoring text and the size of text boxes: equal signatures = one template */
function sig(el) {
  const cls = (el.cls || []).filter((c) => !(el.text !== undefined && /^(w-|min-w-)/.test(c)));
  return JSON.stringify([el.tag, el.icon ? el.icon.name + el.icon.style : "", el.svg ? el.svg.length : 0, cls, (el.kids || []).map(sig)]);
}
/** structure only (tags, icon names, kid counts): equal shapes may still differ in classes (tones) */
function shape(el) { return JSON.stringify([el.tag, el._meter ? "meter" + el._meter.total : "", el.icon ? "icon:" + el.icon.style : "", el.svg ? el.svg.replace(/#[0-9a-fA-F]{6}\b/g, "#") : 0, el.text !== undefined, (el.kids || []).map(shape)]); }

function annotate(el, color, opts, ctx = { root: true }) {
  // which row child fills the leftover space (fluid inside): the widest fixed-width child of a fixed-width row
  let fillRow = null;
  if (isRow(el) && isPx(el.st.width) && el.st.justifyContent !== "space-between") {
    const fk = flowKids(el);
    if (fk.length >= 2 && fk.every((k) => isPx(k.st.width)) && fk.every((k) => k.text === undefined)) {
      const [, pr, , pl] = (el.st.padding || "0 0 0 0").split(" ").map(num);
      const used = fk.reduce((a, k) => a + num(k.st.width), 0) + (num(el.st.gap) || 0) * (fk.length - 1) + pl + pr;
      if (Math.abs(used - num(el.st.width)) < 1) fillRow = fk.reduce((a, b) => (num(b.st.width) > num(a.st.width) ? b : a));
    }
  }
  el.cls = classes(el, ctx, color, opts);
  for (const k of el.kids || []) annotate(k, color, opts, { root: false, parent: el, inFlex: el.st.display === "flex", fillRow });
}

/** tables: a column of ≥3 rows whose cells line up (same count, same widths) */
function markTables(el) {
  const fk = flowKids(el);
  if (isCol(el) && fk.length >= 3 && fk.every((r) => isRow(r) && flowKids(r).length >= 2)) {
    const n = flowKids(fk[0]).length;
    const widths = (r) => flowKids(r).map((c) => Math.round(num(c.st.width) || 0));
    const w0 = widths(fk[0]);
    if (fk.every((r) => flowKids(r).length === n && widths(r).every((w, i) => Math.abs(w - w0[i]) <= 1)) && w0.filter(Boolean).length >= 2) {
      el.table = true;
      const header = sig(fk[0]) !== sig(fk[1]) && shape(fk[0]) !== shape(fk[1]) ? fk[0] : null;
      el.tableHeader = header;
      for (const r of fk) { r.tag = "tr"; for (const c of flowKids(r)) c.tag = r === header ? "th" : "td"; }
      el.tag = "table";
      el.cls = [...el.cls, "border-collapse"];
      return;
    }
  }
  for (const k of el.kids || []) markTables(k);
}

/** repeated siblings (lists and table bodies): same shape; classes may differ only where a text picks a tone */
/** meters and bar runs: >= 8 identical text-less parts, the first `filled` styled `on`, the rest `off` */
function markMeters(el) {
  const parts = el.kids || [];
  if (parts.length >= 8 && parts.every((k) => k.text === undefined && !k.icon && !k.svg && !(k.kids || []).length && k.tag === parts[0].tag && k.st.position !== "absolute")) {
    const common = parts[0].cls.filter((c) => parts.every((k) => k.cls.includes(c)));
    const extra = parts.map((k) => k.cls.filter((c) => !common.includes(c)).join(" "));
    const kinds = [...new Set(extra)];
    const n = extra.findIndex((x) => x !== extra[0]);
    if (kinds.length === 1 || (kinds.length === 2 && n > 0 && extra.slice(n).every((x) => x === extra[n]))) {
      el._meter = { total: parts.length, tag: parts[0].tag || "div", common, on: extra[0], off: kinds.length === 1 ? null : extra[n], filled: kinds.length === 1 ? parts.length : n };
      el._meterParts = parts;
      el.kids = [];
      return;
    }
  }
  for (const k of parts) markMeters(k);
}

function findRepeats(el, color) {
  const fk = flowKids(el);
  const body = el.table ? fk.filter((r) => r !== el.tableHeader) : fk;
  // the cells of a table row are columns, not repeated items
  if (el.tag !== "tr" && body.length >= 3 && body.every((k) => shape(k) === shape(body[0])) && body.every((k) => texts(k).length > 0)) {
    // align every node of every row with the first row
    const flat = (e, acc = []) => { acc.push(e); for (const k of e.kids || []) flat(k, acc); return acc; };
    const rows = body.map((r) => flat(r));
    // inside a repeated row a text's measured min-width is per-row noise: the text sizes itself
    const savedCls = rows.map((r) => r.map((n) => n.cls));
    let ok = true;
    // rich text (<span> runs) is printed from the first row: rows whose runs differ are not one template
    rows[0].forEach((n, i) => { if (n.tag === "span" && rows.some((r) => r[i].text !== n.text)) ok = false; });
    // (QA switch KEEP_MINW=1 keeps them, to prove a failure is only this list text sizing)
    if (process.env.KEEP_MINW !== "1") for (const r of rows) for (const n of r) if (n.text !== undefined) n.cls = n.cls.filter((c) => !/^min-w-/.test(c));
    // drawings that change only their one colour per row (status dots): fill with currentColor, colour as a class
    const hexes = (svg) => [...new Set((svg.match(/#[0-9a-fA-F]{6}\b/g) || []).map((h) => h.toLowerCase()))];
    rows[0].forEach((n, i) => {
      if (!n.svg || rows.every((r) => r[i].svg === n.svg)) return;
      const strip = (svg) => svg.replace(/#[0-9a-fA-F]{6}\b/g, "#");
      if (!rows.every((r) => strip(r[i].svg) === strip(n.svg))) { ok = false; return; } // a different drawing per row
      // the one colour that changes per row becomes currentColor; colours every row shares stay as they are
      const seq = (svg) => (svg.match(/#[0-9a-fA-F]{6}\b/g) || []).map((h) => h.toLowerCase());
      const seqs = rows.map((r) => seq(r[i].svg));
      const varyPos = seqs[0].map((_, p) => p).filter((p) => seqs.some((q) => q[p] !== seqs[0][p]));
      const vary = rows.map((_, ri) => new Set(varyPos.map((p) => seqs[ri][p])));
      if (vary.some((v) => v.size !== 1) || rows.some((_, ri) => seqs[ri].some((h, p) => !varyPos.includes(p) && h === [...vary[ri]][0]))) { ok = false; return; }
      for (const [ri, r] of rows.entries()) { const h = [...vary[ri]][0]; r[i]._svgCurrent = h; r[i].cls = [...r[i].cls, "text-" + color.suffix(h)]; }
    });
    const styleKey = (n) => JSON.stringify(n.cls.filter((c) => !(n.text !== undefined && /^(w-|min-w-)/.test(c))));
    const varying = rows[0].map((_, i) => rows.some((r) => styleKey(r[i]) !== styleKey(rows[0][i])));
    const tones = [];
    // icons that change per row become an `icon` field (one lookup of icon components)
    const iconVary = rows[0].map((n, i) => n.icon && rows.some((r) => r[i].icon.name !== n.icon.name)).map((v, i) => (v ? i : -1)).filter((i) => i >= 0);
    if (iconVary.length > 1) ok = false;
    rows[0].forEach((node, i) => {
      if (!varying[i]) return;
      // the text that decides this node's look: the node's own first text, else the first text of its table cell
      const cellOf = (r) => r.find((x, j) => j > 0 && (x.tag === "td" || x.tag === "th") && flat(x).includes(r[i])) || r[i];
      // a dot or mark with no text of its own goes by the row's first text
      const hasWords = (x) => x.text !== undefined || (x.kids || []).some(hasWords);
      const keyIdx = rows[0].indexOf(texts(node)[0] || texts(cellOf(rows[0]))[0] || (!hasWords(node) && (node.svg || node.icon) ? texts(rows[0][0])[0] : undefined));
      if (keyIdx < 0) { ok = false; return; }
      const common = rows[0][i].cls.filter((c) => rows.every((r) => r[i].cls.includes(c)));
      const map = {};
      // what decides the look: the row icon when it sits inside this node, the sign of a signed number, else the text
      const iconIdx = iconVary.find((ii) => flat(node).includes(rows[0][ii]));
      const signed = rows.every((r) => /^[+\-−]/.test(r[keyIdx].text || ""));
      const by = iconIdx !== undefined ? "icon" : signed ? "sign" : "text";
      for (const r of rows) {
        const k = by === "icon" ? r[iconIdx].icon.name : by === "sign" ? r[keyIdx].text[0] : r[keyIdx].text, extra = r[i].cls.filter((c) => !common.includes(c)).join(" ");
        if (map[k] !== undefined && map[k] !== extra) ok = false;
        map[k] = extra;
      }
      const sizeOnly = Object.values(map).every((v) => v.split(" ").filter(Boolean).every((c) => /^(w-|min-w-|h-)/.test(c)));
      if (sizeOnly && node.text !== undefined) return; // auto-width text: its width follows the text
      if (sizeOnly) ok = false;
      const extras = rows.map((r) => r[i].cls.filter((c) => !common.includes(c)).join(" "));
      const counts = {}; for (const x of extras) counts[x] = (counts[x] || 0) + 1;
      const kinds = Object.keys(counts);
      const sel = by === "text" && rows.length >= 3 && kinds.length === 2 && kinds.some((k) => counts[k] === 1) ? extras.findIndex((x) => counts[x] === 1) : -1;
      tones.push({ i, keyIdx, common, map, by, sel, on: sel >= 0 ? extras[sel] : null, off: sel >= 0 ? extras.find((x) => counts[x] > 1) : null });
    });
    // meters inside rows: the fill count becomes a number field, a colour that changes per row a lookup by the row's first text
    const meters = [];
    rows[0].forEach((node, i) => {
      if (!node._meter) return;
      const ms = rows.map((r) => r[i]._meter);
      if (ms.some((m) => !m || m.total !== node._meter.total)) { ok = false; return; }
      // a fully filled meter has no "off" part, so compare on what every row's parts share
      const split = (x) => (x ? x.split(" ").filter(Boolean) : []);
      const fullOn = ms.map((m) => [...m.common, ...split(m.on)]), fullOff = ms.map((m) => (m.off ? [...m.common, ...split(m.off)] : null));
      const shared = fullOn[0].filter((c) => ms.every((_, ri) => fullOn[ri].includes(c) && (!fullOff[ri] || fullOff[ri].includes(c))));
      const rest = (l) => (l ? l.filter((c) => !shared.includes(c)).join(" ") : null);
      const off0 = rest(fullOff.find(Boolean)) ?? "";
      const keyIdx = rows[0].indexOf(texts(rows[0][0])[0]);
      if (keyIdx < 0) { ok = false; return; }
      const onMap = {}, offMap = {};
      for (const [ri, r] of rows.entries()) { const k = r[keyIdx].text; onMap[k] = rest(fullOn[ri]); offMap[k] = rest(fullOff[ri]) ?? off0; }
      node._meterShared = shared;
      meters.push({ i, keyIdx, onMap, offMap, onSame: new Set(Object.values(onMap)).size === 1, offSame: new Set(Object.values(offMap)).size === 1 });
    });
    // a per-row change of flex sizing means the rows play different parts (prefix / value / suffix of a field), not a list
    const LAYOUT = /^(flex-1|flex-none|flex-auto|grow|shrink-0|basis-|self-|absolute|relative)/;
    if (tones.some((t) => Object.values(t.map).some((v) => v.split(" ").some((c) => LAYOUT.test(c))))) ok = false;
    // list items share one type size: rows that change font size or line height are different parts (value, delta, caption)
    const TYPE = /^(text-(xs|sm|base|lg|[2-9]?xl|\[[\d.]+px\])|leading-)/;
    const typeOf = (v) => v.split(" ").filter((c) => TYPE.test(c)).sort().join(" ");
    if (tones.some((t) => new Set(Object.values(t.map).map(typeOf)).size > 1)) ok = false;
    const sels = new Set(tones.filter((t) => t.sel >= 0).map((t) => t.sel));
    if (sels.size > 1) for (const t of tones) t.sel = -1;
    if (ok && tones.length <= 6) { el.repeat = { body, rows, tones, iconVary, meters }; for (const k of body) k.repeated = true; }
    else rows.forEach((r, ri) => r.forEach((n, ni) => { n.cls = savedCls[ri][ni]; delete n._svgCurrent; }));
  }
  // inside an accepted repeat the template is printed once per item: a nested list there would be shared by every item
  for (const k of el.kids || []) if (!k.repeated) findRepeats(k, color);
}

/** buttons, tabs, list items */
function markSemantics(el, parent = null) {
  const name = el.name || "";
  if (!el.tag || el.tag === "div") {
    if (/\b(button|btn|cta)\b/i.test(name) && texts(el).length <= 2 && num(el.st.height || 0) <= 56) el.tag = "button";
    else if (/\b(tab|segment)\b/i.test(name) && parent && /tabs?\b|tab bar|tabs row|segmented/i.test(parent.name || "") ) { el.tag = "button"; el.roleTab = true; }
  }
  if (el.repeated && el.tag === "div" && parent && parent.tag !== "table") { el.tag = "li"; parent.tag = parent.tag === "div" ? "ul" : parent.tag; }
  // <button> and <th> centre text by default; the Figma div was left-aligned (a sub-pixel glyph shift otherwise)
  if ((el.tag === "button" || el.tag === "th") && el.cls && !el.cls.some((c) => /^text-(left|center|right|justify)$/.test(c))) el.cls = [...el.cls, "text-left"];
  for (const k of el.kids || []) markSemantics(k, el);
}

// ---------- data ----------
const GENERIC = /^(text|label|title|frame|group|rectangle|value|content|line|row|cell|item|container|wrapper|div|auto layout|head|header|heading|th|td)\s*\d*$/i;
function keyFor(t, used) {
  const v = (t.text || "").trim();
  let k;
  if (/^[+\-−]?\d[\d,.]*%$/.test(v)) k = /^[+\-−]/.test(v) ? "change" : "share";
  else if (/^([A-Z]{1,3}|[·•.]{2,3})$/.test(v)) k = "code";
  else if (/^\d{1,3}(,\d{3})*(\.\d+)?$/.test(v)) k = "count";
  else if (/^[—–-]$/.test(v)) k = "value";
  else if (/^[+\-−]?[$€£¥]\s?\d/.test(v) || /^\d[\d,.]*\s?(USD|EUR|k|K|M)$/.test(v)) k = "amount";
  else if (/^\d{1,2}:\d{2}/.test(v) || /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\w*\s+\d{1,2}\b/i.test(v) || /\b\d+\s?(min|h|d|hours?|days?)\s+ago\b/i.test(v)) k = "date";
  else if (t.name && t.name.trim() !== v && !GENERIC.test(t.name.trim())) k = camel(t.name.replace(/[^A-Za-z0-9 ]+/g, " "));
  else k = camel(v.replace(/[^A-Za-z ]+/g, " ").split(/\s+/).filter(Boolean).slice(0, 3).join(" ")) || "value";
  if (!/^[a-z]/.test(k)) k = "text" + pascal(k);
  let key = k, i = 2;
  while (used.has(key)) key = k + i++;
  used.add(key);
  return key;
}

// ---------- printing ----------
const esc = (s) => (/[{}<>]/.test(s) || /^\s|\s$/.test(s) ? "{" + JSON.stringify(s) + "}" : s);
const jsxSvg = (svg) =>
  svg
    .replace(/<\?xml[^>]*>/g, "")
    .replace(/\sxmlns:xlink="[^"]*"/g, "")
    .replace(/xlink:href/g, "href")
    .replace(/\s(class)=/g, " className=")
    .replace(/\s([a-z]+(?:-[a-z]+)+)=/g, (_, a) => " " + a.replace(/-([a-z])/g, (m, c) => c.toUpperCase()) + "=");

export function toCleanTSX(tree, meta, opts) {
  const color = makeColor(opts.palette);
  const el = build(tree);
  annotate(el, color, opts);
  markTables(el);
  markMeters(el);
  findRepeats(el, color);
  markSemantics(el);
  const name = componentName(meta.name);
  const icons = new Map();
  const ui = new Set();
  const single = {}, singleUsed = new Set();
  const arrays = []; // { key, type, rows: [...] }
  const rowIcons = new Map(); // icon name -> component, for rows whose icon is data
  const selected = new Map(); // <array>Active -> index of the selected row (tabs, segmented controls)

  const iconComp = (ic) => {
    const base = pascal(ic.name) + ({ duotone: "Duo", bulk: "Bulk", solid: "Solid" }[ic.style] || "") + "Icon";
    const body = iconBody(ic);
    let C = base, i = 2;
    while (icons.has(C) && icons.get(C) !== body) C = base + i++;
    icons.set(C, body);
    return C;
  };
  const clsAttr = (cls, extra = []) => { const all = [...cls, ...extra]; return all.length ? ` className="${all.join(" ")}"` : ""; };

  // core component composition: only where the part is really the core part (same size class), never by override pile-up
  const asCoreBadge = (e) => opts.compose && e.tag !== "button" && texts(e).length === 1 && (e.kids || []).length <= 2 && e.cls.includes("rounded-full") && Math.abs(num(e.st.height || 0) - 24) <= 1 && /text-(xs|\[12px\])/.test(texts(e)[0].cls.join(" "));
  // the core Button paints its variant's background with [background:…], which a bg-* class cannot override:
  // a part with a look of its own (background, ring, shadow) stays a plain <button>
  const asCoreButton = (e) => opts.compose && e.tag === "button" && !e.cls.some((c) => /^(bg-|ring-|shadow-|\[background)/.test(c)) && e.cls.includes("rounded-full") && [32, 36, 44].some((h) => Math.abs(num(e.st.height || 0) - h) <= 0.5);

  function print(e, depth, bind) {
    const pad = " ".repeat(depth);
    const textOf = (t) => {
      if (!bind) return esc(t.text);
      const b = bind(t);
      return b ? `{${b}}` : esc(t.text);
    };
    if (e.icon) {
      if (e._rowIcon) return `${pad}<RowIcon name={${e._rowIcon}}${clsAttr(e.cls)} />`;
      const C = iconComp(e.icon);
      return `${pad}<${C}${clsAttr(e.cls)} />`;
    }
    if (e.svg) return pad + jsxSvg((e._svgCurrent ? color.inValue(e.svg.replace(new RegExp(e._svgCurrent, "gi"), "currentColor")) : color.inValue(e.svg)).replace(/(fill|stroke|stopColor)="color-mix\(in srgb, (var\(--fu-[\w-]+\)) (\d+)%, transparent\)"/g, "$1=\"$2\" $1Opacity=\"0.$3\"")).replace(/^<svg/, `<svg aria-hidden="true"${clsAttr(e.cls)}`).replace(/\s(width|height)="[\d.]+"/g, "");
    if (asCoreBadge(e)) {
      ui.add("Badge");
      const t = texts(e)[0];
      return `${pad}<Badge${clsAttr(e.cls.filter((c) => !/^(rounded-full|h-6|flex|items-center)$/.test(c)))}>${textOf(t)}</Badge>`;
    }
    let tag = e.tag || "div";
    const attrs = [];
    if (tag === "button") attrs.push(' type="button"');
    if (e.roleTab) attrs.push(' role="tab"');
    let cls = e.cls;
    if (asCoreButton(e)) { ui.add("Button"); tag = "Button"; attrs.length = 0; }
    const open = `${pad}<${tag}${attrs.join("")}${clsAttr(cls)}`;
    if (e.text !== undefined) return `${open}>${textOf(e)}</${tag}>`;
    if (!(e.kids || []).length && !e._meter) return `${open} />`;
    let inner;
    // meters and bar runs (markMeters): Array.from with the fill count in data
    if (e._meter) {
      const m = e._meter;
      let clsExpr;
      if (e._rowMeter) clsExpr = `cn(${JSON.stringify((e._meterShared || m.common).join(" "))}, i < ${e._rowMeter.field} ? ${e._rowMeter.on} : ${e._rowMeter.off})`;
      else if (!m.off) clsExpr = JSON.stringify([...m.common, ...m.on.split(" ")].filter(Boolean).join(" "));
      else {
        let k0 = camel(String(e.name || "meter").replace(/[^A-Za-z ]+/g, " ")) || "meter", k = k0, c = 2;
        while (single[k] !== undefined) k = k0 + c++;
        single[k] = m.filled; numeric.add(k);
        clsExpr = `cn(${JSON.stringify(m.common.join(" "))}, i < d.${k} ? ${JSON.stringify(m.on)} : ${JSON.stringify(m.off)})`;
      }
      clsExpr = clsExpr.replace(/\bi < /, "j < ");
      return `${open}>\n${pad}  {Array.from({ length: ${m.total} }, (_, j) => (\n${pad}    <${m.tag} key={j} className={${clsExpr}} />\n${pad}  ))}\n${pad}</${tag}>`;
    }
    if (e.repeat) {
      const { body, rows, tones } = e.repeat;
      const T = texts(body[0]);
      const used = new Set();
      const keys = T.map((t) => (e.table && e.tableHeader ? null : null) || keyFor(t, used));
      // table columns: header texts name the fields
      if (e.table && e.tableHeader) {
        const ht = texts(e.tableHeader); const u2 = new Set();
        T.forEach((t, i) => { const cell = flowKids(body[0]).findIndex((c) => texts(c).includes(t)); if (cell >= 0 && ht[cell] && texts(flowKids(body[0])[cell])[0] === t) keys[i] = keyFor({ ...ht[cell], name: "" }, u2); else keys[i] = keyFor(t, u2); });
      }
      if (!e.table && T[0] && keys[0] && !(T[0].name && T[0].name.trim() !== (T[0].text || "").trim() && !GENERIC.test(T[0].name.trim())) && !/^(change|amount|date)$/.test(keys[0])) keys[0] = keys.includes("label") ? keys[0] : "label";
      const arrKey = e.table ? "rows" : "items";
      let ak = arrKey, n = 2; while (single[ak] !== undefined || arrays.some((a) => a.key === ak)) ak = arrKey + n++;
      const flat = (x, acc = []) => { acc.push(x); for (const k of x.kids || []) flat(k, acc); return acc; };
      const data = rows.map((r) => Object.fromEntries(T.map((t, i) => [keys[i], r[rows[0].indexOf(t)].text])));
      const v0 = e.table ? "row" : "item";
      for (const ii of e.repeat.iconVary || []) {
        keys.push("icon");
        rows.forEach((r, ri) => { data[ri].icon = r[ii].icon.name; rowIcons.set(r[ii].icon.name, iconComp(r[ii].icon)); });
        rows[0][ii]._rowIcon = `${v0}.icon`;
      }
      const numericFields = new Set();
      for (const [mi, m] of (e.repeat.meters || []).entries()) {
        const f = mi ? "filled" + (mi + 1) : "filled";
        keys.push(f); numericFields.add(f);
        rows.forEach((r, ri) => { data[ri][f] = r[m.i]._meter.filled; });
        const node = rows[0][m.i], kf = keys[T.indexOf(rows[0][m.keyIdx])];
        const look = (map, same, what) => {
          if (same) return JSON.stringify(Object.values(map)[0]);
          let c = camel(String(node.name || "meter").replace(/[^A-Za-z ]+/g, " ")) + what + "Tone", c0 = c, k3 = 2;
          while ((opts._toneNames ||= new Set()).has(c)) c = c0 + k3++;
          opts._toneNames.add(c);
          (opts._tones ||= []).push({ const: c, map });
          return `${c}[${v0}.${kf}]`;
        };
        node._rowMeter = { field: `${v0}.${f}`, on: look(m.onMap, m.onSame, "On"), off: look(m.offMap, m.offSame, "Off") };
      }
      let itemType = pascal(name) + (e.table ? "Row" : "Item");
      // a second list in the same component gets its own type, named after its array
      if (arrays.some((x) => x.type === itemType)) itemType = pascal(name) + pascal(ak) + (e.table ? "Row" : "Item");
      arrays.push({ key: ak, type: itemType, fields: keys, data, numericFields });
      const toneDefs = tones.map((tn) => ({ ...tn, field: keys[T.indexOf(rows[0][tn.keyIdx])], node: rows[0][tn.i] }));
      const tmpl = body[0];
      const tflat = flat(tmpl);
      const tb = (t) => { const i = T.indexOf(t); return i >= 0 ? `${e.table ? "row" : "item"}.${keys[i]}` : null; };
      // print the template with tone classes swapped for a lookup
      const saved = toneDefs.map((td) => [td.node, td.node.cls]);
      for (const td of toneDefs) {
        if (td.sel >= 0) {
          const v1 = e.table ? "row" : "item";
          td.node.cls = [...td.common, `\${i === d.${ak}Active ? '${td.on}' : '${td.off}'}`];
          selected.set(ak + "Active", td.sel);
          td.const = null;
          continue;
        }
        let constName = camel(td.field) + "Tone";
        if (toneDefs.some((o) => o !== td && o.const === constName) || (opts._toneNames ||= new Set()).has(constName)) constName = camel((td.node.name || "part").replace(/[^A-Za-z ]+/g, " ")) + "Tone";
        let cn0 = constName, k2 = 2; while (opts._toneNames.has(constName)) constName = cn0 + k2++;
        opts._toneNames.add(constName);
        td.const = constName;
        const v1 = e.table ? "row" : "item";
        const expr = td.by === "icon" ? `${v1}.icon` : td.by === "sign" ? `${v1}.${td.field}.charAt(0)` : `${v1}.${td.field}`;
        if (td.by === "icon") td.const = constName.replace(/^\w+Tone$/, (camel(String(td.node.name || "tile").replace(/[^A-Za-z ]+/g, " ")) || "tile") + "Tone");
        td.node.cls = [...td.common, `\${${td.const}[${expr}]}`];
      }
      const v = e.table ? "row" : "item";
      const header = e.table && e.tableHeader ? `${pad}  <thead className="contents">\n${print(e.tableHeader, depth + 4, null)}\n${pad}  </thead>\n` : "";
      const tpl = print(tmpl, depth + (e.table ? 6 : 4), tb).replace(/^(\s*<\w+)/, `$1 key={i}`);
      for (const [node, c] of saved) node.cls = c;
      e.toneDefs = toneDefs;
      const loop = `${pad}${e.table ? "    " : "  "}{d.${ak}.map((${v}, i) => (\n${tpl}\n${pad}${e.table ? "    " : "  "}))}`;
      // the other children keep their place around the list, absolute decorations (a highlight band) included
      const parts = []; let placed = false;
      for (const k of e.kids || []) {
        if (body.includes(k) || k === e.tableHeader) { if (!placed) { parts.push(e.table ? `${header}${pad}  <tbody className="contents">\n${loop}\n${pad}  </tbody>` : loop); placed = true; } continue; }
        parts.push(print(k, depth + 2, bind));
      }
      inner = parts.join("\n");
      (opts._tones ||= []).push(...toneDefs);
    } else if (e.table) {
      const fk = flowKids(e);
      const deco = (e.kids || []).filter((k) => !fk.includes(k)).map((k) => print(k, depth + 2, bind));
      inner = (deco.length ? deco.join("\n") + "\n" : "") + (e.tableHeader ? `${pad}  <thead className="contents">\n${print(e.tableHeader, depth + 4, bind)}\n${pad}  </thead>\n` : "") + `${pad}  <tbody className="contents">\n${fk.filter((r) => r !== e.tableHeader).map((r) => print(r, depth + 4, bind)).join("\n")}\n${pad}  </tbody>`;
    } else inner = e.kids.map((k) => (k.tag === "span" ? `${pad}  <span${clsAttr(k.cls)}>${esc(k.text)}</span>` : print(k, depth + 2, bind))).join("\n");
    return `${open}>\n${inner}\n${pad}</${tag}>`;
  }

  // singles: every text outside a repeated row is a field of `data`
  const numeric = new Set(); // data fields that hold a number (meter fill counts)
  const bindSingle = (t) => { if (t._key) return "d." + t._key; t._key = keyFor(t, singleUsed); single[t._key] = t.text; return "d." + t._key; };
  opts._tones = [];
  opts._toneNames = new Set();
  const rootCls = [...el.cls];
  el.cls = [];
  let body = print(el, 4, bindSingle);
  // the root takes className and the rest of the div props, merged with cn()
  const tag0 = body.match(/^\s*<(\w+)/)[1];
  body = body.replace(/^(\s*)<(\w+)( type="button")?( role="tab")?/, (m, s, t, b = "", r = "") => `${s}<${t}${b}${r} data-slot="${meta.slug.replace(/-\d+$/, "").replace(/^[a-z]+-/, "")}" className={cn("${rootCls.join(" ")}", className)} {...props}`);
  body = body.replace(/className="([^"]*\$\{[^"]*)"/g, (m, c) => "className={`" + c + "`}");

  // ---------- file ----------
  const Data = pascal(name) + "Data";
  const lines = [];
  lines.push(`// ${meta.name} (${meta.system}, ${meta.category}) from Ingot UI (ingotui.com).`);
  lines.push(`// Generated from the Figma original and checked against it. Colours are ${meta.system} tokens (--fu-*); text lives in \`data\`.`);
  lines.push(`import * as React from "react";`, ``, `import { cn } from "@/lib/utils";`);
  for (const c of [...ui].sort()) lines.push(`import { ${c} } from "@/components/ui/${c.toLowerCase()}";`);
  lines.push("");
  for (const a of arrays) lines.push(`export type ${a.type} = { ${a.fields.map((f) => `${f}: ${a.numericFields?.has(f) ? "number" : "string"}`).join("; ")} };`);
  lines.push(`export type ${Data} = {`);
  for (const k of Object.keys(single)) lines.push(numeric.has(k) ? `  /** filled parts of the meter, out of its total */\n  ${k}: number;` : `  ${k}: string;`);
  for (const a of arrays) lines.push(`  ${a.key}: ${a.type}[];`);
  for (const k of selected.keys()) lines.push(`  /** index of the selected entry */`, `  ${k}: number;`);
  lines.push(`};`, ``);
  const dflt = camel(name) + "Defaults";
  lines.push(`export const ${dflt}: ${Data} = {`);
  for (const [k, v] of Object.entries(single)) lines.push(`  ${k}: ${JSON.stringify(v)},`);
  for (const a of arrays) {
    lines.push(`  ${a.key}: [`);
    for (const r of a.data) lines.push(`    { ${a.fields.map((f) => `${f}: ${JSON.stringify(r[f])}`).join(", ")} },`);
    lines.push(`  ],`);
  }
  for (const [k, v] of selected) lines.push(`  ${k}: ${v},`);
  lines.push(`};`, ``);
  const seenTone = new Set();
  let bodyOut = body;
  for (const td of opts._tones) {
    if (!td.const || seenTone.has(td.const)) continue; seenTone.add(td.const);
    const counts = {}; for (const v of Object.values(td.map)) counts[v] = (counts[v] || 0) + 1;
    const [top, nTop] = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    const fallback = nTop >= 2 && nTop > Object.keys(td.map).length / 2 ? top : null;
    lines.push(`const ${td.const}: Record<string, string> = {`);
    for (const [k, v] of Object.entries(td.map)) if (v !== fallback) lines.push(`  ${JSON.stringify(k)}: "${v}",`);
    lines.push(`};`, ``);
    if (fallback !== null) bodyOut = bodyOut.replace(new RegExp(`\\b${td.const}\\[([^\\]]*)\\]`, "g"), (m) => `(${m} ?? "${fallback}")`);
  }
  const el0 = tag0 === "Button" ? "button" : tag0;
  lines.push(`export function ${name}({ data, className, ...props }: { data?: Partial<${Data}> } & React.ComponentProps<"${el0}">) {`);
  lines.push(`  const d = { ...${dflt}, ...data };`, `  return (`, bodyOut, `  );`, `}`);
  if (rowIcons.size) {
    lines.push("", `const rowIcons: Record<string, React.ComponentType<React.ComponentProps<"svg">>> = {`);
    for (const [n, C] of rowIcons) lines.push(`  ${JSON.stringify(n)}: ${C},`);
    lines.push(`};`, ``, `function RowIcon({ name, ...props }: { name: string } & React.ComponentProps<"svg">) {`, `  const Icon = rowIcons[name];`, `  return Icon ? <Icon {...props} /> : null;`, `}`);
  }
  for (const [C, bodySvg] of icons) {
    lines.push("", `function ${C}(props: React.ComponentProps<"svg">) {`, `  return (`, `    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>`);
    lines.push("      " + jsxSvg(bodySvg).replace(/\s*\/>/g, " />"));
    lines.push(`    </svg>`, `  );`, `}`);
  }
  return { code: lines.join("\n") + "\n", stats: { ...color.stats, arrays: arrays.length, fields: Object.keys(single).length, ui: [...ui], tables: (JSON.stringify(el, (k, v) => (k === "parent" ? undefined : v)).match(/"table":true/g) || []).length } };
}
