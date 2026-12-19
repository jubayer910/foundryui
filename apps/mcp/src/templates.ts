/**
 * Template-first screens: every screen an agent builds is one of Ingot's own template pages (Figma-checked,
 * Tailwind version), not something generated. The agent only fills in text through `data` and may swap a card
 * (KPI, chart, table, list) for another part from the same system's library through `slots`.
 * Index built by scripts/build-templates.mjs into templates.generated.json.
 */
import idx from "./templates.generated.json";

export type Bars = { cols: number; series: number; colors: string[]; base: number; plot: number; tall?: number; alt?: boolean; caps?: { at: [number, number]; c: number; gap: number }[]; bars: { at: [number, number]; c: number; s: number; t: number; h: number }[] };
export type CurveEl = { type: "area" | "line"; s: number; at: [number, number]; x0: number; x1: number; gx: number; top: number; base?: number; color?: string; sw?: number };
export type Curves = { series: string[]; grid: { top: number; base: number } | null; fit: ([number, number] | null)[]; span: [number, number][]; els: CurveEl[]; dots?: { kind: "svg" | "path"; tag?: string; at: [number, number]; s: number; x: number; oy: number; top?: number; tx?: number; ty?: number }[] };
export type Donut = { c: number; R: number; r: number; gap: number; segs: { at: [number, number]; color: string }[] };
export type Ring = { rad: number; sw: number; a0: number; off: number; segs: { at: [number, number]; cx: number; cy: number; paint: string }[] };
export type Slot = { id: string; title?: string | null; fill?: boolean; num?: boolean; bars?: Bars; curves?: Curves; donut?: Donut; rings?: Ring[]; kind: "kpi" | "chart" | "table" | "list"; w: number | "fill"; h: number; at: [number, number]; keys: string[] };
export type Tpl = { slug: string; name: string; exp: string; def?: string; system: string; img: string | null; keywords: string; free: boolean; w: number; h: number; slots: Slot[] };
export type Part = { slug: string; name: string; system: string; kind: Slot["kind"]; w: number; h: number; img: string | null };
export const TEMPLATES = (idx as unknown as { templates: Tpl[] }).templates;
export const PARTS = (idx as unknown as { parts: Part[] }).parts;
/** Each system's shell text (brand, sidebar items, group labels): the same on every page, renamed once through SHELL. */
export const SHELLS = (idx as unknown as { shells: Record<string, string[]> }).shells;

const AUTH = /sign[ -]?in|sign[ -]?up|log ?in|forgot|reset password|verify|two[- ]factor|onboarding/i;
const words = (s: string) => s.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2);

/** What each system's templates are about, in the words people use in briefs (first match wins, best system first). */
export const DOMAINS: [RegExp, string[]][] = [
  [/cctv|camera|surveillance|guard|premises|site security|physical security/, ["vigil"]],
  [/identity|iam|access polic|credential|permission|sso|privileged/, ["auton", "axon"]],
  [/vulnerab|pentest|threat|security|soc\b|compliance|attack/, ["veriq", "abotix"]],
  [/dental|dentist|clinic|patient|health ?care|medical|hospital|doctor|physio|therap|appointment|booking|salon|spa\b|gym|fitness|school|student|tutor/, ["loopo", "montra"]],
  [/\beval|llm|model compar|regression|trace|prompt|dataset|\bai\b|agent/, ["hue", "axon"]],
  [/workflow|automation|integration|ops|operations|pipeline run|connector/, ["axon"]],
  [/crm|client|agency|sales|lead|deal|customer|saas|subscription|business|e-?commerce|store|shop|order|product|bakery|restaurant|cafe|retail/, ["vantage", "loopo"]],
  [/expense|spend|card|reimburs|procure|approval/, ["spendix", "montra"]],
  [/financ|bank|budget|invoice|account|cash|wallet|payment|money|fintech/, ["montra", "spendix"]],
  [/newsletter|email|marketing|campaign|subscriber|audience|social|creator/, ["loopo", "mailpulse"]],
];
export const domainSystems = (brief: string) => DOMAINS.find(([re]) => re.test(brief.toLowerCase()))?.[1] ?? ["vantage", "loopo"];
// (order matters: a CRM that mentions invoices is still a CRM)

/** Which system fits a brief best: the one whose own template pages talk about the same things. */
export function systemScores(brief: string) {
  const w = new Set(words(brief));
  // each brief word counts once per system: a word in a system's brand ("Vantage Admin · Management") repeats on every page
  const hit = new Map<string, Set<string>>();
  for (const t of TEMPLATES) {
    const set = hit.get(t.system) ?? new Set<string>(); hit.set(t.system, set);
    for (const x of words(t.name + " " + t.keywords)) for (const y of w) if (x === y || (y.length > 4 && (x.startsWith(y.slice(0, 5)) || y.startsWith(x.slice(0, 5))))) set.add(y);
  }
  return new Map([...hit].map(([k, v]) => [k, v.size]));
}

