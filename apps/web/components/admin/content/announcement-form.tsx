"use client";
import { useActionState, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { saveAnnouncement, saveDeal, saveOfferBox, type AnnouncementState, type DealState, type OfferBoxState } from "@/app/admin/(panel)/announcement/actions";
import { BarView, type BarTimer, type BarTone, type SiteDeal } from "@/components/site/announcement-bar";
import { input, saveBar, textarea } from "@/components/admin/ui";
import { CIco } from "./icons";

type More = { text: string; href: string; off?: boolean };
type TimerMode = "off" | "date" | "deal";
type Show = "offer" | "always" | "off";
type TimerStyle = BarTimer["style"];
type Audience = "smart" | "notPaid" | "signedOut";
type Initial = {
  enabled: boolean;
  text: string;
  href: string;
  more?: More[];
  tone?: BarTone;
  icon?: boolean;
  bold?: boolean;
  tail?: string;
  countdown?: { on: boolean; endsAt: string };
  show?: Show;
  showFrom?: string;
  showUntil?: string;
  audience?: Audience;
  timer?: { mode: TimerMode; style: TimerStyle; label: string; lastDays: number };
  phoneText?: string;
  dismissible?: boolean;
  sticky?: boolean;
  hideOn?: string[];
};
type Props = {
  initial: Initial;
  /** the deal as the site sees it now (for {deal}, {date}, {spots} and the deal countdown), or null when it isn't on sale */
  deal: SiteDeal | null;
  /** the deal's settings even when it isn't on sale, so the form can say why "deal end" shows nothing */
  dealEnd: string | null;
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
const nice = (iso: string) => new Date(iso).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
const DAY = 86_400_000;
/** false on the server and during hydration: times and dates show in the owner's own zone, which the server doesn't know */
const noop = () => () => {};
const useMounted = () => useSyncExternalStore(noop, () => true, () => false);

const TONES: [BarTone, string, string][] = [
  ["ink", "Black", "bg-[#161617]"],
  ["brand", "Midnight", "bg-[#1b1d4a]"],
  ["plum", "Plum", "bg-[#2a1220]"],
  ["navy", "Navy", "bg-[#1f2a8a]"],
  ["indigo", "Indigo", "bg-[#4b55e6]"],
  ["violet", "Violet", "bg-[#8a5cf0]"],
  ["coral", "Coral", "bg-[#f2705a]"],
  ["paper", "Paper", "bg-[#f6f3ee]"],
];

/** Words the bar fills in by itself. Clicking one adds it where the cursor is in the last text box used. */
const TOKENS: [string, string][] = [
  ["{price}", "Lifetime price now"],
  ["{after}", "price after the deal"],
  ["{deal}", "the deal's name"],
  ["{date}", "deal end day, e.g. Dec 31"],
  ["{timer}", "the countdown, right here"],
  ["{spots}", "deal spots left"],
  ["**bold**", "bold words"],
];

/** Ready-made starts. They only fill the form; nothing is saved until Save. */
const PRESETS: { name: string; hint: string; v: Partial<Initial> & { timer: NonNullable<Initial["timer"]> } }[] = [
  {
    name: "Deal with end date",
    hint: "Calm. No clock.",
    v: { text: "{deal}: Lifetime {price}, then {after} after {date}", phoneText: "Lifetime {price} until {date}", tail: "Get Lifetime", href: "/pricing", bold: false, timer: { mode: "off", style: "chips", label: "Ends in", lastDays: 0 } },
  },
  {
    name: "Deal, clock in the last days",
    hint: "Date first, countdown for the last 3 days.",
    v: { text: "{deal}: Lifetime {price}, then {after} after {date}", phoneText: "Lifetime {price}, then {after}", tail: "Get Lifetime", href: "/pricing", bold: false, timer: { mode: "deal", style: "chipsCalm", label: "Ends in", lastDays: 3 } },
  },
  {
    name: "Deal with live countdown",
    hint: "Countdown the whole time.",
    v: { text: "{deal}: Lifetime {price}, then {after}", phoneText: "Lifetime {price}", tail: "Get Lifetime", href: "/pricing", bold: false, timer: { mode: "deal", style: "chips", label: "Ends in", lastDays: 0 } },
  },
  {
    name: "News",
    hint: "No price, no clock.",
    v: { text: "New: ", phoneText: "", tail: "See what's new", href: "/", bold: false, timer: { mode: "off", style: "chips", label: "Ends in", lastDays: 0 } },
  },
];

/** A row of choices that look like one control. */
function Seg<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: [T, string][]; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex w-fit max-w-full flex-wrap gap-1 self-start rounded-[8px] bg-tile p-1">
      {options.map(([v, l]) => (
        <button key={v} type="button" role="radio" aria-checked={value === v} onClick={() => onChange(v)} className={"h-7 rounded-[6px] px-3 text-[12.5px] transition-colors " + (value === v ? "bg-white font-medium text-ink shadow-[0_0_0_1px_var(--color-hair-2),0_1px_2px_rgb(0_0_0/0.06)]" : "text-mute hover:text-ink")}>
          {l}
        </button>
      ))}
    </div>
  );
}

