"use client";
import { sharedJson } from "@/lib/shared-fetch";
import { HoverLink as Link } from "./hover-link";
import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CIcon } from "./chrome-icon";
import { ChipCountdown, DealCountdown, msLeft } from "./deal-countdown";
import { useViewer } from "@/lib/viewer";
import { pppPrice } from "@/lib/ppp";
import { usePppDiscount } from "@/lib/use-ppp-offer";

/** Price and deal talk: not shown to people who already bought (Pro, Lifetime, Team) when the bar is set to "smart". */
const DEALISH = /\$\s?\d|\bdeals?\b|lifetime|discount|% off|\bsale\b|spots left|pric(e|ing)|\{(price|after|deal|spots|timer)\}/i;
const DAY = 86_400_000;

export type SiteDeal = { price: number; left: number; total: number; endsAt: string | null; showSpots: boolean; showTimer: boolean; name?: string };
type Msg = { text: string; href: string | null };
export type BarTone = "ink" | "brand" | "plum" | "indigo" | "violet" | "coral" | "navy" | "paper";
/** The Lifetime prices the bar's {price} and {after} stand for, whether or not a deal runs. */
export type BarPrices = { price: number; after: number };
/** The countdown as admin → Top bar & offers sets it: where it ends, how it looks, and from when it shows. */
export type BarTimer = { endsAt: string; style: "chips" | "chipsCalm" | "text"; label: string; lastDays: number };
type SiteBar = Msg & {
  more?: Msg[];
  tone?: BarTone;
  icon?: boolean;
  bold?: boolean;
  tail?: string;
  countdown?: string | null;
  timer?: BarTimer | null;
  audience?: "smart" | "notPaid" | "signedOut";
  phoneText?: string;
  dismissible?: boolean;
  sticky?: boolean;
  hideOn?: string[];
  until?: string | null;
};
type Site = { announcement: SiteBar | null; deal: SiteDeal | null; lifetime?: BarPrices; planPrices?: number[] };
/** Regional pricing for the bar: the visitor's percent off and the plan prices it applies to (lib/ppp.ts). */
export type BarPpp = { discount: number; prices: number[] } | null;

/** Older saves sent only `countdown` (an end date): read it as chips with "Ends in". */
const timerOf = (a: SiteBar): BarTimer | null => a.timer ?? (a.countdown ? { endsAt: a.countdown, style: "chips", label: "Ends in", lastDays: 0 } : null);
const hiddenOn = (path: string, list?: string[]) => (list ?? []).some((p) => p && (path === p || path.startsWith(p.endsWith("/") ? p : p + "/")));

