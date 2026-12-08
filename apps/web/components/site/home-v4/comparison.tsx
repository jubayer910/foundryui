import type { ReactNode } from "react";
import { entries } from "@/lib/library";
import iconStats from "@/lib/icon-stats.json";
import { systems } from "@/lib/catalog";
import { Logo } from "../logo";
import { FigmaGlyph, ReactGlyph } from "../item-card";
import { Section } from "./ui";
import { edv } from "@/lib/content/edit";
import { ComparisonCta, LifetimePrice } from "./comparison-live";

/**
 * Home v4 · "Everything, in one purchase" (Figma s08): a grey tray with a raised white Ingot column.
 * Ingot numbers come from the library data (charts, systems); the Ingot price is the live Lifetime price
 * (/api/site, same rule as the hero button). Competitor figures are the owner's, copied from the Figma frame:
 * lib/compare.ts deliberately carries no competitor prices, so there is nothing to import.
 */

const CHARTS = entries.filter((e) => e.category === "Charts").length; // same count as /pricing and the pricing section
const SYSTEMS = systems.length;

type Mark = "yes" | "no";
type Cell = { mark: Mark; text: string };
type Row = { label: string; icon?: ReactNode; ingot: string; untitled: Cell; shadcn: Cell; /** second line under the Ingot cell, shown on /pricing */ more?: string };

const yes = (text: string): Cell => ({ mark: "yes", text });
const no: Cell = { mark: "no", text: "not listed" };

const TailwindGlyph = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/logos/tailwind.svg" width={16} height={16} alt="" aria-hidden="true" className="size-4 shrink-0" />
);

const ROWS: Row[] = [
  { label: "React code", icon: <><ReactGlyph size={16} /><TailwindGlyph /></>, ingot: "every component", untitled: yes("separate $349"), shadcn: yes("included"), more: "React + Tailwind v4, copy or add with the CLI" },
  { label: "Figma", icon: <span className="flex w-4 justify-center"><FigmaGlyph size={16} /></span>, ingot: "matched one to one", untitled: yes("separate $129"), shadcn: no, more: "A Figma library per system, checked against the code" },
  { label: "Icons", ingot: `${iconStats.line.toLocaleString("en-US")} in ${iconStats.styles} styles`, untitled: yes("4,600+, separate $59"), shadcn: no, more: "Stroke, solid, bulk, duotone and twotone" },
  { label: "Charts", ingot: `${CHARTS.toLocaleString("en-US")} dashboard charts`, untitled: yes("line and bar"), shadcn: no, more: "Bars, lines, donuts, funnels, heatmaps and more" },
  { label: "Design systems", ingot: String(SYSTEMS), untitled: yes("1"), shadcn: yes("theme generator"), more: "Each with its own look, in light and dark" },
  { label: "MCP for AI agents", ingot: "code and Figma", untitled: no, shadcn: yes("included"), more: "Claude Code, Cursor or any MCP client" },
  { label: "Paste into Figma", icon: <span className="flex w-4 justify-center"><FigmaGlyph size={16} /></span>, ingot: "real layers, most components", untitled: no, shadcn: no, more: "Copy on the site, paste as editable layers" },
];

const OTHERS = [
  { key: "untitled" as const, name: "Untitled UI", logo: "/logos/untitled-ui.png", price: "$537", note: "Three separate purchases", href: "https://www.untitledui.com/pricing" },
  { key: "shadcn" as const, name: "shadcn/studio", logo: "/logos/shadcn-studio.png", price: "$249", note: "One license", href: "https://shadcnstudio.com/pricing" },
];

/** Hugeicons tick-02 / minus-sign, 12px at 1.5 stroke. */
const Tick = () => (
  <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 14l3.5 3.5L19 6.5" />
  </svg>
);
const Minus = () => (
  <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 12H4" />
  </svg>
);

function Badge({ kind }: { kind: "ingot" | Mark }) {
  const cls =
    kind === "ingot"
      ? "bg-ink text-on-ink"
      : kind === "yes"
        ? "bg-chip-2 text-ink/70"
        : "bg-chip text-ink/30";
  return (
    <span className={"flex size-5 shrink-0 items-center justify-center rounded-full " + cls}>
      {kind === "no" ? <Minus /> : <Tick />}
    </span>
  );
}

/** Columns: 284 / 276 / 240 / 240 of 1040, kept as fractions so the raised column lines up at any width. */
const GRID = "grid grid-cols-[284fr_276fr_240fr_240fr]";
/** Row dividers inset 32px from the tray edges, drawn per cell (a <tr> can't hold a positioned pseudo-element reliably). */
const LINE = "relative before:absolute before:top-0 before:h-px before:bg-hair";
const DIV_FIRST = LINE + " before:left-8 before:right-0";
const DIV_MID = LINE + " before:inset-x-0";
const DIV_LAST = LINE + " before:left-0 before:right-8";

export function HomeComparison() {
  return (
    <Section id="home-compare" label="Comparison" title="Everything, in one purchase">
      <ComparisonTable />
    </Section>
  );
}

/**
 * The comparison tray. `detailed` (the /pricing version): a second line of detail under every Ingot cell,
 * a source link under each other kit's price, and the note on where the figures come from.
 */
