"use client";
import { useActionState, useState } from "react";
import { saveAnnouncement, type AnnouncementState } from "@/app/admin/(panel)/announcement/actions";
import { BarView, type BarTone, type SiteDeal } from "@/components/site/announcement-bar";
import { input, saveBar } from "@/components/admin/ui";
import { CIco } from "./icons";

type More = { text: string; href: string; off?: boolean };
type Props = {
  initial: { enabled: boolean; text: string; href: string; more?: More[]; tone?: BarTone; icon?: boolean; bold?: boolean; tail?: string; countdown?: { on: boolean; endsAt: string } };
  /** the deal as the site sees it now (for the preview's spots and countdown), or null when it isn't on sale */
  deal: SiteDeal | null;
  prices: { price: number; after: number };
};

/** datetime-local value in the browser's zone ↔ UTC ISO */
const toLocal = (iso: string) => {
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return "";
  const d = new Date(t);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
};
const fromLocal = (v: string) => (v && Number.isFinite(new Date(v).getTime()) ? new Date(v).toISOString() : "");
const later = (h: number) => {
  const d = new Date(Date.now() + h * 3600000);
  d.setSeconds(0, 0);
  return d.toISOString();
};
const TONES: [BarTone, string, string][] = [
  ["ink", "Black", "bg-ink"],
  ["brand", "Midnight", "bg-[#1b1d4a]"],
  ["plum", "Plum", "bg-[#2a1220]"],
  ["navy", "Navy", "bg-[#1f2a8a]"],
  ["indigo", "Indigo bright", "bg-[#4b55e6]"],
  ["violet", "Violet", "bg-[#8a5cf0]"],
  ["coral", "Coral", "bg-[#f2705a]"],
  ["paper", "Paper", "bg-[#f6f3ee]"],
];

/**
 * Admin → Announcement: the bar above every page. The main message can carry the deal's price, the price after the
 * deal, a live countdown and the spots left as placeholders; **words** turn bold. Extra messages rotate every 5
 * seconds and each has its own show/hide switch, so one can be parked without deleting it.
 */
