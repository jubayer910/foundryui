"use client";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import ICONS from "./filter-icons.json";
import { RailCatIcon } from "./rail-cat-icon";

/**
 * The library filter bar (owner pick, 2026-12-04: "Option A" with the smart search from "Option C").
 *   - SmartSearch: one field. Chosen category, system and plan sit inside it as chips; focusing it suggests them.
 *   - FilterPanel: one "Filters" button; system, plan, code/Figma, preview theme and order live in its panel.
 *   - CategoryTabs: quiet icon tabs, no numbers.
 * Icons are Hugeicons (stroke 1.5), stored in filter-icons.json.
 */
export type FSys = { slug: string; name: string; accent: string };
export type Plan = "all" | "free" | "pro";
export type Kind = "all" | "code" | "figma";
export type Order = "featured" | "code" | "az";

export function I({ n, size = 16, className = "" }: { n: keyof typeof ICONS; size?: number; className?: string }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className={"shrink-0 " + className} dangerouslySetInnerHTML={{ __html: ICONS[n] }} />;
}
export const CAT_ICON: Record<string, keyof typeof ICONS> = {
  Templates: "layout-01", Navigation: "navigation-03", Headers: "heading", "KPI and stats": "dashboard-speed-02", Charts: "chart-line-data-01",
  "Tables and lists": "table-01", "Cards and panels": "cards-01", Forms: "check-list", Editors: "pen-tool-03", Modals: "square-arrow-expand-01",
  Drawers: "sidebar-right", Menus: "menu-square", Popovers: "message-02", Feedback: "notification-03", Atoms: "atom-01", Foundations: "paint-board",
};
/** Categories that have a sidebar icon: the tabs use the same icon and the same hover motion (rail-cat-icon.tsx) */
const MOVING: Record<string, string> = {
  "Auth and payments": "auth-and-payments", "KPI and stats": "kpi-cards", "Tables and lists": "tables", "Cards and panels": "cards",
  Modals: "modals", Drawers: "drawers", Forms: "forms", Navigation: "navigation", Headers: "page-headers", Templates: "page-templates",
  Menus: "menus", Popovers: "popovers", Editors: "editors", Feedback: "feedback", Atoms: "buttons-badges",
};
const SHORT: Record<string, string> = { "KPI and stats": "KPIs", "Tables and lists": "Tables", "Cards and panels": "Cards", Foundations: "Tokens" };
export const shortCat = (c: string) => (c === "all" ? "All" : (SHORT[c] ?? c));

/** A system's own colour as a small rounded square with its first letter, so systems are told apart at a glance. */
export function Swatch({ s, size = 18 }: { s: FSys; size?: number }) {
  return (
    <span className="inline-flex shrink-0 items-center justify-center rounded-[5px] text-[10px] font-semibold text-white" style={{ width: size, height: size, background: s.accent }} aria-hidden="true">
      {s.name[0]}
    </span>
  );
}

function Seg<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: [T, ReactNode, string?][]; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-full bg-chip p-0.5">
      {options.map(([v, l, aria]) => (
        <button key={v} type="button" role="radio" aria-checked={value === v} aria-label={aria} onClick={() => onChange(v)} className={"inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] transition-colors " + (value === v ? "bg-card text-ink shadow-[0_0_0_1px_var(--color-hair-2)]" : "text-mute hover:text-ink")}>
          {l}
        </button>
      ))}
    </div>
  );
}

/** Closes on outside press and Escape. */
function usePop(open: boolean, close: () => void, ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) close(); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", down); document.removeEventListener("keydown", key); };
  }, [open, close, ref]);
}
const POP = "absolute z-40 mt-2 rounded-[14px] bg-card shadow-[0_0_0_1px_var(--color-hair-2),0_16px_40px_-12px_rgb(0_0_0/0.18)] motion-safe:animate-[fade-up_.16s_ease-out]";