/** The pages of one system an app is made of: its overview first, then every page its sidebar links to. */
export function pagesFor(system: string, brief: string, kind: "dashboard" | "auth" | "settings" | "list") {
  const all = TEMPLATES.filter((t) => t.system === system);
  if (kind === "auth") return all.filter((t) => /sign[ -]?in|sign[ -]?up/i.test(t.name)).sort((a) => (/in/i.test(a.name) ? -1 : 1));
  const app = all.filter((t) => !AUTH.test(t.name));
  const score = (t: Tpl) => (/overview|dashboard|home|analytics|insights/i.test(t.name) ? 10 : 0) + t.slots.filter((s) => s.kind === "kpi").length * 2 + t.slots.length;
  const overview = [...app].sort((a, b) => score(b) - score(a))[0];
  const rest = app.filter((t) => t !== overview);
  const want = new Set(words(brief));
  const asked = rest.filter((t) => words(t.name).some((w) => want.has(w)));
  const pages = [overview, ...asked, ...rest.filter((t) => !asked.includes(t))].filter(Boolean).slice(0, 12);
  const first = kind === "settings" ? pages.find((t) => /setting/i.test(t.name)) : kind === "list" ? asked[0] : undefined;
  return first ? [first, ...pages.filter((t) => t !== first)] : pages;
}

/** Same-system parts that fit a slot (same kind, close in size), best fit first. */
export function optionsFor(slot: Slot, system: string, limit = 6, page?: Tpl) {
  const w = slot.w === "fill" ? 700 : slot.w;
  const kinds = slot.kind === "list" || slot.kind === "table" ? ["list", "table"] : [slot.kind];
  const onPage = new Set((page?.slots ?? []).map((x) => x.title?.toLowerCase()).filter(Boolean));
  return PARTS.filter((p) => p.system === system && kinds.includes(p.kind) && !onPage.has(p.name.toLowerCase().replace(/ card$/, "")))
    // a card stretches to its slot's width (within reason) but must not be taller than the slot
    .map((p) => ({ p, d: Math.abs(p.w - w) / w * 0.4 + Math.abs(p.h - slot.h) / slot.h + (p.kind === slot.kind ? 0 : 0.15) }))
    .filter((x) => x.p.h <= slot.h * 1.12 && x.p.h >= slot.h * 0.55 && x.p.w >= w * 0.6 && x.p.w <= w * 1.5)
    .sort((a, b) => a.d - b.d)
    .slice(0, limit)
    .map(({ p }) => ({ slug: p.slug, name: p.name, size: p.w + "x" + p.h, image: p.img }));
}

const LAYOUT = /^(absolute|relative|left-|top-|right-|bottom-|-left-|-top-|w-|h-|min-w-|min-h-|max-w-|flex-1|shrink-0|grow|self-|basis-)/;
/**
 * The template's code with a `slots` prop: each card can be replaced by passing slots={{ "chart-5": <Part /> }}.
 * The replacement keeps the card's position and size; the part's own card surface is used.
 */
