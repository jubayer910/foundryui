// Button Primary (loopo, Atoms) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Colours are loopo tokens (--fu-*); text lives in `data`.
import * as React from "react";

import { cn } from "@/lib/utils";

export type ButtonPrimaryData = {
  addFunds: string;
};

export const buttonPrimaryDefaults: ButtonPrimaryData = {
  addFunds: "Add funds",
};

export function ButtonPrimary({ data, className, ...props }: { data?: Partial<ButtonPrimaryData> } & React.ComponentProps<"button">) {
  const d = { ...buttonPrimaryDefaults, ...data };
  return (
    <button type="button" data-slot="button-primary" className={cn("flex flex-col justify-center items-center gap-[11px] p-[11px] w-[112.8px] h-[39.4px] rounded-full [background:linear-gradient(180deg,_var(--fu-neutral-500-3)_0%,_var(--fu-neutral-900)_100%)] shadow-[0px_9.9px_8.8px_0px_color-mix(in_srgb,_var(--fu-black)_4%,_transparent)]", className)} {...props}>
      <div className="flex items-center self-stretch shrink-0 gap-[4.4px] h-[17.5px]">
        <PlusSolidIcon className="shrink-0 size-[17.5px] text-fu-surface" />
        <p className="shrink-0 min-w-[69px] font-fu text-[14.2px] font-medium leading-[17.5px] whitespace-nowrap text-fu-surface">{d.addFunds}</p>
      </div>
    </button>
  );
}

function PlusSolidIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <g fill="currentColor"><path d="M12 4a1 1 0 0 1 1 1v6h6a1 1 0 0 1 0 2h-6v6a1 1 0 0 1 -2 0v-6h-6a1 1 0 0 1 0 -2h6v-6a1 1 0 0 1 1 -1" /></g>
    </svg>
  );
}
