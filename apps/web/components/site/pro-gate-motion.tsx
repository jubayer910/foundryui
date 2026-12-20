"use client";
import type { CSSProperties, ReactNode } from "react";
import type { GateShot } from "@/lib/gate-shots";
import { ClientLogo } from "./client-logo";

/**
 * The moving left half of the Get Pro popup (owner 2026-12-20: "a video like this, then the offer"). Three versions to
 * pick from, all drawn in code so they stay sharp, cost no download and loop forever:
 *   a  "Build": a tilted task card where an agent builds a screen with Ingot, step by step (dark stage)
 *   b  "Library": a slow 3D wall of real component thumbnails drifting past (light stage)
 *   c  "Code to Figma": code types itself, the component renders, then lands in Figma as layers (dark stage)
 * Every animation stops under prefers-reduced-motion (the last frame stays, fully readable).
 */

const CSS = `
@keyframes pg-step { 0%,4% { opacity:.28; } 10%,100% { opacity:1; } }
@keyframes pg-tick { 0%,6% { transform:scale(0); } 11%,100% { transform:scale(1); } }
@keyframes pg-line { 0%,6% { transform:scaleY(0); } 14%,100% { transform:scaleY(1); } }
@keyframes pg-loop { 0%,92% { opacity:1; } 97%,100% { opacity:0; } }
@keyframes pg-up { from { transform:translateY(0); } to { transform:translateY(-50%); } }
@keyframes pg-down { from { transform:translateY(-50%); } to { transform:translateY(0); } }
@keyframes pg-type { 0%,3% { clip-path:inset(0 100% 0 0); } 14%,100% { clip-path:inset(0 0 0 0); } }
@keyframes pg-render { 0%,40% { opacity:0; transform:translateY(10px) scale(.96); } 50%,100% { opacity:1; transform:none; } }
@keyframes pg-fly { 0%,58% { opacity:0; transform:translate(-30%,30%) scale(.7); } 68%,100% { opacity:1; transform:none; } }
@keyframes pg-toast { 0%,70% { opacity:0; transform:translateY(8px); } 76%,94% { opacity:1; transform:none; } 100% { opacity:0; } }
@keyframes pg-cursor { 0%,52% { transform:translate(0,0); } 60%,100% { transform:translate(118px,-64px); } }
.pg-anim * { animation-play-state: running; }
@media (prefers-reduced-motion: reduce) { .pg-anim, .pg-anim * { animation: none !important; clip-path: none !important; opacity: 1 !important; } }
`;

export function GateStyles() {
  return <style dangerouslySetInnerHTML={{ __html: CSS }} />;
}

const D = 9; // seconds per loop of a and c

