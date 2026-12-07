"use client";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { Entry } from "@/lib/library";
import { ItemCard } from "../item-card";
import { Btn } from "./ui";
import { attachLiveAnim } from "./live-anim";

export type ComponentsTab = { id: string; label: string; items: Entry[]; pool?: PoolItem[] };
type PoolItem = { item: Entry; rich: boolean };

function shuffle<T>(list: T[]) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Six from the "All" pool: 3-4 rich charts and the rest other kinds, one per system where the pool allows,
 * avoiding what was just on screen, laid out as a checkerboard so charts and the rest alternate.
 */
function drawAll(pool: PoolItem[], prev: string[] = []): Entry[] {
  const order = (l: PoolItem[]) => {
    const s = shuffle(l);
    return [...s.filter((p) => !prev.includes(p.item.slug)), ...s.filter((p) => prev.includes(p.item.slug))];
  };
  const nRich = Math.random() < 0.5 ? 3 : 4;
  const systems = new Set<string>();
  const take = (list: PoolItem[], n: number) => {
    const out: PoolItem[] = [];
    for (const strict of [true, false])
      for (const p of list) {
        if (out.length >= n) break;
        if (out.includes(p) || (strict && systems.has(p.item.system))) continue;
        out.push(p);
        systems.add(p.item.system);
      }
    return out;
  };
  const rich = take(order(pool.filter((p) => p.rich)), nRich);
  const rest = take(order(pool.filter((p) => !p.rich)), 6 - rich.length);
  const out: Entry[] = [];
  const startRich = Math.random() < 0.5;
  for (let i = 0; i < 6; i++) {
    const wantRich = (i % 2 === 0) === startRich;
    const next = (wantRich ? rich : rest).shift() ?? (wantRich ? rest : rich).shift();
    if (next) out.push(next.item);
  }
  return out;
}

/** Hugeicons strokes at 1.5px, 15px like the Figma tab row. */
const Stroke = ({ children }: { children: ReactNode }) => (
  <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
    {children}
  </svg>
);
const ICONS: Record<string, ReactNode> = {
  // grid-view
  all: (
    <Stroke>
      <path d="M3.889 9.663C4.393 10 5.096 10 6.5 10s2.107 0 2.611-.337a2 2 0 0 0 .552-.552C10 8.607 10 7.904 10 6.5s0-2.107-.337-2.611a2 2 0 0 0-.552-.552C8.607 3 7.904 3 6.5 3s-2.107 0-2.611.337a2 2 0 0 0-.552.552C3 4.393 3 5.096 3 6.5s0 2.107.337 2.611a2 2 0 0 0 .552.552Zm11 0C15.393 10 16.096 10 17.5 10s2.107 0 2.611-.337a2 2 0 0 0 .552-.552C21 8.607 21 7.904 21 6.5s0-2.107-.337-2.611a2 2 0 0 0-.552-.552C19.607 3 18.904 3 17.5 3s-2.107 0-2.611.337a2 2 0 0 0-.552.552C14 4.393 14 5.096 14 6.5s0 2.107.337 2.611a2 2 0 0 0 .552.552Zm-11 11C4.393 21 5.096 21 6.5 21s2.107 0 2.611-.337a2 2 0 0 0 .552-.552C10 19.607 10 18.904 10 17.5s0-2.107-.337-2.611a2 2 0 0 0-.552-.552C8.607 14 7.904 14 6.5 14s-2.107 0-2.611.337a2 2 0 0 0-.552.552C3 15.393 3 16.096 3 17.5s0 2.107.337 2.611a2 2 0 0 0 .552.552Zm11 0C15.393 21 16.096 21 17.5 21s2.107 0 2.611-.337c.218-.146.406-.334.552-.552C21 19.607 21 18.904 21 17.5s0-2.107-.337-2.611a2 2 0 0 0-.552-.552C19.607 14 18.904 14 17.5 14s-2.107 0-2.611.337a2 2 0 0 0-.552.552C14 15.393 14 16.096 14 17.5s0 2.107.337 2.611c.146.218.334.406.552.552Z" />
    </Stroke>
  ),
  // chart-line-data-01
  charts: (
    <Stroke>
      <path d="M21 21H10c-3.3 0-4.95 0-5.975-1.025S3 17.3 3 14V3" />
      <path d="M5 20c.44-3.156 2.676-11.236 5.428-11.236c1.902 0 2.395 3.871 4.258 3.871C17.893 12.635 17.428 4 21 4" />
    </Stroke>
  ),
  // analytics-up
  kpis: (
    <Stroke>
      <path d="M12 21c-4.243 0-6.364 0-7.682-1.318S3 16.242 3 12s0-6.364 1.318-7.682S7.758 3 12 3s6.364 0 7.682 1.318S21 7.758 21 12s0 6.364-1.318 7.682S16.242 21 12 21" />
      <path d="M13 9h3c.471 0 .707 0 .854.146C17 9.293 17 9.53 17 10v3" />
      <path d="m16 10l-3 3c-.273.273-.409.409-.556.482a1 1 0 0 1-.888 0c-.147-.073-.283-.21-.556-.482c-.273-.273-.409-.409-.556-.482a1 1 0 0 0-.888 0c-.147.073-.283.21-.556.482l-2 2" />
    </Stroke>
  ),
  // layout-table-01
  tables: (
    <Stroke>
      <path d="M3.891 20.109C2.5 18.717 2.5 16.479 2.5 12c0-4.478 0-6.718 1.391-8.109S7.521 2.5 12 2.5c4.478 0 6.718 0 8.109 1.391S21.5 7.521 21.5 12c0 4.478 0 6.718-1.391 8.109S16.479 21.5 12 21.5c-4.478 0-6.718 0-8.109-1.391" />
      <path d="M2.5 9h19M16 21.5v-19m-8 19v-19" />
    </Stroke>
  ),
  // cards-02 (the two stacked cards)
  cards: (
    <Stroke>
      <path d="M3 11c0-2.828 0-4.243.879-5.121C4.757 5 6.172 5 9 5h2c2.828 0 4.243 0 5.121.879C17 6.757 17 8.172 17 11v5c0 2.828 0 4.243-.879 5.121C15.243 22 13.828 22 11 22H9c-2.828 0-4.243 0-5.121-.879C3 20.243 3 18.828 3 16z" />
      <path d="M16.924 19c1.096-.613 1.469-1.96 2.214-4.653l1.054-3.81c.746-2.693 1.119-4.04.486-5.101s-2.024-1.422-4.806-2.144l-1.967-.51c-2.782-.722-4.173-1.083-5.269-.47c-.78.436-1.193 1.244-1.636 2.646" />
    </Stroke>
  ),
  // credit-card
  payments: (
    <Stroke>
      <path d="M10 4h4c3.771 0 5.657 0 6.828 1.172S22 8.229 22 12s0 5.657-1.172 6.828S17.771 20 14 20h-4c-3.771 0-5.657 0-6.828-1.172S2 15.771 2 12s0-5.657 1.172-6.828S6.229 4 10 4M2.5 9h19M14 15h4" />
    </Stroke>
  ),
  // browser (a window with its title bar)
  modals: (
    <Stroke>
      <path d="M3 12c0-4.243 0-6.364 1.318-7.682S7.758 3 12 3s6.364 0 7.682 1.318S21 7.758 21 12s0 6.364-1.318 7.682S16.242 21 12 21s-6.364 0-7.682-1.318S3 16.242 3 12m0-3h18" />
    </Stroke>
  ),
};

