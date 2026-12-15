// Old (registry/components) vs new shadcn-structured (registry/ui) renders: kpi-card, ranked-list, data-table, sidebar-nav.
import * as React from "react";
import { KpiCard as OldKpiCard } from "../../registry/components/kpi-card";
import { RankedList as OldRankedList } from "../../registry/components/ranked-list";
import { DataTable as OldDataTable } from "../../registry/components/data-table";
import { SidebarNav as OldSidebarNav } from "../../registry/components/sidebar-nav";
import { KpiCard } from "../../registry/ui/kpi-card";
import { RankedList } from "../../registry/ui/ranked-list";
import { DataTable } from "../../registry/ui/data-table";
import { SidebarNav } from "../../registry/ui/sidebar-nav";

export type Case = { id: string; old: React.ReactNode; next: React.ReactNode; open?: string; hover?: boolean; wait?: number; clip?: { x: number; y: number; width: number; height: number } };

const rows = [
  { label: "Pro plan", value: 920 },
  { label: "Team plan", value: 610, code: "TM" },
  { label: "Starter", value: 240 },
];
const txns = [
  { id: "INV-1", customer: "Zed Co", date: "Dec 01, 2026", amount: 12.5, status: "Refunded" as const },
  { id: "INV-2", customer: "Yarrow", date: "Dec 02, 2026", amount: 99, status: "Failed" as const },
];
const groups = [{ group: "Main", items: [{ label: "Overview", icon: "home" as const, badge: 12 }, { label: "Mail", icon: "mail" as const }] }];

// Markers over a control, so the harness can target a control that takes no id.
// Hover: a pointer-events-none marker, the hover lands on the control below.
// Click: the marker forwards the click to the element under its centre.
const Marker = ({ id, style }: { id: string; style: React.CSSProperties }) => <div id={id} className="pointer-events-none absolute" style={style} />;
const ClickMarker = ({ id, style }: { id: string; style: React.CSSProperties }) => (
  <div
    id={id}
    className="absolute"
    style={style}
    onClick={(e) => {
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      el.style.pointerEvents = "none";
      const target = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) as HTMLElement | null;
      el.style.display = "none";
      target?.click();
    }}
  />
);
const dtMarker = { left: 0, top: 38, width: 40, height: 48 };
const navMarker = { left: 20, top: 128, width: 200, height: 26 };

export const CASES: Case[] = [
  {
    id: "kpi-card",
    old: (
      <div className="flex gap-4">
        <OldKpiCard label="Revenue" value="$48,210" delta={12.4} />
        <OldKpiCard label="Churn" value="2.1%" delta={-3.2} icon="user" caption="vs last week" />
        <OldKpiCard label="Orders" value="1,284" delta={0} series={[3, 5, 4, 8, 6, 9, 12]} color="#3b5bff" icon="wallet" />
      </div>
    ),
    next: (
      <div className="flex gap-4">
        <KpiCard label="Revenue" value="$48,210" delta={12.4} />
        <KpiCard label="Churn" value="2.1%" delta={-3.2} icon="user" caption="vs last week" />
        <KpiCard label="Orders" value="1,284" delta={0} series={[3, 5, 4, 8, 6, 9, 12]} color="#3b5bff" icon="wallet" />
      </div>
    ),
  },
  {
    id: "ranked-list",
    old: (
      <div className="flex h-[221px] w-[640px] gap-6">
        <OldRankedList />
        <OldRankedList rows={rows} color="#3b5bff" title="Plans" />
      </div>
    ),
    next: (
      <div className="flex h-[221px] w-[640px] gap-6">
        <RankedList />
        <RankedList rows={rows} color="#3b5bff" title="Plans" />
      </div>
    ),
  },
  {
    id: "data-table",
    old: (
      <div className="flex w-[720px] flex-col gap-4">
        <OldDataTable />
        <OldDataTable rows={txns} />
      </div>
    ),
    next: (
      <div className="flex w-[720px] flex-col gap-4">
        <DataTable />
        <DataTable rows={txns} />
      </div>
    ),
  },
  {
    id: "sidebar-nav",
    old: (
      <div className="flex items-start gap-4">
        <OldSidebarNav />
        <OldSidebarNav groups={groups} brand="Acme" />
      </div>
    ),
    next: (
      <div className="flex items-start gap-4">
        <SidebarNav />
        <SidebarNav groups={groups} brand="Acme" />
      </div>
    ),
  },
  {
    id: "data-table-selected",
    open: "dt-sel",
    wait: 400,
    clip: { x: 0, y: 0, width: 760, height: 480 },
    old: (
      <div className="relative w-[720px] bg-card">
        <OldDataTable />
        <ClickMarker id="dt-sel" style={dtMarker} />
      </div>
    ),
    next: (
      <div className="relative w-[720px] bg-card">
        <DataTable />
        <ClickMarker id="dt-sel" style={dtMarker} />
      </div>
    ),
  },
  {
    id: "sidebar-nav-hover",
    open: "nav-hover",
    hover: true,
    wait: 400,
    clip: { x: 0, y: 0, width: 280, height: 440 },
    old: (
      <div className="relative w-fit">
        <OldSidebarNav />
        <Marker id="nav-hover" style={navMarker} />
      </div>
    ),
    next: (
      <div className="relative w-fit">
        <SidebarNav />
        <Marker id="nav-hover" style={navMarker} />
      </div>
    ),
  },
  {
    id: "sidebar-nav-active",
    open: "nav-click",
    wait: 400,
    clip: { x: 0, y: 0, width: 280, height: 440 },
    old: (
      <div className="relative w-fit">
        <OldSidebarNav />
        <ClickMarker id="nav-click" style={navMarker} />
      </div>
    ),
    next: (
      <div className="relative w-fit">
        <SidebarNav />
        <ClickMarker id="nav-click" style={navMarker} />
      </div>
    ),
  },
];
