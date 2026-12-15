import * as React from "react";

import { cn } from "@/lib/utils";
import { mix, soft } from "@/components/ui/chart-kit";

type PillMeterProps = Omit<React.ComponentProps<"div">, "color"> & {
  value: number;
  max?: number;
  pills?: number;
  color?: string;
  label?: string;
};

// Capacity / quota as tall pills: filled pills carry the gradient, the remainder is a 16% tint.
function PillMeter({ value, max = 100, pills = 24, color = "#fd4b23", label = "Execution capacity", className, ...props }: PillMeterProps) {
  const on = Math.round((value / max) * pills);
  return (
    <div data-slot="pill-meter" className={cn("w-full", className)} {...props}>
      <div data-slot="pill-meter-header" className="mb-2 flex items-baseline justify-between">
        <span className="text-[13px] text-muted-foreground">{label}</span>
        <span className="text-sm font-medium tabular-nums text-foreground">
          {value}
          <span className="text-fu-faint"> / {max}</span>
        </span>
      </div>
      <div data-slot="pill-meter-track" className="flex h-7 gap-[3px]" role="meter" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} aria-label={label}>
        {Array.from({ length: pills }, (_, i) => (
          <span
            key={i}
            data-slot="pill-meter-pill"
            data-filled={i < on || undefined}
            className="flex-1 rounded-full"
            style={
              i < on
                ? { background: "linear-gradient(" + mix(color, 0.13) + "," + color + ")", boxShadow: "inset 0 0 0 1px " + mix(color, 0.22, "#000000") + "55, inset 0 1px 0 #ffffff4d" }
                : { background: soft(color, 0.84) }
            }
          />
        ))}
      </div>
    </div>
  );
}

export { PillMeter, type PillMeterProps };
