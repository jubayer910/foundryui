import Link from "next/link";
import templateCode from "@/lib/template-code.json";
import { getFigmaItem, type FigmaItem } from "@/lib/library";
import { getSystem } from "@/lib/catalog";
import { SystemLogo } from "../system-logo";
import { Btn } from "./ui";
import { ed, sec } from "@/lib/content/edit";
import { FreeShot, FreeTileGate } from "./free-live";

/**
 * "Free to build with" (Figma s04): a stage of two drifting rows (the free templates drifting left, free Loopo
 * components drifting right) behind a centred card with the Free tag, the nine system logos and two buttons.
 * The drift is a CSS marquee: each row renders its tiles twice and slides by half its width, paused on hover,
 * still for reduced motion.
 */

/** The free templates are exactly the keys of template-code.json (15 today). */
const TEMPLATE_SLUGS = Object.keys(templateCode);
const templates = TEMPLATE_SLUGS.map(getFigmaItem).filter((f): f is FigmaItem => !!f);

/** Free Loopo components picked in Figma: two per category (charts, KPI, cards, modals, menus, tables, popovers). */
const LOOPO_SLUGS = [
  "loopo-transaction-value-trend-18744178",
  "loopo-transaction-value-trend-jan-18744332",
  "loopo-contact-status-card-18963710",
  "loopo-step-stats-18852767",
  "loopo-plan-card-18965711",
  "loopo-credit-card-widget-25152578",
  "loopo-create-payment-link-modal-18959308",
  "loopo-segment-builder-modal-new-segment-18948487",
  "loopo-dropdown-search-results-18964068",
  "loopo-plan-filter-menu-18946800",
  "loopo-people-card-18946109",
  "loopo-posts-card-18850523",
  "loopo-command-palette-18744407",
  "loopo-date-range-popover-18945032",
];
const loopo = LOOPO_SLUGS.map(getFigmaItem).filter((f): f is FigmaItem => !!f);

/** Logo order from the Figma card. */
const SYSTEMS = ["loopo", "mailpulse", "montra", "veriq", "vantage", "axon", "auton", "spendix", "abotix", "vigil", "hue", "nuvio"];

const CSS = `
@keyframes hf-left { from { transform: translate3d(0,0,0); } to { transform: translate3d(-50%,0,0); } }
@keyframes hf-right { from { transform: translate3d(-50%,0,0); } to { transform: translate3d(0,0,0); } }
.hf-track { animation: var(--hf-anim) var(--hf-dur) linear infinite; will-change: transform; }
.hf-stage:hover .hf-track, .hf-stage:focus-within .hf-track { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { .hf-track { animation: none; transform: none; } }
`;

/* row 1: 260 tall tiles, screenshot 239 tall at 14px inset; row 2: 200 tall tiles, screenshot up to 172 tall */
function TemplateTile({ f, hidden }: { f: FigmaItem; hidden?: boolean }) {
  const h = 239;
  const w = Math.round((h * f.w) / f.h);
  return (
    <FreeTileGate slug={f.slug}>
    <Link
      href={"/components/" + f.slug}
      tabIndex={hidden ? -1 : undefined}
      aria-label={hidden ? undefined : `${getSystem(f.system)?.name ?? f.system} ${f.name}`}
      className="block h-[260px] shrink-0 overflow-hidden rounded-[14px] bg-tile px-[14px] pt-[14px] transition-colors hover:bg-chip"
      style={{ width: w + 28 }}
    >
      <FreeShot system={f.system} slug={f.slug} thumb={f.thumb} w={w} h={h} className="rounded-[6px] object-cover object-top" />
    </Link>
    </FreeTileGate>
  );
}

