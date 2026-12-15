// Locations (loopo, Tables and lists) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Colours are loopo tokens (--fu-*); text lives in `data`.
import * as React from "react";

import { cn } from "@/lib/utils";

export type LocationsData = {
  us: string;
  country: string;
  count: string;
  change: string;
  gb: string;
  country2: string;
  /** filled parts of the meter, out of its total */
  pillMeter: number;
  count2: string;
  change2: string;
  ca: string;
  country3: string;
  /** filled parts of the meter, out of its total */
  pillMeter2: number;
  count3: string;
  change3: string;
  de: string;
  country4: string;
  /** filled parts of the meter, out of its total */
  pillMeter3: number;
  count4: string;
  change4: string;
  au: string;
  country5: string;
  /** filled parts of the meter, out of its total */
  pillMeter4: number;
  count5: string;
  change5: string;
  value: string;
  country6: string;
  /** filled parts of the meter, out of its total */
  pillMeter5: number;
  count6: string;
  change6: string;
};

export const locationsDefaults: LocationsData = {
  us: "US",
  country: "United States",
  count: "7,920",
  change: "43%",
  gb: "GB",
  country2: "United Kingdom",
  pillMeter: 12,
  count2: "2,580",
  change2: "14%",
  ca: "CA",
  country3: "Canada",
  pillMeter2: 9,
  count3: "1,840",
  change3: "10%",
  de: "DE",
  country4: "Germany",
  pillMeter3: 6,
  count4: "1,290",
  change4: "7%",
  au: "AU",
  country5: "Australia",
  pillMeter4: 5,
  count5: "1,110",
  change5: "6%",
  value: "··",
  country6: "Other countries",
  pillMeter5: 18,
  count6: "3,680",
  change6: "20%",
};

