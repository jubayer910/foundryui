// Tabs row (montra, Navigation) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Colours are montra tokens (--fu-*); text lives in `data`.
import * as React from "react";

import { cn } from "@/lib/utils";

export type TabsRowData = {
  all: string;
  unread: string;
  count: string;
  approvals: string;
  count2: string;
};

export const tabsRowDefaults: TabsRowData = {
  all: "All",
  unread: "Unread",
  count: "3",
  approvals: "Approvals",
  count2: "2",
};

export function TabsRow({ data, className, ...props }: { data?: Partial<TabsRowData> } & React.ComponentProps<"div">) {
  const d = { ...tabsRowDefaults, ...data };
  return (
    <div data-slot="tabs-row" className={cn("flex items-start px-[14.6px] pb-[9px] w-[345.5px] h-[40.2px]", className)} {...props}>
      <div className="flex items-center shrink-0 gap-[1.8px] p-[2.7px] rounded-[9px] bg-fu-selected">
        <button type="button" role="tab" className="flex justify-center items-center shrink-0 gap-[5.5px] px-3 py-px h-[25.6px] rounded-[7px] bg-fu-surface shadow-[inset_0_0_0_0.9px_var(--fu-neutral-100),_0px_0.9px_1.8px_0px_rgba(13,_13,_18,_0.06)]">
          <p className="shrink-0 min-w-[15px] font-fu text-xs font-medium leading-[15px] whitespace-nowrap text-fu-black">{d.all}</p>
        </button>
        <button type="button" role="tab" className="flex justify-center items-center shrink-0 gap-[5.5px] px-[11px] h-[25.6px] rounded-[7px]">
          <p className="shrink-0 min-w-10 font-fu text-xs font-normal leading-[15px] whitespace-nowrap text-fu-neutral-600-2">{d.unread}</p>
          <div className="flex justify-center items-center shrink-0 px-[5.5px] h-[16.5px] rounded-full bg-fu-neutral-100">
            <p className="shrink-0 min-w-[7px] font-fu text-[10px] font-medium leading-[13px] whitespace-nowrap text-fu-neutral-600">{d.count}</p>
          </div>
        </button>
        <button type="button" role="tab" className="flex justify-center items-center shrink-0 gap-[5.5px] px-[11px] h-[25.6px] rounded-[7px]">
          <p className="shrink-0 min-w-[54px] font-fu text-xs font-normal leading-[15px] whitespace-nowrap text-fu-neutral-600-2">{d.approvals}</p>
          <div className="flex justify-center items-center shrink-0 px-[5.5px] h-[16.5px] rounded-full bg-fu-neutral-100">
            <p className="shrink-0 min-w-[7px] font-fu text-[10px] font-medium leading-[13px] whitespace-nowrap text-fu-neutral-600">{d.count2}</p>
          </div>
        </button>
      </div>
    </div>
  );
}