export function ComparisonTable({ detailed = false, fallback = 99, className = "mt-10" }: { detailed?: boolean; fallback?: number; className?: string }) {
  return (
    <>
      <div className={"-mx-4 overflow-x-auto px-4 pb-4 [scrollbar-width:thin] sm:-mx-6 sm:px-6 lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0 " + className}>
        <div className="relative min-w-[880px] rounded-[20px] bg-tile py-2 shadow-[inset_0_0_0_1px_var(--color-hair)]">
          {/* the raised Ingot column, 7px wider than its cells on the left and 5px on the right */}
          <div
            aria-hidden="true"
            className="absolute -bottom-px top-1.5 rounded-[16px] bg-paper shadow-[0_0_0_1px_var(--color-hair-2),0_1px_2px_rgb(0_0_0/0.06),0_12px_32px_rgb(0_0_0/0.07)]"
            style={{ left: "calc(27.3077% - 7px)", width: "calc(26.5385% + 12px)" }}
          />
          <table className="relative w-full table-fixed border-collapse text-left">
            <caption className="sr-only">Ingot UI Lifetime compared with Untitled UI and shadcn/studio</caption>
            <colgroup>
              <col style={{ width: "27.3077%" }} />
              <col style={{ width: "26.5385%" }} />
              <col style={{ width: "23.0769%" }} />
              <col style={{ width: "23.0769%" }} />
            </colgroup>
            <thead>
              <tr className="align-top">
                <th scope="col" className="pb-7 pl-8 pr-5 pt-5 text-[12px] font-normal leading-[16.8px] text-ink/50">
                  Full set price
                </th>
                <th scope="col" className="pb-7 pl-7 pr-1 pt-5 font-normal">
                  <span className="flex items-center gap-2">
                    <Logo />
                    <span className="text-[13px] font-medium leading-[18px] text-ink/55">Lifetime</span>
                  </span>
                  <span className="mt-2.5 block text-[28px] font-medium leading-8 tracking-[-0.02em] text-ink tabular-nums">
                    <LifetimePrice fallback={fallback} />
                  </span>
                  <span className="mt-2.5 block text-[12px] leading-[16.8px] text-ink/50">One payment, everything</span>
                </th>
                {OTHERS.map((o) => (
                  <th key={o.key} scope="col" className="pb-7 pl-7 pr-1 pt-5 font-normal">
                    <span className="flex items-center gap-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={o.logo} width={18} height={18} alt="" aria-hidden="true" className="size-[18px] shrink-0 rounded-[4px]" />
                      <span className="text-[13px] font-medium leading-[18px] text-ink">{o.name}</span>
                    </span>
                    <span className="mt-2.5 block text-[28px] font-medium leading-8 tracking-[-0.02em] text-ink/85 tabular-nums">{o.price}</span>
                    <span className="mt-2.5 block text-[12px] leading-[16.8px] text-ink/50" {...edv("compare.note", o.note)}>{o.note}</span>
                    {detailed && (
                      <a href={o.href} target="_blank" rel="noopener noreferrer nofollow" className="mt-1 inline-block text-[12px] leading-[16.8px] text-ink/40 underline underline-offset-2 hover:text-ink">
                        Their pricing page
                      </a>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className={"h-16 py-5 pl-8 pr-5 font-normal " + DIV_FIRST}>
                    <span className="flex items-center gap-1.5 text-[15px] font-medium leading-6 text-ink">
                      {r.icon && <span className="flex items-center gap-[3px]">{r.icon}</span>}
                      <span {...edv("compare.row", r.label)}>{r.label}</span>
                    </span>
                  </th>
                  <td className={"h-16 py-5 pl-7 pr-3 " + DIV_MID}>
                    <span className="flex items-center gap-3 whitespace-nowrap text-[15px] font-medium leading-6 text-ink">
                      <Badge kind="ingot" />
                      <span {...edv("compare.ingot", r.ingot)}>{r.ingot}</span>
                    </span>
                    {detailed && r.more && <span className="mt-1 block pl-8 text-[12.5px] leading-[18px] text-ink/50" {...edv("compare.more", r.more)}>{r.more}</span>}
                  </td>
                  {OTHERS.map((o, i) => {
                    const c = r[o.key];
                    return (
                      <td key={o.key} className={"h-16 whitespace-nowrap py-5 pl-7 pr-1 " + (i === OTHERS.length - 1 ? DIV_LAST : DIV_MID)}>
                        <span className={"flex items-center gap-3 text-[15px] leading-6 " + (c.mark === "yes" ? "text-ink/72" : "text-ink/38")}>
                          <Badge kind={c.mark} />
                          <span {...edv("compare." + o.key, c.text)}>{c.text}</span>
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr>
                <td />
                <td className="px-7 pb-[30px] pt-3">
                  <ComparisonCta />
                </td>
                <td />
                <td />
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      {detailed && (
        <p className="mt-3 text-[12px] leading-[16.8px] text-ink/45">
          One person, pay once. Their figures are from each pricing page, November 2026; &ldquo;not listed&rdquo; means their pricing page doesn&rsquo;t list it.
        </p>
      )}
    </>
  );
}
