/**
 * Library search (owner 2026-12-19: "people search and can't find components we already have").
 *
 * Before: every typed word had to appear, letter for letter, in the first 180 characters of a component's name and
 * drawn words, and results were not ranked by how well they matched. "popup", "login", "graph", "wallets",
 * "dropdwon" or "payment card" found little or nothing.
 *
 * Now, per query word:
 *   - plural and simple verb endings fold ("wallets" = "wallet", "charts" = "chart");
 *   - ALIASES read it the way people type it ("popup" → modal, "graph" → chart, "signin" → sign in);
 *   - a typo still matches (one edit for 4+ letters, two for 8+): "dropdwon", "calender", "notifcation";
 *   - the last word matches as a prefix while typing ("dro" → dropdown);
 *   - it matches the name, the 10 search tags (scripts/search-tags.mjs), the category, the system, the plan,
 *     and the drawn words, each with its own weight.
 * Every word that the library knows must match; a word it doesn't know at all ("awesome") is skipped rather than
 * emptying the page. Results are ranked by score; whole-phrase hits in a name or tag rank highest.
 */
import { ALIASES, STOP } from "./search-concepts.mjs";

export type SearchDoc = { slug: string; name: string; category: string; system: string; systemName?: string; tier: string; text: string; tags?: string[] };

type Prepared = {
  slug: string;
  nameT: string[];
  name: string;
  tagT: Map<string, number>; // token → weight (earlier tags weigh more)
  tagK: string[];
  catA: string[];
  tagP: string[]; // whole tags, for phrase matches
  catT: Set<string>;
  sysT: Set<string>;
  tier: string;
  kwT: string[];
  kwS: Set<string>;
};

export type SearchIndex = { docs: Prepared[]; vocab: Set<string>; typos: Map<string, string[]> };

/** "wallets" → "wallet", "policies" → "policy", "running" → "run": the same fold on both sides. */
export function stem(w: string): string {
  if (w.length <= 3) return w;
  if (w.endsWith("ies") && w.length > 4) return w.slice(0, -3) + "y";
  if (/(ss|us|is|ys)$/.test(w)) return w;
  if (/(ches|shes|xes|sses)$/.test(w)) return w.slice(0, -2);
  if (w.endsWith("s")) return w.slice(0, -1);
  if (w.endsWith("ing") && w.length > 5) return w.slice(0, -3).replace(/(.)\1$/, "$1");
  return w;
}

export const tokens = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']s\b/g, "")
    .split(/[^a-z0-9$%]+/)
    .filter(Boolean)
    .map(stem);

export function buildIndex(list: SearchDoc[]): SearchIndex {
  const vocab = new Set<string>();
  const docs = list.map((d) => {
    const nameT = tokens(d.name);
    const tagT = new Map<string, number>();
    const tagP: string[] = [];
    (d.tags ?? []).forEach((t, i) => {
      const w = i < 5 ? 1 : 0.85;
      tagP.push(tokens(t).join(" "));
      for (const x of tokens(t)) tagT.set(x, Math.max(tagT.get(x) ?? 0, w));
    });
    const catT = new Set(tokens(d.category));
    const sysT = new Set([...tokens(d.system), ...tokens(d.systemName ?? "")]);
    const kwT = tokens(d.text);
    for (const x of [...nameT, ...tagT.keys(), ...catT, ...sysT, ...kwT]) vocab.add(x);
    return { slug: d.slug, name: nameT.join(" "), nameT, tagT, tagK: [...tagT.keys()], catA: [...catT, ...sysT], tagP, catT, sysT, tier: d.tier, kwT, kwS: new Set(kwT) };
  });
  return { docs, vocab, typos: new Map() };
}

/** Damerau-Levenshtein distance, stopping early once it passes `max`. */
function near(a: string, b: string, max: number) {
  if (Math.abs(a.length - b.length) > max) return false;
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    let rowMin = Infinity;
    for (let j = 1; j <= b.length; j++) {
      const c = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      rowMin = Math.min(rowMin, d[i][j]);
    }
    if (rowMin > max) return false;
  }
  return d[a.length][b.length] <= max;
}

type Term = { raw: string; forms: Map<string, number>; prefix: boolean; tier?: string };

