// Money In KPI (montra, KPI and stats) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Colours are montra tokens (--fu-*); text lives in `data`.
import * as React from "react";

import { cn } from "@/lib/utils";

export type MoneyInKPIData = {
  kpiTitle: string;
  amount: string;
  change: string;
  kpiCaption: string;
};

export const moneyInKPIDefaults: MoneyInKPIData = {
  kpiTitle: "Money In",
  amount: "$14,920",
  change: "6.4%",
  kpiCaption: "Across 31 deposits",
};

export function MoneyInKPI({ data, className, ...props }: { data?: Partial<MoneyInKPIData> } & React.ComponentProps<"div">) {
  const d = { ...moneyInKPIDefaults, ...data };
  return (
    <div data-slot="money-in-kpi" className={cn("relative w-[251.7px] h-[118.8px] rounded-[11px] bg-fu-surface shadow-[0px_0.9px_1.8px_0px_color-mix(in_srgb,_var(--fu-black)_9%,_transparent)]", className)} {...props}>
      <div className="flex items-start gap-[7.3px] px-[14.6px] pt-[15.5px] pb-px absolute left-[5.5px] top-[5.5px] w-[240.7px] h-[75px] rounded-[7px] bg-fu-surface ring-[0.9px] ring-inset ring-fu-neutral-100">
        <div className="flex justify-center items-center shrink-0 w-[23px] h-[23px] rounded-[5px] [background:linear-gradient(180deg,_var(--fu-accent)_0%,_var(--fu-blue-300)_100%)] shadow-[0px_0.9px_1.8px_0px_color-mix(in_srgb,_var(--fu-black)_8%,_transparent)]">
          <HandCoinsIcon className="shrink-0 size-[11px] text-fu-surface" />
        </div>
        <div className="flex flex-col items-start flex-1 min-w-0 gap-[5.5px]">
          <p className="shrink-0 min-w-[62px] font-fu text-[14.6px] font-normal leading-[19px] whitespace-nowrap text-fu-indigo-600">{d.kpiTitle}</p>
          <p className="shrink-0 min-w-21 font-fu text-[22px] font-medium leading-[29px] whitespace-nowrap text-fu-neutral-950">{d.amount}</p>
        </div>
      </div>
      <div className="flex items-center gap-[11px] absolute left-[5.5px] top-[91.4px] w-[150px] h-[16.5px]">
        <div className="flex items-center shrink-0 gap-[3.7px]">
          <svg aria-hidden="true" className="shrink-0 w-[16.5px] h-[16.5px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16.45 16.45" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 4.115 4.8)" d="M0 6.85 L8.22 6.85 L4.11 0 L0 6.85 Z" fill="var(--fu-emerald-500)"/><path transform="matrix(1 0 0 1 4.115 4.8)" d="M0 6.85 L-0.62597 6.47442 C-0.761281 6.69994 -0.764825 6.98081 -0.635246 7.20967 C-0.505667 7.43853 -0.262999 7.58 -2.0849e-16 7.58 L0 6.85 Z M8.22 6.85 L8.22 7.58 C8.483 7.58 8.72567 7.43853 8.85525 7.20967 C8.98483 6.98081 8.98128 6.69994 8.84597 6.47442 L8.22 6.85 Z M4.11 0 L4.73597 -0.375582 C4.60404 -0.595462 4.36642 -0.73 4.11 -0.73 C3.85358 -0.73 3.61596 -0.595462 3.48403 -0.375582 L4.11 0 Z M0 6.85 L0 7.58 L8.22 7.58 L8.22 6.85 L8.22 6.12 L0 6.12 L0 6.85 Z M8.22 6.85 L8.84597 6.47442 L4.73597 -0.375582 L4.11 0 L3.48403 0.375582 L7.59403 7.22558 L8.22 6.85 Z M4.11 0 L3.48403 -0.375582 L-0.62597 6.47442 L0 6.85 L0.62597 7.22558 L4.73597 0.375582 L4.11 0 Z" fill="var(--fu-emerald-500)"/></svg>
          <p className="shrink-0 min-w-[25px] font-fu text-[11px] font-normal leading-[14px] whitespace-nowrap text-fu-emerald-500">{d.change}</p>
        </div>
        <p className="shrink-0 min-w-[94px] font-fu text-[11px] font-normal leading-[14px] whitespace-nowrap text-fu-neutral-950">{d.kpiCaption}</p>
      </div>
    </div>
  );
}

function HandCoinsIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <g fill="none" stroke="currentColor" strokeWidth="1.51" strokeLinecap="round" strokeLinejoin="round"><path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" /><path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" /><path d="m2 16 6 6" /><circle cx="16" cy="9" r="2.9" /><circle cx="6" cy="5" r="3" /></g>
    </svg>
  );
}
