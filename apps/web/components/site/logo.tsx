import { LOCKUP_VIEWBOX, MARK_PATH, MARK_VIEWBOX, WORDMARK_PATHS } from "@/lib/brand";

/**
 * Conveyor animation (owner pick, 2026-12-01): three black ingot bars slide in, squeeze together and become the
 * mark, then the logo rests; it loops every 7 s. Hovering the logo wobbles the mark and waves the letters.
 * The bars fill the mark's exact box (0 0 207 212), so the hand-off to the mark has no jump.
 * CSS lives in app/globals.css (.logo-anim); prefers-reduced-motion shows the still logo.
 */
const BARS = ["M10 110L91 110L101 212L0 212Z", "M116 110L197 110L207 212L106 212Z", "M63 0L144 0L154 102L53 102Z"];

/** Ingot UI logo from the brand file: the full lockup, or the mark alone. Inherits text colour. */
export function Logo({ withName = true, animated = false, className = "" }: { withName?: boolean; animated?: boolean; className?: string }) {
  if (!withName)
    return (
      <svg viewBox={MARK_VIEWBOX} className={"h-5 w-auto " + className} fill="currentColor" aria-hidden="true">
        <path d={MARK_PATH} />
      </svg>
    );
  return (
    <svg viewBox={LOCKUP_VIEWBOX} className={"h-[18px] w-auto overflow-visible text-ink " + (animated ? "logo-anim " : "") + className} fill="currentColor" role="img" aria-label="Ingot UI">
      <g className="logo-wob">
        <path className="logo-mk" d={MARK_PATH} />
        {animated && BARS.map((d, i) => <path key={i} className="logo-bar" d={d} style={{ animationDelay: `${i * 0.2}s` }} />)}
      </g>
      {WORDMARK_PATHS.map((d, i) => (
        <path key={i} className="logo-l" d={d} style={{ "--d": `${(WORDMARK_PATHS.length - 1 - i) * 45}ms` } as React.CSSProperties} />
      ))}
    </svg>
  );
}
