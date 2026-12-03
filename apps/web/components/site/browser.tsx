"use client";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { PreviewModeContext, useSiteTheme, type PreviewMode } from "@/lib/preview-mode";
import type { Entry } from "@/lib/library";
const coded = (e: Entry) => e.kind === "code" || !!e.qa;
import { ItemCard } from "./item-card";
import { Icon } from "@/registry/components/icons";

type Sys = { slug: string; name: string; accent: string; live: boolean };
type Sort = "featured" | "az" | "code";
const PAGE = 48;
const AUTO_PAGES = 3;

/** Rounds of the opening mix: each round takes one item per system, best first. `name` keeps out blocks that sit in a
 *  category but are not what the round promises (a large settings form filed under Charts, a lone table row). */
const CHART = /chart|trend|graph|revenue|volume|funnel|donut|traffic|growth|breakdown|analytics|performance|heatmap|retention|usage|spend|activity|cash/i;
const KPI = /kpi|metric|stat|summary|overview/i;
// Charts and KPIs lead (three chart rounds, two KPI rounds), then one round of tables, cards and overlays.
const SHOWCASE_ROUNDS: { cats: string[]; name: RegExp }[] = [
  { cats: ["Charts"], name: CHART },
  { cats: ["KPI and stats"], name: KPI },
  { cats: ["Charts"], name: CHART },
  { cats: ["Tables and lists"], name: /table|list|log|queue|history|ledger|directory|inbox/i },
  { cats: ["Charts"], name: CHART },
  { cats: ["KPI and stats", "Cards and panels"], name: /kpi|metric|stat|summary|overview|insight|leaderboard|pipeline/i },
  { cats: ["Modals", "Drawers"], name: /modal|drawer|dialog|detail|new|create|invite|connect/i },
];
/** Vantage is a dark-only product: it is in every round of the mix, but last in each round, so a dark card never leads. */
const LOW_SYSTEMS = new Set(["vantage"]);

/** How finished a block looks: its drawn size (bigger = more detail), with checked code ranked up. */
const area = (e: Entry) => (e.w && e.h ? e.w * e.h : 640 * 360);
const quality = (e: Entry) => Math.sqrt(area(e)) * (coded(e) ? 1.25 : 1);

/**
 * Daily rotation (owner, 2026-12-04: "the same components every day looks like nothing is updated"). The day number
 * seeds a stable random value per item, so the order stays the same all day for everyone and changes the next day.
 * Rules do not change: rich charts, KPIs, tables and overlays still lead, systems stay interleaved, parts stay last.
 */