function ComponentTile({ f, hidden }: { f: FigmaItem; hidden?: boolean }) {
  const maxW = 320 - 44;
  const h = Math.min(172, Math.round((maxW * f.h) / f.w));
  const w = Math.round((h * f.w) / f.h);
  const tile = Math.max(220, Math.min(320, w + 44));
  return (
    <FreeTileGate slug={f.slug}>
    <Link
      href={"/components/" + f.slug}
      tabIndex={hidden ? -1 : undefined}
      aria-label={hidden ? undefined : `Loopo ${f.name}`}
      className="flex h-[200px] shrink-0 items-center justify-center rounded-[14px] bg-tile transition-colors hover:bg-chip"
      style={{ width: tile }}
    >
      <FreeShot system={f.system} slug={f.slug} thumb={f.thumb} w={w} h={h} className="rounded-[6px]" />
    </Link>
    </FreeTileGate>
  );
}

function Row({ dir, dur, children, copy }: { dir: "left" | "right"; dur: string; children: React.ReactNode; copy: React.ReactNode }) {
  return (
    <div className="overflow-hidden">
      <div className="hf-track flex w-max" style={{ ["--hf-anim" as string]: dir === "left" ? "hf-left" : "hf-right", ["--hf-dur" as string]: dur }}>
        <div className="flex gap-4 pr-4">{children}</div>
        <div className="flex gap-4 pr-4" aria-hidden>
          {copy}
        </div>
      </div>
    </div>
  );
}

export function HomeFree() {
  return (
    <section id="free" aria-labelledby="free-title" {...sec("home.free", "Free to build with")} className="-mx-4 bg-paper py-12 sm:-mx-6 lg:py-14">
      <style>{CSS}</style>
      <div className="hf-stage relative flex h-[516px] flex-col justify-center gap-4 overflow-hidden">
        {/* the moving wall */}
        <div className="flex flex-col gap-4">
          <Row dir="left" dur="90s" copy={templates.map((f) => <TemplateTile key={f.slug} f={f} hidden />)}>
            {templates.map((f) => <TemplateTile key={f.slug} f={f} />)}
          </Row>
          <Row dir="right" dur="80s" copy={loopo.map((f) => <ComponentTile key={f.slug} f={f} hidden />)}>
            {loopo.map((f) => <ComponentTile key={f.slug} f={f} />)}
          </Row>
        </div>

        {/* edge fades: paper to clear over the outer 12% on each side */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-[12%] bg-gradient-to-r from-paper to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-[12%] bg-gradient-to-l from-paper to-transparent" />

        {/* the card */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4">
          <div className="pointer-events-auto flex w-full max-w-[420px] flex-col items-center gap-5 rounded-[20px] border border-hair bg-card px-6 py-8 text-center shadow-[0_8px_32px_rgba(0,0,0,0.08)] sm:px-8">
            <span className="inline-flex h-[26px] items-center rounded-full bg-gradient-to-b from-[#ff9547] to-[#f85b1f] px-3 text-[13px] font-medium leading-[18px] text-[#fff] shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_2px_6px_rgba(248,91,31,0.25)]" {...ed("home.free.badge")}>
              Free
            </span>
            <h2 id="free-title" {...ed("home.free.title")} className="text-balance text-[28px] font-medium leading-[1.125] tracking-[-0.04em] text-ink sm:text-[32px]">
              Free to build with
            </h2>
            <ul className="flex flex-wrap justify-center gap-2" aria-label="The twelve design systems">
              {SYSTEMS.map((s) => (
                <li key={s}>
                  <Link
                    href={"/systems/" + s}
                    aria-label={getSystem(s)?.name ?? s}
                    className="block size-7 overflow-hidden rounded-[8px] shadow-[0_2px_4px_rgba(0,0,0,0.08),0_0_0_1px_rgba(0,0,0,0.06)] transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
                  >
                    <SystemLogo slug={s} size={28} className="block" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex w-full flex-col items-stretch gap-2">
              <Btn href="/templates" className="w-full">{`${TEMPLATE_SLUGS.length} free templates`}</Btn>
              <Btn
                href="/systems/loopo"
                kind="secondary"
                className="w-full"
                lead={
                  <span className="block size-5 overflow-hidden rounded-[6px]">
                    <SystemLogo slug="loopo" size={20} className="block" />
                  </span>
                }
              >
                The Loopo system
              </Btn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
