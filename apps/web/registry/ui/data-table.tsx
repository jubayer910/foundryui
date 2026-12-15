"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Icon } from "@/components/ui/icons";

type Txn = {
  id: string;
  customer: string;
  date: string;
  amount: number;
  status: "Paid" | "Pending" | "Failed" | "Refunded";
};

const DEFAULT_ROWS: Txn[] = [
  { id: "INV-2041", customer: "Northwind Labs", date: "Nov 06, 2026", amount: 4280.0, status: "Paid" },
  { id: "INV-2040", customer: "Acme Robotics", date: "Nov 05, 2026", amount: 1199.5, status: "Pending" },
  { id: "INV-2039", customer: "Lumen Health", date: "Nov 05, 2026", amount: 860.0, status: "Paid" },
  { id: "INV-2038", customer: "Orbit Freight", date: "Nov 04, 2026", amount: 2310.75, status: "Failed" },
  { id: "INV-2037", customer: "Kestrel Studio", date: "Nov 03, 2026", amount: 640.0, status: "Refunded" },
  { id: "INV-2036", customer: "Halcyon Bank", date: "Nov 02, 2026", amount: 9875.0, status: "Paid" },
];

const STATUS_VARIANT = { Paid: "success", Pending: "warning", Failed: "destructive", Refunded: "default" } as const;

type DataTableProps = { rows?: Txn[] };

// Transactions table: sortable amount, row selection with bulk bar, status pills, tabular numbers.
function DataTable({ rows = DEFAULT_ROWS, className, ...props }: React.ComponentProps<"div"> & DataTableProps) {
  const [desc, setDesc] = React.useState(true);
  const [selected, setSelected] = React.useState<string[]>([]);
  const sorted = React.useMemo(() => [...rows].sort((a, b) => (desc ? b.amount - a.amount : a.amount - b.amount)), [rows, desc]);
  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  return (
    <div data-slot="data-table" className={cn("w-full overflow-hidden rounded-lg border border-border bg-card", className)} {...props}>
      {selected.length > 0 && (
        <div
          data-slot="data-table-bulk-bar"
          className="flex items-center justify-between border-b border-border bg-fu-sunken px-4 py-2 text-[13px]"
        >
          <span className="text-fu-body">{selected.length} selected</span>
          <button type="button" className="rounded-xs font-medium text-fu-accent-text outline-none focus-visible:outline-2 focus-visible:outline-ring" onClick={() => setSelected([])}>
            Clear
          </button>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-[13px]">
          <thead
            data-slot="data-table-header"
            className="bg-fu-sunken text-[11px] font-medium uppercase tracking-[0.04em] text-muted-foreground"
          >
            <tr>
              <th className="w-10 py-2.5 pl-4" />
              <th className="py-2.5 font-medium">Invoice</th>
              <th className="py-2.5 font-medium">Customer</th>
              <th className="py-2.5 font-medium">Date</th>
              <th className="py-2.5 pr-4 text-right font-medium" aria-sort={desc ? "descending" : "ascending"}>
                <button
                  type="button"
                  className="inline-flex items-center gap-1 rounded-xs uppercase outline-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                  onClick={() => setDesc((d) => !d)}
                >
                  Amount
                  <Icon name="chevron-down" size={12} className={cn("transition-transform motion-reduce:transition-none", !desc && "rotate-180")} />
                </button>
              </th>
              <th className="py-2.5 pr-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody data-slot="data-table-body">
            {sorted.map((r) => {
              const on = selected.includes(r.id);
              return (
                <tr
                  key={r.id}
                  data-slot="data-table-row"
                  data-state={on ? "selected" : undefined}
                  className={cn("border-t border-border transition-colors motion-reduce:transition-none hover:bg-fu-sunken", on && "bg-fu-accent-soft/50")}
                >
                  <td className="py-3 pl-4">
                    <label data-slot="data-table-select" className="inline-flex cursor-pointer items-center text-sm">
                      <Checkbox checked={on} onCheckedChange={() => toggle(r.id)} aria-label={"Select " + r.id} />
                    </label>
                  </td>
                  <td className="py-3 font-fu-mono text-xs text-muted-foreground">{r.id}</td>
                  <td className="py-3 font-medium text-foreground">{r.customer}</td>
                  <td className="py-3 text-muted-foreground">{r.date}</td>
                  <td className="py-3 pr-4 text-right font-medium tabular-nums text-foreground">
                    ${r.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-3 pr-4">
                    <Badge variant={STATUS_VARIANT[r.status]}>{r.status}</Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export { DataTable, type DataTableProps, type Txn };
