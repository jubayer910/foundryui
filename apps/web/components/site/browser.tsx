"use client";
import { startTransition, useDeferredValue, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { PreviewModeContext, useSiteTheme, type PreviewMode } from "@/lib/preview-mode";
import type { Entry } from "@/lib/library";
import { buildIndex, search } from "@/lib/search-engine";
const coded = (e: Entry) => e.kind === "code" || !!e.qa;
import { ItemCard } from "./item-card";
import { CategoryTabs, FilterPanel, SmartSearch } from "./library-filters";
import { RequestComponent } from "./request-component";
import { NameChips, NameIndex, baseName, useNames } from "./name-index";
import { SideFilters } from "./side-filters";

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

/** Owner 2026-12-18: Vigil and Hue full-page templates always sit at the very end of a mixed list (their components stay mixed). */
const LAST_TEMPLATES = new Set(["vigil", "hue"]);
const isLastTemplate = (e: Entry) => e.category === "Templates" && LAST_TEMPLATES.has(e.system);
const templatesLast = (xs: Entry[]) => [...xs.filter((e) => !isLastTemplate(e)), ...xs.filter(isLastTemplate)];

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
  // weights computed once per item (the hash used to run inside every sort comparison: ~60k hashes per filter)
  const w = new Map<Entry, number>();
  const weight = (e: Entry) => {
    let v = w.get(e);
    if (v === undefined) w.set(e, (v = base(e) * (0.75 + 0.5 * rnd(e.slug, seed))));
    return v;
  };
  const parts: Entry[] = [];
  const by = new Map<string, Entry[]>();
  for (const e of list) {
    if (part.test(e.name)) parts.push(e);
    else {
      const xs = by.get(e.system);
      if (xs) xs.push(e);
      else by.set(e.system, [e]);
    }
  }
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

/** An industry chip: a label that filters to the one system built for it (several industries can share a system). */
export type Industry = { label: string; system: string };

export function Browser({ entries, categories, systems, initialCategory = "all", initialQuery = "", initialSystem = "all", seedDay, industries, nameIndex = false, sideFilters, top }: { entries: Entry[]; categories: string[]; systems: Sys[]; initialCategory?: string; initialQuery?: string; initialSystem?: string; seedDay?: number; industries?: Industry[]; nameIndex?: boolean; sideFilters?: "a" | "b" | "c"; top?: ReactNode }) {
  // the name index of a category page (name-index.tsx): one component name picked, or all
  const [name, setName] = useState<string | null>(null);
  const [industry, setIndustry] = useState<string | null>(null);
  const [q, setQ] = useState(initialQuery);
  const [cat, setCat] = useState(initialCategory);
  const [sys, setSys] = useState(initialSystem);
  const [kind, setKind] = useState<"all" | "code" | "figma">("all");
  const [plan, setPlan] = useState<"all" | "free" | "pro">("all");
  const [sort, setSort] = useState<Sort>("featured");
  // the page is prerendered: start from the build day (matches the server HTML), then switch to today once mounted
  const [seed, setSeed] = useState(seedDay ?? today());
  useEffect(() => {
    // low priority and only when the day changed: re-sorting remounts every card, and doing it right after
    // hydration stacked on top of the hydration work (multi-second frozen frame on slow devices)
    const t = setTimeout(() => {
      const d = today();
      if (d !== seed) startTransition(() => setSeed(d));
    }, 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    if (p.get("n")) setName(p.get("n")!);
    setFromUrl(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // the sidebar search (rail-nav.tsx) on this page: the URL is only read once on load, so it tells us directly
  useEffect(() => {
    const onSearch = (e: Event) => {
      setQ((e as CustomEvent<string>).detail);
      setCat("all");
      setLimit(PAGE);
      toGrid();
    };
    window.addEventListener("ingot:search", onSearch);
    return () => window.removeEventListener("ingot:search", onSearch);
  });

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
      put("n", name ?? "", "");
      const s = p.toString();
      const next = window.location.pathname + (s ? "?" + s : "") + window.location.hash;
      if (next !== window.location.pathname + window.location.search + window.location.hash) window.history.replaceState(window.history.state, "", next);
    }, 250);
    return () => clearTimeout(t);
  }, [fromUrl, q, cat, sys, plan, kind, sort, name, initialCategory, initialSystem]);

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

  // The input and the tabs update at once; the grid follows from these deferred copies, so React can render the
  // new cards in the background and drop a stale render when the next key arrives instead of freezing the field.
  const dq = useDeferredValue(q);
  const dcat = useDeferredValue(cat);
  const words = dq.trim().toLowerCase().split(/\s+/).filter(Boolean);
  // The 10 search tags of every component (scripts/search-tags.mjs) load on the first search, not with the page:
  // they are ~110 KB and most visits never type. Until they arrive, names, categories and drawn words still match.
  const [tags, setTags] = useState<Record<string, string> | null>(null);
  const wantTags = words.length > 0;
  useEffect(() => {
    if (!wantTags || tags) return;
    let live = true;
    fetch("/search/tags.json?v=" + (seedDay ?? 0))
      .then((r) => (r.ok ? r.json() : null))
      .then((t) => live && t && startTransition(() => setTags(t)))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [wantTags, tags, seedDay]);
  const sysName = useMemo(() => new Map(systems.map((x) => [x.slug, x.name])), [systems]);
  const index = useMemo(
    () => (wantTags || tags ? buildIndex(entries.map((e) => ({ ...e, systemName: sysName.get(e.system), tags: tags?.[e.slug]?.split("|") }))) : null),
     
    [entries, tags, sysName, wantTags],
  );
  const scores = useMemo(() => (index && dq.trim() ? search(index, dq) : null), [index, dq]);
  // what the name index counts: the system, plan and format filters apply, the search and the picked name do not
  const named = useMemo(
    () => entries.filter((e) => (sys === "all" || e.system === sys) && (plan === "all" || e.tier === plan) && (kind === "all" || (kind === "code" ? coded(e) : !coded(e)))),
    [entries, sys, kind, plan],
  );
  const names = useNames(nameIndex ? named : []);
  const base = useMemo(
    () => named.filter((e) => (!scores || scores.has(e.slug)) && (!name || baseName(e.name) === name)),
    [named, scores, name],
  );
  const shown = useMemo(() => {
    const cat = dcat;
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
    // a search ranks by how well each component matches; within a band of equally good matches the systems still mix
    if (scores) {
      const bands = new Map<number, Entry[]>();
      for (const e of list) {
        const b = Math.floor((scores.get(e.slug) ?? 0) / 6);
        const xs = bands.get(b);
        if (xs) xs.push(e);
        else bands.set(b, [e]);
      }
      return [...bands.keys()].sort((a, b) => b - a).flatMap((b) => mixSystems(bands.get(b)!, part, weight, seed));
    }
    if (sys !== "all") return mixSystems(list, part, weight, seed);
    if (cat !== "all") return templatesLast(mixSystems(list, part, weight, seed));
    // "All" with no filters: open with the richest chart, KPI, table and overlay of every system, then the same mix
    const head = showcase(list.filter((e) => !isLastTemplate(e)), part, seed);
    const taken = new Set(head.map((e) => e.slug));
    return [...head, ...templatesLast(mixSystems(list.filter((e) => !taken.has(e.slug)), part, weight, seed))];
  }, [base, dcat, sort, sys, scores, seed]);
  const counts = useMemo(() => {
    const m = new Map<string, number>();
    for (const e of base) m.set(e.category, (m.get(e.category) ?? 0) + 1);
    return m;
  }, [base]);
  // per-system counts for the side filters: every filter applies except the system itself
  const sysCounts = useMemo(() => {
    const m = new Map<string, number>();
    if (!sideFilters) return m;
    for (const e of entries) {
      if ((plan !== "all" && e.tier !== plan) || (kind !== "all" && (kind === "code" ? !coded(e) : coded(e))) || (scores && !scores.has(e.slug)) || (dcat !== "all" && e.category !== dcat)) continue;
      m.set(e.system, (m.get(e.system) ?? 0) + 1);
      m.set("all", (m.get("all") ?? 0) + 1);
    }
    return m;
  }, [sideFilters, entries, plan, kind, scores, dcat]);
  const count = (c: string) => (c === "all" ? base.length : counts.get(c) ?? 0);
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

  const pickName = (n: string | null) => { setName(n); setLimit(PAGE); toGrid(); };
  const gallery = (
    <div>
      {top}
      <div ref={anchor} aria-hidden="true" />
      <div data-stuck={stuck} className="sticky top-[calc(49px+var(--bar-h,0px))] z-20 -mx-4 bg-paper/95 px-4 py-2 backdrop-blur border-b border-transparent transition-colors data-[stuck=true]:border-hair-2 sm:-mx-6 sm:px-6 lg:top-[var(--bar-h,0px)]">
      <div className="flex items-start gap-2">
        <SmartSearch
          inputRef={input}
          q={q}
          setQ={(v) => { setQ(v); setLimit(PAGE); toGrid(); }}
          cat={cat}
          setCat={(v) => { setCat(v); setLimit(PAGE); toGrid(); }}
          sys={sys}
          setSys={(v) => { setSys(v); setLimit(PAGE); toGrid(); }}
          plan={plan}
          setPlan={(v) => { setPlan(v); setLimit(PAGE); toGrid(); }}
          categories={cats.filter((c) => c !== "all")}
          systems={systems}
        />
        <FilterPanel
          systems={systems}
          sys={sys}
          setSys={(v) => { setSys(v); setLimit(PAGE); toGrid(); }}
          plan={plan}
          setPlan={(v) => { setPlan(v); setLimit(PAGE); toGrid(); }}
          kind={kind}
          setKind={(v) => { setKind(v); setLimit(PAGE); toGrid(); }}
          dark={previewMode === "dark"}
          setDark={(d) => setPm(d ? "dark" : "light")}
          order={sort}
          setOrder={(v) => { setSort(v); toGrid(); }}
          result={shown.length}
          onReset={() => { setName(null); setSys(initialSystem); setPlan("all"); setKind("all"); setSort("featured"); setPm(null); setLimit(PAGE); }}
        />
      </div>

      {!sideFilters && industries && industries.length > 0 && (
        <div role="group" aria-label="Industry" className="no-scrollbar -mx-1 mt-2 flex gap-1.5 overflow-x-auto px-1 pb-0.5 lg:flex-wrap lg:overflow-visible">
          {[{ label: "All industries", system: "all" }, ...industries].map((i) => {
            // the picked chip, or (when the system came from the filter panel or the URL) the first chip for that system
            const lit = industries.find((x) => x.label === industry && x.system === sys) ?? industries.find((x) => x.system === sys);
            const on = i.system === "all" ? sys === "all" : lit?.label === i.label;
            return (
              <button
                key={i.label}
                type="button"
                aria-pressed={on}
                onClick={reset(() => { setIndustry(i.system === "all" ? null : i.label); setSys(i.system); })}
                className={"h-8 shrink-0 whitespace-nowrap rounded-full px-3 text-[13px] transition-colors " + (on ? "bg-ink text-on-ink" : "bg-chip text-ink hover:bg-chip-2")}
              >
                {i.label}
              </button>
            );
          })}
        </div>
      )}

      {nameIndex && names.length > 1 && names.length <= 60 && <NameChips names={names} name={name} setName={pickName} />}

      {(!sideFilters ? cats.length > 2 : false) && <CategoryTabs cats={cats} cat={cat} onPick={(c) => reset(() => setCat(c))()} title={(c) => (c === "all" ? "All" : c) + " (" + count(c).toLocaleString("en-US") + ")"} />}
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
        <RequestComponent key={q} query={q} context={{ system: sys, category: cat }} onClear={() => { setName(null); setQ(""); setCat("all"); setSys("all"); setKind("all"); setPlan("all"); setLimit(PAGE); }} />
      )}
    </div>
  );
  if (sideFilters) {
    const pick = <T,>(set: (v: T) => void) => (v: T) => { set(v); setLimit(PAGE); toGrid(); };
    return (
      <div className="lg:grid lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-8">
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="sticky top-[calc(1.25rem+var(--bar-h,0px))] max-h-[calc(100vh-2.5rem-var(--bar-h,0px))] overflow-y-auto pb-6 pr-1 [scrollbar-width:thin]">
            <SideFilters
              variant={sideFilters}
              cats={categories.filter((c) => entries.some((e) => e.category === c))}
              cat={cat}
              setCat={pick(setCat)}
              catCount={count}
              systems={systems}
              sys={sys}
              setSys={pick(setSys)}
              sysCount={(x) => sysCounts.get(x) ?? 0}
              plan={plan}
              setPlan={pick(setPlan)}
              kind={kind}
              setKind={pick(setKind)}
            />
          </div>
        </aside>
        {gallery}
      </div>
    );
  }
  if (!nameIndex) return gallery;
  // The index sits in its own column beside the page, sticky under the announcement bar, scrolling on its own
  return (
    <div className="lg:grid lg:grid-cols-[216px_minmax(0,1fr)] lg:gap-8">
      <aside className="hidden lg:block">
        <div className="sticky top-[calc(1.25rem+var(--bar-h,0px))] flex max-h-[calc(100vh-2.5rem-var(--bar-h,0px))] flex-col">
          <NameIndex names={names} total={named.length} name={name} setName={pickName} />
        </div>
      </aside>
      {gallery}
    </div>
  );
}
