"use client";
import { useState, type ReactNode } from "react";
import { CAT_ICON, I, MOVING, shortCat, type Kind, type Plan } from "./library-filters";
import { RailCatIcon } from "./rail-cat-icon";
import { SystemLogo } from "./system-logo";
import { CIcon } from "./chrome-icon";

/**
 * The library's filters as a column on the left of /components (owner 2026-12-20: the category tree leaves the main
 * sidebar; clicking Components opens the full library with its filters beside it). Three versions to compare:
 *   a  "List": every facet open as a plain list, like shadcn's docs sidebar. Nothing to open, one click per filter.
 *   b  "Facets": collapsible sections with the active filters as removable chips on top and one Clear all, like a
 *      good shop's filter column. Scales when more facets arrive.
 *   c  "Tiles": categories as an icon grid and systems as logos, the most visual and the fastest to scan.
 * All three drive the same state as the search bar (category, system, plan, format) and show live counts.
 */
export type SideFilterProps = {
  variant: "a" | "b" | "c";
  cats: string[];
  cat: string;
  setCat: (c: string) => void;
  catCount: (c: string) => number;
  systems: { slug: string; name: string }[];
  sys: string;
  setSys: (s: string) => void;
  sysCount: (s: string) => number;
  plan: Plan;
  setPlan: (p: Plan) => void;
  kind: Kind;
  setKind: (k: Kind) => void;
};

const catIcon = (c: string, size = 15) => (c === "all" ? <RailCatIcon k="all" size={size} /> : MOVING[c] ? <RailCatIcon k={MOVING[c]} size={size} /> : <I n={CAT_ICON[c] ?? "layout-01"} size={size} />);
const n = (x: number) => x.toLocaleString("en-US");
const ROW = "flex h-8 w-full items-center gap-2.5 rounded-[8px] px-2 text-left text-[13px] transition-colors ";
const tone = (on: boolean) => (on ? "bg-tile text-ink font-medium" : "text-mute hover:bg-tile/60 hover:text-ink");
const Count = ({ v }: { v: number }) => <span className="ml-auto text-[11px] font-normal tabular-nums text-mute/60">{n(v)}</span>;
const Head = ({ children, right }: { children: ReactNode; right?: ReactNode }) => (
  <p className="mb-1 flex items-center justify-between px-2 text-[11px] font-medium uppercase tracking-[0.06em] text-mute/70">
    {children}
    {right}
  </p>
);

function Seg<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: [T, string][]; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="grid auto-cols-fr grid-flow-col gap-px rounded-[9px] bg-chip p-0.5">
      {options.map(([v, l]) => (
        <button key={v} type="button" role="radio" aria-checked={value === v} onClick={() => onChange(v)} className={"h-7 rounded-[7px] text-[12px] transition-colors " + (value === v ? "bg-card text-ink shadow-[0_0_0_1px_var(--color-hair-2)]" : "text-mute hover:text-ink")}>
          {l}
        </button>
      ))}
    </div>
  );
}

const PLAN: [Plan, string][] = [["all", "All"], ["free", "Free"], ["pro", "Pro"]];
const KIND: [Kind, string][] = [["all", "All"], ["code", "Code"], ["figma", "Figma"]];

export function SideFilters(p: SideFilterProps) {
  if (p.variant === "b") return <Facets {...p} />;
  if (p.variant === "c") return <Tiles {...p} />;
  return <List {...p} />;
}

