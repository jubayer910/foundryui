"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Bar, ChartDefs, TipCard, useChartIds } from "@/components/ui/chart-kit";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DEFAULT = [42, 55, 48, 63, 58, 71, 66, 79, 74, 88, 82, 94];

type CapsuleBarsProps = Omit<React.ComponentProps<"div">, "title" | "color"> & {
  data?: number[];
  labels?: string[];
  color?: string;
  title?: string;
  unit?: string;
};

// Capsules in full-height pale tracks; the focused period is saturated, the rest tint + hatch.
function CapsuleBars({ data = DEFAULT, labels = MONTHS, color = "#fd4b23", title = "Revenue", unit = "k", className, ...props }: CapsuleBarsProps) {
  const ids = useChartIds();
  const [focus, setFocus] = React.useState(data.length - 1);
  const W = 560;
  const H = 200;
  const gap = 14;
  const w = (W - gap * (data.length - 1)) / data.length;
  const max = Math.max(...data) * 1.08;
  return (
    <div data-slot="capsule-bars" className={cn("relative w-full pt-16", className)} {...props}>
      <TipCard className="absolute left-0 top-0" title={labels[focus] + " 2026"} rows={[{ label: title, value: "$" + data[focus] + unit, color }]} />
      <svg data-slot="capsule-bars-chart" viewBox={"0 0 " + W + " " + (H + 24)} className="w-full overflow-visible" role="img" aria-label={title + " by month"}>
        <ChartDefs ids={ids} colors={{ a: color }} />
        {data.map((v, i) => {
          const x = i * (w + gap);
          const h = (v / max) * H;
          const on = i === focus;
          return (
            <g key={i} data-slot="capsule-bars-bar" data-active={on || undefined} onMouseEnter={() => setFocus(i)} className="cursor-pointer">
              <rect x={x} y={0} width={w} height={H} rx={w / 2} style={{ fill: "var(--fu-track-soft)" }} />
              <Bar x={x} y={H - h} w={w} h={h} r={w / 2} color={color} ids={ids} gradKey="a" tint={!on} hatch={!on} />
              <text x={x + w / 2} y={H + 18} textAnchor="middle" fontSize="11" style={{ fill: on ? "var(--fu-ink)" : "var(--fu-axis)" }} fontWeight={on ? 500 : 400}>
                {labels[i]}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export { CapsuleBars, type CapsuleBarsProps };