export function SmartSearch({
  inputRef, q, setQ, cat, setCat, sys, setSys, plan, setPlan, categories, systems,
}: {
  inputRef: RefObject<HTMLInputElement | null>; q: string; setQ: (v: string) => void; cat: string; setCat: (v: string) => void; sys: string; setSys: (v: string) => void;
  plan: Plan; setPlan: (v: Plan) => void; categories: string[]; systems: FSys[];
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  usePop(open, () => setOpen(false), box);
  const w = q.trim().toLowerCase();
  const catHits = categories.filter((c) => c !== cat && (!w || c.toLowerCase().includes(w) || shortCat(c).toLowerCase().includes(w)));
  const sysHits = systems.length > 1 ? systems.filter((s) => s.slug !== sys && (!w || s.name.toLowerCase().includes(w))) : [];
  const planHits = (["free", "pro"] as const).filter((p) => p !== plan && (!w || p.startsWith(w)));
  const chosenSys = systems.find((s) => s.slug === sys);
  const chips: { key: string; label: ReactNode; off: () => void }[] = [
    ...(cat !== "all" ? [{ key: "c", label: <><I n={CAT_ICON[cat] ?? "layout-01"} size={13} />{shortCat(cat)}</>, off: () => setCat("all") }] : []),
    ...(chosenSys && systems.length > 1 ? [{ key: "s", label: <><Swatch s={chosenSys} size={14} />{chosenSys.name}</>, off: () => setSys("all") }] : []),
    ...(plan !== "all" ? [{ key: "p", label: plan === "free" ? "Free" : "Pro", off: () => setPlan("all") }] : []),
  ];
  const pick = (fn: () => void) => { fn(); setQ(""); inputRef.current?.focus(); };
  const any = catHits.length + sysHits.length + planHits.length > 0;
  return (
    <div ref={box} className="relative min-w-0 flex-1">
      <div className="field-pill flex min-h-10 flex-wrap items-center gap-1.5 rounded-[20px] bg-chip px-3.5 py-1">
        <I n="search-01" size={15} className="text-mute" />
        {chips.map((c) => (
          <span key={c.key} className="inline-flex h-7 items-center gap-1.5 rounded-full bg-card pl-2.5 pr-1 text-[13px] shadow-[0_0_0_1px_var(--color-hair-2)]">
            {c.label}
            <button type="button" onClick={c.off} aria-label="Remove filter" className="inline-flex size-6 items-center justify-center rounded-full text-mute hover:bg-chip hover:text-ink"><I n="cancel-01" size={12} /></button>
          </span>
        ))}
        <input
          ref={inputRef}
          type="search"
          value={q}
          onFocus={() => setOpen(true)}
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !q && chips.length) chips[chips.length - 1].off();
            if (e.key === "Enter") setOpen(false);
          }}
          placeholder={chips.length ? "Search inside" : "Search, or pick: charts, Loopo, free"}
          aria-label="Search components"
          className="h-8 min-w-[120px] flex-1 bg-transparent text-[13px] outline-none placeholder:text-mute"
        />
        <kbd className="rounded-[4px] bg-white px-1.5 text-[11px] text-mute max-lg:hidden" aria-hidden="true">/</kbd>
      </div>
      {open && any && (
        <div className={POP + " inset-x-0 p-2"} role="listbox" aria-label="Filters you can add">
          {catHits.length > 0 && (
            <>
              <p className="px-2 pb-1 pt-1 text-[11px] text-mute">Categories</p>
              <div className="flex flex-wrap gap-1.5 px-1">
                {catHits.slice(0, w ? 8 : 16).map((c) => (
                  <button key={c} type="button" onClick={() => pick(() => setCat(c))} className="inline-flex h-8 items-center gap-1.5 rounded-full bg-chip px-3 text-[13px] hover:bg-chip-2"><I n={CAT_ICON[c] ?? "layout-01"} size={14} />{shortCat(c)}</button>
                ))}
              </div>
            </>
          )}
          {sysHits.length > 0 && (
            <>
              <p className="px-2 pb-1 pt-3 text-[11px] text-mute">Design systems</p>
              <div className="flex flex-wrap gap-1.5 px-1">
                {sysHits.map((s) => (
                  <button key={s.slug} type="button" onClick={() => pick(() => setSys(s.slug))} className="inline-flex h-8 items-center gap-1.5 rounded-full bg-chip pl-1.5 pr-3 text-[13px] hover:bg-chip-2"><Swatch s={s} />{s.name}</button>
                ))}
              </div>
            </>
          )}
          {planHits.length > 0 && (
            <>
              <p className="px-2 pb-1 pt-3 text-[11px] text-mute">Plan</p>
              <div className="flex gap-1.5 px-1 pb-1">
                {planHits.map((p) => (
                  <button key={p} type="button" onClick={() => pick(() => setPlan(p))} className="inline-flex h-8 items-center rounded-full bg-chip px-3 text-[13px] hover:bg-chip-2">{p === "free" ? "Free" : "Pro"}</button>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export function FilterPanel({
  systems, sys, setSys, plan, setPlan, kind, setKind, dark, setDark, order, setOrder, result, onReset,
}: {
  systems: FSys[]; sys: string; setSys: (v: string) => void; plan: Plan; setPlan: (v: Plan) => void; kind: Kind; setKind: (v: Kind) => void;
  dark: boolean; setDark: (v: boolean) => void; order: Order; setOrder: (v: Order) => void; result: number; onReset: () => void;
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  usePop(open, () => setOpen(false), box);
  const many = systems.length > 1;
  const n = (many && sys !== "all" ? 1 : 0) + (plan !== "all" ? 1 : 0) + (kind !== "all" ? 1 : 0) + (order !== "featured" ? 1 : 0);
  return (
    <div ref={box} className="relative shrink-0 self-start">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="dialog" className={"inline-flex h-10 items-center gap-2 rounded-full px-4 text-[13px] font-medium transition-colors " + (n ? "bg-ink text-white" : "bg-chip text-ink hover:bg-chip-2")}>
        <I n="filter-horizontal" />
        <span className="max-sm:sr-only">Filters</span>
        {n > 0 && <span className="rounded-full bg-white/20 px-1.5 text-[11px] tabular-nums">{n}</span>}
      </button>
      {open && (
        <div role="dialog" aria-label="Filters" className={POP + " right-0 w-[min(340px,calc(100vw-32px))] p-3"}>
          {many && (
            <>
              <p className="mb-2 text-[12px] text-mute">Design system</p>
              <div className="grid grid-cols-3 gap-1.5">
                {systems.map((s) => {
                  const on = sys === s.slug;
                  return (
                    <button key={s.slug} type="button" onClick={() => setSys(on ? "all" : s.slug)} aria-pressed={on} className={"flex h-9 min-w-0 items-center gap-2 rounded-[10px] px-2 text-[13px] transition-colors " + (on ? "bg-ink text-white" : "bg-chip hover:bg-chip-2")}>
                      <Swatch s={s} />
                      <span className="truncate">{s.name}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}
          <div className={"flex flex-col gap-3 " + (many ? "mt-4" : "")}>
            <Row label="Plan"><Seg label="Plan" value={plan} onChange={setPlan} options={[["all", "All"], ["free", "Free"], ["pro", "Pro"]]} /></Row>
            <Row label="Has"><Seg label="Has" value={kind} onChange={setKind} options={[["all", "Both"], ["code", <><I n="code" size={14} />Code</>], ["figma", <><I n="figma" size={14} />Figma</>]]} /></Row>
            <Row label="Preview"><Seg label="Preview" value={dark ? "dark" : "light"} onChange={(v) => setDark(v === "dark")} options={[["light", <I key="l" n="sun-03" size={14} />, "Light"], ["dark", <I key="d" n="moon-02" size={14} />, "Dark"]]} /></Row>
            <Row label="Order"><Seg label="Order" value={order} onChange={setOrder} options={[["featured", "Best"], ["code", "Code"], ["az", "A–Z"]]} /></Row>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-hair pt-3">
            <button type="button" onClick={onReset} className="text-[13px] text-mute hover:text-ink">Reset</button>
            <button type="button" onClick={() => setOpen(false)} className="btn-ink !h-8">Show {result.toLocaleString("en-US")}</button>
          </div>
        </div>
      )}
    </div>
  );
}
const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="flex items-center justify-between gap-3">
    <span className="text-[12px] text-mute">{label}</span>
    {children}
  </div>
);

/** Quiet category tabs: icon + short word, an underline on the chosen one, no numbers. */
export function CategoryTabs({ cats, cat, onPick, title }: { cats: string[]; cat: string; onPick: (c: string) => void; title: (c: string) => string }) {
  return (
    <div role="tablist" aria-label="Category" className="mt-2 flex gap-5 overflow-x-auto border-b border-hair [scrollbar-width:none]">
      {cats.map((c) => (
        <button key={c} type="button" role="tab" aria-selected={cat === c} title={title(c)} onClick={() => onPick(c)} className={"-mb-px inline-flex h-10 shrink-0 items-center gap-1.5 border-b-2 text-[13px] transition-colors " + (cat === c ? "border-ink text-ink" : "border-transparent text-mute hover:text-ink")}>
          {c !== "all" && (MOVING[c] ? <RailCatIcon k={MOVING[c]} size={16} /> : <I n={CAT_ICON[c] ?? "layout-01"} />)}
          {shortCat(c)}
        </button>
      ))}
    </div>
  );
}