/** The query words, each with every form it may take in the library and how much that form is worth (1 = as typed). */
function parse(index: SearchIndex, q: string): Term[] {
  const raw = q.toLowerCase().trim();
  const words = raw.split(/[^a-z0-9$%'’-]+/).filter(Boolean);
  const endsOpen = !/\s$/.test(q);
  const terms: Term[] = [];
  words.forEach((w0, i) => {
    const w = w0.replace(/[’']s$/, "").replace(/-/g, "");
    if (!w || STOP.has(w)) return;
    if (w === "free" || w === "pro") return terms.push({ raw: w, forms: new Map(), prefix: false, tier: w });
    const forms = new Map<string, number>();
    const put = (x: string, f: number) => forms.set(x, Math.max(forms.get(x) ?? 0, f));
    const s = stem(w);
    put(s, 1);
    for (const a of (ALIASES as Record<string, string[]>)[w] ?? (ALIASES as Record<string, string[]>)[s] ?? []) for (const t of tokens(a)) put(t, 0.85);
    // "data-table" and "datatable" also mean the two words
    if (w0.includes("-")) for (const t of tokens(w0)) put(t, 0.9);
    // typo: only when the word itself isn't in the library
    if (!index.vocab.has(s) && s.length >= 4) {
      let hits = index.typos.get(s);
      if (!hits) {
        const max = s.length >= 8 ? 2 : 1;
        hits = [];
        for (const v of index.vocab) if ((v[0] === s[0] || s.length >= 6) && near(s, v, max)) hits.push(v);
        index.typos.set(s, hits);
      }
      for (const v of hits) put(v, 0.6);
    }
    terms.push({ raw: s, forms, prefix: i === words.length - 1 && endsOpen && s.length >= 2 });
  });
  // a word the library has never seen, even with a typo allowance, can't narrow anything: skip it
  return terms.filter((t) => t.tier || t.prefix || [...t.forms.keys()].some((f) => index.vocab.has(f)));
}

function termScore(d: Prepared, t: Term): number {
  if (t.tier) return d.tier === t.tier ? 4 : 0;
  let best = 0;
  for (const [f, k] of t.forms) {
    let s = 0;
    if (d.nameT.includes(f)) s = 10;
    else if (d.tagT.has(f)) s = 7 * d.tagT.get(f)!;
    else if (d.catT.has(f)) s = 5;
    else if (d.sysT.has(f)) s = 5;
    else if (d.kwS.has(f)) s = 2.5;
    best = Math.max(best, s * k);
  }
  if (best < 6 && t.prefix) {
    // still typing: "dro" → dropdown
    const p = t.raw;
    if (d.nameT.some((x) => x.startsWith(p))) best = Math.max(best, 6);
    else if (d.tagK.some((x) => x.startsWith(p))) best = Math.max(best, 4);
    else if (d.catA.some((x) => x.startsWith(p))) best = Math.max(best, 3.5);
    else if (p.length >= 3 && d.kwT.some((x) => x.startsWith(p))) best = Math.max(best, 1.5);
  }
  return best;
}

/**
 * Scores every document against `q`. Returns null for an empty query (show everything), otherwise slug → score
 * for the documents that match. When no document matches every word, the best partial matches are returned
 * (all but one word), so a long query never lands on an empty page.
 */
export function search(index: SearchIndex, q: string): Map<string, number> | null {
  const terms = parse(index, q);
  if (!terms.length) return q.trim() ? new Map() : null;
  const phrase = terms.filter((t) => !t.tier).map((t) => t.raw).join(" ");
  const run = (need: number) => {
    const out = new Map<string, number>();
    for (const d of index.docs) {
      let total = 0;
      let hit = 0;
      for (const t of terms) {
        const s = termScore(d, t);
        if (s > 0) hit++;
        total += s;
      }
      if (hit < need) continue;
      if (phrase.includes(" ")) {
        if (d.name.includes(phrase)) total += 10;
        else if (d.tagP.some((p) => p.includes(phrase))) total += 7;
      }
      if (d.nameT[0] && terms[0] && d.nameT[0] === terms[0].raw) total += 2;
      // short, exact names first: "Modal" before "Body modal, invite members"
      total += 4 / Math.max(1, d.nameT.length);
      out.set(d.slug, total);
    }
    return out;
  };
  const all = run(terms.length);
  return all.size || terms.length < 2 ? all : run(terms.length - 1);
}
