import Link from "next/link";
import { LOOPO_FIGMA_COMMUNITY } from "@/lib/brand";
import { NewMark } from "./new-mark";
import { SystemLogo } from "./system-logo";

/**
 * The top of a design system page (owner 2026-12-20: name and details on top, components with side filters below).
 * Three versions to choose from:
 *   a  "Panel":  one soft tile, name and text on the left, the facts as a small grid on the right
 *   b  "Bar":    one slim row, name on the left, facts as chips and the actions on the right; no panel
 *   c  "Cover":  name, text and facts on the left, the system's own product screen on the right
 */
export type HeaderVariant = "a" | "b" | "c";
export type SystemHeaderProps = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  rows: [string, string][];
  tier: "free" | "pro" | string;
  live: boolean;
  newUntil?: string;
  shot?: { src: string; w: number; h: number } | null;
};

function Title({ p, size }: { p: SystemHeaderProps; size: string }) {
  return (
    <h1 className={"flex items-center font-medium tracking-[-0.025em] " + size}>
      {p.name} <span className="sr-only">dashboard design system</span>
      {p.newUntil && <NewMark until={p.newUntil} />}
    </h1>
  );
}

function Crumb({ name, className = "" }: { name: string; className?: string }) {
  return (
    <nav className={"flex items-center gap-1 text-[12px] text-mute " + className} aria-label="Breadcrumb">
      <Link href="/systems" className="hover:text-ink">Systems</Link>
      <span aria-hidden="true">/</span>
      <span>{name}</span>
    </nav>
  );
}

function Actions({ p }: { p: SystemHeaderProps }) {
  return (
    <>
      {p.tier !== "free" && <Link href="/pricing" className="btn-ink">See plans</Link>}
      {p.slug === "loopo" && (
        <a href={LOOPO_FIGMA_COMMUNITY} target="_blank" rel="noopener" className="btn-ink">Get the free Figma file</a>
      )}
      {!p.live && <Link href="/systems/loopo" className="btn-line">Start with Loopo, it’s live now</Link>}
      <Link href="/systems#which-system" className="btn-line">Which system fits?</Link>
    </>
  );
}

export function SystemHeader({ v, ...p }: SystemHeaderProps & { v: HeaderVariant }) {
  if (v === "b") return <Bar p={p} />;
  if (v === "c") return <Cover p={p} />;
  return <Panel p={p} />;
}

/* a: one soft tile, text left, facts grid right */
function Panel({ p }: { p: SystemHeaderProps }) {
  return (
    <header>
      <Crumb name={p.name} />
      <div className="mt-3 grid gap-6 rounded-[20px] bg-tile p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:items-center">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <SystemLogo slug={p.slug} size={48} className="shrink-0" />
            <div>
              <Title p={p} size="text-[26px]" />
              <p className="text-[13px] text-mute">{p.tagline}</p>
            </div>
          </div>
          <p className="mt-4 max-w-[60ch] text-pretty text-[13px] leading-relaxed text-ink-2">{p.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Actions p={p} />
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[14px] bg-hair sm:grid-cols-3">
          {p.rows.map(([k, val]) => (
            <div key={k} className="flex flex-col gap-0.5 bg-card px-3.5 py-3">
              <dt className="text-[11px] text-mute">{k}</dt>
              <dd className="truncate text-[13px] font-medium tabular-nums" title={val}>{val}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

/* b: one slim row, no panel */
function Bar({ p }: { p: SystemHeaderProps }) {
  const fact = (k: string) => p.rows.find(([key]) => key === k)?.[1];
  const chips = [fact("Plan") === "Free" ? "Free" : "Pro", fact("With code") + " components", "React + Figma", fact("Typeface")].filter(Boolean) as string[];
  return (
    <header className="border-b border-hair pb-5">
      <Crumb name={p.name} />
      <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <SystemLogo slug={p.slug} size={44} className="shrink-0" />
          <div className="min-w-0">
            <Title p={p} size="text-[22px]" />
            <p className="line-clamp-1 text-[13px] text-mute" title={p.description}>{p.tagline}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ul className="flex flex-wrap items-center gap-1.5" aria-label={p.name + " facts"}>
            {chips.map((c) => (
              <li key={c} className="flex h-7 items-center rounded-full bg-chip px-2.5 text-[12px] tabular-nums text-ink-2">{c}</li>
            ))}
          </ul>
          <span className="mx-1 hidden h-5 w-px bg-hair-2 lg:block" aria-hidden="true" />
          <Actions p={p} />
        </div>
      </div>
      <p className="mt-3 max-w-[90ch] text-[13px] leading-relaxed text-mute">{p.description}</p>
    </header>
  );
}

/* c: text left, the product screen right */
function Cover({ p }: { p: SystemHeaderProps }) {
  return (
    <header className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,620px)] lg:items-center">
      <div className="min-w-0">
        <Crumb name={p.name} />
        <SystemLogo slug={p.slug} size={52} className="mt-5 shrink-0" />
        <div className="mt-4">
          <Title p={p} size="text-[34px] leading-[1.1]" />
        </div>
        <p className="mt-1.5 text-[15px] text-ink-2">{p.tagline}</p>
        <p className="mt-3 max-w-[56ch] text-pretty text-[13px] leading-relaxed text-mute">{p.description}</p>
        <dl className="mt-5 grid max-w-[460px] grid-cols-3 gap-x-4 gap-y-3 border-t border-hair pt-4">
          {p.rows.map(([k, val]) => (
            <div key={k} className="min-w-0">
              <dt className="text-[11px] text-mute">{k}</dt>
              <dd className="truncate text-[13px] font-medium tabular-nums" title={val}>{val}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap gap-2">
          <Actions p={p} />
        </div>
      </div>
      {p.shot ? (
        // owner 2026-12-20: the dashboard sits in a frosted frame on a landscape photo (one per system, Unsplash) and
        // runs off the right and bottom edges, so it reads as a window onto the product, not a screenshot in a box
        <div className="relative aspect-[16/11] overflow-hidden rounded-[22px] bg-tile" style={{ backgroundImage: `url(/systems/bg/${p.slug}.webp)`, backgroundSize: "cover", backgroundPosition: "center" }}>
          <div className="absolute left-[9%] top-[11%] w-[118%] rounded-[18px] bg-white/30 p-2 backdrop-blur-md [box-shadow:inset_0_0_0_1px_rgb(255_255_255/0.55)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.shot.src} alt={p.name + " dashboard"} width={p.shot.w} height={p.shot.h} className="block h-auto w-full rounded-[12px]" />
          </div>
        </div>
      ) : (
        <div className="hidden lg:block" />
      )}
    </header>
  );
}
