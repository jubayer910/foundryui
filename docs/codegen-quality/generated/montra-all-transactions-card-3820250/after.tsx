// All Transactions card (montra, Tables and lists) from Ingot UI (ingotui.com).
// Generated from the Figma original and checked against it. Colours are montra tokens (--fu-*); text lives in `data`.
import * as React from "react";

import { cn } from "@/lib/utils";

export type AllTransactionsCardItem = { label: string; count: string };
export type AllTransactionsCardRow = { description: string; sub: string; category: string; account: string; date: string; amount: string; status: string; icon: string };
export type AllTransactionsCardData = {
  cardTitle: string;
  searchTransactions: string;
  filter: string;
  items: AllTransactionsCardItem[];
  rows: AllTransactionsCardRow[];
  /** index of the selected entry */
  itemsActive: number;
};

export const allTransactionsCardDefaults: AllTransactionsCardData = {
  cardTitle: "All Transactions",
  searchTransactions: "Search transactions",
  filter: "Filter",
  items: [
    { label: "All", count: "248" },
    { label: "Income", count: "31" },
    { label: "Expenses", count: "205" },
    { label: "Review", count: "12" },
  ],
  rows: [
    { description: "Client Payment", sub: "Northwind Studio · INV-1046", category: "Revenue", account: "Mercury Operating", date: "Aug 09", amount: "+$4,200", status: "Received", icon: "transaction" },
    { description: "AWS Infrastructure", sub: "Monthly usage · us-east-1", category: "Software", account: "Amex Business ••21", date: "Aug 08", amount: "-$620", status: "Completed", icon: "cloud" },
    { description: "Team Payroll", sub: "Gusto · 9 employees", category: "Payroll", account: "Chase Checking", date: "Aug 07", amount: "-$5,850", status: "Completed", icon: "users" },
    { description: "Meta Ads", sub: "Campaign · Back to school", category: "Marketing", account: "Amex Business ••21", date: "Aug 06", amount: "-$4,400", status: "Review", icon: "megaphone" },
  ],
  itemsActive: 0,
};

const iconTileTone: Record<string, string> = {
  "transaction": "[background:linear-gradient(180deg,_var(--fu-accent)_0%,_var(--fu-blue-300)_100%)]",
  "cloud": "[background:linear-gradient(180deg,_var(--fu-yellow-300)_0%,_var(--fu-yellow-100)_100%)]",
  "users": "[background:linear-gradient(180deg,_var(--fu-sky-400)_0%,_var(--fu-sky-200)_100%)]",
  "megaphone": "[background:linear-gradient(180deg,_var(--fu-lime-400)_0%,_var(--fu-lime-100)_100%)]",
};

const amountTone: Record<string, string> = {
  "+": "text-fu-teal-500",
  "-": "text-fu-red-500",
};

const statusTone: Record<string, string> = {
  "Received": "bg-fu-teal-50",
  "Completed": "bg-fu-neutral-50-2",
  "Review": "bg-fu-neutral-50",
};

const dotTone: Record<string, string> = {
  "Received": "text-fu-teal-500",
  "Completed": "text-fu-indigo-600-2",
  "Review": "text-fu-amber-500",
};

const labelTone: Record<string, string> = {
  "Received": "text-fu-teal-500",
  "Completed": "text-fu-indigo-600-2",
  "Review": "text-fu-amber-500",
};