/** Admin-controlled bar above the page. Reads /api/site so prerendered pages stay static. Dismissal is remembered per text. */
export function AnnouncementBar() {
  const [site, setSite] = useState<Site | null>(null);
  const [hidden, setHidden] = useState(true);
  const [over, setOver] = useState(false);
  const { paid, signedIn } = useViewer();
  const path = usePathname() ?? "/";

  const load = useCallback((fresh: boolean) => {
    let alive = true;
    // first load shares the page's one /api/site call; the re-check at countdown zero goes around every cache
    (fresh ? fetch("/api/site", { cache: "no-store" }).then((r) => (r.ok ? (r.json() as Promise<Site>) : null)) : sharedJson<Site>("/api/site"))
      .then((d: Site | null) => {
        if (!alive) return;
        if (!d?.announcement) return setSite(d);
        let dismissed = false;
        try {
          dismissed = localStorage.getItem("ingot:bar") === barKey(d.announcement);
        } catch {}
        // A cached response can trail the end date by a few seconds: never show a deal that is already over.
        if (d.deal?.endsAt && msLeft(d.deal.endsAt) <= 0) d.deal = null;
        setSite(d);
        setHidden(dismissed);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => load(false), [load]);
  // regional pricing: the bar's plan prices follow the pricing page (same country, same percent), but only while the
  // bar runs an offer (its countdown is on). Otherwise the bar reads as written for every country (owner 2026-12-05).
  const pppOff = usePppDiscount();

  // the countdown or the deal ended while the page was open: ask the server again
  const onEnd = useCallback(() => load(true), [load]);
  const endsAt = site?.deal?.endsAt ?? null;
  useEffect(() => {
    if (!endsAt) return;
    const left = msLeft(endsAt);
    if (left <= 0 || left > 2_000_000_000) return; // setTimeout limit (~23 days); a later visit gets fresh data
    const t = setTimeout(onEnd, left + 50);
    return () => clearTimeout(t);
  }, [endsAt, onEnd]);
  // the show window's end (admin "Stop showing at"): the bar goes away at that moment
  const until = site?.announcement?.until ?? null;
  useEffect(() => {
    if (!until) return;
    const left = msLeft(until);
    if (left <= 0) return setOver(true);
    if (left > 2_000_000_000) return;
    const t = setTimeout(() => setOver(true), left);
    return () => clearTimeout(t);
  }, [until]);

  const a = site?.announcement ?? null;
  const audience = a?.audience ?? "smart";
  const blocked = !a || over || hiddenOn(path, a.hideOn) || (audience === "notPaid" && paid) || (audience === "signedOut" && signedIn);
  // Rotate through the messages every 5 seconds; pause while hovered or focused (WCAG 2.2.2).
  // the first message carries the deal timer and spots; on "smart", buyers get only the non-deal news
  const all: (Msg & { main: boolean })[] = a ? [{ ...a, main: true }, ...(a.more ?? []).map((m) => ({ ...m, main: false }))] : [];
  const msgs = audience === "smart" && paid ? all.filter((m) => !DEALISH.test(m.text + " " + (m.main ? (a?.tail ?? "") : "")) && !(m.main && site?.deal)) : all;
  const [i, setI] = useState(0);
  const paused = useRef(false);
  const sticky = a?.sticky !== false;
  // The bar stays on top while scrolling (owner, 2026-12-08, like jiggicons). Its height goes to --bar-h so the
  // other sticky things (rail, mobile bar, filter bars) sit below it; 0 when the bar is gone or doesn't stick.
  const stick = useCallback(
    (el: HTMLDivElement | null) => {
      const root = document.documentElement;
      // anchor jumps (#pricing) land below the bar too
      const set = (h: number) => {
        root.style.setProperty("--bar-h", h + "px");
        root.style.scrollPaddingTop = h ? h + "px" : "";
      };
      if (!el || !sticky) return set(0);
      const ro = new ResizeObserver(() => set(el.offsetHeight));
      ro.observe(el);
      return () => {
        ro.disconnect();
        set(0);
      };
    },
    [sticky],
  );
  useEffect(() => {
    if (msgs.length < 2) return;
    const t = setInterval(() => {
      if (!paused.current) setI((x) => (x + 1) % msgs.length);
    }, 5000);
    return () => clearInterval(t);
  }, [msgs.length]);

  if (!a || blocked || hidden || !msgs.length) return null;
  const m = msgs[i % msgs.length];
  const timer = m.main ? timerOf(a) : null;
  return (
    <div ref={stick} className={sticky ? "sticky top-0 z-40" : "relative z-40"} onMouseEnter={() => (paused.current = true)} onMouseLeave={() => (paused.current = false)} onFocus={() => (paused.current = true)} onBlur={() => (paused.current = false)}>
      <BarView
        key={i}
        text={m.text}
        phoneText={m.main ? a.phoneText : undefined}
        href={m.href}
        deal={site!.deal}
        tone={a.tone}
        icon={a.icon}
        prices={site!.lifetime}
        ppp={pppOff && site!.planPrices && !site!.deal && timer ? { discount: pppOff, prices: site!.planPrices } : null}
        {...(m.main ? { bold: a.bold, tail: a.tail, timer } : {})}
        onTimerEnd={onEnd}
        onDismiss={
          a.dismissible === false
            ? undefined
            : () => {
                try {
                  localStorage.setItem("ingot:bar", barKey(a));
                } catch {}
                setHidden(true);
              }
        }
      />
    </div>
  );
}

/** Dismissal is remembered for this exact set of messages; any change shows the bar again. */
const barKey = (a: Msg & { more?: Msg[] }) => [a.text, ...(a.more ?? []).map((x) => x.text)].join("\n");

const TONE: Record<BarTone, { bar: string; dim: string; strong: string }> = {
  // ink: the jiggicons bar (owner 2026-12-07): near-black, bright white text (2026-12-08: stronger, it read too faint), bold white call to action
  ink: { bar: "bg-[#161617] text-white/[.92]", dim: "text-white/[.8]", strong: "text-white" },
  brand: { bar: "bg-[#1b1d4a] text-[#c9ccff]", dim: "text-[#c9ccff]/75", strong: "text-white" },
  plum: { bar: "bg-[#2a1220] text-[#f39ac6]", dim: "text-[#f39ac6]/80", strong: "text-[#ff8cc6]" },
  // the illustration colours (streak art: indigo, violet, coral, orange, navy)
  indigo: { bar: "bg-[#4b55e6] text-white", dim: "text-white/80", strong: "text-white" },
  violet: { bar: "bg-[#8a5cf0] text-white", dim: "text-white/80", strong: "text-white" },
  coral: { bar: "bg-[#f2705a] text-white", dim: "text-white/85", strong: "text-white" },
  navy: { bar: "bg-[#1f2a8a] text-[#c9ccff]", dim: "text-[#c9ccff]/80", strong: "text-white" },
  // light: the hero's warm paper with ink text and an indigo highlight
  paper: { bar: "bg-[#f6f3ee] text-ink border-b border-black/[.06]", dim: "text-black/60", strong: "text-[#4b55e6]" },
};
const money = (n: number) => "$" + (Number.isInteger(n) ? n : n.toFixed(2));
/** Regional prices are whole dollars (lib/ppp.ts pppPrice): never $49.50 or $74.50 in the bar. */
const scale = (n: number, ppp?: BarPpp) => (ppp ? pppPrice(n, ppp) : n);
/**
 * A price in the bar. With regional pricing the Lifetime price the visitor pays now is shown as the full price crossed
 * out, then their price ("~~$99~~ $49", owner 2026-12-05). A higher price in the text ("goes up to $149") reads as the
 * full Lifetime price now for regional visitors ("goes up to $99"); only visitors with no regional offer see $149.
 * Other plan prices just take the regional price.
 */
function Price({ n, ppp, now }: { n: number; ppp?: BarPpp; now?: number }) {
  if (!ppp) return <>{money(n)}</>;
  if (n !== now && ppp.prices.includes(n)) return <>{money(scale(n, ppp))}</>;
  if (now !== undefined && n > now) return <>{money(now)}</>;
  if (n !== now) return <>{money(n)}</>;
  return (
    <>
      <s className="opacity-60">{money(n)}</s> {money(scale(n, ppp))}
    </>
  );
}
/** Plan prices written in the text ("$99", "$149") follow the visitor's regional price; other amounts stay. */
function regional(t: string, ppp?: BarPpp, now?: number): React.ReactNode {
  if (!ppp) return t;
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of t.matchAll(/\$\s?(\d+(?:\.\d{1,2})?)(?!\d)/g)) {
    const v = Number(m[1]);
    // plan prices, plus the raised Lifetime price ("goes up to $149", at most twice today's price).
    // Any other amount ("$600+ value") is not a price and stays as written.
    if (!ppp.prices.includes(v) && !(now !== undefined && v > now && v <= now * 2)) continue;
    out.push(t.slice(last, m.index), <Price key={m.index} n={v} ppp={ppp} now={now} />);
    last = m.index! + m[0].length;
  }
  out.push(t.slice(last));
  return out;
}

const shortDay = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const TOKENS = /(\*\*[^*]+\*\*|\{price\}|\{after\}|\{timer\}|\{spots\}|\{deal\}|\{date\})/g;

/**
 * The bar text with the owner's placeholders filled in: {price} (Lifetime price now), {after} (price after the deal),
 * {deal} (the deal's name), {date} (the end day, e.g. "Dec 31"), {timer} (live countdown), {spots} (spots left);
 * **words** are bold.
 */
function Rich({ text, deal, prices, strong, timer, ppp }: { text: string; deal: SiteDeal | null; prices?: BarPrices; strong: string; timer?: React.ReactNode; ppp?: BarPpp }) {
  const end = deal?.endsAt ?? null;
  const fill = (t: string): React.ReactNode =>
    t === "{price}"
      ? prices ? <Price n={prices.price} ppp={ppp} now={prices.price} /> : ""
      : t === "{after}"
        ? prices ? <Price n={prices.after} ppp={ppp} /> : ""
        : t === "{spots}"
          ? deal ? String(deal.left) : ""
          : t === "{deal}"
            ? deal?.name || "Deal"
            : t === "{date}"
              ? end ? shortDay(end) : ""
              : t === "{timer}"
                ? (timer ?? "")
                : regional(t, ppp, prices?.price);
  return (
    <>
      {text
        .split(TOKENS)
        .filter(Boolean)
        .map((t, i) =>
          t.startsWith("**") ? (
            <strong key={i} className={"font-semibold " + strong}>
              {t.slice(2, -2).split(TOKENS).filter(Boolean).map((x, j) => <span key={j}>{fill(x)}</span>)}
            </strong>
          ) : (
            <span key={i}>{fill(t)}</span>
          ),
        )}
    </>
  );
}

/** The countdown in the bar's chosen look. */
function TimerView({ t, onEnd }: { t: BarTimer; onEnd: () => void }) {
  if (t.style === "text") return <DealCountdown endsAt={t.endsAt} onEnd={onEnd} prefix="" />;
  return <ChipCountdown key={t.endsAt} endsAt={t.endsAt} onEnd={onEnd} fast={t.style === "chips"} />;
}

/** The bar itself, shared with the admin live preview. */
export function BarView({ text, phoneText, href, deal, onDismiss, preview, tone = "ink", icon, prices, bold, tail, timer, ppp, onTimerEnd }: { text: string; phoneText?: string; href: string | null; deal: SiteDeal | null; ended?: boolean; onDismiss?: () => void; preview?: boolean; tone?: BarTone; icon?: boolean; prices?: BarPrices; bold?: boolean; tail?: string; timer?: BarTimer | null; ppp?: BarPpp; onTimerEnd?: () => void }) {
  const [done, setDone] = useState(false);
  // re-render when the countdown's "last N days" window opens while the page is open
  const [, wake] = useReducer((x: number) => x + 1, 0);
  const left = timer ? msLeft(timer.endsAt) : 0;
  const waitMs = timer && timer.lastDays > 0 ? left - timer.lastDays * DAY : 0;
  useEffect(() => {
    if (waitMs <= 0 || waitMs > 2_000_000_000) return;
    const t = setTimeout(wake, waitMs + 50);
    return () => clearTimeout(t);
  }, [waitMs]);
  const showTimer = !!timer && !done && left > 0 && waitMs <= 0;
  const end = () => {
    setDone(true);
    onTimerEnd?.();
  };
  const t = TONE[tone] ?? TONE.ink;
  const clock = showTimer ? <TimerView t={timer!} onEnd={end} /> : null;
  // {timer} in the text places the countdown there; otherwise it goes after the first part with its label
  const inline = /\{timer\}/.test(text + (phoneText ?? "") + (tail ?? ""));
  const line = (s: string) => (bold ? (
    <strong className={"font-semibold " + t.strong}>
      <Rich text={s} deal={deal} prices={prices} strong={t.strong} ppp={ppp} timer={clock} />
    </strong>
  ) : (
    <Rich text={s} deal={deal} prices={prices} strong={t.strong} ppp={ppp} timer={clock} />
  ));
  const body = (
    <>
      <span className="font-semibold">
        {icon && <CIcon name="bolt" size={14} className={"mr-1 inline-block shrink-0 align-[-2px] " + t.strong} />}
        {phoneText ? (
          <>
            <span className="max-sm:hidden">{line(text)}</span>
            <span className="sm:hidden">{line(phoneText)}</span>
          </>
        ) : (
          line(text)
        )}
        {clock && !inline && (
          <span className="ml-3 inline-flex items-center gap-2 align-middle max-sm:ml-0">
            {timer!.label && <span className={t.dim}>{timer!.label}</span>}
            {clock}
          </span>
        )}
        {/* the call to action: bold and full-strength, so it reads as the thing to do (owner, 2026-12-03) */}
        {tail && (
          <span className={"ml-3 whitespace-nowrap font-semibold " + t.strong}>
            <Rich text={tail} deal={deal} prices={prices} strong={t.strong} ppp={ppp} timer={clock} />
            {href && !preview && <span aria-hidden="true"> →</span>}
          </span>
        )}
      </span>
      {href && !preview && !tail && <span aria-hidden="true" className="max-sm:hidden">→</span>}
    </>
  );
  const wrap = "inline-flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-0.5 motion-safe:animate-[bar-in_300ms_ease-out]";
  return (
    <div className={"relative py-2 text-center text-[13px] leading-snug tracking-[-0.01em] " + (onDismiss ? "px-9 " : "px-4 ") + t.bar + (preview ? " rounded-[8px]" : "")}>
      {href && !preview ? (
        // A pasted Creem checkout link (creem.io/checkout/…/ch_…) is one used-up session: every click should open a
        // fresh checkout instead. /api/ links are plain anchors so Next never prefetches (and creates) a checkout.
        /creem\.io\/checkout\//i.test(href) || href.startsWith("/api/") ? (
          <a href={/creem\.io\/checkout\//i.test(href) ? "/api/checkout?option=lifetime" : href} rel="nofollow" className={wrap + " hover:underline"}>
            {body}
          </a>
        ) : (
          <Link href={href} className={wrap + " hover:underline"}>
            {body}
          </Link>
        )
      ) : (
        <span className={wrap}>{body}</span>
      )}
      {onDismiss && (
        <button
          type="button"
          aria-label="Dismiss announcement"
          onClick={onDismiss}
          className={"absolute right-1.5 top-1/2 flex size-8 -translate-y-1/2 sm:right-2 sm:size-6 items-center justify-center rounded-full hover:bg-white/10 " + t.dim}
        >
          <CIcon name="x" size={13} />
        </button>
      )}
    </div>
  );
}
