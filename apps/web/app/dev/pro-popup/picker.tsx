"use client";
import { PRO_GATE_EVENT } from "@/lib/pro-gate";

const V = [
  ["a", "Option A", "Agent builds a screen, step by step · centred offer with three pillars"],
  ["b", "Option B", "Real components drifting past in 3D · checklist offer"],
  ["c", "Option C", "Code types, renders, lands in Figma · short offer, price first"],
] as const;

export function PopupPicker() {
  return (
    <ul className="mt-6 flex flex-col gap-2">
      {V.map(([v, h, b]) => (
        <li key={v}>
          <button type="button" onClick={() => window.dispatchEvent(new CustomEvent(PRO_GATE_EVENT, { detail: { name: "Credit card widget", variant: v } }))} className="flex w-full items-center justify-between gap-4 rounded-[12px] bg-tile px-4 py-3 text-left transition-colors hover:bg-chip">
            <span>
              <span className="block text-[14px] font-medium">{h}</span>
              <span className="block text-[13px] text-mute">{b}</span>
            </span>
            <span className="text-[13px] text-mute">Open</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