export function slotify(code0: string, t: Tpl) {
  // 1. bar charts follow data: each bar's top/height come from charts["<slot>"] when given
  const edits: { at: [number, number]; text: string }[] = [];
  for (const sl of t.slots) if (sl.bars) for (const b of sl.bars.bars) {
    const el = code0.slice(b.at[0], b.at[1]);
    edits.push({ at: b.at, text: el.replace(/"( \/)?>$/, "\" style={__bar(charts?.[\"" + sl.id + "\"], " + b.c + ", " + b.s + ", " + sl.bars.base + ", " + sl.bars.plot + (sl.bars.alt ? ", true" : "") + ")}$1>") });
  }
  // caps (thin pills on top of a column) ride on the new top of their stack
  for (const sl of t.slots) if (sl.bars?.caps) for (const k of sl.bars.caps) {
    const el = code0.slice(k.at[0], k.at[1]);
    edits.push({ at: k.at, text: el.replace(/"( \/)?>$/, "\" style={__cap(charts?.[\"" + sl.id + "\"], " + k.c + ", " + sl.bars!.base + ", " + sl.bars!.plot + ", " + k.gap + (sl.bars!.alt ? ", true" : "") + ")}$1>") });
  }
  // 2. line and area charts: the curve is drawn from charts["<slot>"].series; lines become real strokes
  for (const sl of t.slots) if (sl.curves) {
    const g = JSON.stringify({ grid: sl.curves.grid, fit: sl.curves.fit, span: sl.curves.span });
    for (const e of sl.curves.els) {
      const geo = JSON.stringify({ type: e.type, s: e.s, x0: e.x0, x1: e.x1, gx: e.gx, top: e.top, base: e.base });
      const call = "__curve(charts?.[\"" + sl.id + "\"], " + geo + ", " + g + ")";
      const el = code0.slice(e.at[0], e.at[1]);
      if (e.type === "area") edits.push({ at: e.at, text: "d={" + call + " ?? " + JSON.stringify(el.slice(3, -1)) + "}" });
      else {
        const stroke = el.replace(/ d="[^"]*"/, " d={" + call + "}").replace(/fill="var\([^)]*\)"/, 'fill="none" stroke="' + e.color + '" strokeWidth={' + e.sw + '} strokeLinecap="round" strokeLinejoin="round"');
        edits.push({ at: e.at, text: "{charts?.[\"" + sl.id + "\"]?.series?.[" + e.s + "] ? " + stroke + " : (" + el + ")}" });
      }
    }
  }
  for (const sl of t.slots) if (sl.curves?.dots) {
    const g = JSON.stringify({ grid: sl.curves.grid, fit: sl.curves.fit, span: sl.curves.span });
    for (const d of sl.curves.dots) {
      const call = "__dot(charts?.[\"" + sl.id + "\"], " + JSON.stringify({ s: d.s, x: d.x, oy: d.oy }) + ", " + g + ")";
      edits.push(d.kind === "svg" ? { at: d.at, text: "<" + (d.tag ?? "svg") + " style={" + call + " == null ? undefined : { top: " + d.top + " + " + call + "! }}" }
        : { at: d.at, text: "transform={\"matrix(1 0 0 1 " + d.tx + " \" + (" + d.ty + " + (" + call + " ?? 0)) + \")\"}" });
    }
  }
  // 3. donuts: each ring segment's arc comes from charts["<slot>"].series[0]
  for (const sl of t.slots) if (sl.donut) sl.donut.segs.forEach((sg, i) => {
    const el = code0.slice(sg.at[0], sg.at[1]);
    edits.push({ at: sg.at, text: "d={__arc(charts?.[\"" + sl.id + "\"], " + i + ", " + JSON.stringify({ c: sl.donut!.c, R: sl.donut!.R, r: sl.donut!.r, gap: sl.donut!.gap }) + ") ?? " + JSON.stringify(el.slice(3, -1)) + "}" });
  });
  // 3b. progress rings and track donuts: arcs become real round-cap strokes drawn from data
  for (const sl of t.slots) if (sl.rings) sl.rings.forEach((rg, k) => rg.segs.forEach((sg, i) => {
    const el = code0.slice(sg.at[0], sg.at[1]);
    const g = JSON.stringify({ k, n: rg.segs.length, cx: sg.cx, cy: sg.cy, rad: rg.rad, a0: rg.a0, off: rg.off });
    const tr = el.match(/transform="[^"]*"/)?.[0] ?? "";
    const stroke = "<path " + tr + " d={__ring(charts?.[\"" + sl.id + "\"], " + i + ", " + g + ")} fill=\"none\" stroke=\"" + sg.paint + "\" strokeWidth={" + rg.sw + "} strokeLinecap=\"round\" />";
    edits.push({ at: sg.at, text: "{charts?.[\"" + sl.id + "\"]?.series?.[" + (rg.segs.length > 1 ? 0 : k) + "] ? " + stroke + " : (" + el + ")}" });
  }));
  // 4. every visible text can be changed by its current wording: text={{ "18,000": "10,500" }}
  const fn0 = code0.search(new RegExp("export function " + t.exp + "\\("));
  if (fn0 >= 0) {
    const taken = (a: number, b: number) => edits.some((e) => a < e.at[1] && b > e.at[0]);
    for (const m of code0.slice(fn0).matchAll(/(?<!=)>([^<>{}\n&]*?[A-Za-z0-9][^<>{}\n&]*?)</g)) {
      const a = fn0 + m.index! + 1, b = a + m[1].length;
      if (!taken(a, b)) edits.push({ at: [a, b], text: "{__t(text, " + JSON.stringify(m[1]) + ")}" });
    }
    for (const m of code0.slice(fn0).matchAll(/\{("(?:[^"\\\n]|\\.)*[A-Za-z0-9](?:[^"\\\n]|\\.)*")\}/g)) {
      const a = fn0 + m.index!, b = a + m[0].length;
      if (!taken(a, b)) edits.push({ at: [a, b], text: "{__t(text, " + m[1] + ")}" });
    }
  }
  edits.sort((a, b) => b.at[0] - a.at[0]);
  let code = code0;
  for (const e of edits) code = code.slice(0, e.at[0]) + e.text + code.slice(e.at[1]);
  const shift = (p: number) => p + edits.filter((e) => e.at[1] <= p).reduce((a, e) => a + e.text.length - (e.at[1] - e.at[0]), 0);
  t = { ...t, slots: t.slots.map((s) => ({ ...s, at: [shift(s.at[0]), shift(s.at[1])] as [number, number] })) };
  let out = code;
  // each card is written once, as a function, and used by the page (in place) and by Cards (stacked, unpositioned)
  const fnName = (id: string) => "__card_" + id.replace(/\W/g, "_");
  const cardFns: string[] = [];
  const own = !!t.def;
  for (const s of [...t.slots].sort((a, b) => b.at[0] - a.at[0])) {
    const el = out.slice(s.at[0], s.at[1]);
    const cls = el.match(/^<\w+[^>]*?className=(?:"([^"]+)"|\{cn\("([^"]+)")/);
    const layout = (cls?.[1] ?? cls?.[2] ?? "").split(/\s+/).filter((c) => LAYOUT.test(c)).join(" ");
    const body = own ? fnName(s.id) + "(d, charts, text)" : "(" + el + ")";
    if (own) cardFns.unshift("function " + fnName(s.id) + "(d: typeof " + t.def + ", charts?: Partial<Record<string, ChartData>>, text?: Record<string, string>) {\n  return (\n" + el + "\n  );\n}");
    out = out.slice(0, s.at[0]) + '{slots?.["' + s.id + '"] ? <div className="' + layout + ' [&>*]:!w-full [&>*]:!h-full">{slots["' + s.id + '"]}</div> : ' + body + "}" + out.slice(s.at[1]);
  }
  const UNPOS = "relative [&>*]:!relative [&>*]:!left-0 [&>*]:!top-0 [&>*]:!right-auto [&>*]:!bottom-auto [&>*]:!w-full [&>*]:!m-0";
  const stack = own ? [...t.slots].sort((a, b) => a.at[0] - b.at[0]).map((s) => {
    const w = s.w === "fill" ? 700 : s.w;
    return '    { id: "' + s.id + '", title: ' + JSON.stringify(s.title ?? null) + ', kind: "' + s.kind + '", w: ' + w + ", h: " + s.h + ', node: slots?.["' + s.id + '"] ? <div className="relative" style={{ width: ' + w + ", height: " + s.h + ' }}><div className="absolute inset-0 [&>*]:!w-full [&>*]:!h-full">{slots["' + s.id + '"]}</div></div> : <div className="' + UNPOS + '" style={{ width: ' + w + " }}>{" + fnName(s.id) + "(d, charts, text)}</div> },";
  }) : [];
  const CH = "Partial<Record<string, ChartData>>";
  out = out.replace(/(\n  const d = )(\{ \.\.\.\w+, \.\.\.data \});/, "$1__td($2, text);");
  return out.replace(/\(\{ data, className, \.\.\.props \}: \{ data\?: Partial<(\w+)> \}/, "({ data, slots, charts, text, className, ...props }: { data?: Partial<$1>; /** swap a card: { \"chart-5\": <OtherPart /> } (ids in the file header) */ slots?: Partial<Record<string, React.ReactNode>>; /** charts from data (bars, lines, donuts): { \"chart-5\": { series: [[…], […]], max: 8000 } } */ charts?: " + CH + "; /** change any visible text by its current wording: { \"18,000\": \"10,500\" } */ text?: Record<string, string> }")
    .replace(/^(\/\/ .*\n)/, "$1// Swappable cards (pass them in `slots`): " + t.slots.map((s) => s.id + (s.title ? " (" + s.title + ")" : "")).join(", ") + "\n")
    + "\nconst __t = (text: Record<string, string> | undefined, s: string) => text?.[s] ?? s;\n/** text also renames DATA values by their wording, so one map changes anything the user sees. */\nfunction __td<T extends object>(d: T, text: Record<string, string> | undefined): T {\n  if (!text) return d;\n  const m = (v: unknown): unknown => typeof v === \"string\" ? (v in text ? text[v] : v) : Array.isArray(v) ? v.map((r) => r && typeof r === \"object\" && !Array.isArray(r) ? Object.fromEntries(Object.entries(r).map(([f, x]) => [f, m(x)])) : m(r)) : v;\n  return Object.fromEntries(Object.entries(d).map(([k, v]) => [k, m(v)])) as T;\n}\n"
    + (cardFns.length ? "\n" + cardFns.join("\n\n") + "\n" : "")
    + (stack.length ? "\n/** The page's cards one by one, for narrow screens (TemplateApp stacks them). */\nexport function " + t.exp + "Cards({ data, slots, charts, text }: { data?: Partial<typeof " + t.def + ">; slots?: Partial<Record<string, React.ReactNode>>; charts?: " + CH + "; text?: Record<string, string> }) {\n  const d = __td({ ..." + t.def + ", ...data }, text);\n  return [\n" + stack.join("\n") + "\n  ];\n}\n" : "")
    + "\n/** Chart data for charts={{ \"<slot>\": … }}: bars and lines take series (bars bottom-up, one value per column);\n *  a donut takes series[0] (one value per segment); a progress ring takes [value] out of max (default 100). max / min = the values at the top / bottom grid lines (optional; min defaults to 0). A line chart with bars under it takes the bars in `bars` (barMax = the value of the tallest designed bar). */\nexport type ChartData = { series: number[][]; max?: number; min?: number; bars?: number[][]; barMax?: number };\n"
    + chartDoc(t) + (t.slots.some((x) => x.bars) ? BAR_FN : "") + (t.slots.some((x) => x.curves) ? CURVE_FN : "") + (t.slots.some((x) => x.donut) ? ARC_FN : "") + (t.slots.some((x) => x.rings) ? RING_FN : "");
}

