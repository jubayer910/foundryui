"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { ShowcaseScreen } from "@/components/showcase/data";
import { ScreenPreview } from "@/components/showcase/screen-preview";
import { SystemLogo } from "../system-logo";

export type StageScreen = { system: string; name: string; title: string; href: string; screen: ShowcaseScreen };

/**
 * System tabs + the grey stage with the live template. The generated screens are static markup (no state or
 * handlers) and ScreenPreview renders them inert, so the whole preview opens that template's page, where every
 * part can be inspected and copied.
 *
 * Autoplay (owner, 2026-12-08): the tabs move on every 3s and the active tab's underline fills as the progress.
 * The fill is a CSS animation whose end advances the tab, so pausing it (pointer or focus on the section, the
 * section off screen) pauses the timer too. Reduced motion: no animation, so no autoplay.
 */
const STEP_MS = 3000;
export function CompleteScreensStage({ screens, initial }: { screens: StageScreen[]; initial: string }) {
  const [active, setActive] = useState(screens.some((s) => s.system === initial) ? initial : screens[0]?.system);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const wrap = useRef<HTMLDivElement>(null);
  const [held, setHeld] = useState(false); // pointer or keyboard focus inside
  const [seen, setSeen] = useState(false); // on screen
  const [run, setRun] = useState(0); // restarts the progress when a tab is picked by hand

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cur = screens.find((s) => s.system === active) ?? screens[0];
  if (!cur) return null;
  const paused = held || !seen;

  function pick(system: string) {
    setActive(system);
    setRun((n) => n + 1);
  }
  function advance() {
    const i = screens.findIndex((s) => s.system === active);
    setActive(screens[(i + 1) % screens.length].system);
  }

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const i = screens.findIndex((s) => s.system === active);
    const next = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? screens.length - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const n = (next + screens.length) % screens.length;
    pick(screens[n].system);
    refs.current[n]?.focus();
  }

  return (
    <div
      ref={wrap}
      className="mt-10"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setHeld(false)}
    >
      <style>{"@keyframes hs-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}"}</style>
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
                onClick={() => pick(s.system)}
                className={"relative flex h-11 items-center gap-2 whitespace-nowrap px-3 text-[15px] leading-6 transition-colors duration-150 " + (on ? "font-medium text-ink" : "text-mute hover:text-ink")}
              >
                <SystemLogo slug={s.system} size={16} className="shrink-0" />
                {s.name}
                {on && (
                  // progress: a faint track with the ink line filling it over 3s; its end moves to the next tab
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] overflow-hidden rounded-full bg-ink/15">
                    <span
                      key={s.system + ":" + run}
                      onAnimationEnd={advance}
                      className="block size-full origin-left rounded-full bg-ink motion-reduce:!animate-none"
                      style={{ animation: `hs-fill ${STEP_MS}ms linear forwards`, animationPlayState: paused ? "paused" : "running" }}
                    />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* the stage: the column's width; the template inside is capped at 860 and cut at a fixed height (owner, 2026-12-08: smaller) */}
      <div
        id="hs-panel"
        role="tabpanel"
        aria-labelledby={"hs-tab-" + cur.system}
        className="mt-7 overflow-hidden rounded-[20px] bg-tile p-3 pb-0 shadow-[inset_0_0_0_1px_var(--color-hair)] sm:p-6 sm:pb-0 lg:px-10 lg:pt-10"
      >
        <Link
          href={cur.href}
          aria-label={`Open the ${cur.name} ${cur.title} template`}
          className="group relative mx-auto block max-h-[300px] max-w-[860px] overflow-hidden rounded-t-[10px] bg-paper sm:max-h-[420px] lg:max-h-[480px] shadow-[0_0_0_1px_var(--color-hair),0_1px_2px_rgb(0_0_0/0.04),0_12px_32px_-12px_rgb(0_0_0/0.1)] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <ScreenPreview key={cur.screen.slug} screen={cur.screen} />
        </Link>
      </div>
    </div>
  );
}
