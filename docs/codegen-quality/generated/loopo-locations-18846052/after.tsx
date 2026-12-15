// Locations (loopo, Tables and lists) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Colours are loopo tokens (--fu-*); text lives in `data`.
import * as React from "react";

import { cn } from "@/lib/utils";

export type LocationsRow = { code: string; country: string; count: string; share: string; filled: number };
export type LocationsData = {
  rows: LocationsRow[];
};

export const locationsDefaults: LocationsData = {
  rows: [
    { code: "US", country: "United States", count: "7,920", share: "43%", filled: 38 },
    { code: "GB", country: "United Kingdom", count: "2,580", share: "14%", filled: 12 },
    { code: "CA", country: "Canada", count: "1,840", share: "10%", filled: 9 },
    { code: "DE", country: "Germany", count: "1,290", share: "7%", filled: 6 },
    { code: "AU", country: "Australia", count: "1,110", share: "6%", filled: 5 },
    { code: "··", country: "Other countries", count: "3,680", share: "20%", filled: 18 },
  ],
};

const pillMeterOnTone: Record<string, string> = {
  "··": "[background:linear-gradient(180deg,_var(--fu-neutral-400-3)_0%,_var(--fu-neutral-400-2)_100%)]",
};

const pillMeterOffTone: Record<string, string> = {
  "··": "bg-fu-neutral-400-2/16",
};

export function Locations({ data, className, ...props }: { data?: Partial<LocationsData> } & React.ComponentProps<"table">) {
  const d = { ...locationsDefaults, ...data };
  return (
    <table data-slot="locations" className={cn("flex flex-col items-start gap-[2.2px] w-[568.6px] h-[260.7px] border-collapse", className)} {...props}>
      <tbody className="contents">
        {d.rows.map((row, i) => (
          <tr key={i} className="flex items-center self-stretch shrink-0 gap-[13.2px] px-[8.8px] h-[41.6px] rounded-[9px]">
            <td className="flex justify-center items-center shrink-0 p-px w-[30.7px] h-[30.7px] rounded-[9px] bg-fu-surface ring-[1.1px] ring-inset ring-fu-neutral-100">
              <p className="shrink-0 font-[Geist_Mono] text-xs font-medium leading-4 whitespace-nowrap text-fu-neutral-500-2">{row.code}</p>
            </td>
            <td className="shrink-0 w-[142.4px] h-5 font-fu text-[15.3px] font-medium leading-5 text-fu-neutral-950">{row.country}</td>
            <td className="flex items-start shrink-0 gap-[2.4px]">
              {Array.from({ length: 38 }, (_, j) => (
                <div key={j} className={cn("shrink-0 w-[3.3px] h-[13.2px] rounded-full", j < row.filled ? (pillMeterOnTone[row.code] ?? "[background:linear-gradient(180deg,_var(--fu-orange-500)_0%,_var(--fu-accent)_100%)]") : (pillMeterOffTone[row.code] ?? "bg-fu-accent/16"))} />
              ))}
            </td>
            <td className="flex-1 min-w-0 h-[1px]" />
            <td className="shrink-0 w-[57px] h-5 font-fu text-[15.3px] font-normal leading-5 text-right text-fu-neutral-900">{row.count}</td>
            <td className="shrink-0 w-[39.4px] h-5 font-fu text-[15.3px] font-normal leading-5 text-right text-fu-neutral-500">{row.share}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
