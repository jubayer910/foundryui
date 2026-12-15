// Notification (abotix, Cards and panels) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Colours are abotix tokens (--fu-*); text lives in `data`.
import * as React from "react";

import { cn } from "@/lib/utils";

export type NotificationData = {
  promptInjectionBlocked: string;
  supportCopilotTicket: string;
  m: string;
};

export const notificationDefaults: NotificationData = {
  promptInjectionBlocked: "Prompt injection blocked",
  supportCopilotTicket: "Support Copilot · ticket #48213 · PI-03",
  m: "2m",
};

export function Notification({ data, className, ...props }: { data?: Partial<NotificationData> } & React.ComponentProps<"div">) {
  const d = { ...notificationDefaults, ...data };
  return (
    <div data-slot="notification" className={cn("flex items-start gap-3 px-4 pt-[11px] pb-2.5 w-[378px] h-[58px] bg-fu-page shadow-[inset_0_1px_0_0_var(--fu-neutral-100)]", className)} {...props}>
      <div className="flex justify-center items-center shrink-0 w-8 h-8 rounded-[10px] bg-fu-orange-500/12">
        <ShieldIcon className="shrink-0 size-4 text-fu-orange-500" />
      </div>
      <div className="flex flex-col items-start flex-1 min-w-0 gap-[3px]">
        <p className="shrink-0 min-w-41 font-fu text-sm font-medium leading-[18px] whitespace-nowrap text-fu-nav-ink">{d.promptInjectionBlocked}</p>
        <p className="shrink-0 min-w-[214px] font-fu text-xs font-medium leading-4 whitespace-nowrap text-fu-muted">{d.supportCopilotTicket}</p>
      </div>
      <div className="flex flex-col items-end shrink-0 gap-1.5">
        <p className="shrink-0 min-w-[19px] font-fu text-xs font-medium leading-4 whitespace-nowrap text-fu-neutral-500">{d.m}</p>
        <svg aria-hidden="true" className="shrink-0 w-[6px] h-[6px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 6 6" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M6 3 C6 4.65685 4.65685 6 3 6 C1.34315 6 0 4.65685 0 3 C0 1.34315 1.34315 0 3 0 C4.65685 0 6 1.34315 6 3 Z" fill="var(--fu-accent)"/></svg>
      </div>
    </div>
  );
}

function ShieldIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3" /></g>
    </svg>
  );
}