function chartDoc(t: Tpl) {
  const l = t.slots.flatMap((x) => x.bars && x.curves ? [x.id + " (" + (x.title ?? "") + "): line (series) with " + x.bars.cols + " bars under it (bars)"] : x.bars ? [x.id + " (" + (x.title ?? "") + "): bars, " + x.bars.cols + " columns x " + x.bars.series + " series"]
    : x.curves ? [x.id + " (" + (x.title ?? "") + "): line, " + x.curves.series.length + " series, any number of points" + (x.curves.grid ? "" : " (fitted to the card)")]
    : x.donut ? [x.id + " (" + (x.title ?? "") + "): donut, up to " + x.donut.segs.length + " segments"]
    : x.rings ? [x.id + " (" + (x.title ?? "") + "): " + (x.rings[0].segs.length > 1 ? "donut on a track, up to " + x.rings[0].segs.length + " segments (series[0]; max = the full ring, default their sum)" : "progress ring" + (x.rings.length > 1 ? "s" : "") + " (series[0] = [value], max defaults to 100)")] : []);
  return l.length ? "/** Charts in this file: " + l.join("; ") + " */\n" : "";
}
const BAR_FN = `/** Bars read c.series, or c.bars when the chart also has a line (then they keep their designed height for the tallest value). */
function __bars(c: ChartData | undefined, alt?: boolean): { series: number[][]; max: number } | undefined {
  const series = alt ? c?.bars : c?.series;
  if (!c || !series?.length) return undefined;
  const sums = series[0].map((_, i) => series.reduce((a, r) => a + Math.max(0, r[i] ?? 0), 0));
  return { series, max: (alt ? c.barMax : c.max) ?? Math.max(1, ...sums) * (alt ? 1 : 1.1) };
}
function __bar(c: ChartData | undefined, col: number, s: number, base: number, plot: number, alt?: boolean): React.CSSProperties | undefined {
  const b = __bars(c, alt);
  if (!b) return undefined;
  const v = (r: number[] | undefined) => Math.max(0, r?.[col] ?? 0);
  const below = b.series.slice(0, s).reduce((a, r) => a + v(r), 0);
  const h = (v(b.series[s]) / b.max) * plot;
  return { top: base - (below / b.max) * plot - h, height: h };
}
function __cap(c: ChartData | undefined, col: number, base: number, plot: number, gap: number, alt?: boolean): React.CSSProperties | undefined {
  const b = __bars(c, alt);
  if (!b) return undefined;
  const sum = b.series.reduce((a, r) => a + Math.max(0, r?.[col] ?? 0), 0);
  return { top: base - (sum / b.max) * plot - gap, opacity: sum > 0 ? undefined : 0 };
}
`;
const CURVE_FN = `type CurveGeo = { type: string; s: number; x0: number; x1: number; gx: number; top: number; base?: number };
type CurveFrame = { grid: { top: number; base: number } | null; fit: ([number, number] | null)[]; span: number[][] };
/** The series' points in page coordinates, or null when there is no data for it. */
function __pts(c: ChartData | undefined, s: number, g: CurveFrame): number[][] | null {
  const v = c?.series?.[s];
  if (!c || !v || v.length < 2) return null;
  const [u0, u1] = g.span[s];
  let y: (n: number) => number;
  if (g.grid) {
    const { top, base } = g.grid;
    const min = c.min ?? 0, max = c.max ?? Math.max(1, ...c.series.flat()) * 1.1;
    y = (n) => base - ((n - min) / (max - min || 1)) * (base - top);
  } else {
    const f = g.fit[s] ?? g.fit.find(Boolean);
    if (!f) return null;
    const lo = Math.min(...v), hi = Math.max(...v);
    y = (n) => (hi === lo ? (f[0] + f[1]) / 2 : f[1] - ((n - lo) / (hi - lo)) * (f[1] - f[0]));
  }
  const step = (u1 - u0) / (v.length - 1);
  return v.map((n, i) => [u0 + i * step, y(n)]);
}
function __curve(c: ChartData | undefined, e: CurveGeo, g: CurveFrame): string | undefined {
  const all = __pts(c, e.s, g);
  if (!all) return undefined;
  const step = all[1][0] - all[0][0];
  const p = all.map(([x, y]) => [x - e.gx, y - e.top]).filter(([x]) => x >= e.x0 - step / 2 - 0.01 && x <= e.x1 + step / 2 + 0.01);
  if (p.length < 2) return "";
  const f = (n: number) => Math.round(n * 100) / 100;
  let d = "M" + f(p[0][0]) + " " + f(p[0][1]);
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i], b = p[i], q = p[i + 1], r = p[i + 2] ?? q;
    const lo = Math.min(b[1], q[1]), hi = Math.max(b[1], q[1]);
    const c1 = [b[0] + (q[0] - a[0]) / 6, Math.min(hi, Math.max(lo, b[1] + (q[1] - a[1]) / 6))];
    const c2 = [q[0] - (r[0] - b[0]) / 6, Math.min(hi, Math.max(lo, q[1] - (r[1] - b[1]) / 6))];
    d += " C" + [c1[0], c1[1], c2[0], c2[1], q[0], q[1]].map(f).join(" ");
  }
  if (e.type === "area" && e.base != null) d += " L" + f(p[p.length - 1][0]) + " " + e.base + " L" + f(p[0][0]) + " " + e.base + " Z";
  return d;
}
/** How far a marker on the line (end dot, highlight) moves: new curve height minus the designed one at its x. */
function __dot(c: ChartData | undefined, m: { s: number; x: number; oy: number }, g: CurveFrame): number | undefined {
  const p = __pts(c, m.s, g);
  if (!p) return undefined;
  const k = Math.max(0, Math.min(p.length - 2, p.findIndex((q, i) => i < p.length - 1 && m.x <= p[i + 1][0])));
  const t = Math.max(0, Math.min(1, (m.x - p[k][0]) / (p[k + 1][0] - p[k][0] || 1)));
  return p[k][1] + t * (p[k + 1][1] - p[k][1]) - m.oy;
}
`;
const RING_FN = `/** Ring arcs. One arc: series[k] = [value] out of max (default 100). Several: series[0] = one value per segment, out of max (default: their sum; a larger max leaves the rest as the empty track). */
function __ring(c: ChartData | undefined, i: number, g: { k: number; n: number; cx: number; cy: number; rad: number; a0: number; off: number }): string {
  let a: number, b: number;
  if (g.n === 1) {
    const v = Math.max(0, Math.min(1, (c?.series?.[g.k]?.[0] ?? 0) / (c?.max ?? 100)));
    if (v <= 0) return "";
    a = g.a0; b = a + v * 2 * Math.PI;
  } else {
    const v = (c?.series?.[0] ?? []).map((n) => Math.max(0, n)), tot = Math.max(c?.max ?? 0, v.reduce((x, y) => x + y, 0));
    if (!tot || !(v[i] > 0)) return "";
    const s0 = -Math.PI / 2 + (v.slice(0, i).reduce((x, y) => x + y, 0) / tot) * 2 * Math.PI;
    a = s0 + g.off; b = s0 + (v[i] / tot) * 2 * Math.PI - g.off;
    if (b < a) a = b = (a + b) / 2; // a tiny share still shows as a round dot
  }
  if (b - a > 2 * Math.PI - 1e-3) b = a + 2 * Math.PI - 1e-3;
  const P = (t: number) => (g.cx + g.rad * Math.cos(t)).toFixed(2) + " " + (g.cy + g.rad * Math.sin(t)).toFixed(2);
  if (b - a < 1e-3) return "M" + P(a) + " L" + P(a + 1e-3);
  return "M" + P(a) + " A" + g.rad + " " + g.rad + " 0 " + (b - a > Math.PI ? 1 : 0) + " 1 " + P(b);
}
`;
const ARC_FN = `function __arc(c: ChartData | undefined, i: number, g: { c: number; R: number; r: number; gap: number }): string | undefined {
  const v = c?.series?.[0]?.map((n) => Math.max(0, n));
  if (!v) return undefined;
  const tot = v.reduce((a, b) => a + b, 0);
  if (!tot || !(v[i] > 0)) return "";
  let a = -Math.PI / 2 + (v.slice(0, i).reduce((x, y) => x + y, 0) / tot) * 2 * Math.PI;
  let b = a + (v[i] / tot) * 2 * Math.PI;
  if (v.filter((n) => n > 0).length > 1) { a += g.gap / 2; b -= g.gap / 2; if (b <= a) return ""; }
  if (b - a > 2 * Math.PI - 1e-3) b = a + 2 * Math.PI - 1e-3;
  const P = (rad: number, t: number) => (g.c + rad * Math.cos(t)).toFixed(2) + " " + (g.c + rad * Math.sin(t)).toFixed(2);
  const L = b - a > Math.PI ? 1 : 0;
  return "M" + P(g.R, a) + " A" + g.R + " " + g.R + " 0 " + L + " 1 " + P(g.R, b) + " L" + P(g.r, b) + " A" + g.r + " " + g.r + " 0 " + L + " 0 " + P(g.r, a) + " Z";
}
`;

