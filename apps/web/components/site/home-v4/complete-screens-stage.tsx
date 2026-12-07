"use client";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import type { ShowcaseScreen } from "@/components/showcase/data";
import { ScreenPreview } from "@/components/showcase/screen-preview";
import { SystemLogo } from "../system-logo";

export type StageScreen = { system: string; name: string; title: string; href: string; screen: ShowcaseScreen };

/** Hugeicons cursor (filled, white edge) from the jiggicons-style hint. */
const Cursor = ({ className = "" }: { className?: string }) => (
  <svg width={22} height={22} viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path
      fill="#0a0a0a"
      stroke="#ffffff"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="m5.108 14.386l.478-6.473q.048-.666.086-1.251c.178-2.678.273-4.103 1.376-4.552c1.103-.45 2.154.51 4.13 2.312q.43.393.924.839l4.808 4.322c1.353 1.215 2.029 1.823 2.083 2.406c.038.4-.086.797-.344 1.103c-.376.447-1.276.555-3.075.773c-.758.091-1.137.137-1.367.339a1 1 0 0 0-.315.536c-.064.3.079.656.365 1.37l1.482 3.696c.172.427.257.64.256.837a1 1 0 0 1-.296.703c-.14.138-.352.224-.776.396s-.636.26-.83.258a.98.98 0 0 1-.7-.299c-.136-.14-.221-.354-.393-.78l-1.482-3.697c-.286-.713-.43-1.07-.683-1.24a1 1 0 0 0-.596-.165c-.304.015-.608.247-1.217.712c-1.444 1.103-2.167 1.654-2.745 1.596c-.396-.04-.76-.24-1.009-.553c-.362-.457-.295-1.368-.16-3.188Z"
    />
  </svg>
);

/**
 * System tabs + the grey stage with the live template. The generated screens are static markup (no state or
 * handlers) and ScreenPreview renders them inert, so the whole preview opens that template's page, where every
 * part can be inspected and copied.
 */
export function CompleteScreensStage({ screens, initial }: { screens: StageScreen[]; initial: string }) {
  const [active, setActive] = useState(screens.some((s) => s.system === initial) ? initial : screens[0]?.system);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = screens.find((s) => s.system === active) ?? screens[0];
  if (!cur) return null;

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const i = screens.findIndex((s) => s.system === active);
    const next = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? screens.length - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const n = (next + screens.length) % screens.length;
    setActive(screens[n].system);
    refs.current[n]?.focus();
  }

  return (
    <div className="mt-10">
      <div className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
        <div role="tablist" aria-label="Design systems" onKeyDown={onKey} className="mx-auto flex w-max items-stretch gap-2 px-2 shadow-[inset_0_-1px_0_var(--color-hair)]">
          {screens.map((s, i) => {
            const on = s.system === active;
            return (
              <button
                key={s.system}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={"hs-tab-" + s.system}
                aria-selected={on}
                aria-controls="hs-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(s.system)}
                className={
                  "relative flex h-11 items-center gap-2 whitespace-nowrap px-3 text-[15px] leading-6 transition-colors duration-150 " +
                  (on ? "font-medium text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:rounded-full after:bg-ink" : "text-mute hover:text-ink")
                }
              >
                <SystemLogo slug={s.system} size={16} className="shrink-0" />
                {s.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* the stage: 1128 wide on desktop (44px wider than the column each side), the template inside at 1040 */}
      <div
        id="hs-panel"
        role="tabpanel"
        aria-labelledby={"hs-tab-" + cur.system}
        className="mt-7 rounded-[20px] bg-tile p-3 shadow-[inset_0_0_0_1px_var(--color-hair)] sm:p-6 lg:-mx-11 lg:p-11"
      >
        <Link
          href={cur.href}
          aria-label={`Open the ${cur.name} ${cur.title} template`}
          className="group relative block overflow-hidden rounded-[10px] bg-paper lg:max-h-[758px] shadow-[0_0_0_1px_var(--color-hair),0_1px_2px_rgb(0_0_0/0.04),0_12px_32px_-12px_rgb(0_0_0/0.1)] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <ScreenPreview key={cur.screen.slug} screen={cur.screen} />
          {/* jiggicons-style glass hint near the sidebar */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[9%] top-[15%] z-[2] hidden items-start sm:flex motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"
          >
            <Cursor className="-mr-1 -mt-4 shrink-0 drop-shadow-[0_1px_2px_rgb(0_0_0/0.25)]" />
            <span className="mt-3 whitespace-nowrap rounded-full bg-[rgba(29,29,31,.72)] px-[11px] py-[5px] text-[15px] font-semibold leading-6 text-[#fff] backdrop-blur-[20px]">
              Click to open this template
            </span>
          </span>
        </Link>
      </div>
    </div>
  );
}