/** An on/off switch with its words. */
function Toggle({ on, onChange, children, hint, name }: { on: boolean; onChange: (v: boolean) => void; children: ReactNode; hint?: ReactNode; name?: string }) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      {name && <input type="hidden" name={name} value={on ? "on" : ""} />}
      <button type="button" role="switch" aria-checked={on} onClick={() => onChange(!on)} className={"relative mt-px h-[18px] w-8 shrink-0 rounded-full transition-colors " + (on ? "bg-ink" : "bg-hair-2")}>
        <span className={"absolute top-[2px] size-[14px] rounded-full bg-white shadow-sm transition-[left] " + (on ? "left-[16px]" : "left-[2px]")} />
      </button>
      <span className="flex flex-col gap-0.5">
        <span className="text-[13px] leading-[18px]">{children}</span>
        {hint && <span className="text-[12px] text-faint">{hint}</span>}
      </span>
    </label>
  );
}

/** One numbered step of the form. */
function Step({ n, title, sub, children, aside }: { n: number; title: string; sub?: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <section className="card flex flex-col gap-4 p-4 md:p-5" aria-label={title}>
      <header className="flex items-start gap-3">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-tile text-[12px] font-medium tabular-nums text-ink-2">{n}</span>
        <span className="flex min-w-0 flex-col">
          <span className="text-[14px] font-medium leading-6">{title}</span>
          {sub && <span className="text-[12.5px] text-mute">{sub}</span>}
        </span>
        {aside && <span className="ml-auto shrink-0">{aside}</span>}
      </header>
      <div className="flex flex-col gap-4 md:pl-9">{children}</div>
    </section>
  );
}

/**
 * Admin → Top bar & offers. The bar above every page, in five plain steps: when it shows, what it says, the countdown,
 * who sees it, and how it looks. A live preview at the top follows every change. Below it: the Lifetime offer box on
 * free component pages. All prices come from Pricing & deal; this page only decides how they are shown.
 */