/* ---------- a: an agent builds a screen with Ingot ---------- */
const STEPS: { t: string; icon: ReactNode }[] = [
  { t: "Find a KPI card in Ingot", icon: <Glyph d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-3.5-3.5" /> },
  { t: "Copy the React code", icon: <Glyph d="m8 7-5 5 5 5m8-10 5 5-5 5" /> },
  { t: "Ask Claude for the billing page", icon: <ClientLogo id="claude" size={14} /> },
  { t: "Paste it into Figma as layers", icon: <Glyph d="M9 3h3v6H9a3 3 0 0 1 0-6Zm3 0h3a3 3 0 0 1 0 6h-3V3Zm-3 6h3v6H9a3 3 0 0 1 0-6Zm3 3a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm-3 3h3v3a3 3 0 1 1-3-3Z" /> },
  { t: "audit_ui: every token checks out", icon: <Glyph d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Zm-3 9 2 2 4-4" /> },
];

function Glyph({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function MotionBuild({ name }: { name?: string }) {
  return (
    <div className="pg-anim relative grid h-full place-items-center overflow-hidden bg-[#141414] [perspective:1100px]">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_50%_at_30%_20%,rgb(255_255_255/0.07),transparent_70%)]" />
      <div className="w-[86%] rounded-[18px] border border-white/10 bg-[#1e1e1e] p-5 text-white shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] [transform:rotateX(14deg)_rotateY(-16deg)_rotateZ(3deg)]" style={{ animation: `pg-loop ${D}s linear infinite` }}>
        <p className="text-[15px] font-semibold tracking-[-0.01em]">Ship the billing page</p>
        <p className="mt-0.5 text-[12px] text-white/45">{name ? `Starting from “${name}”` : "Built with Ingot UI"}</p>
        <ol className="relative mt-4 flex flex-col gap-3.5">
          {STEPS.map((s, i) => {
            const delay = `${(i * D) / 6.2}s`;
            const at = { animationDuration: `${D}s`, animationDelay: delay, animationIterationCount: "infinite", animationFillMode: "both" } as CSSProperties;
            return (
              <li key={s.t} className="relative flex items-center gap-3" style={{ ...at, animationName: "pg-step" }}>
                {i < STEPS.length - 1 && <span aria-hidden="true" className="absolute left-[10px] top-[22px] h-[18px] w-px origin-top bg-[#6aa6ff]" style={{ ...at, animationName: "pg-line" }} />}
                <span className="relative grid size-[21px] shrink-0 place-items-center rounded-full border border-white/20">
                  <span className="absolute inset-[-1px] grid place-items-center rounded-full bg-[#3b82f6] text-white" style={{ ...at, animationName: "pg-tick" }}>
                    <Glyph d="m6 12 4 4 8-8" />
                  </span>
                </span>
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white/[0.07] text-white/80">{s.icon}</span>
                <span className="truncate text-[14px] text-white/90">{s.t}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

/* ---------- b: the library drifting past ----------
 * Owner 2026-12-20: no strokes anywhere, every widget sits on the same white card with the same padding, and no card
 * is cut at the sides: two columns inside the stage, a gentle tilt, only the top and bottom fade out. */
function Column({ shots, dir, dur }: { shots: GateShot[]; dir: "up" | "down"; dur: number }) {
  const list = [...shots, ...shots];
  return (
    <div className="flex flex-col gap-4" style={{ animation: `pg-${dir} ${dur}s linear infinite` }}>
      {list.map((s, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={i} src={s.src} alt="" width={s.w} height={s.h} loading="eager" decoding="async" className="block w-full rounded-[16px] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04),0_16px_36px_-18px_rgb(0_0_0/0.24)]" />
      ))}
    </div>
  );
}

export function MotionLibrary({ shots }: { shots: GateShot[] }) {
  // three columns on a diagonal (owner 2026-12-20: "kona kuni vabe", not upright), alternating directions
  const cols = [0, 1, 2].map((c) => shots.filter((_, i) => i % 3 === c));
  return (
    <div className="pg-anim relative h-full overflow-hidden bg-[#f1f1f2]">
      <div aria-hidden="true" className="absolute -inset-x-[22%] -inset-y-[45%] grid grid-cols-3 gap-4 [transform:rotate(-16deg)]">
        <Column shots={cols[0]} dir="up" dur={64} />
        <Column shots={cols[1]} dir="down" dur={72} />
        <Column shots={cols[2]} dir="up" dur={58} />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#f1f1f2_0%,transparent_14%,transparent_86%,#f1f1f2_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(241_241_242/0.7)_0%,transparent_10%,transparent_90%,rgb(241_241_242/0.7)_100%)]" />
    </div>
  );
}

/* ---------- c: code → rendered → Figma ---------- */
const pascal = (n: string) => n.split(",")[0].replace(/[^a-z0-9 ]/gi, " ").trim().split(/\s+/).map((w) => w[0].toUpperCase() + w.slice(1)).join("") || "Card";
const code = (c: string) => [
  ["#c792ea", "import", "#e6e6e6", ` { ${c} } `, "#c792ea", "from", "#a5d6a7", ' "@/ingot"'],
  ["#e6e6e6", "", "", "", "", "", "", ""],
  ["#c792ea", "export", "#82aaff", " default function", "#e6e6e6", " Page() {", "", ""],
  ["#e6e6e6", "  return ", "#f78c6c", `<${c}`, "#ffcb6b", "", "#e6e6e6", " />"],
  ["#e6e6e6", "}", "", "", "", "", "", ""],
];

export function MotionCode({ shot }: { shot?: GateShot }) {
  return (
    <div className="pg-anim relative h-full overflow-hidden bg-[#141414] p-6">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(50%_40%_at_80%_90%,rgb(162_89_255/0.16),transparent_70%)]" />
      {/* editor */}
      <div className="relative rounded-[14px] border border-white/10 bg-[#1c1c1c] shadow-[0_24px_60px_-30px_rgb(0_0_0/0.9)]">
        <div className="flex items-center gap-2 border-b border-white/[0.07] px-3.5 py-2 text-[11px] text-white/45">
          <span className="font-mono">page.tsx</span>
        </div>
        <pre className="overflow-hidden px-3.5 py-3 font-mono text-[11.5px] leading-[1.75]">
          {code(pascal(shot?.name ?? "Card")).map((l, i) => (
            <span key={i} className="block" style={{ animation: `pg-type ${D}s steps(18) infinite both`, animationDelay: `${i * 0.28}s` }}>
              {[0, 2, 4, 6].map((k) => (l[k + 1] ? <span key={k} style={{ color: l[k] }}>{l[k + 1]}</span> : null))}
              {"​"}
            </span>
          ))}
        </pre>
      </div>
      {/* rendered component */}
      {shot && (
        <div className="relative mx-auto mt-5 w-[78%]" style={{ animation: `pg-render ${D}s ease-out infinite both` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shot.src} alt="" width={shot.w} height={shot.h} className="w-full rounded-[12px] bg-white shadow-[0_20px_50px_-24px_rgb(0_0_0/0.9)]" />
          <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true" className="absolute left-[38%] top-[45%] drop-shadow" style={{ animation: `pg-cursor ${D}s cubic-bezier(.3,.7,.2,1) infinite both` }}>
            <path d="M5 3l14 7-6 2-2 6L5 3Z" fill="#fff" stroke="#111" strokeWidth={1.2} strokeLinejoin="round" />
          </svg>
        </div>
      )}
      {/* lands in Figma */}
      <div className="absolute bottom-6 right-6 flex items-center gap-2 rounded-[12px] border border-white/10 bg-[#232323] px-3 py-2 text-[12px] text-white shadow-[0_16px_40px_-16px_rgb(0_0_0/0.9)]" style={{ animation: `pg-toast ${D}s ease-out infinite both` }}>
        <span className="grid size-6 place-items-center rounded-[7px] bg-white/[0.08]">
          <svg viewBox="0 0 24 24" width={14} height={14} aria-hidden="true">
            <path d="M9 3h3v6H9a3 3 0 0 1 0-6Z" fill="#f24e1e" />
            <path d="M12 3h3a3 3 0 0 1 0 6h-3V3Z" fill="#ff7262" />
            <path d="M9 9h3v6H9a3 3 0 0 1 0-6Z" fill="#a259ff" />
            <path d="M12 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z" fill="#1abcfe" />
            <path d="M9 15h3v3a3 3 0 1 1-3-3Z" fill="#0acf83" />
          </svg>
        </span>
        <span>
          <span className="block font-medium">Pasted in Figma</span>
          <span className="block text-white/50">Editable layers, variables bound</span>
        </span>
      </div>
    </div>
  );
}
