// Charts batch: old (registry/components) vs new shadcn-structured (registry/ui) renders of the same states.
import * as React from "react";
import { CapsuleBars as OldCapsuleBars } from "../../registry/components/capsule-bars";
import { StackedBlocks as OldStackedBlocks } from "../../registry/components/stacked-blocks";
import { LineHighlight as OldLineHighlight } from "../../registry/components/line-highlight";
import { Donut as OldDonut } from "../../registry/components/donut";
import { PillMeter as OldPillMeter } from "../../registry/components/pill-meter";
import { HatchTrackList as OldHatchTrackList } from "../../registry/components/hatch-track-list";
import { CapsuleBars } from "../../registry/ui/capsule-bars";
import { StackedBlocks } from "../../registry/ui/stacked-blocks";
import { LineHighlight } from "../../registry/ui/line-highlight";
import { Donut } from "../../registry/ui/donut";
import { PillMeter } from "../../registry/ui/pill-meter";
import { HatchTrackList } from "../../registry/ui/hatch-track-list";

export type Case = { id: string; old: React.ReactNode; next: React.ReactNode; open?: string; hover?: boolean; wait?: number; clip?: { x: number; y: number; width: number; height: number } };

// Fixed-width frame so the w-full charts render at the same size in both columns.
// `h` pins the box to whole pixels when the content height is fractional (13px text rows), so both columns start on the same pixel grid.
const Frame = ({ children, w = 600, h }: { children: React.ReactNode; w?: number; h?: number }) => <div style={{ width: w, height: h }}>{children}</div>;

// Hover overlay frame: a 600px card at the page origin with an invisible, pointer-transparent probe the harness hovers.
// The mouse lands on whatever chart element sits under the probe's centre.
// The harness's clipped page.screenshot fires a mouseout, which would clear states held by onMouseLeave
// (line-highlight, donut) before the capture; swallowing mouseout at window capture keeps the hover state frozen.
const HoverFrame = ({ children, at }: { children: React.ReactNode; at: [number, number] }) => {
  React.useEffect(() => {
    const stop = (e: Event) => e.stopImmediatePropagation();
    window.addEventListener("mouseout", stop, true);
    window.addEventListener("pointerout", stop, true);
    return () => {
      window.removeEventListener("mouseout", stop, true);
      window.removeEventListener("pointerout", stop, true);
    };
  }, []);
  return (
    <div className="relative bg-card p-4" style={{ width: 600 }}>
      {children}
      <span id="probe" className="pointer-events-none absolute size-2" style={{ left: at[0] - 4, top: at[1] - 4 }} />
    </div>
  );
};

const blue = "#4d98fe";
const rowsB = [
  { label: "Enterprise", value: 48, meta: "$120k" },
  { label: "Team", value: 32 },
  { label: "Starter", value: 20, meta: "$18k" },
];
const slices = [
  { label: "Desktop", value: 6200, color: "#4d98fe" },
  { label: "Mobile", value: 3100, color: "#fd4b23" },
  { label: "Tablet", value: 700, color: "#f3c83d" },
];
const qData = [12, 18, 15, 22, 19, 27];
const qLabels = ["Q1", "Q2", "Q3", "Q4", "Q5", "Q6"];

export const CASES: Case[] = [
  { id: "capsule-bars", old: <Frame><OldCapsuleBars /></Frame>, next: <Frame><CapsuleBars /></Frame> },
  {
    id: "capsule-bars-custom",
    old: <Frame><OldCapsuleBars data={qData} labels={qLabels} color={blue} title="Signups" unit="" /></Frame>,
    next: <Frame><CapsuleBars data={qData} labels={qLabels} color={blue} title="Signups" unit="" /></Frame>,
  },
  { id: "stacked-blocks", old: <Frame><OldStackedBlocks /></Frame>, next: <Frame><StackedBlocks /></Frame> },
  {
    id: "stacked-blocks-custom",
    old: <Frame><OldStackedBlocks color={blue} nameA="Paid" nameB="Trial" /></Frame>,
    next: <Frame><StackedBlocks color={blue} nameA="Paid" nameB="Trial" /></Frame>,
  },
  { id: "line-highlight", old: <Frame><OldLineHighlight /></Frame>, next: <Frame><LineHighlight /></Frame> },
  {
    id: "line-highlight-custom",
    old: <Frame><OldLineHighlight color={blue} event={12} eventLabel="Campaign start" title="Sessions" /></Frame>,
    next: <Frame><LineHighlight color={blue} event={12} eventLabel="Campaign start" title="Sessions" /></Frame>,
  },
  { id: "donut", old: <Frame><OldDonut /></Frame>, next: <Frame><Donut /></Frame> },
  {
    id: "donut-custom",
    old: <Frame w={480}><OldDonut data={slices} caption="Devices" /></Frame>,
    next: <Frame w={480}><Donut data={slices} caption="Devices" /></Frame>,
  },
  {
    id: "pill-meter",
    old: (
      <Frame w={420}>
        <div className="flex flex-col gap-6">
          <OldPillMeter value={68} />
          <OldPillMeter value={0} label="Empty" />
          <OldPillMeter value={100} label="Full" />
          <OldPillMeter value={7} max={12} pills={12} color={blue} label="Seats used" />
        </div>
      </Frame>
    ),
    next: (
      <Frame w={420}>
        <div className="flex flex-col gap-6">
          <PillMeter value={68} />
          <PillMeter value={0} label="Empty" />
          <PillMeter value={100} label="Full" />
          <PillMeter value={7} max={12} pills={12} color={blue} label="Seats used" />
        </div>
      </Frame>
    ),
  },
  {
    id: "hatch-track-list",
    old: <Frame w={420} h={380}><div className="flex flex-col gap-8"><OldHatchTrackList /><OldHatchTrackList rows={rowsB} color={blue} /></div></Frame>,
    next: <Frame w={420} h={380}><div className="flex flex-col gap-8"><HatchTrackList /><HatchTrackList rows={rowsB} color={blue} /></div></Frame>,
  },
  // Hover states (tooltips / focus changes)
  {
    id: "capsule-bars-hover",
    old: <HoverFrame at={[179, 200]}><OldCapsuleBars /></HoverFrame>,
    next: <HoverFrame at={[179, 200]}><CapsuleBars /></HoverFrame>,
    open: "probe", hover: true, wait: 400, clip: { x: 0, y: 0, width: 600, height: 340 },
  },
  {
    id: "stacked-blocks-hover",
    old: <HoverFrame at={[228, 200]}><OldStackedBlocks /></HoverFrame>,
    next: <HoverFrame at={[228, 200]}><StackedBlocks /></HoverFrame>,
    open: "probe", hover: true, wait: 400, clip: { x: 0, y: 0, width: 600, height: 280 },
  },
  {
    id: "line-highlight-hover",
    // Different probe x for old and new (both round to week 26): a cursor that does not move between the two loads
    // fires no mousemove, and this chart tracks mousemove rather than mouseenter.
    old: <HoverFrame at={[290, 120]}><OldLineHighlight /></HoverFrame>,
    next: <HoverFrame at={[293, 120]}><LineHighlight /></HoverFrame>,
    open: "probe", hover: true, wait: 400, clip: { x: 0, y: 0, width: 600, height: 280 },
  },
  {
    id: "donut-hover",
    old: <HoverFrame at={[60, 147]}><OldDonut /></HoverFrame>,
    next: <HoverFrame at={[60, 147]}><Donut /></HoverFrame>,
    open: "probe", hover: true, wait: 700, clip: { x: 0, y: 0, width: 600, height: 200 },
  },
];
