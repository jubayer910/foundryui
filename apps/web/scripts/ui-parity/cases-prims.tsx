// prims batch: old (registry/components) vs new shadcn-structured (registry/ui) renders of the same states.
import * as React from "react";
import { IconButton as OldIconButton } from "../../registry/components/icon-button";
import { DeltaChip as OldDeltaChip } from "../../registry/components/delta-chip";
import { SearchField as OldSearchField } from "../../registry/components/search-field";
import { AvatarGroup as OldAvatarGroup } from "../../registry/components/avatar-group";
import { SegmentedControl as OldSegmentedControl } from "../../registry/components/segmented-control";
import { EmptyState as OldEmptyState } from "../../registry/components/empty-state";
import { Button as OldButton } from "../../registry/components/button";
import { IconButton } from "../../registry/ui/icon-button";
import { DeltaChip } from "../../registry/ui/delta-chip";
import { SearchField } from "../../registry/ui/search-field";
import { AvatarGroup } from "../../registry/ui/avatar-group";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { EmptyState } from "../../registry/ui/empty-state";
import { Button } from "../../registry/ui/button";

export type Case = { id: string; old: React.ReactNode; next: React.ReactNode; open?: string; hover?: boolean; wait?: number; clip?: { x: number; y: number; width: number; height: number } };

const team = ["Anna Lee", "Ben Ortiz", "Cara Diaz", "Dev Patel", "Eli Moss", "Faye Kim", "Gus Hart"];
const solo = (n: React.ReactNode) => <div className="p-8"><div className="inline-block bg-card p-4">{n}</div></div>;
const CLIP = { x: 0, y: 0, width: 520, height: 160 };

export const CASES: Case[] = [
  {
    id: "icon-button",
    old: (
      <div className="flex items-center gap-3">
        <OldIconButton icon="bell" label="Notifications" />
        <OldIconButton icon="bell" label="Notifications" indicator />
        <OldIconButton icon="search" label="Search" size="sm" />
        <OldIconButton icon="search" label="Search" size="sm" indicator />
        <OldIconButton icon="plus" label="Add" disabled />
      </div>
    ),
    next: (
      <div className="flex items-center gap-3">
        <IconButton icon="bell" label="Notifications" />
        <IconButton icon="bell" label="Notifications" indicator />
        <IconButton icon="search" label="Search" size="sm" />
        <IconButton icon="search" label="Search" size="sm" indicator />
        <IconButton icon="plus" label="Add" disabled />
      </div>
    ),
  },
  {
    id: "delta-chip",
    old: (
      <div className="flex items-center gap-2">
        <OldDeltaChip value={12.4} />
        <OldDeltaChip value={-3.18} />
        <OldDeltaChip value={0} />
        <OldDeltaChip value={8} suffix=" pts" />
      </div>
    ),
    next: (
      <div className="flex items-center gap-2">
        <DeltaChip value={12.4} />
        <DeltaChip value={-3.18} />
        <DeltaChip value={0} />
        <DeltaChip value={8} suffix=" pts" />
      </div>
    ),
  },
  {
    id: "search-field",
    old: (
      <div className="flex w-[320px] flex-col gap-3">
        <OldSearchField />
        <OldSearchField placeholder="Search customers" shortcut="/" />
        <OldSearchField defaultValue="Acme" shortcut="" />
      </div>
    ),
    next: (
      <div className="flex w-[320px] flex-col gap-3">
        <SearchField />
        <SearchField placeholder="Search customers" shortcut="/" />
        <SearchField defaultValue="Acme" shortcut="" />
      </div>
    ),
  },
  {
    id: "avatar-group",
    old: (
      <div className="flex flex-col items-start gap-3">
        <OldAvatarGroup names={team} />
        <OldAvatarGroup names={team.slice(0, 3)} size={36} />
        <OldAvatarGroup names={team} max={2} size={24} />
      </div>
    ),
    next: (
      <div className="flex flex-col items-start gap-3">
        <AvatarGroup names={team} />
        <AvatarGroup names={team.slice(0, 3)} size={36} />
        <AvatarGroup names={team} max={2} size={24} />
      </div>
    ),
  },
  {
    id: "segmented-control",
    old: (
      <div className="flex flex-col items-start gap-3">
        <OldSegmentedControl options={["Day", "Week", "Month"]} />
        <OldSegmentedControl options={["Day", "Week", "Month"]} defaultValue="Month" />
        <OldSegmentedControl options={["List", "Board"]} defaultValue="Board" className="w-60" />
      </div>
    ),
    next: (
      <div className="flex flex-col items-start gap-3">
        <SegmentedControl options={["Day", "Week", "Month"]} />
        <SegmentedControl options={["Day", "Week", "Month"]} defaultValue="Month" />
        <SegmentedControl options={["List", "Board"]} defaultValue="Board" className="w-60" />
      </div>
    ),
  },
  {
    id: "empty-state",
    old: (
      <div className="flex w-[420px] flex-col gap-4">
        <OldEmptyState title="No invoices yet" description="Create your first invoice and it will show up here." action={<OldButton>New invoice</OldButton>} />
        <OldEmptyState icon="search" title="No results" description="Try a different search term." />
      </div>
    ),
    next: (
      <div className="flex w-[420px] flex-col gap-4">
        <EmptyState title="No invoices yet" description="Create your first invoice and it will show up here." action={<Button>New invoice</Button>} />
        <EmptyState icon="search" title="No results" description="Try a different search term." />
      </div>
    ),
  },
  // The sheet case above sits at a fractional y (its content is 491.25px tall), so the screenshot box rounds
  // differently for old and new. Rendered alone, both start at the same y.
  {
    id: "empty-state-solo",
    old: <div id="t" className="p-8"><div className="inline-block w-[452px] bg-card p-4"><OldEmptyState title="No invoices yet" description="Create your first invoice and it will show up here." action={<OldButton>New invoice</OldButton>} /><div className="h-4" /><OldEmptyState icon="search" title="No results" description="Try a different search term." /></div></div>,
    next: <div id="t" className="p-8"><div className="inline-block w-[452px] bg-card p-4"><EmptyState title="No invoices yet" description="Create your first invoice and it will show up here." action={<Button>New invoice</Button>} /><div className="h-4" /><EmptyState icon="search" title="No results" description="Try a different search term." /></div></div>,
    open: "t", hover: true, wait: 200, clip: { x: 0, y: 0, width: 560, height: 560 },
  },
  // Interaction states, each rendered alone.
  { id: "icon-button-hover", old: solo(<OldIconButton id="t" icon="bell" label="Notifications" />), next: solo(<IconButton id="t" icon="bell" label="Notifications" />), open: "t", hover: true, wait: 300, clip: CLIP },
  { id: "search-field-focus", old: solo(<div className="w-[320px]"><OldSearchField id="t" /></div>), next: solo(<div className="w-[320px]"><SearchField id="t" /></div>), open: "t", wait: 300, clip: CLIP },
];

