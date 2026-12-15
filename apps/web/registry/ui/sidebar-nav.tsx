"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Icon, type IconName } from "@/components/ui/icons";

type NavItem = {
  label: string;
  icon: IconName;
  badge?: number;
};

type NavGroup = { group: string; items: NavItem[] };

const DEFAULT_GROUPS: NavGroup[] = [
  {
    group: "Workspace",
    items: [
      { label: "Overview", icon: "home" },
      { label: "Analytics", icon: "chart-capsule" },
      { label: "Invoices", icon: "invoice", badge: 4 },
      { label: "Customers", icon: "user" },
    ],
  },
  {
    group: "Finance",
    items: [
      { label: "Wallet", icon: "wallet" },
      { label: "Cards", icon: "credit-card" },
      { label: "Schedule", icon: "calendar" },
    ],
  },
];

type SidebarNavProps = { groups?: NavGroup[]; brand?: string };

// Sidebar navigation: grouped items, active surface with hairline, count badges.
function SidebarNav({ groups = DEFAULT_GROUPS, brand = "Loopo", className, ...props }: React.ComponentProps<"nav"> & SidebarNavProps) {
  const [active, setActive] = React.useState("Overview");
  return (
    <nav
      data-slot="sidebar-nav"
      aria-label="Main"
      className={cn("flex w-60 flex-col gap-5 rounded-lg border border-border bg-background p-3", className)}
      {...props}
    >
      <div data-slot="sidebar-nav-brand" className="flex items-center gap-2 px-2 pt-1">
        <span className="flex size-7 items-center justify-center rounded-sm text-white shadow-fu-button [background:var(--fu-accent-grad)]">
          <Icon name="layers" size={15} />
        </span>
        <span className="text-[15px] font-medium tracking-[-0.02em] text-foreground">{brand}</span>
      </div>
      {groups.map((g) => (
        <div key={g.group} data-slot="sidebar-nav-group" className="flex flex-col gap-0.5">
          <p data-slot="sidebar-nav-group-label" className="px-2.5 pb-1 text-[11px] font-medium uppercase tracking-[0.05em] text-fu-faint">
            {g.group}
          </p>
          {g.items.map((it) => {
            const on = it.label === active;
            return (
              <button
                key={it.label}
                type="button"
                data-slot="sidebar-nav-item"
                data-active={on || undefined}
                onClick={() => setActive(it.label)}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "flex h-9 items-center gap-2.5 rounded-md border px-2.5 text-[13px] font-medium outline-none transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-ring",
                  on ? "border-input bg-fu-selected text-foreground" : "border-transparent text-muted-foreground hover:bg-accent hover:text-fu-body",
                )}
              >
                <Icon name={it.icon} size={17} />
                <span className="flex-1 text-left">{it.label}</span>
                {it.badge !== undefined && (
                  <span
                    data-slot="sidebar-nav-badge"
                    className="rounded-full bg-card px-1.5 text-[11px] tabular-nums text-muted-foreground ring-1 ring-border"
                  >
                    {it.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

export { SidebarNav, type SidebarNavProps, type NavItem, type NavGroup };
