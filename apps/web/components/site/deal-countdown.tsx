"use client";
import { useEffect, useRef, useState } from "react";

/** ms left until endsAt (0 when passed or invalid). */
export function msLeft(endsAt: string | null | undefined, now = Date.now()) {
  const t = endsAt ? Date.parse(endsAt) : NaN;
  return Number.isFinite(t) ? Math.max(0, t - now) : 0;
}

const pad = (n: number) => String(n).padStart(2, "0");

function parts(ms: number) {
  const s = Math.floor(ms / 1000);
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

/** "2d 04h 12m 09s"; days are dropped when zero. */
export function countdownText(ms: number) {
  const p = parts(ms);
  return (p.d > 0 ? p.d + "d " : "") + pad(p.h) + "h " + pad(p.m) + "m " + pad(p.s) + "s";
}

const plural = (n: number, w: string) => n + " " + w + (n === 1 ? "" : "s");

/** Screen-reader text, coarse on purpose so it doesn't change every second: "Deal ends in 2 days 4 hours". */
export function countdownLabel(ms: number) {
  const p = parts(ms);
  if (ms <= 0) return "Deal ended";
  if (p.d > 0) return "Deal ends in " + plural(p.d, "day") + (p.h ? " " + plural(p.h, "hour") : "");
  if (p.h > 0) return "Deal ends in " + plural(p.h, "hour") + (p.m ? " " + plural(p.m, "minute") : "");
  if (p.m > 0) return "Deal ends in " + plural(p.m, "minute");
  return "Deal ends in less than a minute";
}

/**
 * Remaining ms to a real end date, ticking once a second on the second boundary.
 * Pauses while the tab is hidden and catches up on return. Calls onEnd once when it reaches zero.
 */
export function useCountdown(endsAt: string | null | undefined, onEnd?: () => void) {
  const [ms, setMs] = useState(() => msLeft(endsAt));
  const endRef = useRef(onEnd);
  useEffect(() => {
    endRef.current = onEnd;
  }, [onEnd]);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let fired = false;
    const tick = () => {
      const left = msLeft(endsAt);
      setMs(left);
      if (left <= 0) {
        if (!fired) {
          fired = true;
          endRef.current?.();
        }
        return;
      }
      if (typeof document !== "undefined" && document.hidden) return; // resumes on visibilitychange
      timer = setTimeout(tick, (left % 1000) + 20);
    };
    const onVis = () => {
      clearTimeout(timer);
      if (!document.hidden) tick();
    };
    tick();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [endsAt]);
  return ms;
}

/**
 * Hundredths of a second, ticking in one white chip. Writes the digits straight into the DOM on each frame (no React
 * render), stops while the tab is hidden, and is left out for people who prefer reduced motion.
 */
function Hundredths({ endsAt }: { endsAt: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const frame = () => {
      const left = msLeft(endsAt);
      if (ref.current) ref.current.textContent = pad(Math.floor((left % 1000) / 10));
      if (left > 0) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [endsAt]);
  return (
    <span className="cd-chip motion-reduce:hidden max-sm:hidden">
      <span ref={ref} suppressHydrationWarning>
        00
      </span>
    </span>
  );
}

/**
 * The countdown as white chips: "01d 16h 08m 54s 90" (the jiggicons bar, owner 2026-12-07).
 * Days are dropped when zero; the hundredths chip (`fast`, admin "Boxes with hundredths") only runs while there is time left.
 */
export function ChipCountdown({ endsAt, onEnd, endedText = "Deal ended", fast = true }: { endsAt: string; onEnd?: () => void; endedText?: string; fast?: boolean }) {
  const ms = useCountdown(endsAt, onEnd);
  if (ms <= 0) return <span>{endedText}</span>;
  const p = parts(ms);
  const chip = (n: number, u: string) => (
    <span className="cd-chip">
      {pad(n)}
      <span className="cd-unit">{u}</span>
    </span>
  );
  return (
    <span role="timer" aria-label={countdownLabel(ms)} className="inline-flex items-center gap-1.5 tabular-nums" suppressHydrationWarning>
      <span aria-hidden="true" className="inline-flex items-center gap-1.5" suppressHydrationWarning>
        {p.d > 0 && chip(p.d, "d")}
        {chip(p.h, "h")}
        {chip(p.m, "m")}
        {chip(p.s, "s")}
        {fast && <Hundredths endsAt={endsAt} />}
      </span>
    </span>
  );
}

/**
 * The visible countdown. role="timer" (aria-live off by default) carries a coarse label;
 * the ticking digits are hidden from screen readers.
 */
export function DealCountdown({ endsAt, onEnd, prefix = "Ends in", className, endedText = "Deal ended" }: { endsAt: string; onEnd?: () => void; prefix?: string; className?: string; endedText?: string }) {
  const ms = useCountdown(endsAt, onEnd);
  return (
    <span role="timer" aria-label={countdownLabel(ms)} className={"tabular-nums " + (className ?? "")} suppressHydrationWarning>
      <span aria-hidden="true" suppressHydrationWarning>
        {ms > 0 ? (prefix ? prefix + " " : "") + countdownText(ms) : endedText}
      </span>
    </span>
  );
}
