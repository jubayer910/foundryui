"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Entry } from "@/lib/library";
import { baseName } from "@/lib/base-name";

/**
 * The name index of a category page (owner, 2026-12-20, from shadcn AI Elements + affectUI): every component in the
 * category listed by name beside the gallery. One name holds that piece in every system ("Add card modal" × 9), so a
 * click filters the gallery to all its versions; the other filters (system, Free/Pro, format) still apply and the
 * counts follow them. Names that carry a label after a comma ("Page header, Analytics") are grouped under the part
 * before it, so the list reads as component types, not as every drawn instance.
 */
export { baseName };

const ROW = "flex h-7 w-full items-center gap-2 rounded-[6px] px-2 text-left text-[13px] transition-colors ";
const tone = (on: boolean) => (on ? "bg-tile text-ink" : "text-mute hover:bg-tile/60 hover:text-ink");

export function useNames(list: Entry[]) {
  return useMemo(() => {
    const m = new Map<string, number>();
    for (const e of list) {
      const n = baseName(e.name);
      m.set(n, (m.get(n) ?? 0) + 1);
    }
    return [...m].sort((a, b) => a[0].localeCompare(b[0]));
  }, [list]);
}

export function NameIndex({ names, total, name, setName }: { names: [string, number][]; total: number; name: string | null; setName: (n: string | null) => void }) {
  const [f, setF] = useState("");
  const words = f.trim().toLowerCase();
  const shown = words ? names.filter(([n]) => n.toLowerCase().includes(words)) : names;
  // a long list (Cards, Buttons) gets a filter box; a short one (Auth and payments: 8 names) reads at a glance
  const long = names.length > 14;

  return (
    <nav aria-label="Components in this category" className="flex min-h-0 flex-col">
      <p className="px-2 text-[11px] font-medium uppercase tracking-[0.06em] text-mute/70">
        Components <span className="tabular-nums">{names.length.toLocaleString("en-US")}</span>
      </p>
      {long && (
        <label className="mx-0 mt-2 flex h-8 items-center gap-2 rounded-[8px] bg-chip px-2.5 text-[13px] focus-within:ring-1 focus-within:ring-hair-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="shrink-0 text-mute" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            value={f}
            onChange={(e) => setF(e.target.value)}
            placeholder="Find a component"
            aria-label="Find a component by name"
            className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-mute"
          />
        </label>
      )}
      <ul className="mt-2 flex min-h-0 flex-col gap-px overflow-y-auto pb-4 [scrollbar-width:thin]">
        {!words && (
          <li>
            <button type="button" aria-current={name === null ? "true" : undefined} onClick={() => setName(null)} className={ROW + tone(name === null)}>
              <span className="truncate">All components</span>
              <span className="ml-auto text-[11px] tabular-nums text-mute/60">{total.toLocaleString("en-US")}</span>
            </button>
          </li>
        )}
        {shown.map(([n, c]) => (
          <li key={n}>
            <button type="button" aria-current={name === n ? "true" : undefined} onClick={() => setName(name === n ? null : n)} className={ROW + tone(name === n)} title={n}>
              <span className="truncate">{n}</span>
              <span className="ml-auto text-[11px] tabular-nums text-mute/60">{c}</span>
            </button>
          </li>
        ))}
        {words && !shown.length && <li className="px-2 py-1 text-[13px] text-mute">No component called “{f.trim()}”</li>}
      </ul>
    </nav>
  );
}

/** Below lg the index is a row of name chips under the search bar. */
export function NameChips({ names, name, setName }: { names: [string, number][]; name: string | null; setName: (n: string | null) => void }) {
  return (
    <div role="group" aria-label="Components in this category" className="no-scrollbar -mx-1 mt-2 flex gap-1.5 overflow-x-auto px-1 pb-0.5 lg:hidden">
      {[["All", 0] as [string, number], ...names].map(([n]) => {
        const on = n === "All" ? name === null : name === n;
        return (
          <button key={n} type="button" aria-pressed={on} onClick={() => setName(n === "All" ? null : on ? null : n)} className={"h-8 shrink-0 whitespace-nowrap rounded-full px-3 text-[13px] transition-colors " + (on ? "bg-ink text-on-ink" : "bg-chip text-ink hover:bg-chip-2")}>
            {n}
          </button>
        );
      })}
    </div>
  );
}

/**
 * The same index on a component page (owner 2026-12-20, shadcn docs sidebar): every component name of this
 * category, each a link to its page (the version in the system you are looking at when it has one), the current one
 * highlighted, so you walk the category without going back to the gallery.
 */
export function NameLinks({ title, titleHref, items, current }: { title: string; titleHref?: string; items: { name: string; href: string; count: number }[]; current: string }) {
  const [f, setF] = useState("");
  const words = f.trim().toLowerCase();
  const shown = words ? items.filter((i) => i.name.toLowerCase().includes(words)) : items;
  const long = items.length > 14;
  // open the list at the page you are on (a long category would otherwise hide it far below)
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = list.current?.querySelector<HTMLElement>('[aria-current="page"]');
    if (el && list.current) list.current.scrollTop = el.offsetTop - list.current.offsetTop - list.current.clientHeight / 3;
  }, []);
  return (
    <nav aria-label={"Components in " + title} className="flex min-h-0 flex-col">
      <p className="flex items-center justify-between px-2 text-[11px] font-medium uppercase tracking-[0.06em] text-mute/70">
        {titleHref ? <a href={titleHref} className="truncate hover:text-ink">{title}</a> : <span className="truncate">{title}</span>}
        <span className="tabular-nums">{items.length.toLocaleString("en-US")}</span>
      </p>
      {long && (
        <label className="mt-2 flex h-8 items-center gap-2 rounded-[8px] bg-chip px-2.5 text-[13px] focus-within:ring-1 focus-within:ring-hair-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="shrink-0 text-mute" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input value={f} onChange={(e) => setF(e.target.value)} placeholder="Find a component" aria-label="Find a component by name" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-mute" />
        </label>
      )}
      <ul ref={list} className="mt-2 flex min-h-0 flex-col gap-px overflow-y-auto pb-4 [scrollbar-width:thin]">
        {shown.map((i) => {
          const on = i.name === current;
          return (
            <li key={i.name}>
              <a href={i.href} aria-current={on ? "page" : undefined} title={i.name} className={ROW + tone(on)}>
                <span className="truncate">{i.name}</span>
              </a>
            </li>
          );
        })}
        {words && !shown.length && <li className="px-2 py-1 text-[13px] text-mute">No component called “{f.trim()}”</li>}
      </ul>
    </nav>
  );
}