export function Locations({ data, className, ...props }: { data?: Partial<LocationsData> } & React.ComponentProps<"table">) {
  const d = { ...locationsDefaults, ...data };
  return (
    <table data-slot="locations" className={cn("flex flex-col items-start gap-[2.2px] w-[568.6px] h-[260.7px] border-collapse", className)} {...props}>
      <tbody className="contents">
        <tr className="flex items-center self-stretch shrink-0 gap-[13.2px] px-[8.8px] h-[41.6px] rounded-[9px]">
          <td className="flex justify-center items-center shrink-0 p-px w-[30.7px] h-[30.7px] rounded-[9px] bg-fu-surface ring-[1.1px] ring-inset ring-fu-neutral-100">
            <p className="shrink-0 min-w-[15px] font-[Geist_Mono] text-xs font-medium leading-4 whitespace-nowrap text-fu-neutral-500-2">{d.us}</p>
          </td>
          <td className="shrink-0 w-[142.4px] h-5 font-fu text-[15.3px] font-medium leading-5 text-fu-neutral-950">{d.country}</td>
          <td className="flex items-start shrink-0 gap-[2.4px]">
            {Array.from({ length: 38 }, (_, i) => (
              <div key={i} className={"shrink-0 w-[3.3px] h-[13.2px] rounded-full [background:linear-gradient(180deg,_var(--fu-orange-500)_0%,_var(--fu-accent)_100%)]"} />
            ))}
          </td>
          <td className="flex-1 min-w-0 h-[1px]" />
          <td className="shrink-0 w-[57px] h-5 font-fu text-[15.3px] font-normal leading-5 text-right text-fu-neutral-900">{d.count}</td>
          <td className="shrink-0 w-[39.4px] h-5 font-fu text-[15.3px] font-normal leading-5 text-right text-fu-neutral-500">{d.change}</td>
        </tr>
        <tr className="flex items-center self-stretch shrink-0 gap-[13.2px] px-[8.8px] h-[41.6px] rounded-[9px]">
          <td className="flex justify-center items-center shrink-0 p-px w-[30.7px] h-[30.7px] rounded-[9px] bg-fu-surface ring-[1.1px] ring-inset ring-fu-neutral-100">
            <p className="shrink-0 min-w-[15px] font-[Geist_Mono] text-xs font-medium leading-4 whitespace-nowrap text-fu-neutral-500-2">{d.gb}</p>
          </td>
          <td className="shrink-0 w-[142.4px] h-5 font-fu text-[15.3px] font-medium leading-5 text-fu-neutral-950">{d.country2}</td>
          <td className="flex items-start shrink-0 gap-[2.4px]">
            {Array.from({ length: 38 }, (_, i) => (
              <div key={i} className={cn("shrink-0 w-[3.3px] h-[13.2px] rounded-full", i < d.pillMeter ? "[background:linear-gradient(180deg,_var(--fu-orange-500)_0%,_var(--fu-accent)_100%)]" : "bg-fu-accent/16")} />
            ))}
          </td>
          <td className="flex-1 min-w-0 h-[1px]" />
          <td className="shrink-0 w-[57px] h-5 font-fu text-[15.3px] font-normal leading-5 text-right text-fu-neutral-900">{d.count2}</td>
          <td className="shrink-0 w-[39.4px] h-5 font-fu text-[15.3px] font-normal leading-5 text-right text-fu-neutral-500">{d.change2}</td>
        </tr>
        <tr className="flex items-center self-stretch shrink-0 gap-[13.2px] px-[8.8px] h-[41.6px] rounded-[9px]">
          <td className="flex justify-center items-center shrink-0 p-px w-[30.7px] h-[30.7px] rounded-[9px] bg-fu-surface ring-[1.1px] ring-inset ring-fu-neutral-100">
            <p className="shrink-0 min-w-[15px] font-[Geist_Mono] text-xs font-medium leading-4 whitespace-nowrap text-fu-neutral-500-2">{d.ca}</p>
          </td>
          <td className="shrink-0 w-[142.4px] h-5 font-fu text-[15.3px] font-medium leading-5 text-fu-neutral-950">{d.country3}</td>
          <td className="flex items-start shrink-0 gap-[2.4px]">
            {Array.from({ length: 38 }, (_, i) => (
              <div key={i} className={cn("shrink-0 w-[3.3px] h-[13.2px] rounded-full", i < d.pillMeter2 ? "[background:linear-gradient(180deg,_var(--fu-orange-500)_0%,_var(--fu-accent)_100%)]" : "bg-fu-accent/16")} />
            ))}
          </td>
          <td className="flex-1 min-w-0 h-[1px]" />
          <td className="shrink-0 w-[57px] h-5 font-fu text-[15.3px] font-normal leading-5 text-right text-fu-neutral-900">{d.count3}</td>
          <td className="shrink-0 w-[39.4px] h-5 font-fu text-[15.3px] font-normal leading-5 text-right text-fu-neutral-500">{d.change3}</td>
        </tr>
        <tr className="flex items-center self-stretch shrink-0 gap-[13.2px] px-[8.8px] h-[41.6px] rounded-[9px]">
          <td className="flex justify-center items-center shrink-0 p-px w-[30.7px] h-[30.7px] rounded-[9px] bg-fu-surface ring-[1.1px] ring-inset ring-fu-neutral-100">
            <p className="shrink-0 min-w-[15px] font-[Geist_Mono] text-xs font-medium leading-4 whitespace-nowrap text-fu-neutral-500-2">{d.de}</p>
          </td>
          <td className="shrink-0 w-[142.4px] h-5 font-fu text-[15.3px] font-medium leading-5 text-fu-neutral-950">{d.country4}</td>
          <td className="flex items-start shrink-0 gap-[2.4px]">
            {Array.from({ length: 38 }, (_, i) => (
              <div key={i} className={cn("shrink-0 w-[3.3px] h-[13.2px] rounded-full", i < d.pillMeter3 ? "[background:linear-gradient(180deg,_var(--fu-orange-500)_0%,_var(--fu-accent)_100%)]" : "bg-fu-accent/16")} />
            ))}
          </td>
          <td className="flex-1 min-w-0 h-[1px]" />
          <td className="shrink-0 w-[57px] h-5 font-fu text-[15.3px] font-normal leading-5 text-right text-fu-neutral-900">{d.count4}</td>
          <td className="shrink-0 w-[39.4px] h-5 font-fu text-[15.3px] font-normal leading-5 text-right text-fu-neutral-500">{d.change4}</td>
        </tr>
        <tr className="flex items-center self-stretch shrink-0 gap-[13.2px] px-[8.8px] h-[41.6px] rounded-[9px]">
          <td className="flex justify-center items-center shrink-0 p-px w-[30.7px] h-[30.7px] rounded-[9px] bg-fu-surface ring-[1.1px] ring-inset ring-fu-neutral-100">
            <p className="shrink-0 min-w-[15px] font-[Geist_Mono] text-xs font-medium leading-4 whitespace-nowrap text-fu-neutral-500-2">{d.au}</p>
          </td>
          <td className="shrink-0 w-[142.4px] h-5 font-fu text-[15.3px] font-medium leading-5 text-fu-neutral-950">{d.country5}</td>
          <td className="flex items-start shrink-0 gap-[2.4px]">
            {Array.from({ length: 38 }, (_, i) => (
              <div key={i} className={cn("shrink-0 w-[3.3px] h-[13.2px] rounded-full", i < d.pillMeter4 ? "[background:linear-gradient(180deg,_var(--fu-orange-500)_0%,_var(--fu-accent)_100%)]" : "bg-fu-accent/16")} />
            ))}
          </td>
          <td className="flex-1 min-w-0 h-[1px]" />
          <td className="shrink-0 w-[57px] h-5 font-fu text-[15.3px] font-normal leading-5 text-right text-fu-neutral-900">{d.count5}</td>
          <td className="shrink-0 w-[39.4px] h-5 font-fu text-[15.3px] font-normal leading-5 text-right text-fu-neutral-500">{d.change5}</td>
        </tr>
        <tr className="flex items-center self-stretch shrink-0 gap-[13.2px] px-[8.8px] h-[41.6px] rounded-[9px]">
          <td className="flex justify-center items-center shrink-0 p-px w-[30.7px] h-[30.7px] rounded-[9px] bg-fu-surface ring-[1.1px] ring-inset ring-fu-neutral-100">
            <p className="shrink-0 min-w-[15px] font-[Geist_Mono] text-xs font-medium leading-4 whitespace-nowrap text-fu-neutral-500-2">{d.value}</p>
          </td>
          <td className="shrink-0 w-[142.4px] h-5 font-fu text-[15.3px] font-medium leading-5 text-fu-neutral-950">{d.country6}</td>
          <td className="flex items-start shrink-0 gap-[2.4px]">
            {Array.from({ length: 38 }, (_, i) => (
              <div key={i} className={cn("shrink-0 w-[3.3px] h-[13.2px] rounded-full", i < d.pillMeter5 ? "[background:linear-gradient(180deg,_var(--fu-neutral-400-3)_0%,_var(--fu-neutral-400-2)_100%)]" : "bg-fu-neutral-400-2/16")} />
            ))}
          </td>
          <td className="flex-1 min-w-0 h-[1px]" />
          <td className="shrink-0 w-[57px] h-5 font-fu text-[15.3px] font-normal leading-5 text-right text-fu-neutral-900">{d.count6}</td>
          <td className="shrink-0 w-[39.4px] h-5 font-fu text-[15.3px] font-normal leading-5 text-right text-fu-neutral-500">{d.change6}</td>
        </tr>
      </tbody>
    </table>
  );
}