const today = () => Math.floor(Date.now() / 86_400_000);
function rnd(key: string, seed: number) {
  let h = 2166136261 ^ seed;
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/**
 * Every system mixed, best first: each system's blocks sorted by `weight` (higher first), then taken in rounds,
 * one per system per round, so the first screens of any filter show all nine looks instead of one system's list.
 * Part-only pieces (a modal header, a card footer) go after everything else.
 */
function mixSystems(list: Entry[], part: RegExp, base: (e: Entry) => number, seed: number): Entry[] {
  // up to ±25% per item per day: neighbours trade places, a small part never jumps above a big chart
  const weight = (e: Entry) => base(e) * (0.75 + 0.5 * rnd(e.slug, seed));
  const parts = list.filter((e) => part.test(e.name));
  const by = new Map<string, Entry[]>();
  for (const e of list) if (!part.test(e.name)) by.set(e.system, [...(by.get(e.system) ?? []), e]);
  for (const xs of by.values()) xs.sort((a, b) => weight(b) - weight(a));
  const out: Entry[] = [];
  for (let i = 0; ; i++) {
    const round = [...by.values()].map((xs) => xs[i]).filter((e): e is Entry => !!e);
    if (!round.length) break;
    round.sort((a, b) => Number(LOW_SYSTEMS.has(a.system)) - Number(LOW_SYSTEMS.has(b.system)) || weight(b) - weight(a));
    out.push(...round);
  }
  return [...out, ...parts];
}

/**
 * The opening of the unfiltered library: for every design system, its most detailed blocks (largest
 * chart, table, KPI, card and overlay; coded ones first, part-only pieces left out), interleaved system by
 * system so the first screens show all nine looks, free and Pro together.
 */
function showcase(list: Entry[], part: RegExp, seed: number): Entry[] {
  const drawn = (e: Entry) => (e.w ?? 0) * (e.h ?? 0);
  const score = (e: Entry) => drawn(e) * (coded(e) ? 1.6 : 1);
  const all = [...new Set(list.map((e) => e.system))];
  // which system leads changes every day (dark-only systems still go last)
  const lead = all.filter((x) => !LOW_SYSTEMS.has(x)).sort((a, b) => rnd(a, seed) - rnd(b, seed));
  const order = [...lead, ...all.filter((x) => LOW_SYSTEMS.has(x))];
  const used = new Set<string>();
  const out: Entry[] = [];
  for (const round of SHOWCASE_ROUNDS) {
    for (const system of order) {
      const pool = list.filter((e) => e.system === system && round.cats.includes(e.category) && !used.has(e.slug) && !part.test(e.name) && drawn(e) > 0);
      // one of the system's four most detailed matches, a different one each day
      const best = (xs: Entry[]) => {
        const top = [...xs].sort((a, b) => score(b) - score(a)).slice(0, 4);
        return top[Math.floor(rnd(system + "|" + round.name.source, seed) * top.length)];
      };
      // only blocks that are what the round promises; a system without one sits that round out
      const pick = best(pool.filter((e) => round.name.test(e.name) && !/\bform\b|settings/i.test(e.name)));
      if (pick) {
        used.add(pick.slug);
        out.push(pick);
      }
    }
  }
  return out;
}

export function Browser({ entries, categories, systems, initialCategory = "all", initialQuery = "", initialSystem = "all", seedDay }: { entries: Entry[]; categories: string[]; systems: Sys[]; initialCategory?: string; initialQuery?: string; initialSystem?: string; seedDay?: number }) {
  const [q, setQ] = useState(initialQuery);
  const [cat, setCat] = useState(initialCategory);
  const [sys, setSys] = useState(initialSystem);
  const [kind, setKind] = useState<"all" | "code" | "figma">("all");
  const [plan, setPlan] = useState<"all" | "free" | "pro">("all");
  const [sort, setSort] = useState<Sort>("featured");
  // the page is prerendered: start from the build day (matches the server HTML), then switch to today once mounted
  const [seed, setSeed] = useState(seedDay ?? today());
  useEffect(() => {
    const t = setTimeout(() => setSeed(today()), 0);
    return () => clearTimeout(t);
  }, []);
  // Light / Dark filter: which version of every preview to show (starts on the site theme)
  const siteTheme = useSiteTheme();
  const [pm, setPm] = useState<PreviewMode | null>(null);
  const previewMode = pm ?? siteTheme;
  const [limit, setLimit] = useState(PAGE);
  const input = useRef<HTMLInputElement>(null);
  const more = useRef<HTMLDivElement>(null);
  // The search, filters and category row stick to the top while the grid scrolls. `anchor` marks where the bar
  // sits in the page: once it has scrolled past, the bar is stuck (hairline on) and a new filter jumps back to the
  // top of the grid so the fresh results start from the first card.
  const anchor = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const el = anchor.current;
    if (!el) return;
    let raf = 0;
    const check = () => {
      raf = 0;
      setStuck(el.getBoundingClientRect().top < 0);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  // set by a filter change while stuck; the jump runs after the new results render, so the shorter list and
  // the browser's scroll anchoring can't move it
  const jump = useRef(false);
  const toGrid = () => {
    const el = anchor.current;
    if (el && el.getBoundingClientRect().top < 0) jump.current = true;
  };

  // the page is prerendered once (static HTML), so a filtered link is applied after load:
  // ?q= search, ?c= category, ?s= system, ?plan= free|pro, ?format= code|figma, ?sort= code|az
  const [fromUrl, setFromUrl] = useState(false);
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const one = <T extends string>(v: string | null, ok: readonly T[]) => (v && (ok as readonly string[]).includes(v) ? (v as T) : null);
    /* eslint-disable react-hooks/set-state-in-effect -- one-time sync from the URL of a static page */
    if (p.get("q")) setQ(p.get("q")!);
    if (p.get("c")) setCat(p.get("c")!);
    if (p.get("s")) setSys(p.get("s")!);
    const pl = one(p.get("plan"), ["free", "pro"] as const);
    if (pl) setPlan(pl);
    const f = one(p.get("format"), ["code", "figma"] as const);
    if (f) setKind(f);
    const so = one(p.get("sort"), ["code", "az"] as const);
    if (so) setSort(so);
    setFromUrl(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // and every filter change is written back to the address bar, so the link can be shared as is.
  // replaceState: no history entry per keystroke and no navigation; the page still canonicalises
  // to its clean path, so search engines keep indexing one URL.
  useEffect(() => {
    if (!fromUrl) return;
    const t = setTimeout(() => {
      const p = new URLSearchParams(window.location.search);
      const put = (k: string, v: string, off: string) => (v && v !== off ? p.set(k, v) : p.delete(k));
      put("q", q.trim(), "");
      put("c", cat, initialCategory);
      put("s", sys, initialSystem);
      put("plan", plan, "all");
      put("format", kind, "all");
      put("sort", sort, "featured");
      const s = p.toString();
      const next = window.location.pathname + (s ? "?" + s : "") + window.location.hash;
      if (next !== window.location.pathname + window.location.search + window.location.hash) window.history.replaceState(window.history.state, "", next);
    }, 250);
    return () => clearTimeout(t);
  }, [fromUrl, q, cat, sys, plan, kind, sort, initialCategory, initialSystem]);

  // "/" and Cmd/Ctrl+K focus search from anywhere on the page
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input,textarea,select,[contenteditable]")) return;
      if (e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const base = useMemo(
    () => entries.filter((e) => (sys === "all" || e.system === sys) && (plan === "all" || e.tier === plan) && (kind === "all" || (kind === "code" ? coded(e) : !coded(e))) && words.every((w) => e.text.includes(w) || e.category.toLowerCase().includes(w))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [entries, sys, kind, plan, q],
  );
  const shown = useMemo(() => {
    const list = base.filter((e) => cat === "all" || e.category === cat);
    if (sort === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "code") return [...list].sort((a, b) => Number(coded(b)) - Number(coded(a)));
    // Featured: lead with finished blocks, utilities last
    // Featured: what sells first (charts, KPIs, tables, overlays), parts and utilities last
    const part = /^(header|body|footer) (modal|drawer|card)\b/i;
    const W: Record<string, number> = { Charts: 0, "KPI and stats": 1, "Tables and lists": 2, Modals: 3, Drawers: 4, "Cards and panels": 5, Templates: 6, Menus: 7, Popovers: 8, Editors: 9, Navigation: 10, Forms: 11, Headers: 12, Feedback: 13, Atoms: 14, Foundations: 15 };
    // across categories the ones that sell lead (charts before atoms); inside one category it is detail alone
    const weight = (e: Entry) => quality(e) / (1 + 0.15 * (W[e.category] ?? 9));
    // a filter (Templates, Headers, a search…) still mixes all nine systems, best first
    if (sys !== "all" || cat !== "all" || words.length) return mixSystems(list, part, weight, seed);
    // "All" with no filters: open with the richest chart, KPI, table and overlay of every system, then the same mix
    const head = showcase(list, part, seed);
    const taken = new Set(head.map((e) => e.slug));
    return [...head, ...mixSystems(list.filter((e) => !taken.has(e.slug)), part, weight, seed)];
  }, [base, cat, sort, sys, words.length, seed]);
  const count = (c: string) => (c === "all" ? base.length : base.filter((e) => e.category === c).length);
  const cats = ["all", ...categories.filter((c) => base.some((e) => e.category === c))];

  useEffect(() => {
    const el = anchor.current;
    if (!jump.current || !el) return;
    jump.current = false;
    // below lg the mobile bar (h-12 + hairline) is sticky above us
    const offset = window.matchMedia("(min-width: 1024px)").matches ? 0 : 49;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: "instant" });
  }, [shown, limit]);

  // load the next page when the sentinel scrolls into view, for the first few pages only;
  // after that the "Show more" button takes over so the sections below the grid stay reachable
  useEffect(() => {
    const el = more.current;
    if (!el || limit >= PAGE * AUTO_PAGES) return;
    const io = new IntersectionObserver((xs) => xs[0].isIntersecting && setLimit((l) => l + PAGE), { rootMargin: "800px" });
    io.observe(el);
    return () => io.disconnect();
  }, [shown.length, limit]);

  const reset = (fn: () => void) => () => {
    fn();
    setLimit(PAGE);
    toGrid();
  };

  return (
    <div>
      <div ref={anchor} aria-hidden="true" />
      <div data-stuck={stuck} className="sticky top-[49px] z-20 -mx-4 bg-paper/95 px-4 py-2 backdrop-blur border-b border-transparent transition-colors data-[stuck=true]:border-hair-2 sm:-mx-6 sm:px-6 lg:top-0">
      <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
        <label className="field-pill flex h-9 items-center gap-2 rounded-full bg-chip px-3.5 lg:w-[320px]">
          <Icon name="search" size={15} className="shrink-0 text-mute" />
          <input ref={input} type="search" value={q} onChange={(e) => { setQ(e.target.value); setLimit(PAGE); toGrid(); }} placeholder="Search, e.g. invoice table, add funds" className="min-w-0 flex-1 bg-transparent text-[13px] placeholder:text-mute" aria-label="Search components" />
          <kbd className="rounded-[4px] bg-white px-1.5 text-[11px] text-mute max-lg:hidden" aria-hidden="true">/</kbd>
        </label>
        <div className="flex items-center gap-1.5 [scrollbar-width:none] max-lg:-mx-4 max-lg:overflow-x-auto max-lg:px-4 max-sm:[&>*]:shrink-0 sm:max-lg:-mx-6 sm:max-lg:px-6 lg:ml-auto [&>*]:shrink-0">
          <PillSelect label="Design system" value={sys} onChange={(v) => { setSys(v); setLimit(PAGE); toGrid(); }} options={[["all", "All systems"], ...systems.map((x): [string, string] => [x.slug, x.name])]} />
          <PillSelect label="Plan" value={plan} onChange={(v) => { setPlan(v as typeof plan); setLimit(PAGE); toGrid(); }} options={[["all", "Free and Pro"], ["free", "Free"], ["pro", "Pro"]]} />
          <PillSelect label="Format" value={kind} onChange={(v) => { setKind(v as typeof kind); setLimit(PAGE); toGrid(); }} options={[["all", "Code and Figma"], ["code", "With code"], ["figma", "Figma only (code coming)"]]} />
          <PillSelect label="Theme" value={previewMode} onChange={(v) => setPm(v as PreviewMode)} options={[["light", "Light mode"], ["dark", "Dark mode"]]} />
          <PillSelect label="Sort" value={sort} onChange={(v) => { setSort(v as Sort); toGrid(); }} options={[["featured", "Featured"], ["code", "Code first"], ["az", "A to Z"]]} />
        </div>
      </div>

      {cats.length > 2 && (
        <Scroller label="Category" className="mt-2">
          {cats.map((c) => (
            <button key={c} aria-pressed={cat === c} data-on={cat === c} onClick={reset(() => setCat(c))} className="pill shrink-0">
              {c === "all" ? "All" : c}
              <span className="pill-count">{count(c).toLocaleString("en-US")}</span>
            </button>
          ))}
        </Scroller>
      )}
      </div>

      {shown.length ? (
        <>
          <PreviewModeContext.Provider value={previewMode}>
            <div className="mt-2 grid grid-cols-1 gap-x-3 gap-y-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {shown.slice(0, limit).map((e) => (
                <ItemCard key={e.slug} item={e} />
              ))}
            </div>
          </PreviewModeContext.Provider>
          {limit < shown.length && (
            <div ref={more} className="mt-6 flex justify-center">
              <button onClick={() => setLimit((l) => l + PAGE)} className="btn-line">
                Show more <span className="text-mute">{(shown.length - limit).toLocaleString("en-US")} left</span>
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="mt-2 rounded-[8px] bg-tile px-6 py-16 text-center">
          <p className="text-[14px] font-medium">{q.trim() ? <>Nothing matches “{q.trim()}” yet</> : "Nothing matches these filters yet"}</p>
          <p className="mt-1 text-[13px] text-mute">Try a broader word such as chart, table or modal, or switch to all systems.</p>
          <button onClick={() => { setQ(""); setCat("all"); setSys("all"); setKind("all"); setPlan("all"); setLimit(PAGE); }} className="btn-line mt-4">
            Clear search and filters
          </button>
        </div>
      )}
    </div>
  );
}

/** A native select dressed as a pill: same height as the search field, custom chevron, one focus ring. */
function PillSelect({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  const current = options.find(([v]) => v === value)?.[1] ?? options[0]?.[1];
  // The visible pill is just the current label and a chevron, so it is exactly as wide as its text.
  // The native select sits on top, invisible, so keyboard, screen readers and the OS picker still work.
  return (
    <span className="select-pill relative inline-flex items-center gap-1.5">
      <span className="truncate">{current}</span>
      <Icon name="chevron-down" size={14} strokeWidth={1.75} className="pointer-events-none shrink-0 text-mute" />
      <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={label} className="absolute inset-0 h-full w-full cursor-pointer appearance-none rounded-full opacity-0">
        {options.map(([v, t]) => (
          <option key={v} value={v}>
            {t}
          </option>
        ))}
      </select>
    </span>
  );
}

/** A horizontal chip row: no visible scrollbar, edge fades only where there is more to scroll,
    and arrow buttons on wider screens. Keyboard users tab through the chips, which scroll into view. */
function Scroller({ label, className = "", children }: { label: string; className?: string; children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ l: false, r: false });
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const upd = () => {
      const l = el.scrollLeft > 2;
      const r = el.scrollLeft + el.clientWidth < el.scrollWidth - 2;
      setEdge((e) => (e.l === l && e.r === r ? e : { l, r }));
    };
    upd();
    el.addEventListener("scroll", upd, { passive: true });
    const ro = new ResizeObserver(upd);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    const mo = new MutationObserver(upd);
    mo.observe(el, { childList: true, subtree: true, characterData: true });
    return () => {
      el.removeEventListener("scroll", upd);
      ro.disconnect();
      mo.disconnect();
    };
  }, []);
  const by = (d: number) => row.current?.scrollBy({ left: d * row.current.clientWidth * 0.7, behavior: "smooth" });
  return (
    <div className={"scroller relative " + className} data-l={edge.l} data-r={edge.r}>
      <div ref={row} className="scroll-row" role="group" aria-label={label}>
        {children}
      </div>
      {(["l", "r"] as const).map((side) => (
        <button
          key={side}
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => by(side === "l" ? -1 : 1)}
          className={"scroll-btn " + (side === "l" ? "left-0" : "right-0")}
          data-show={edge[side]}
        >
          <Icon name="chevron-right" size={14} strokeWidth={1.75} className={side === "l" ? "rotate-180" : ""} />
        </button>
      ))}
    </div>
  );
}
