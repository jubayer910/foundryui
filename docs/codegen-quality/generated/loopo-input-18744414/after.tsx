// Input (loopo, Forms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Colours are loopo tokens (--fu-*); text lives in `data`.
import * as React from "react";

import { cn } from "@/lib/utils";

export type InputData = {
  esc: string;
};

export const inputDefaults: InputData = {
  esc: "esc",
};

export function Input({ data, className, ...props }: { data?: Partial<InputData> } & React.ComponentProps<"div">) {
  const d = { ...inputDefaults, ...data };
  return (
    <div data-slot="input" className={cn("flex items-center gap-[11px] px-[17.5px] pt-[15.3px] pb-[16.4px] w-[655.2px] h-[54.8px] shadow-[inset_0_-1.1px_0_0_var(--fu-selected)]", className)} {...props}>
      <SearchIcon className="shrink-0 size-[19.7px] text-fu-neutral-600-3" />
      <p className="flex-1 min-w-0 font-fu text-[17.5px] font-normal leading-[23px] text-fu-neutral-950">
        <span className="font-fu text-[17.5px] font-normal text-fu-neutral-950">pay</span>
        <span className="font-fu text-[17.5px] font-normal text-fu-accent">|</span>
      </p>
      <div className="flex items-start shrink-0 px-[6.6px] py-[2.2px] rounded-[4px] bg-fu-page ring-[1.1px] ring-inset ring-fu-neutral-100">
        <p className="shrink-0 min-w-[22px] font-[Geist_Mono] text-xs font-normal leading-4 whitespace-nowrap text-fu-neutral-600">{d.esc}</p>
      </div>
    </div>
  );
}

function SearchIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" /><path d="M21 21l-6 -6" /></g>
    </svg>
  );
}
