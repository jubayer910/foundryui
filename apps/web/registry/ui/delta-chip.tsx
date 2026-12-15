import * as React from "react";

import { cn } from "@/lib/utils";

// Soft 10% pill with a filled triangle. Positive = up/green, negative = down/red.
function DeltaChip({
  value,
  suffix = "%",
  className,
  ...props
}: React.ComponentProps<"span"> & { value: number; suffix?: string }) {
  const up = value >= 0;
  return (
    <span
      data-slot="delta-chip"
      data-trend={up ? "up" : "down"}
      className={cn(
        "inline-flex h-5 items-center gap-1 rounded-full px-1.5 text-[11px] font-medium tabular-nums",
        up ? "bg-fu-positive-soft text-fu-positive-text" : "bg-fu-negative-soft text-fu-negative-text",
        className,
      )}
      {...props}
    >
      <svg data-slot="delta-chip-icon" width="8" height="8" viewBox="0 0 8 8" aria-hidden="true" className={cn(!up && "rotate-180")}>
        <path d="M4 1.2 L7.2 6.4 H0.8 Z" fill="currentColor" />
      </svg>
      {Math.abs(value).toFixed(1)}
      {suffix}
    </span>
  );
}

export { DeltaChip };
