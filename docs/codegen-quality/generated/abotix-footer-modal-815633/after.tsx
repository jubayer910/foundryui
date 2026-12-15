// Footer modal (abotix, Modals) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Colours are abotix tokens (--fu-*); text lives in `data`.
import * as React from "react";

import { cn } from "@/lib/utils";

export type FooterModalData = {
  copyLink: string;
  acceptRisk: string;
  createFixRequest: string;
};

export const footerModalDefaults: FooterModalData = {
  copyLink: "Copy link",
  acceptRisk: "Accept risk",
  createFixRequest: "Create fix request",
};

export function FooterModal({ data, className, ...props }: { data?: Partial<FooterModalData> } & React.ComponentProps<"div">) {
  const d = { ...footerModalDefaults, ...data };
  return (
    <div data-slot="footer-modal" className={cn("flex justify-end items-center gap-2 px-5 pt-[15px] pb-3.5 w-[518px] h-[63px] bg-fu-surface shadow-[inset_0_1px_0_0_var(--fu-neutral-100)]", className)} {...props}>
      <button type="button" className="flex items-center flex-1 min-w-0 gap-1.5 px-2.5 h-8 rounded-[8px]">
        <LinkIcon className="shrink-0 size-4 text-fu-neutral-900" />
        <p className="shrink-0 min-w-[62px] font-fu text-sm font-medium leading-[18px] whitespace-nowrap text-fu-neutral-900">{d.copyLink}</p>
      </button>
      <button type="button" className="flex items-center shrink-0 gap-1.5 px-[9px] py-px h-[34px] rounded-[10px] bg-fu-white ring-1 ring-inset ring-fu-neutral-100">
        <FlagIcon className="shrink-0 size-4 text-fu-neutral-900" />
        <p className="shrink-0 min-w-[73px] font-[Inter] text-sm font-medium leading-[17px] tracking-[-0.02em] whitespace-nowrap text-fu-black">{d.acceptRisk}</p>
      </button>
      <button type="button" className="flex items-start shrink-0 p-px rounded-[11px] bg-fu-blue-500">
        <div className="flex justify-center items-center shrink-0 gap-1.5 px-2.5 h-8 rounded-[10px] [background:linear-gradient(90deg,_var(--fu-blue-600)_28%,_var(--fu-blue-500-2)_100%)]">
          <GitPullRequestIcon className="shrink-0 size-4 text-fu-white" />
          <p className="shrink-0 min-w-30 font-[Inter] text-sm font-medium leading-[1.149999976158142] whitespace-nowrap text-fu-white">{d.createFixRequest}</p>
        </div>
      </button>
    </div>
  );
}

function LinkIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 15l6 -6" /><path d="M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464" /><path d="M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463" /></g>
    </svg>
  );
}

function FlagIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9a5 5 0 0 1 -7 0a5 5 0 0 0 -7 0v-9" /><path d="M5 21v-7" /></g>
    </svg>
  );
}

function GitPullRequestIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M4 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M16 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M6 8l0 8" /><path d="M11 6h5a2 2 0 0 1 2 2v8" /><path d="M14 9l-3 -3l3 -3" /></g>
    </svg>
  );
}