export function AnnouncementForm({ initial, deal, dealEnd, prices }: Props) {
  const [state, action, pending] = useActionState<AnnouncementState, FormData>(saveAnnouncement, {});
  // older saves had their own on/off and dates; they open as "with the offer" (or off), and Save makes it so
  const [show, setShow] = useState<Show>(initial.show ?? (initial.enabled ? "offer" : "off"));
  const enabled = show !== "off";
  const [text, setText] = useState(initial.text);
  const [phoneText, setPhoneText] = useState(initial.phoneText ?? "");
  const [tail, setTail] = useState(initial.tail ?? "");
  const [href, setHref] = useState(initial.href);
  const [bold, setBold] = useState(initial.bold ?? false);
  const t0 = initial.timer ?? { mode: initial.countdown?.on ? "date" : "off", style: "chips", label: "Ends in", lastDays: 0 };
  const [mode, setMode] = useState<TimerMode>(t0.mode === "date" ? "deal" : t0.mode);
  const [style, setStyle] = useState<TimerStyle>(t0.style);
  const [label, setLabel] = useState(t0.label);
  const [lastDays, setLastDays] = useState(t0.lastDays);
  const cdEnd = "";
  const [audience, setAudience] = useState<Audience>(initial.audience ?? "smart");
  const [tone, setTone] = useState<BarTone>(initial.tone ?? "ink");
  const [icon, setIcon] = useState(!!initial.icon);
  const [dismissible, setDismissible] = useState(initial.dismissible !== false);
  const [sticky, setSticky] = useState(initial.sticky !== false);
  const [hideOn, setHideOn] = useState((initial.hideOn ?? []).join("\n"));
  const [more, setMore] = useState<More[]>(initial.more ?? []);
  const [view, setView] = useState<"desktop" | "phone">("desktop");
  const mounted = useMounted();
  const err = (f: string) => (state.err && state.field === f ? state.err : null);
  const ring = (f: string) => (err(f) ? " !shadow-[inset_0_0_0_1px_#c0392b]" : "");

  // the text box the owner last typed in, so a placeholder chip lands where the cursor is
  const last = useRef<{ el: HTMLInputElement | null; set: (v: string) => void }>({ el: null, set: setText });
  const track = (set: (v: string) => void) => ({ onFocus: (e: React.FocusEvent<HTMLInputElement>) => (last.current = { el: e.currentTarget, set }) });
  const insert = (tok: string) => {
    const { el, set } = last.current;
    const v = el?.value ?? text;
    const a = el?.selectionStart ?? v.length;
    const b = el?.selectionEnd ?? v.length;
    const pick = tok === "**bold**" ? `**${v.slice(a, b) || "bold"}**` : tok;
    const pad = a > 0 && !/\s$/.test(v.slice(0, a)) ? " " : "";
    set(v.slice(0, a) + pad + pick + v.slice(b));
    requestAnimationFrame(() => {
      el?.focus();
      const p = a + pad.length + pick.length;
      el?.setSelectionRange(p, p);
    });
  };
  const applyPreset = (p: (typeof PRESETS)[number]) => {
    setText(p.v.text ?? "");
    setPhoneText(p.v.phoneText ?? "");
    setTail(p.v.tail ?? "");
    setHref(p.v.href ?? "");
    setBold(!!p.v.bold);
    setMode(p.v.timer.mode);
    setStyle(p.v.timer.style);
    setLabel(p.v.timer.label);
    setLastDays(p.v.timer.lastDays);
  };

  // the end the countdown runs to, as the site would pick it
  const end = mode === "date" ? cdEnd || null : mode === "deal" ? (deal?.endsAt ?? null) : null;
  const endLive = mounted && !!end && Date.parse(end) > Date.now();
  const opensAt = endLive && lastDays > 0 ? Date.parse(end!) - lastDays * DAY : 0;
  const waiting = opensAt > Date.now();
  // the preview always shows the clock, so the owner sees how it looks; the note under it says when it really starts
  const previewTimer: BarTimer | null = endLive ? { endsAt: end!, style, label, lastDays: 0 } : null;
  const usesTimer = /\{timer\}/.test(text + phoneText + tail);

  const status = !mounted ? "" : !enabled ? "Off" : !text ? "No text yet" : show === "offer" && !deal ? "Waiting for the offer" : "Live";

  const setM = (i: number, v: Partial<More>) => setMore(more.map((m, j) => (j === i ? { ...m, ...v } : m)));
  const moveM = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= more.length) return;
    const n = [...more];
    [n[i], n[j]] = [n[j], n[i]];
    setMore(n);
  };
  const shownMore = more.filter((m) => m.text && !m.off);
  const phone = view === "phone";

  return (
    <form action={action} className="mt-5 flex flex-col gap-4">
      <input type="hidden" name="show" value={show} />
      <input type="hidden" name="more" value={JSON.stringify(more)} />
      <input type="hidden" name="tone" value={tone} />
      <input type="hidden" name="timer_mode" value={mode} />
      <input type="hidden" name="timer_style" value={style} />
      <input type="hidden" name="timer_lastDays" value={String(lastDays)} />
      <input type="hidden" name="audience" value={audience} />
      <input type="hidden" name="bold" value={bold ? "on" : ""} />
      <input type="hidden" name="icon" value={icon ? "on" : ""} />
      <input type="hidden" name="dismissible" value={dismissible ? "on" : ""} />
      <input type="hidden" name="sticky" value={sticky ? "on" : ""} />

      {/* Preview: stays in view on large screens while the steps below scroll */}
      <section className="card overflow-hidden lg:sticky lg:top-3 lg:z-20" aria-label="Preview">
        <div className="flex flex-wrap items-center gap-3 border-b border-hair px-4 py-2.5">
          <span className="flex items-center gap-2 text-[13px] font-medium">
            <CIco name="eye" size={15} />
            Live preview
          </span>
          {status && <span className={"rounded-full px-2 py-0.5 text-[11.5px] font-medium " + (status === "Live" ? "bg-[#e7f6ec] text-[#1d7a3a]" : status === "Waiting for the offer" ? "bg-[#eef0ff] text-[#3b43c4]" : "bg-tile text-mute")}>{status}</span>}
          <span className="ml-auto">
            <Seg label="Preview width" value={view} onChange={setView} options={[["desktop", "Desktop"], ["phone", "Phone"]]} />
          </span>
        </div>
        <div className="flex flex-col items-center gap-2 bg-tile p-4">
          {enabled && text ? (
            <div className={phone ? "w-[375px] max-w-full" : "w-full"}>
              {/* the phone view shows the phone text, as a narrow screen would */}
              <BarView preview text={phone && phoneText ? phoneText : text} href={href || null} deal={deal} tone={tone} icon={icon} prices={prices} bold={bold} tail={tail} timer={previewTimer} onDismiss={dismissible ? () => {} : undefined} />
            </div>
          ) : (
            <p className="flex h-10 w-full items-center justify-center rounded-[8px] bg-white text-[13px] text-mute shadow-[0_0_0_1px_var(--color-hair)]">{enabled ? "Write the message in step 2." : "The bar is off. Pages show no bar."}</p>
          )}
        </div>
        {mounted && <ul className="flex flex-col gap-0.5 border-t border-hair px-4 py-2 text-[12px] text-mute">
          {waiting && <li>The countdown is shown here so you can see it. On the site it starts {nice(new Date(opensAt).toISOString())}, {lastDays} {lastDays === 1 ? "day" : "days"} before the end.</li>}
          {mode === "deal" && !deal && <li>No deal is on sale, so there is no deal end to count to. Turn the deal on above, or pick your own date.</li>}
          {mode === "date" && cdEnd && !endLive && <li>That end time has passed, so the countdown is hidden.</li>}
          {!deal && /\{(after|deal|date|spots)\}/.test(text + phoneText + tail) && <li>No deal is on sale, so {"{after}"} is the same as {"{price}"} and {"{date}"} and {"{spots}"} stay empty. Turn the deal on above, or take them out.</li>}
          {shownMore.length > 0 && <li>Then, every 5 seconds: {shownMore.map((m) => `“${m.text}”`).join(", ")}</li>}
          {!waiting && !(mode === "deal" && !deal) && !(mode === "date" && cdEnd && !endLive) && !shownMore.length && !(!deal && /\{(after|deal|date|spots)\}/.test(text + phoneText + tail)) && <li>This is exactly what visitors see. Prices follow Pricing & deal.</li>}
        </ul>}
      </section>

      <Step n={1} title="When it shows" sub="The bar has no dates of its own. With the offer, it shows and hides with the Offer above.">
        <Seg label="When the bar shows" value={show} onChange={setShow} options={[["offer", "With the offer"], ["always", "Always"], ["off", "Off"]]} />
        <p className="text-[12px] text-mute">
          {show === "offer"
            ? mounted && (deal ? <>Showing now. It hides by itself when the offer ends{deal.endsAt ? <> ({nice(deal.endsAt)})</> : null} or the spots run out.</> : <>Hidden now: the offer isn't running. Turn the Offer on above and the bar comes back.</>)
            : show === "always"
              ? "Shows until you switch it off, offer or not. Good for news. Price words like {after} only make sense while the offer runs."
              : "No bar on any page."}
        </p>
      </Step>

      <Step n={2} title="Message" sub="Write it the way you want it read. Prices and dates fill in by themselves.">
        <div className="flex flex-col gap-2">
          <span className="text-[12px] text-mute">Start from</span>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {PRESETS.map((p) => (
              <button key={p.name} type="button" onClick={() => applyPreset(p)} className="flex flex-col items-start gap-0.5 rounded-[8px] bg-tile px-3 py-2 text-left hover:bg-chip">
                <span className="text-[12.5px] font-medium">{p.name}</span>
                <span className="text-[11.5px] text-mute">{p.hint}</span>
              </button>
            ))}
          </div>
        </div>

        <label className="flex flex-col gap-1">
          <span className="flex text-[12px] text-mute">
            Message
            <span className={"ml-auto tabular-nums " + (text.length > 160 ? "text-[#9b1c1c]" : "text-faint")}>{text.length} / 160</span>
          </span>
          <input name="text" value={text} onChange={(e) => setText(e.target.value)} {...track(setText)} placeholder="{deal}: Lifetime {price}, then {after} after {date}" className={input + " !h-9" + ring("text")} />
          {err("text") && <span className="text-[12px] text-[#9b1c1c]">{err("text")}</span>}
        </label>

        <div className="flex flex-col gap-1.5">
          <span className="text-[12px] text-mute">Add to the text (click to insert where the cursor is)</span>
          <div className="flex flex-wrap gap-1.5">
            {TOKENS.map(([tok, what]) => (
              <button key={tok} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => insert(tok)} title={what} className="flex h-7 items-center gap-1.5 rounded-full bg-tile pl-2 pr-2.5 text-[12px] hover:bg-chip">
                <code className="font-fu-mono text-[11.5px] text-ink">{tok}</code>
                <span className="text-mute">{what}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1">
            <span className="text-[12px] text-mute">Shorter text for phones (optional)</span>
            <input name="phoneText" value={phoneText} onChange={(e) => setPhoneText(e.target.value)} {...track(setPhoneText)} maxLength={120} placeholder="Same as the message" className={input} />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[12px] text-mute">Call to action (optional)</span>
            <input name="tail" value={tail} onChange={(e) => setTail(e.target.value)} {...track(setTail)} maxLength={60} placeholder="Get Lifetime" className={input} />
          </label>
          <label className="flex flex-col gap-1 sm:col-span-2">
            <span className="text-[12px] text-mute">Link</span>
            <input name="href" value={href} onChange={(e) => setHref(e.target.value)} placeholder="/pricing" className={input + " font-fu-mono text-[12px]" + ring("href")} spellCheck={false} />
            <span className="text-[12px] text-faint">{err("href") ? <span className="text-[#9b1c1c]">{err("href")}</span> : "Where a click goes: a page on the site (/pricing) or a full https:// address. Empty: the bar is plain text."}</span>
          </label>
        </div>
        <Toggle on={bold} onChange={setBold}>Make the whole message bold</Toggle>
      </Step>

      <Step n={3} title="Countdown" sub="A live clock in the bar. Off is fine: the date alone ({date}) is calmer.">
        <Seg label="Countdown" value={mode} onChange={setMode} options={[["off", "No countdown"], ["deal", "To the offer's end"]]} />
        {mode === "deal" && (
          <p className="text-[12px] text-mute">
            {!mounted ? null : deal?.endsAt ? <>Counts to {nice(deal.endsAt)}, the offer's end. Change it in Offer above and the bar follows.</> : dealEnd ? <>The offer isn't running right now, so the countdown is hidden.</> : <>The offer has no end. Set one in Offer above.</>}
          </p>
        )}
        {mode !== "off" && (
          <>
            <div className="flex flex-col gap-1.5">
              <span className="text-[12px] text-mute">Look</span>
              <Seg label="Countdown look" value={style} onChange={setStyle} options={[["chips", "Boxes, fast"], ["chipsCalm", "Boxes, calm"], ["text", "Plain text"]]} />
              <span className="text-[12px] text-faint">{style === "chips" ? "White boxes with hundredths of a second running." : style === "chipsCalm" ? "White boxes, seconds only." : "Inline words, like 2d 04h 12m."}</span>
            </div>
            <div className="grid gap-4 md:grid-cols-[minmax(0,240px)_minmax(0,1fr)]">
              <label className="flex flex-col gap-1">
                <span className="text-[12px] text-mute">Words before the clock</span>
                <input name="timer_label" value={label} onChange={(e) => setLabel(e.target.value)} maxLength={30} placeholder="Ends in" className={input} disabled={usesTimer} />
                <span className="text-[12px] text-faint">{usesTimer ? "Not used: {timer} in your text places the clock." : "Empty: just the clock."}</span>
              </label>
              <div className="flex flex-col gap-1.5">
                <span className="text-[12px] text-mute">When the clock appears</span>
                <Seg label="When the clock appears" value={String(lastDays)} onChange={(v) => setLastDays(Number(v))} options={[["0", "Always"], ["7", "Last 7 days"], ["3", "Last 3 days"], ["1", "Last day"]]} />
                <span className="text-[12px] text-faint">{lastDays ? `Only in the last ${lastDays} ${lastDays === 1 ? "day" : "days"} before the end. Before that, the bar shows without a clock.` : "From the start until the end."}</span>
              </div>
            </div>
          </>
        )}
      </Step>

      <Step n={4} title="Who sees it">
        <div className="flex flex-col gap-2">
          {(
            [
              ["smart", "Everyone", "People who already bought don't see price or deal messages."],
              ["notPaid", "Everyone who hasn't bought", "Hidden from Lifetime, Team and Pro members."],
              ["signedOut", "Only signed-out visitors", "Hidden as soon as someone signs in."],
            ] as [Audience, string, string][]
          ).map(([v, l, h]) => (
            <label key={v} className={"flex cursor-pointer items-start gap-3 rounded-[8px] px-3 py-2.5 " + (audience === v ? "bg-tile shadow-[inset_0_0_0_1px_var(--color-ink)]" : "bg-tile/50 hover:bg-tile")}>
              <input type="radio" checked={audience === v} onChange={() => setAudience(v)} className="mt-0.5 size-4 accent-[#0b0b0b]" />
              <span className="flex flex-col">
                <span className="text-[13px] font-medium">{l}</span>
                <span className="text-[12px] text-mute">{h}</span>
              </span>
            </label>
          ))}
        </div>
        <label className="flex flex-col gap-1">
          <span className="text-[12px] text-mute">Don't show on these pages (optional)</span>
          <textarea name="hideOn" value={hideOn} onChange={(e) => setHideOn(e.target.value)} rows={2} placeholder={"/pricing\n/account"} className={textarea + " font-fu-mono text-[12px]" + ring("hideOn")} spellCheck={false} />
          <span className="text-[12px] text-faint">{err("hideOn") ? <span className="text-[#9b1c1c]">{err("hideOn")}</span> : "One page per line. A page also hides everything under it: /account hides /account/billing."}</span>
        </label>
      </Step>

      <Step n={5} title="Look">
        <div className="flex flex-col gap-1.5">
          <span className="text-[12px] text-mute">Colour</span>
          <div className="flex flex-wrap gap-1.5">
            {TONES.map(([id, l, sw]) => (
              <button key={id} type="button" onClick={() => setTone(id)} aria-pressed={tone === id} className={"flex h-8 items-center gap-2 rounded-full px-3 text-[12.5px] " + (tone === id ? "bg-ink text-white" : "bg-tile text-ink-2 hover:bg-chip")}>
                <span className={"size-3.5 rounded-full ring-1 ring-black/15 " + sw} />
                {l}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <Toggle on={icon} onChange={setIcon} hint="Before the message.">Lightning icon</Toggle>
          <Toggle on={dismissible} onChange={setDismissible} hint="It comes back when the text changes.">Visitors can close it</Toggle>
          <Toggle on={sticky} onChange={setSticky} hint="Off: it scrolls away with the page.">Stays on top while scrolling</Toggle>
        </div>
      </Step>

      <Step n={6} title="More messages" sub="Shown in turn after the main one, every 5 seconds. They don't carry the countdown.">
        {more.length === 0 && <p className="text-[12.5px] text-mute">None. The bar shows only the main message.</p>}
        {more.map((m, i) => (
          <div key={i} className={"flex flex-wrap items-center gap-2 rounded-[8px] bg-tile p-2.5 " + (m.off ? "opacity-60" : "")}>
            <input value={m.text} onChange={(e) => setM(i, { text: e.target.value })} maxLength={160} placeholder="Message" className={input + " min-w-[220px] flex-1"} />
            <input value={m.href} onChange={(e) => setM(i, { href: e.target.value })} placeholder="/link (optional)" className={input + " w-[180px] font-fu-mono text-[12px]"} spellCheck={false} />
            <button type="button" onClick={() => setM(i, { off: !m.off })} aria-pressed={!m.off} className={"h-8 rounded-full px-3 text-[12px] " + (m.off ? "bg-white text-mute" : "bg-ink text-white")}>
              {m.off ? "Hidden" : "Shown"}
            </button>
            <button type="button" onClick={() => moveM(i, -1)} disabled={!i} aria-label="Move up" className="btn-line !h-8 !px-2 disabled:opacity-30">
              <CIco name="arrow-up" size={14} />
            </button>
            <button type="button" onClick={() => moveM(i, 1)} disabled={i === more.length - 1} aria-label="Move down" className="btn-line !h-8 !px-2 disabled:opacity-30">
              <CIco name="arrow-down" size={14} />
            </button>
            <button type="button" onClick={() => setMore(more.filter((_, j) => j !== i))} className="px-1 text-[12px] text-[#9b1c1c] hover:underline">
              Delete
            </button>
          </div>
        ))}
        {more.length < 8 && (
          <button type="button" onClick={() => setMore([...more, { text: "", href: "" }])} className="btn-line self-start">
            <CIco name="plus" size={14} />
            Add a message
          </button>
        )}
      </Step>

      <div className={"card flex flex-wrap items-center gap-3 p-4 " + saveBar}>
        <p role="status" aria-live="polite" className={"mr-auto flex items-center gap-1.5 text-[13px] " + (state.err ? "text-[#9b1c1c]" : "text-mute")}>
          {state.ok && (
            <>
              <CIco name="circle-check" size={15} className="text-ink" />
              {state.ok}
            </>
          )}
          {state.err && (state.field ? "Check the field marked in red." : state.err)}
          {!state.ok && !state.err && "Nothing changes on the site until you save."}
        </p>
        <button disabled={pending} className="btn-ink">
          <CIco name="device-floppy" size={15} />
          {pending ? "Saving" : "Save top bar"}
        </button>
      </div>
    </form>
  );
}

/** A date and time in the owner's zone, with an "empty" meaning and quick picks. */
function DateField({ label, empty, value, onChange, quick, err }: { label: string; empty: string; value: string; onChange: (v: string) => void; quick: [string, number][]; err?: string | null }) {
  const mounted = useMounted();
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[12px] text-mute">{label}</span>
      <div className="flex flex-wrap items-center gap-1.5">
        <input type="datetime-local" value={mounted ? toLocal(value) : ""} onChange={(e) => onChange(fromLocal(e.target.value))} className={input + " w-auto min-w-[200px]" + (err ? " !shadow-[inset_0_0_0_1px_#c0392b]" : "")} />
        {quick.map(([l, h]) => (
          <button key={l} type="button" onClick={() => onChange(later(h))} className="btn-line !h-8 !px-2.5 !text-[12px]">
            {l}
          </button>
        ))}
        {value && (
          <button type="button" onClick={() => onChange("")} className="px-1 text-[12px] text-mute hover:text-ink hover:underline">
            Clear
          </button>
        )}
      </div>
      <span className={"text-[12px] " + (err ? "text-[#9b1c1c]" : "text-faint")}>{err ?? (value ? (mounted ? nice(value) + " your time" : "") : empty)}</span>
    </div>
  );
}

/** The Lifetime offer box under free component previews: on or off. */
export function OfferBoxForm({ enabled: initial, deal }: { enabled: boolean; deal: SiteDeal | null }) {
  const [state, action, pending] = useActionState<OfferBoxState, FormData>(saveOfferBox, {});
  const [on, setOn] = useState(initial);
  return (
    <form action={action} className="card mt-6 flex flex-col gap-4 p-4 md:p-5">
      <header className="flex items-start gap-3">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-tile">
          <CIco name="gift" size={14} />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="text-[14px] font-medium leading-6">Offer box on free components</span>
          <span className="text-[12.5px] text-mute">Under the preview of every free component: what Lifetime adds, its price and a Get Lifetime button. Hidden for people who already bought.</span>
        </span>
      </header>
      <div className="md:pl-9">
        <Toggle on={on} onChange={setOn} name="enabled" hint={deal ? `Shows the deal price and “${deal.name || "Deal"} price until …, then …” while the deal runs.` : "Shows the Lifetime price."}>
          {on ? "Shown" : "Hidden"}
        </Toggle>
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t border-hair pt-3 md:pl-9">
        <p role="status" aria-live="polite" className={"mr-auto text-[13px] " + (state.err ? "text-[#9b1c1c]" : "text-mute")}>
          {state.ok ?? state.err}
        </p>
        <button disabled={pending} className="btn-ink">
          {pending ? "Saving" : "Save"}
        </button>
      </div>
    </form>
  );
}

const fromStart = (start: string, days: number) => {
  const s = Date.parse(start);
  const d = new Date((Number.isFinite(s) && s > Date.now() ? s : Date.now()) + days * DAY);
  d.setSeconds(0, 0);
  return d.toISOString();
};
/** The last minute of this month in the owner's zone. */
const monthEnd = () => {
  const n = new Date();
  return new Date(n.getFullYear(), n.getMonth() + 1, 0, 23, 59).toISOString();
};

/**
 * The deal itself, at the top of Top bar & offers: on or off, its name and how long it runs. Prices, spots and
 * checkout stay in Pricing & deal. Everything that shows the deal (bar, pricing cards, offer box, emails) follows this.
 */
export function DealForm({ initial, price, after, startsAt: start0, spotsLeft, barShow }: { initial: { enabled: boolean; name: string; endsAt: string }; price: number; after: number; startsAt: string; spotsLeft: number; barShow: Show }) {
  const [state, action, pending] = useActionState<DealState, FormData>(saveDeal, {});
  const [on, setOn] = useState(initial.enabled);
  const [name, setName] = useState(initial.name);
  const [end, setEnd] = useState(initial.endsAt);
  const [startsAt, setStart] = useState(start0);
  const mounted = useMounted();
  const left = mounted && end ? Date.parse(end) - Date.now() : NaN;
  const days = Number.isFinite(left) ? Math.ceil(left / DAY) : 0;
  const notYet = mounted && !!startsAt && Date.parse(startsAt) > Date.now();
  const running = mounted && on && !notYet && !(Number.isFinite(left) && left <= 0) && spotsLeft > 0;
  const summary = !mounted
    ? ""
    : !on
      ? `The offer is off. Lifetime sells at $${after}.`
      : spotsLeft <= 0
        ? `All deal spots are sold, so the offer is over. Lifetime sells at $${after}. Add spots in Pricing & deal to reopen it.`
        : Number.isFinite(left) && left <= 0
          ? "That end has passed, so the offer is over. Pick a new end to reopen it."
          : notYet
            ? `Starts ${nice(startsAt)}: Lifetime goes to $${price}${end ? ` until ${nice(end)}` : ""}. Until then $${after}.`
            : !end
              ? `Running: Lifetime is $${price} with no end date, until the ${spotsLeft} spots left run out.`
              : `Running: Lifetime is $${price} for ${days === 1 ? "1 more day" : `${days} more days`}, until ${nice(end)}. Then $${after}.`;
  // everything on the site that follows this one switch, as it stands right now
  const follows: [string, string][] = mounted
    ? [
        ["Top bar", barShow === "offer" ? (running ? "Showing, hides when the offer ends" : "Hidden until the offer runs") : barShow === "always" ? "Always on (set in Top bar below)" : "Off (set in Top bar below)"],
        ["Lifetime price", running ? `$${price} on Pricing, home and checkout` : `$${after}`],
        ["Offer box on free components", running ? "Shows the offer price and end" : "Shows the normal Lifetime price"],
      ]
    : [];
  return (
    <form action={action} className="card mt-5 flex flex-col gap-4 p-4 md:p-5">
      <input type="hidden" name="enabled" value={on ? "on" : ""} />
      <input type="hidden" name="endsAt" value={end} />
      <input type="hidden" name="startsAt" value={startsAt} />
      <header className="flex items-start gap-3">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-ink text-white">
          <CIco name="calendar" size={14} />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="text-[14px] font-medium leading-6">Offer: the main switch</span>
          <span className="text-[12.5px] text-mute">Turn it on, set the start and the end. The top bar, the Lifetime price and the offer box all follow this one switch.</span>
        </span>
        <span className="ml-auto shrink-0">
          <Toggle on={on} onChange={setOn}>{on ? "On" : "Off"}</Toggle>
        </span>
      </header>
      <div className="flex flex-col gap-4 md:pl-9">
        <div className="grid gap-4 md:grid-cols-[minmax(0,240px)_minmax(0,1fr)]">
          <label className="flex flex-col gap-1">
            <span className="text-[12px] text-mute">Name</span>
            <input name="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} placeholder="Deal" className={input} />
            <span className="text-[12px] text-faint">Shows where you write {"{deal}"}. Empty: “Deal”.</span>
          </label>
          <DateField label="Starts" empty="Right away, as soon as it's on" value={startsAt} onChange={setStart} quick={[["Now", 0]]} err={state.field === "start" ? state.err : null} />
        </div>
        <div className="grid gap-4 md:grid-cols-[minmax(0,240px)_minmax(0,1fr)]">
          <span className="hidden md:block" />
          <div className="flex flex-col gap-1.5">
            <span className="text-[12px] text-mute">Ends</span>
            <div className="flex flex-wrap items-center gap-1.5">
              <input type="datetime-local" value={mounted ? toLocal(end) : ""} onChange={(e) => setEnd(fromLocal(e.target.value))} className={input + " w-auto min-w-[200px]" + (state.field === "end" ? " !shadow-[inset_0_0_0_1px_#c0392b]" : "")} />
              {end && (
                <button type="button" onClick={() => setEnd("")} className="px-1 text-[12px] text-mute hover:text-ink hover:underline">
                  No end
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ["3 days", () => fromStart(startsAt, 3)],
                  ["1 week", () => fromStart(startsAt, 7)],
                  ["2 weeks", () => fromStart(startsAt, 14)],
                  ["30 days", () => fromStart(startsAt, 30)],
                  ["End of this month", monthEnd],
                ] as [string, () => string][]
              ).map(([l, fn]) => (
                <button key={l} type="button" onClick={() => setEnd(fn())} className="btn-line !h-7 !px-2.5 !text-[12px]">
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>
        <p className="min-h-[34px] rounded-[8px] bg-tile px-3 py-2 text-[12.5px] text-ink-2" aria-live="polite">
          {state.field === "end" ? <span className="text-[#9b1c1c]">{state.err}</span> : summary}
        </p>
        {follows.length > 0 && (
          <dl className="grid gap-x-4 gap-y-1 text-[12.5px] sm:grid-cols-[max-content_minmax(0,1fr)]">
            {follows.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-mute">{k}</dt>
                <dd className="text-ink-2">{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t border-hair pt-3 md:pl-9">
        <p role="status" aria-live="polite" className={"mr-auto text-[13px] " + (state.err && !state.field ? "text-[#9b1c1c]" : "text-mute")}>
          {state.ok ?? (state.field ? "" : state.err)}
          {!state.ok && !state.err && (
            <a href="/admin/pricing" className="hover:text-ink hover:underline">
              Price, spots and checkout: Pricing & deal
            </a>
          )}
        </p>
        <button disabled={pending} className="btn-ink">
          <CIco name="device-floppy" size={15} />
          {pending ? "Saving" : "Save offer"}
        </button>
      </div>
    </form>
  );
}