/**
 * A library card whose live preview builds itself in a loop (see live-anim.ts): the shared ItemCard, untouched,
 * with the animation attached to its preview's shadow root once it loads. `index` staggers the first build
 * (150ms per card) so the grid doesn't move in lockstep.
 */
function LiveCard({ item, index }: { item: Entry; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    return el ? attachLiveAnim(el, index * 150) : undefined;
  }, [index]);
  return (
    <div ref={ref}>
      <ItemCard item={item} />
    </div>
  );
}

export function ComponentsTabs({ tabs }: { tabs: ComponentsTab[] }) {
  const [active, setActiveRaw] = useState(tabs[0]?.id ?? "all");
  // the All tab's draw: made on the client after mount (server HTML stays the fixed first draw), redrawn on every return
  const pool = tabs.find((t) => t.id === "all")?.pool;
  const [draw, setDraw] = useState<{ n: number; items: Entry[] } | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- a client-only random draw, after hydration on purpose
    if (pool) setDraw({ n: 1, items: drawAll(pool) });
  }, [pool]);
  function setActive(id: string) {
    if (id === "all" && id !== active && pool) setDraw((d) => ({ n: (d?.n ?? 0) + 1, items: drawAll(pool, d?.items.map((e) => e.slug)) }));
    setActiveRaw(id);
  }
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = tabs.find((t) => t.id === active) ?? tabs[0];

  // arrow keys move along the tab row (WAI-ARIA tabs pattern, automatic activation)
  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const i = tabs.findIndex((t) => t.id === active);
    const next = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const n = (next + tabs.length) % tabs.length;
    setActive(tabs[n].id);
    refs.current[n]?.focus();
  }

  return (
    <div className="mt-10">
      <div className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
        <div role="tablist" aria-label="Component types" onKeyDown={onKey} className="mx-auto flex w-max items-stretch gap-[22px] shadow-[inset_0_-1px_0_var(--color-hair)]">
          {tabs.map((t, i) => {
            const on = t.id === active;
            return (
              <button
                key={t.id}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={"hc-tab-" + t.id}
                aria-selected={on}
                aria-controls="hc-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(t.id)}
                className={
                  "relative flex h-10 items-center gap-1.5 whitespace-nowrap text-[13px] leading-[18px] transition-colors duration-150 " +
                  (on ? "font-medium text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:rounded-full after:bg-ink" : "text-mute hover:text-ink")
                }
              >
                {ICONS[t.id]}
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <div id="hc-panel" role="tabpanel" aria-labelledby={"hc-tab-" + tab.id} className="mt-7">
        <div
          key={tab.id + (tab.id === "all" ? draw?.n ?? 0 : "")}
          className={
            "grid grid-cols-1 gap-x-4 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 " +
            // the All grid waits (hidden) for its client draw; if scripts are slow it shows the server draw after 1.2s
            (tab.id === "all" && pool && !draw ? "opacity-0 [animation:hc-reveal_0s_1.2s_forwards]" : "motion-safe:animate-[hc-in_.35s_ease-out]")
          }
        >
          {(tab.id === "all" && draw ? draw.items : tab.items).slice(0, 6).map((e, i) => (
            <LiveCard key={e.slug} item={e} index={i} />
          ))}
        </div>
      </div>
      <div className="mt-12 flex justify-center">
        <Btn href="/components">View all components</Btn>
      </div>
      <style>{"@keyframes hc-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}@keyframes hc-reveal{to{opacity:1}}"}</style>
    </div>
  );
}