export const pascal = (s: string) => s.replace(/[^A-Za-z0-9 ]/g, " ").split(/\s+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join("");
/** Export name the template file uses (e.g. "Runs & Logs page" → RunsLogsPage). */
export const exportName = (t: Tpl) => t.exp;
export const fileOf = (t: Tpl) => "components/ingot/" + t.system + "/" + exportName(t) + ".tsx";

/** The app page: every template page wired to the sidebar, fitted to the window. */
export function appPage(o: { name: string; pages: Tpl[]; system: string }) {
  const hasCards = (t: Tpl) => !!t.def && t.slots.length > 0;
  const imports = o.pages.map((t) => "import { " + exportName(t) + (t.def ? ", " + t.def : "") + (hasCards(t) ? ", " + t.exp + "Cards" : "") + " } from \"@/" + fileOf(t).replace(/\.tsx$/, "") + "\";").join("\n");
  const list = o.pages.map((t) => { const n = JSON.stringify(t.name); return "  { name: " + n + ", width: " + t.w + (t.def ? ", defaults: " + t.def : "") + ", data: DATA[" + n + "], text: tx(" + n + "), render: () => <" + exportName(t) + " data={DATA[" + n + "] as never} slots={SLOTS[" + n + "]} charts={CHARTS[" + n + "]} text={tx(" + n + ")} />" + (hasCards(t) ? ", cards: () => " + t.exp + "Cards({ data: DATA[" + n + "] as never, slots: SLOTS[" + n + "], charts: CHARTS[" + n + "], text: tx(" + n + ") })" : "") + " },"; }).join("\n");
  return `"use client";
// ${o.name}: built from Ingot UI's ${o.system} templates (ingotui.com). Every screen is a real template page;
// change text through DATA (keys and defaults are in each template file) and swap cards through SLOTS.
import type { ReactNode } from "react";
import { TemplateApp } from "@/components/ingot/shell/template-app";
${imports}

/** Content per page: override any key of that page's *Defaults object — text, numbers and row lists alike
 *  (e.g. { analytics: "Revenue", rows: [...] }). The brand and sidebar are the same on every page: rename them once in SHELL. */
const DATA: Record<string, Record<string, unknown> | undefined> = {};
/** Card swaps per page: { "Analytics": { "chart-5": <SomePart className="w-full h-full" /> } } */
const SLOTS: Record<string, Partial<Record<string, ReactNode>> | undefined> = {};
/** Charts from your data, per page and slot: { "Analytics": { "chart-5": { series: [[…], […]], max: 8000 } } }.
 *  Bars: series bottom-up, one value per column. Lines: one array per line, any number of points. Donut: series[0] = one value per segment.
 *  max / min = the values at the top / bottom grid lines (optional; set those axis labels in DATA too). Each page file lists its charts at the bottom. */
const CHARTS: Record<string, Partial<Record<string, { series: number[][]; max?: number; min?: number; bars?: number[][]; barMax?: number }>> | undefined> = {};
/** Any other visible text, per page, by its current wording: { "Audience": { "Year goal ": "Goal ", "18,000": "10,500" } }.
 *  Use DATA keys first; TEXT is for text the template has no key for (pills, axis labels, legends). */
const TEXT: Record<string, Record<string, string> | undefined> = {};
/** The app's brand and sidebar, by current wording, applied to EVERY page: { "Vantage Admin": "Acme", "Customers": "Patients" }.
 *  Rename the product, the sidebar items and group labels here (not per page); clicks on renamed items still open the right page. */
const SHELL: Record<string, string> = {};
const tx = (page: string) => ({ ...SHELL, ...TEXT[page] });

const PAGES = [
${list}
];

export default function ${pascal(o.name) || "App"}App() {
  return <TemplateApp pages={PAGES} />;
}
`;
}

/** Behaviour only, no visuals: fit the template to the window and make its sidebar switch pages. */
export const TEMPLATE_APP = `"use client";
// Ingot UI template app: shows real template pages and wires their own sidebar to switch pages.
// Wide screens: the page as designed, fitted to the window. Narrow screens (< 1000px): the page's own cards
// stacked (KPIs two per row), each scaled to its column. All visuals come from the template files.
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

export type TemplateCard = { id: string; title: string | null; kind: string; w: number; h: number; node: ReactNode };
export type TemplatePage = { name: string; width: number; render: () => ReactNode; cards?: () => TemplateCard[]; defaults?: Record<string, unknown>; data?: Record<string, unknown>; text?: Record<string, string> };
const norm = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "");

/** Scales one fixed-size card to the width it is given. */
function FitCard({ w, children }: { w: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [z, setZ] = useState(1);
  useLayoutEffect(() => { const el = ref.current; if (!el) return; const fit = () => setZ(el.clientWidth / w); fit(); const ro = new ResizeObserver(fit); ro.observe(el); return () => ro.disconnect(); }, [w]);
  return <div ref={ref} style={{ minWidth: 0 }}><div style={{ width: w, zoom: z } as React.CSSProperties}>{children}</div></div>;
}

/** Every page-naming text as [what is shown, what the template had]: DATA keys, sidebar rows (arrays) and the SHELL/TEXT renames. */
function shown(p: TemplatePage): [string, string][] {
  const tx = (v: string) => p.text?.[v] ?? v, out: [string, string][] = [];
  for (const [k, def] of Object.entries(p.defaults ?? {})) {
    const val = p.data?.[k] ?? def;
    if (typeof def === "string" && typeof val === "string") out.push([tx(val), def]);
    else if (Array.isArray(def)) def.forEach((row, i) => {
      if (!row || typeof row !== "object") return;
      for (const [f, dv] of Object.entries(row)) { const v = ((val as Record<string, unknown>[] | undefined)?.[i] ?? row)[f] ?? dv; if (typeof dv === "string" && typeof v === "string") out.push([tx(v), dv]); }
    });
  }
  for (const [from, to] of Object.entries(p.text ?? {})) out.push([to, from]);
  return out;
}

export function TemplateApp({ pages, initial, stackBelow = 1000 }: { pages: TemplatePage[]; initial?: string; stackBelow?: number }) {
  const fromHash = () => pages.find((p) => norm(p.name) === norm(decodeURIComponent(typeof location === "undefined" ? "" : location.hash.slice(1))));
  const [cur, setCur] = useState<TemplatePage>(() => fromHash() ?? pages.find((p) => p.name === initial) ?? pages[0]);
  const [menu, setMenu] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1440);
  useLayoutEffect(() => {
    const el = box.current; if (!el) return;
    const fit = () => setWidth(el.clientWidth);
    fit(); const ro = new ResizeObserver(fit); ro.observe(el); return () => ro.disconnect();
  }, []);
  useEffect(() => { const on = () => { const p = fromHash(); if (p) setCur(p); }; addEventListener("hashchange", on); return () => removeEventListener("hashchange", on); });
  const go = (p: TemplatePage) => { setMenu(false); if (p !== cur) { setCur(p); history.replaceState(null, "", "#" + encodeURIComponent(p.name)); scrollTo(0, 0); } };
  // A click on any text that names a page (sidebar item, breadcrumb, tab) opens that page; renamed labels map back through DATA.
  const onClick = (e: React.MouseEvent) => {
    let n = e.target as HTMLElement | null;
    for (let i = 0; n && i < 5; i++, n = n.parentElement) {
      const t = norm(n.innerText ?? "");
      if (!t || t.length > 40) continue;
      const hit = shown(cur).find(([v]) => norm(v) === t);
      const orig = hit ? norm(hit[1]) : t;
      const p = pages.find((x) => norm(x.name) === orig || orig.startsWith(norm(x.name)) && orig.length - norm(x.name).length <= 3);
      if (p) { go(p); return; }
    }
  };
  const cards = width < stackBelow ? cur.cards?.() : undefined;
  if (cards?.length) {
    const label = (p: TemplatePage) => shown(p).find(([, o]) => norm(o) === norm(p.name))?.[0] ?? p.text?.[p.name] ?? p.name;
    return (
      <div ref={box} className="min-h-screen bg-fu-page text-fu-ink font-fu">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-4 h-14 bg-fu-surface border-b border-fu-line">
          <p className="text-base font-medium truncate">{label(cur)}</p>
          <button type="button" aria-expanded={menu} aria-label="Pages" onClick={() => setMenu(!menu)} className="flex items-center justify-center size-9 rounded-[10px] ring-1 ring-inset ring-fu-line bg-fu-surface">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
        </div>
        {menu && (
          <nav className="sticky top-14 z-10 flex flex-col p-2 bg-fu-surface border-b border-fu-line max-h-[70vh] overflow-y-auto">
            {pages.map((p) => <button key={p.name} type="button" onClick={() => go(p)} aria-current={p === cur ? "page" : undefined} className={"text-left px-3 py-2.5 rounded-[8px] text-sm " + (p === cur ? "bg-fu-selected font-medium" : "")}>{label(p)}</button>)}
          </nav>
        )}
        <div className="grid gap-3 p-3" style={{ gridTemplateColumns: "repeat(" + (width >= 640 ? 4 : 2) + ", minmax(0, 1fr))" }}>
          {cards.map((c) => (
            <div key={c.id} style={{ gridColumn: c.kind === "kpi" ? "span 1" : "1 / -1" }}><FitCard w={c.w}>{c.node}</FitCard></div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div ref={box} style={{ width: "100%", overflowX: "hidden" }} onClick={onClick}>
      <div style={{ width: cur.width, zoom: width / cur.width } as React.CSSProperties}>{cur.render()}</div>
    </div>
  );
}
`;

/** Cards on the system's other template pages that fit this slot (same kind, close in size). */
export function pageCardOptions(slot: Slot, system: string, page: Tpl, limit = 6) {
  const w = slot.w === "fill" ? 700 : slot.w;
  const kinds = slot.kind === "list" || slot.kind === "table" ? ["list", "table"] : [slot.kind];
  const seen = new Set((page.slots ?? []).map((x) => x.title?.toLowerCase()));
  const out: { slug: string; name: string; size: string; image: string | null; from: string }[] = [];
  for (const t of TEMPLATES) {
    if (t.system !== system || t === page || !t.def || / page, /i.test(t.name)) continue;
    for (const x of t.slots) {
      const xw = x.w === "fill" ? 700 : x.w;
      if (!kinds.includes(x.kind) || !x.title || seen.has(x.title.toLowerCase()) || (x.kind === "kpi" && !x.num)) continue;
      if (x.h > slot.h * 1.12 || x.h < slot.h * 0.55 || xw < w * 0.6 || xw > w * 1.5) continue;
      seen.add(x.title.toLowerCase());
      out.push({ slug: "page:" + t.name + "#" + x.id, name: x.title + " (from " + t.name + ")", size: xw + "x" + x.h, image: t.img, from: t.name });
    }
  }
  return out.slice(0, limit);
}