/* a: everything open, one list per facet */
function List(p: SideFilterProps) {
  return (
    <div className="flex flex-col gap-5">
      <section>
        <Head>Category</Head>
        <ul className="flex flex-col gap-px">
          {["all", ...p.cats].map((c) => (
            <li key={c}>
              <button type="button" aria-pressed={p.cat === c} onClick={() => p.setCat(c)} className={ROW + tone(p.cat === c)}>
                {catIcon(c)}
                <span className="truncate">{c === "all" ? "All components" : shortCat(c)}</span>
                <Count v={p.catCount(c)} />
              </button>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <Head>Design system</Head>
        <ul className="flex flex-col gap-px">
          {[{ slug: "all", name: "All systems" }, ...p.systems].map((s) => (
            <li key={s.slug}>
              <button type="button" aria-pressed={p.sys === s.slug} onClick={() => p.setSys(s.slug)} className={ROW + tone(p.sys === s.slug)}>
                {s.slug === "all" ? <CIcon name="layers" size={15} /> : <SystemLogo slug={s.slug} size={16} />}
                <span className="truncate">{s.name}</span>
                <Count v={p.sysCount(s.slug)} />
              </button>
            </li>
          ))}
        </ul>
      </section>
      <section className="flex flex-col gap-1.5 px-0.5">
        <Head>Plan</Head>
        <Seg value={p.plan} onChange={p.setPlan} options={PLAN} label="Plan" />
      </section>
      <section className="flex flex-col gap-1.5 px-0.5">
        <Head>Format</Head>
        <Seg value={p.kind} onChange={p.setKind} options={KIND} label="Format" />
      </section>
    </div>
  );
}

function Radio({ on }: { on: boolean }) {
  return (
    <span aria-hidden="true" className={"grid size-4 shrink-0 place-items-center rounded-full border transition-colors " + (on ? "border-ink bg-ink" : "border-hair-2 bg-card")}>
      {on && <span className="size-1.5 rounded-full bg-paper" />}
    </span>
  );
}
function Section({ title, children, open = true }: { title: string; children: ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group border-b border-hair py-2 last:border-b-0">
      <summary className="flex cursor-pointer list-none items-center justify-between rounded-[6px] px-2 py-1 text-[13px] font-medium hover:bg-tile/60 [&::-webkit-details-marker]:hidden">
        {title}
        <CIcon name="chevron-down" size={14} className="text-mute transition-transform group-open:rotate-180" />
      </summary>
      <div className="mt-1">{children}</div>
    </details>
  );
}

/* b: collapsible facets, active filters as chips, one Clear all */
function Facets(p: SideFilterProps) {
  const [all, setAll] = useState(false);
  const active: [string, () => void][] = [
    ...(p.cat !== "all" ? ([[shortCat(p.cat), () => p.setCat("all")]] as [string, () => void][]) : []),
    ...(p.sys !== "all" && p.systems.length > 1 ? ([[p.systems.find((s) => s.slug === p.sys)?.name ?? p.sys, () => p.setSys("all")]] as [string, () => void][]) : []),
    ...(p.plan !== "all" ? ([[p.plan === "free" ? "Free" : "Pro", () => p.setPlan("all")]] as [string, () => void][]) : []),
    ...(p.kind !== "all" ? ([[p.kind === "code" ? "With code" : "Figma only", () => p.setKind("all")]] as [string, () => void][]) : []),
  ];
  const clear = () => active.forEach(([, off]) => off());
  const cats = all ? p.cats : p.cats.slice(0, 8);
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between px-2 pb-2">
        <span className="text-[13px] font-medium">Filters</span>
        {active.length > 0 && (
          <button type="button" onClick={clear} className="text-[12px] text-mute underline-offset-2 hover:text-ink hover:underline">
            Clear all
          </button>
        )}
      </div>
      {active.length > 0 && (
        <ul className="flex flex-wrap gap-1 px-2 pb-3" aria-label="Active filters">
          {active.map(([label, off]) => (
            <li key={label}>
              <button type="button" onClick={off} aria-label={"Remove " + label} className="inline-flex h-6 items-center gap-1 rounded-full bg-ink pl-2.5 pr-1.5 text-[12px] text-on-ink">
                {label}
                <CIcon name="x" size={12} />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="border-t border-hair">
        <Section title="Category">
          <ul className="flex flex-col gap-px">
            {["all", ...cats].map((c) => (
              <li key={c}>
                <button type="button" role="radio" aria-checked={p.cat === c} onClick={() => p.setCat(c)} className={ROW + "text-ink hover:bg-tile/60"}>
                  <Radio on={p.cat === c} />
                  <span className="truncate">{c === "all" ? "All" : shortCat(c)}</span>
                  <Count v={p.catCount(c)} />
                </button>
              </li>
            ))}
          </ul>
          {p.cats.length > 8 && (
            <button type="button" onClick={() => setAll((a) => !a)} className="mt-1 px-2 text-[12px] text-mute hover:text-ink">
              {all ? "Show less" : `Show all ${p.cats.length}`}
            </button>
          )}
        </Section>
        {/* a system page lists one system only: nothing to pick */}
        {p.systems.length > 1 && <Section title="Design system">
          <ul className="flex flex-col gap-px">
            {[{ slug: "all", name: "All" }, ...p.systems].map((s) => (
              <li key={s.slug}>
                <button type="button" role="radio" aria-checked={p.sys === s.slug} onClick={() => p.setSys(s.slug)} className={ROW + "text-ink hover:bg-tile/60"}>
                  <Radio on={p.sys === s.slug} />
                  {s.slug !== "all" && <SystemLogo slug={s.slug} size={16} />}
                  <span className="truncate">{s.name}</span>
                  <Count v={p.sysCount(s.slug)} />
                </button>
              </li>
            ))}
          </ul>
        </Section>}
        <Section title="Plan">
          <ul className="flex flex-col gap-px">
            {PLAN.map(([v, l]) => (
              <li key={v}>
                <button type="button" role="radio" aria-checked={p.plan === v} onClick={() => p.setPlan(v)} className={ROW + "text-ink hover:bg-tile/60"}>
                  <Radio on={p.plan === v} />
                  {l}
                </button>
              </li>
            ))}
          </ul>
        </Section>
        <Section title="Format">
          <ul className="flex flex-col gap-px">
            {([["all", "All"], ["code", "React code + Figma"], ["figma", "Figma only"]] as [Kind, string][]).map(([v, l]) => (
              <li key={v}>
                <button type="button" role="radio" aria-checked={p.kind === v} onClick={() => p.setKind(v)} className={ROW + "text-ink hover:bg-tile/60"}>
                  <Radio on={p.kind === v} />
                  {l}
                </button>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </div>
  );
}

/* c: categories as an icon grid, systems as logos, plan and format as switches */
function Tiles(p: SideFilterProps) {
  return (
    <div className="flex flex-col gap-5">
      <section>
        <Head right={p.cat !== "all" ? <button type="button" onClick={() => p.setCat("all")} className="normal-case tracking-normal text-mute hover:text-ink">Show all</button> : undefined}>Category</Head>
        <ul className="grid grid-cols-2 gap-1.5">
          {p.cats.map((c) => {
            const on = p.cat === c;
            return (
              <li key={c}>
                <button type="button" aria-pressed={on} onClick={() => p.setCat(on ? "all" : c)} className={"flex h-[68px] w-full flex-col justify-between rounded-[10px] p-2.5 text-left transition-colors " + (on ? "bg-ink text-on-ink" : "bg-tile text-ink hover:bg-chip")}>
                  {catIcon(c, 16)}
                  <span className="flex w-full items-baseline justify-between gap-1 text-[12px] leading-tight">
                    <span className="truncate font-medium">{shortCat(c)}</span>
                    <span className={"text-[10px] tabular-nums " + (on ? "text-on-ink/60" : "text-mute/70")}>{n(p.catCount(c))}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
      <section>
        <Head right={p.sys !== "all" ? <button type="button" onClick={() => p.setSys("all")} className="normal-case tracking-normal text-mute hover:text-ink">Show all</button> : undefined}>Design system</Head>
        <ul className="flex flex-wrap gap-1.5 px-0.5">
          {p.systems.map((s) => {
            const on = p.sys === s.slug;
            return (
              <li key={s.slug}>
                <button type="button" aria-pressed={on} onClick={() => p.setSys(on ? "all" : s.slug)} title={s.name + " · " + n(p.sysCount(s.slug))} aria-label={s.name} className={"grid size-10 place-items-center rounded-[10px] transition-all " + (on ? "bg-card shadow-[0_0_0_2px_var(--color-ink)]" : p.sys === "all" ? "bg-tile hover:bg-chip" : "bg-tile opacity-50 hover:opacity-100")}>
                  <SystemLogo slug={s.slug} size={22} />
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-1.5 px-1 text-[12px] text-mute">{p.sys === "all" ? `All ${p.systems.length} systems` : (p.systems.find((s) => s.slug === p.sys)?.name ?? "") + ", " + n(p.sysCount(p.sys)) + " items"}</p>
      </section>
      <section className="flex flex-col gap-1.5 px-0.5">
        <Head>Plan</Head>
        <Seg value={p.plan} onChange={p.setPlan} options={PLAN} label="Plan" />
      </section>
      <section className="flex flex-col gap-1.5 px-0.5">
        <Head>Format</Head>
        <Seg value={p.kind} onChange={p.setKind} options={KIND} label="Format" />
      </section>
    </div>
  );
}
