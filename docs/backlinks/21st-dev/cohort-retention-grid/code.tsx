// Cohort Retention Grid from the Loopo dashboard system by Ingot UI (https://ingotui.com/systems/loopo). MIT.
"use client";
import * as React from "react";

export interface Cohort {
  /** Cohort label, e.g. the signup month. */
  label: string;
  /** Customers who joined in this cohort. */
  size: number;
  /** Retention in percent for each period since joining. The first value is usually 100. */
  retention: number[];
}

export interface CohortRetentionGridProps {
  cohorts?: Cohort[];
  /** Prefix for the period headers: "M" gives M0, M1, M2. */
  periodPrefix?: string;
  /** Word used in the hover summary, e.g. "month" or "week". */
  periodName?: string;
  className?: string;
}

const DEFAULT: Cohort[] = [
  { label: "Jul 2026", size: 486, retention: [100, 64, 52, 47, 44, 41] },
  { label: "Aug 2026", size: 512, retention: [100, 61, 50, 45, 42] },
  { label: "Sep 2026", size: 468, retention: [100, 66, 54, 48] },
  { label: "Oct 2026", size: 541, retention: [100, 63, 51] },
  { label: "Nov 2026", size: 1126, retention: [100, 58] },
  { label: "Dec 2026", size: 624, retention: [100] },
];

/** Signup cohorts down the side, periods since joining across the top. Cell strength follows retention; hover a cell to light its row and column and read the exact count. */
export function CohortRetentionGrid({
  cohorts = DEFAULT,
  periodPrefix = "M",
  periodName = "month",
  className = "",
}: CohortRetentionGridProps) {
  const [hover, setHover] = React.useState<{ r: number; c: number } | null>(null);
  const periods = Math.max(...cohorts.map((c) => c.retention.length));
  const later = cohorts.flatMap((c) => c.retention.slice(1));
  const min = later.length ? Math.min(...later) : 0;
  const max = later.length ? Math.max(...later) : 100;
  const strength = (v: number, c: number) => (c === 0 ? 0.9 : 0.14 + ((v - min) / (max - min || 1)) * 0.5);
  const cols = "minmax(4.25rem, 7rem) repeat(" + periods + ", minmax(0, 1fr))";

  const avg = (c: number) => {
    const vals = cohorts.map((k) => k.retention[c]).filter((v): v is number => v !== undefined);
    return vals.reduce((a, b) => a + b, 0) / vals.length;
  };

  const summary = hover
    ? (() => {
        const k = cohorts[hover.r];
        const v = k.retention[hover.c];
        const kept = Math.round((k.size * v) / 100);
        return (
          <>
            <span className="font-medium text-foreground">{kept.toLocaleString("en-US")}</span> of{" "}
            {k.size.toLocaleString("en-US")} from {k.label} still active in {periodName} {hover.c}
          </>
        );
      })()
    : (
        <>
          Average {periodName} 1 retention{" "}
          <span className="font-medium text-foreground">{avg(1).toFixed(1)}%</span>
        </>
      );

  return (
    <div className={"w-full " + className}>
      <p className="mb-4 min-h-5 text-[13px] text-muted-foreground tabular-nums">{summary}</p>

      <div
        className="grid gap-1 sm:gap-1.5"
        style={{ gridTemplateColumns: cols }}
        onMouseLeave={() => setHover(null)}
      >
        <span />
        {Array.from({ length: periods }, (_, c) => (
          <span
            key={c}
            className={
              "pb-1 text-center text-[11px] font-medium tabular-nums transition-colors sm:text-xs " +
              (hover?.c === c ? "text-foreground" : "text-muted-foreground")
            }
          >
            {periodPrefix}
            {c}
          </span>
        ))}

        {cohorts.map((k, r) => (
          <React.Fragment key={k.label}>
            <div className="flex min-w-0 flex-col justify-center pr-1">
              <span
                className={
                  "truncate text-xs font-medium transition-colors sm:text-[13px] " +
                  (hover?.r === r ? "text-foreground" : "text-foreground/80")
                }
              >
                {k.label}
              </span>
              <span className="text-[11px] text-muted-foreground tabular-nums">
                {k.size.toLocaleString("en-US")} users
              </span>
            </div>
            {Array.from({ length: periods }, (_, c) => {
              const v = k.retention[c];
              if (v === undefined) {
                return <span key={c} className="h-9 rounded-md border border-dashed border-border sm:h-10" />;
              }
              const o = strength(v, c);
              const isHover = hover?.r === r && hover?.c === c;
              const inLine = hover && (hover.r === r || hover.c === c);
              const dim = hover && !inLine;
              return (
                <button
                  key={c}
                  type="button"
                  aria-label={k.label + ", " + periodName + " " + c + ": " + v + "% retained"}
                  onMouseEnter={() => setHover({ r, c })}
                  onFocus={() => setHover({ r, c })}
                  onBlur={() => setHover(null)}
                  className={
                    "relative h-9 overflow-hidden rounded-md bg-muted outline-none transition duration-150 sm:h-10 " +
                    (isHover ? "scale-[1.05] ring-2 ring-primary ring-offset-2 ring-offset-card " : "") +
                    (dim ? "opacity-50 " : "") +
                    "focus-visible:ring-2 focus-visible:ring-ring"
                  }
                >
                  <span className="absolute inset-0 bg-primary" style={{ opacity: o }} />
                  <span
                    className={
                      "relative text-[11px] font-medium tabular-nums sm:text-[13px] " +
                      (o > 0.6 ? "text-primary-foreground" : "text-foreground")
                    }
                  >
                    {v}%
                  </span>
                </button>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