export function AnnouncementForm({ initial, deal, prices }: Props) {
  const [state, action, pending] = useActionState<AnnouncementState, FormData>(saveAnnouncement, {});
  const [enabled, setEnabled] = useState(initial.enabled);
  const [text, setText] = useState(initial.text);
  const [href, setHref] = useState(initial.href);
  const [tone, setTone] = useState<BarTone>(initial.tone ?? "ink");
  const [icon, setIcon] = useState(!!initial.icon);
  const [more, setMore] = useState<More[]>(initial.more ?? []);
  const [bold, setBold] = useState(initial.bold ?? false);
  const [tail, setTail] = useState(initial.tail ?? "");
  const [cdOn, setCdOn] = useState(!!initial.countdown?.on);
  const [cdEnd, setCdEnd] = useState(initial.countdown?.endsAt ?? "");
  const err = (f: string) => (state.err && state.field === f ? state.err : null);
  const ring = (f: string) => (err(f) ? " !shadow-[inset_0_0_0_1px_#c0392b]" : "");

  const cdLive = cdOn && !!cdEnd && Date.parse(cdEnd) > Date.now();
  const bar = (w?: string) => (
    <div className={w}>
      <BarView preview text={text} href={href || null} deal={deal} tone={tone} icon={icon} prices={prices} bold={bold} tail={tail} countdown={cdLive ? cdEnd : null} />
    </div>
  );
  const setM = (i: number, v: Partial<More>) => setMore(more.map((m, j) => (j === i ? { ...m, ...v } : m)));
  const moveM = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= more.length) return;
    const n = [...more];
    [n[i], n[j]] = [n[j], n[i]];
    setMore(n);
  };
  const shownMore = more.filter((m) => m.text && !m.off);

  return (
    <form action={action} className="mt-5 flex flex-col gap-5">
      <input type="hidden" name="more" value={JSON.stringify(more)} />
      <input type="hidden" name="tone" value={tone} />
      <input type="hidden" name="cd_endsAt" value={cdEnd} />

      <section className="card overflow-hidden" aria-label="Preview">
        <p className="flex items-center gap-2 border-b border-hair px-4 py-2 text-[12px] text-mute">
          <CIco name="eye" size={15} />
          Preview, desktop and phone width
        </p>
        <div className="flex flex-col gap-3 bg-tile p-4">
          {enabled && text ? (
            <>
              {bar()}
              {bar("w-[375px] max-w-full")}
              {shownMore.length > 0 && <p className="text-[12px] text-mute">Then, every 5 seconds: {shownMore.map((m) => `“${m.text}”`).join(", ")}</p>}
            </>
          ) : (
            <p className="flex h-12 items-center justify-center rounded-[8px] bg-white text-[13px] text-mute shadow-[0_0_0_1px_var(--color-hair)]">The bar is off. Pages show no announcement.</p>
          )}
        </div>
        <p className="border-t border-hair px-4 py-2 text-[12px] text-faint">
          The countdown stops at zero and then hides by itself. Visitors can close the bar; it comes back when the text changes.
        </p>
      </section>

      <section className="card flex flex-col gap-4 p-4" aria-label="Main message">
        <label className="flex cursor-pointer items-center gap-2 text-[13px]">
          <input type="checkbox" name="enabled" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} className="size-4 accent-[#0b0b0b]" />
          Show the bar on every page of the site
        </label>

        <p className="text-[12px] text-mute">The bar reads left to right: <b className="text-ink-2">1</b> first part, <b className="text-ink-2">2</b> countdown, <b className="text-ink-2">3</b> text after, then an arrow when it links somewhere. Write each part exactly as you want it.</p>

        <label className="flex flex-col gap-1">
          <span className="flex text-[12px] text-mute">
            1. First part
            <span className={"ml-auto tabular-nums " + (text.length > 160 ? "text-[#9b1c1c]" : "text-faint")}>{text.length} / 160</span>
          </span>
          <input name="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Ingot UI Lifetime goes up to $149 in" className={input + ring("text")} />
          {err("text") && <span className="text-[12px] text-[#9b1c1c]">{err("text")}</span>}
          <label className="mt-1 flex cursor-pointer items-center gap-2 text-[13px]">
            <input type="checkbox" name="bold" checked={bold} onChange={(e) => setBold(e.target.checked)} className="size-4 accent-[#0b0b0b]" />
            Bold
          </label>
        </label>

        <div className="flex flex-col gap-1">
          <label className="flex cursor-pointer items-center gap-2 text-[13px]">
            <input type="checkbox" name="cd_on" checked={cdOn} onChange={(e) => setCdOn(e.target.checked)} className="size-4 accent-[#0b0b0b]" />
            2. Countdown
          </label>
          {cdOn && (
            <div className="mt-1 flex flex-col gap-1.5 pl-6">
              <span className="text-[12px] text-mute">Ends at (your time)</span>
              <input type="datetime-local" value={toLocal(cdEnd)} onChange={(e) => setCdEnd(fromLocal(e.target.value))} className={input + " sm:max-w-[260px]" + ring("cd")} />
              <span className="flex flex-wrap gap-1.5">
                {[["+24 h", 24], ["+3 days", 72], ["+7 days", 168]].map(([l, h]) => (
                  <button key={l} type="button" onClick={() => setCdEnd(later(h as number))} className="btn-line !h-7 !px-2.5 !text-[12px]">
                    {l}
                  </button>
                ))}
              </span>
              <span className={"text-[12px] " + (err("cd") ? "text-[#9b1c1c]" : "text-faint")}>
                {err("cd") ?? (cdEnd ? (Date.parse(cdEnd) > Date.now() ? `Shows as “1d 04h 31m 35s” until ${new Date(cdEnd).toLocaleString()}, then hides.` : "That time has passed, so the countdown is hidden. Pick a new time.") : "Pick when it ends.")}
              </span>
            </div>
          )}
        </div>

        <label className="flex flex-col gap-1">
          <span className="text-[12px] text-mute">3. Text after (optional)</span>
          <input name="tail" value={tail} onChange={(e) => setTail(e.target.value)} maxLength={160} placeholder="– get everything for $99 now" className={input} />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-[12px] text-mute">Link</span>
          <input name="href" value={href} onChange={(e) => setHref(e.target.value)} placeholder="/pricing" className={input + " font-fu-mono text-[12px]" + ring("href")} spellCheck={false} />
          <span className="text-[12px] text-faint">{err("href") ? <span className="text-[#9b1c1c]">{err("href")}</span> : "Empty: plain text. A page on the site (/pricing) or a full https:// address."}</span>
        </label>

        <div className="flex flex-wrap items-center gap-4">
          <span className="text-[12px] text-mute">Colour</span>
          <span className="flex flex-wrap gap-1.5">
            {TONES.map(([id, label, sw]) => (
              <button key={id} type="button" onClick={() => setTone(id)} aria-pressed={tone === id} className={"flex h-8 items-center gap-2 rounded-full px-3 text-[12.5px] " + (tone === id ? "bg-ink text-white" : "bg-tile text-ink-2 hover:bg-chip")}>
                <span className={"size-3.5 rounded-full ring-1 ring-black/15 " + sw} />
                {label}
              </button>
            ))}
          </span>
          <label className="flex cursor-pointer items-center gap-2 text-[13px]">
            <input type="checkbox" name="icon" checked={icon} onChange={(e) => setIcon(e.target.checked)} className="size-4 accent-[#0b0b0b]" />
            Lightning icon
          </label>
        </div>
      </section>

      <section className="card flex flex-col gap-3 p-4" aria-label="More messages">
        <div className="flex items-center gap-2">
          <p className="text-[13px] font-medium">More messages</p>
          <span className="text-[12px] text-faint">Shown in turn after the main one, every 5 seconds. Hide one to keep it for later.</span>
        </div>
        {more.length === 0 && <p className="text-[12.5px] text-mute">None. The bar shows only the main message.</p>}
        {more.map((m, i) => (
          <div key={i} className={"flex flex-wrap items-center gap-2 rounded-[8px] bg-tile p-2.5 " + (m.off ? "opacity-60" : "")}>
            <input value={m.text} onChange={(e) => setM(i, { text: e.target.value })} maxLength={160} placeholder="Message" className={input + " min-w-[220px] flex-1"} />
            <input value={m.href} onChange={(e) => setM(i, { href: e.target.value })} placeholder="/link (optional)" className={input + " w-[180px] font-fu-mono text-[12px]"} spellCheck={false} />
            <button type="button" onClick={() => setM(i, { off: !m.off })} aria-pressed={!m.off} className={"h-8 rounded-full px-3 text-[12px] " + (m.off ? "bg-white text-mute" : "bg-ink text-white")}>
              {m.off ? "Hidden" : "Shown"}
            </button>
            <button type="button" onClick={() => moveM(i, -1)} disabled={!i} aria-label="Move up" className="btn-line !h-8 !px-2 disabled:opacity-30">↑</button>
            <button type="button" onClick={() => moveM(i, 1)} disabled={i === more.length - 1} aria-label="Move down" className="btn-line !h-8 !px-2 disabled:opacity-30">↓</button>
            <button type="button" onClick={() => setMore(more.filter((_, j) => j !== i))} className="text-[12px] text-[#9b1c1c] hover:underline">
              Delete
            </button>
          </div>
        ))}
        {more.length < 8 && (
          <button type="button" onClick={() => setMore([...more, { text: "", href: "" }])} className="btn-line self-start">
            Add a message
          </button>
        )}

        <div className={"flex flex-wrap items-center gap-3 border-t border-hair pt-3 " + saveBar}>
          <p role="status" aria-live="polite" className={"mr-auto flex items-center gap-1.5 text-[13px] " + (state.err ? "text-[#9b1c1c]" : "text-mute")}>
            {state.ok && (
              <>
                <CIco name="circle-check" size={15} className="text-ink" />
                {state.ok}
              </>
            )}
            {state.err && !state.field && state.err}
          </p>
          <button disabled={pending} className="btn-ink">
            <CIco name="device-floppy" size={15} />
            {pending ? "Saving" : "Save bar"}
          </button>
        </div>
      </section>
    </form>
  );
}