export function AllTransactionsCard({ data, className, ...props }: { data?: Partial<AllTransactionsCardData> } & React.ComponentProps<"div">) {
  const d = { ...allTransactionsCardDefaults, ...data };
  return (
    <div data-slot="all-transactions-card" className={cn("relative w-[1053.7px] h-[309px] rounded-[15px] bg-fu-surface overflow-hidden", className)} {...props}>
      <p className="min-w-[110px] absolute left-[18.3px] top-[22px] font-fu text-[14.6px] font-medium leading-[19px] whitespace-nowrap text-fu-black">{d.cardTitle}</p>
      <div className="flex items-center gap-[1.8px] p-[2.7px] absolute left-48 top-[15.5px] w-[376.3px] h-[31px] rounded-[9px] bg-fu-selected">
        {d.items.map((item, i) => (
          <button key={i} type="button" role="tab" className={`flex justify-center items-center shrink-0 gap-[5.5px] h-[25.6px] rounded-[7px] ${i === d.itemsActive ? 'px-3 py-px bg-fu-surface shadow-[inset_0_0_0_0.9px_var(--fu-neutral-100),_0px_0.9px_1.8px_0px_rgba(13,_13,_18,_0.06)]' : 'px-[11px]'}`}>
            <p className={`shrink-0 font-fu text-xs leading-[15px] whitespace-nowrap ${i === d.itemsActive ? 'font-medium text-fu-black' : 'font-normal text-fu-neutral-600-2'}`}>{item.label}</p>
            <div className={`flex justify-center items-center shrink-0 px-[5.5px] h-[16.5px] rounded-full ${i === d.itemsActive ? 'bg-fu-neutral-950' : 'bg-fu-neutral-100'}`}>
              <p className={`shrink-0 font-fu text-[10px] font-medium leading-[13px] whitespace-nowrap ${i === d.itemsActive ? 'text-fu-surface' : 'text-fu-neutral-600'}`}>{item.count}</p>
            </div>
          </button>
        ))}
      </div>
      <div className="flex items-center gap-[7.3px] absolute left-[770.5px] top-[15.5px] w-[265px] h-[31px]">
        <div className="flex items-center shrink-0 gap-[5.5px] px-2.5 py-px w-[182.8px] h-[31px] rounded-[7px] bg-fu-surface shadow-[inset_0_0_0_0.9px_var(--fu-neutral-100-2),_0px_0.9px_1.8px_0px_rgba(79,_79,_79,_0.12)]">
          <SearchIcon className="shrink-0 size-[13.7px] text-fu-neutral-600-3" />
          <p className="flex-1 min-w-0 font-fu text-[12.8px] font-medium leading-[17px] text-fu-neutral-600-3">{d.searchTransactions}</p>
        </div>
        <button type="button" className="flex items-center shrink-0 gap-[5.5px] px-3 py-px h-[29.2px] rounded-[7px] bg-fu-surface shadow-[inset_0_0_0_0.9px_var(--fu-neutral-100-2),_0px_0.9px_1.8px_0px_rgba(13,_13,_18,_0.06)]">
          <AdjustmentsHorizontalIcon className="shrink-0 size-[14.6px] text-fu-neutral-600" />
          <p className="shrink-0 min-w-[31px] font-fu text-[12.8px] font-normal leading-[17px] whitespace-nowrap text-fu-neutral-600">{d.filter}</p>
        </button>
      </div>
      <table className="flex flex-col items-start absolute left-0 top-[62px] w-[1053.7px] h-[246.8px] border-collapse">
        <thead className="contents">
          <tr className="flex items-center self-stretch shrink-0 py-px h-[49.4px] bg-fu-page shadow-[inset_0_0.9px_0_0_var(--fu-neutral-100),_inset_0_-0.9px_0_0_var(--fu-neutral-100)]">
            <th className="flex items-center flex-1 min-w-0 pl-[14.6px] h-[49.4px]">
              <p className="shrink-0 min-w-[70px] font-fu text-[12.8px] font-medium leading-[17px] whitespace-nowrap text-fu-neutral-500">Description</p>
            </th>
            <th className="flex items-center shrink-0 pl-[14.6px] w-40 h-[49.4px]">
              <p className="shrink-0 min-w-14 font-fu text-[12.8px] font-medium leading-[17px] whitespace-nowrap text-fu-neutral-500">Category</p>
            </th>
            <th className="flex items-center shrink-0 pl-[14.6px] w-[170px] h-[49.4px]">
              <p className="shrink-0 min-w-[50px] font-fu text-[12.8px] font-medium leading-[17px] whitespace-nowrap text-fu-neutral-500">Account</p>
            </th>
            <th className="flex items-center shrink-0 pl-[14.6px] w-[110px] h-[49.4px]">
              <p className="shrink-0 min-w-[29px] font-fu text-[12.8px] font-medium leading-[17px] whitespace-nowrap text-fu-neutral-500">Date</p>
            </th>
            <th className="flex items-center shrink-0 pl-[14.6px] w-30 h-[49.4px]">
              <p className="shrink-0 min-w-[47px] font-fu text-[12.8px] font-medium leading-[17px] whitespace-nowrap text-fu-neutral-500">Amount</p>
            </th>
            <th className="flex items-center shrink-0 pl-[14.6px] w-[150px] h-[49.4px]">
              <p className="shrink-0 min-w-10 font-fu text-[12.8px] font-medium leading-[17px] whitespace-nowrap text-fu-neutral-500">Status</p>
            </th>
            <th className="flex justify-end items-center shrink-0 px-[14.6px] w-[69.5px] h-[49.4px]">
              <p className="shrink-0 min-w-[46px] font-fu text-[12.8px] font-medium leading-[17px] whitespace-nowrap text-fu-neutral-500">Actions</p>
            </th>
          </tr>
        </thead>
        <tbody className="contents">
          {d.rows.map((row, i) => (
            <tr key={i} className="flex items-center self-stretch shrink-0 pb-px h-[49.4px] shadow-[inset_0_-0.9px_0_0_var(--fu-neutral-100)]">
              <td className="flex items-center flex-1 min-w-0 gap-[7.3px] pl-[14.6px] h-[48.4px]">
                <div className="flex items-center shrink-0 gap-[7.3px]">
                  <div className={`flex justify-center items-center shrink-0 w-[23px] h-[23px] rounded-[5px] shadow-[0px_0.9px_1.8px_0px_color-mix(in_srgb,_var(--fu-black)_8%,_transparent)] ${iconTileTone[row.icon]}`}>
                    <RowIcon name={row.icon} className="shrink-0 size-[11px] text-fu-surface" />
                  </div>
                  <div className="flex flex-col items-start shrink-0 gap-[1.8px]">
                    <p className="shrink-0 font-fu text-[11px] font-medium leading-[14px] whitespace-nowrap text-fu-neutral-950">{row.description}</p>
                    <p className="shrink-0 font-fu text-[10px] font-normal leading-[13px] whitespace-nowrap text-fu-indigo-600">{row.sub}</p>
                  </div>
                </div>
              </td>
              <td className="flex items-center shrink-0 gap-[7.3px] pl-[14.6px] w-40 h-[48.4px]">
                <p className="shrink-0 font-fu text-[11px] font-medium leading-[14px] whitespace-nowrap text-fu-indigo-600">{row.category}</p>
              </td>
              <td className="flex items-center shrink-0 gap-[7.3px] pl-[14.6px] w-[170px] h-[48.4px]">
                <p className="shrink-0 font-fu text-[11px] font-medium leading-[14px] whitespace-nowrap text-fu-indigo-600">{row.account}</p>
              </td>
              <td className="flex items-center shrink-0 gap-[7.3px] pl-[14.6px] w-[110px] h-[48.4px]">
                <p className="shrink-0 font-fu text-[11px] font-medium leading-[14px] whitespace-nowrap text-fu-indigo-600">{row.date}</p>
              </td>
              <td className="flex items-center shrink-0 gap-[7.3px] pl-[14.6px] w-30 h-[48.4px]">
                <p className={`shrink-0 font-fu text-[11px] font-medium leading-[14px] whitespace-nowrap ${amountTone[row.amount.charAt(0)]}`}>{row.amount}</p>
              </td>
              <td className="flex items-center shrink-0 gap-[7.3px] pl-[14.6px] w-[150px] h-[48.4px]">
                <div className={`flex items-center shrink-0 gap-[3.7px] px-[9px] h-[23.3px] rounded-full ${statusTone[row.status]}`}>
                  <svg aria-hidden="true" className={`shrink-0 w-[7.3px] h-[7.3px] ${dotTone[row.status]}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7.31 7.31" fill="none" overflow="visible"><path transform="matrix(1 0 0 1 0 0)" d="M7.31 3.655 C7.31 5.6736 5.6736 7.31 3.655 7.31 C1.6364 7.31 0 5.6736 0 3.655 C0 1.6364 1.6364 0 3.655 0 C5.6736 0 7.31 1.6364 7.31 3.655 Z" fill="currentColor"/></svg>
                  <p className={`shrink-0 font-fu text-[11px] font-medium leading-[14px] whitespace-nowrap ${labelTone[row.status]}`}>{row.status}</p>
                </div>
              </td>
              <td className="flex justify-end items-center shrink-0 gap-[7.3px] px-[14.6px] w-[69.5px] h-[48.4px]">
                <div className="flex justify-center items-center shrink-0 p-px w-[29.2px] h-[29.2px] rounded-[7px] bg-fu-surface ring-[0.9px] ring-inset ring-fu-neutral-200">
                  <DotsIcon className="shrink-0 size-[14.6px] text-fu-neutral-500" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const rowIcons: Record<string, React.ComponentType<React.ComponentProps<"svg">>> = {
  "transaction": TransactionIcon,
  "cloud": CloudIcon,
  "users": UsersIcon,
  "megaphone": MegaphoneIcon,
};

function RowIcon({ name, ...props }: { name: string } & React.ComponentProps<"svg">) {
  const Icon = rowIcons[name];
  return Icon ? <Icon {...props} /> : null;
}

function SearchIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <g fill="none" stroke="currentColor" strokeWidth="1.51" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" /><path d="M21 21l-6 -6" /></g>
    </svg>
  );
}

function AdjustmentsHorizontalIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M4 6l8 0" /><path d="M16 6l4 0" /><path d="M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M4 12l2 0" /><path d="M10 12l10 0" /><path d="M15 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M4 18l11 0" /><path d="M19 18l1 0" /></g>
    </svg>
  );
}

function TransactionIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <g fill="none" stroke="currentColor" strokeWidth="1.51" strokeLinecap="round" strokeLinejoin="round"><path d="M4.58 8.607L2 8.454C3.849 3.704 9.158 1 14.333 2.344c5.513 1.433 8.788 6.918 7.314 12.25c-1.219 4.411-5.304 7.337-9.8 7.406" /><path strokeDasharray=".5 3" d="M12 22C6.5 22 2 17 2 11" /><path d="M13.604 9.722c-.352-.37-1.213-1.237-2.575-.62c-1.361.615-1.577 2.596.482 2.807c.93.095 1.537-.11 2.093.47c.556.582.659 2.198-.761 2.634s-2.341-.284-2.588-.509m1.653-6.484v.79m0 6.337v.873" /></g>
    </svg>
  );
}

function CloudIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <g fill="none" stroke="currentColor" strokeWidth="1.51" strokeLinecap="round" strokeLinejoin="round"><path d="M6.657 18c-2.572 0 -4.657 -2.007 -4.657 -4.483c0 -2.475 2.085 -4.482 4.657 -4.482c.393 -1.762 1.794 -3.2 3.675 -3.773c1.88 -.572 3.956 -.193 5.444 1c1.488 1.19 2.162 3.007 1.77 4.769h.99c1.913 0 3.464 1.56 3.464 3.486c0 1.927 -1.551 3.487 -3.465 3.487h-11.878" /></g>
    </svg>
  );
}

function UsersIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <g fill="none" stroke="currentColor" strokeWidth="1.51" strokeLinecap="round" strokeLinejoin="round"><path d="M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" /><path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /><path d="M21 21v-2a4 4 0 0 0 -3 -3.85" /></g>
    </svg>
  );
}

function MegaphoneIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <g fill="none" stroke="currentColor" strokeWidth="1.51" strokeLinecap="round" strokeLinejoin="round"><path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" /><path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" /><path d="M8 6v8" /></g>
    </svg>
  );
}

function DotsIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /><path d="M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /><path d="M18 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /></g>
    </svg>
  );
}
