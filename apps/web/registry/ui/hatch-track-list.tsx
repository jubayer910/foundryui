import * as React from "react";

import { cn } from "@/lib/utils";
import { mix, soft } from "@/components/ui/chart-kit";

type HatchTrackRow = {
  label: string;
  value: number;
  meta?: string;
};

const DEFAULT: HatchTrackRow[] = [
  { label: "Stripe", value: 64, meta: "$42,180" },
  { label: "PayPal", value: 21, meta: "$13,840" },
  { label: "Bank transfer", value: 11, meta: "$7,260" },
  { label: "Crypto", value: 4, meta: "$2,640" },
];

type HatchTrackListProps = Omit<React.ComponentProps<"ul">, "color"> & {
  rows?: HatchTrackRow[];
  color?: string;
};

// Share of total in a list: gradient fill on a hatched pale track, value at the end.
function HatchTrackList({ rows = DEFAULT, color = "#fd4b23", className, ...props }: HatchTrackListProps) {
  const hatch = "repeating-linear-gradient(135deg, " + soft(color, 0.86) + " 0 1.3px, " + soft(color, 0.94) + " 1.3px 5px)";
  return (
    <ul data-slot="hatch-track-list" className={cn("flex w-full flex-col gap-4", className)} {...props}>
      {rows.map((r) => (
        <li key={r.label} data-slot="hatch-track-list-item" className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between text-[13px]">
            <span className="text-fu-body">{r.label}</span>
            <span className="tabular-nums text-muted-foreground">
              {r.meta && <span className="mr-2 font-medium text-foreground">{r.meta}</span>}
              {r.value}%
            </span>
          </div>
          <div data-slot="hatch-track-list-track" className="h-2 rounded-full" style={{ background: hatch }}>
            <div
              data-slot="hatch-track-list-fill"
              className="h-full rounded-full"
              style={{ width: r.value + "%", background: "linear-gradient(90deg," + mix(color, 0.13) + "," + color + ")", boxShadow: "inset 0 0 0 1px " + mix(color, 0.22, "#000000") + "40" }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

export { HatchTrackList, type HatchTrackListProps, type HatchTrackRow };
