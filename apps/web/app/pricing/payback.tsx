"use client";
import { useId, useState } from "react";

const n = (v: number) => Math.round(v).toLocaleString("en-US");

/**
 * "What it pays back": the visitor's own numbers, never a claim. Defaults are a modest guess for one small
 * dashboard (screens × hours saved × hourly rate) and are labelled as estimates.
 */
export function Payback({ price }: { price: number }) {
  const id = useId();
  const [screens, setScreens] = useState(10);
  const [hours, setHours] = useState(5);
  const [rate, setRate] = useState(40);
  const saved = screens * hours;
  const worth = saved * rate;
  const times = price > 0 ? worth / price : 0;
  const field = (key: string, label: string, value: number, set: (v: number) => void, min: number, max: number, step: number, unit: string) => (
    <label htmlFor={id + key} className="flex flex-col gap-1.5">
      <span className="flex items-baseline justify-between gap-2 text-[12.5px] text-ink-2">
        {label}
        <span className="font-medium text-ink tabular-nums">
          {unit === "$" ? "$" + n(value) : n(value) + " " + unit}
        </span>
      </span>
      <input id={id + key} type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} className="w-full accent-[var(--color-ink)]" />
    </label>
  );
  return (
    <div className="card grid gap-6 p-5 md:grid-cols-[1fr_280px]">
      <div className="flex flex-col gap-4">
        {field("s", "Dashboard screens you need", screens, setScreens, 1, 60, 1, "screens")}
        {field("h", "Hours saved per screen (design + code)", hours, setHours, 1, 20, 1, "hours")}
        {field("r", "Your hourly rate, or what you'd pay someone", rate, setRate, 10, 200, 5, "$")}
        <p className="text-[12px] text-mute">Estimates. Move the sliders to your own numbers.</p>
      </div>
      <div className="flex flex-col justify-center rounded-[8px] bg-tile p-4" aria-live="polite">
        <p className="text-[12px] text-mute">Time you get back</p>
        <p className="text-[24px] font-medium tracking-[-0.02em] tabular-nums">{n(saved)} hours</p>
        <p className="mt-3 text-[12px] text-mute">Worth</p>
        <p className="text-[24px] font-medium tracking-[-0.02em] tabular-nums">${n(worth)}</p>
        <p className="mt-3 text-[13px] leading-snug text-ink-2">
          {times >= 1 ? <>That is about <span className="font-medium text-ink">{times >= 10 ? n(times) : times.toFixed(1)}×</span> the ${n(price)} Lifetime price, paid once.</> : <>Less than the ${n(price)} Lifetime price at these numbers.</>}
        </p>
      </div>
    </div>
  );
}
