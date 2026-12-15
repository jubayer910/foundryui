// Toast (loopo, Feedback) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Colours are loopo tokens (--fu-*); text lives in `data`.
import * as React from "react";

import { cn } from "@/lib/utils";

export type ToastData = {
  installScriptCopied: string;
};

export const toastDefaults: ToastData = {
  installScriptCopied: "Install script copied to clipboard",
};

export function Toast({ data, className, ...props }: { data?: Partial<ToastData> } & React.ComponentProps<"div">) {
  const d = { ...toastDefaults, ...data };
  return (
    <div data-slot="toast" className={cn("flex items-center gap-[11px] px-[16.4px] py-3 w-[293.4px] h-11 rounded-[11px] bg-fu-surface shadow-[inset_0_0_0_1.1px_var(--fu-neutral-100),_0px_17.5px_35.1px_-13.1px_color-mix(in_srgb,_var(--fu-neutral-950-4)_10%,_transparent),_0px_1.1px_2.2px_0px_color-mix(in_srgb,_var(--fu-neutral-950-4)_6%,_transparent)]", className)} {...props}>
      <CircleCheckBulkIcon className="shrink-0 size-[17.5px] text-fu-emerald-500" />
      <p className="shrink-0 min-w-58 font-fu text-[15.3px] font-medium leading-5 whitespace-nowrap text-fu-neutral-950">{d.installScriptCopied}</p>
    </div>
  );
}

function CircleCheckBulkIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M3 12A9 9 0 1 0 21 12 9 9 0 1 0 3 12" fill="currentColor" fillOpacity="0.4" /><g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12L11 14 15 10" /></g>
    </svg>
  );
}
