"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import PRICING_ICONS from "@/components/site/pricing-icons.json";
import { SystemLogo } from "@/components/site/system-logo";
import { pppPrice } from "@/lib/ppp";
import { PRO_GATE_EVENT } from "@/lib/pro-gate";
import { sharedJson } from "@/lib/shared-fetch";
import { usePppDiscount } from "@/lib/use-ppp-offer";
import { useViewer } from "@/lib/viewer";

/**
 * Timed Lifetime offer (owner, 2026-12-16, after jiro.build's "Pay once" popup).
 *
 * When it opens (common SaaS practice, so it never greets a visitor at the door):
 * - after DELAY_S seconds of visible browsing, counted across pages in one visit (a hidden tab does not count),
 *   and only once the visitor has scrolled, clicked or typed;
 * - at most once per visit, and never again for SNOOZE_DAYS after it was shown;
 * - never for people who already paid, never while Lifetime is closed or its card is switched off,
 *   never on pricing, checkout, sign-in, account or legal pages, never over another open dialog.
 * ?offer=1 in the address opens it at once (for checking it, and for the owner's preview).
 *
 * Prices come from /api/site and /api/ppp, the same sources as the top bar and the hero button, so the price
 * shown is the price Creem charges. The launch deal never takes the regional percent.
 * The same dialog opens on demand from Pro-only buttons (copy, Figma, code) through openProGate() in lib/pro-gate.ts,
 * with a "This is a Pro component" heading, at any time and on any page, so nobody is sent away to /pricing.
 * Texts carry data-edit keys (offer.*): the owner's admin overrides apply, and hide:offer switches it off.
 */

const DELAY_S = 25;
const SNOOZE_DAYS = 7;
const SEEN = "ingot-offer-seen";
const TIME = "ingot-offer-time";
const SKIP = /^\/(pricing|checkout|thanks|welcome|sign-in|sign-up|forgot-password|reset-password|account|activate|redeem|claim|gift|refund|privacy|terms|license|unsubscribe|oauth|admin)(\/|$)/;

type Site = {
  lifetime?: { price: number; after: number };
  lifetimeOpen?: boolean;
  plans?: { lifetime?: boolean };
  deal?: { price: number; endsAt: string | null; showTimer?: boolean } | null;
};

const ICON = { ...PRICING_ICONS } as Record<string, string>;
ICON["timer-02"] =
  '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 2h-5M4 13.5a8.5 8.5 0 0 1 14.51-6.01m0 0A8.5 8.5 0 0 1 12.5 22H3M18.51 7.49L20 6M8 19H3m3-3H3m9.5-2.5L16 10"/>';
ICON["cancel-01"] = '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 19L5 5.001M19 5L5 18.999"/>';

function I({ name, size = 16, className }: { name: string; size?: number; className?: string }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className={className} dangerouslySetInnerHTML={{ __html: ICON[name] ?? "" }} />;
}

const fmt = (n: number) => n.toLocaleString("en-US");

function snoozed() {
  try {
    const t = Number(localStorage.getItem(SEEN) || 0);
    return Date.now() - t < SNOOZE_DAYS * 864e5;
  } catch {
    return true;
  }
}

function endsIn(iso: string) {
  const ms = new Date(iso).getTime() - Date.now();
  if (ms <= 0) return "";
  const d = Math.floor(ms / 864e5);
  const h = Math.floor((ms % 864e5) / 36e5);
  if (d >= 2) return `${d} days`;
  if (d === 1) return `1 day ${h}h`;
  return h > 0 ? `${h} hours` : "less than an hour";
}

export function LifetimePopup({ systems, components }: { systems: { slug: string; name: string }[]; components: number }) {
  const path = usePathname();
  const { paid, loading, signedIn } = useViewer();
  const off = usePppDiscount();
  const [site, setSite] = useState<Site | null>(null);
  const [open, setOpen] = useState(false);
  // set when a Pro-only button opened it (openProGate): { name } of the component, if known
  const [gate, setGate] = useState<{ name?: string } | null>(null);
  const [edits, setEdits] = useState<Record<string, string>>({});
  const ref = useRef<HTMLDialogElement>(null);
  const skip = SKIP.test(path || "/");

  useEffect(() => {
    let alive = true;
    sharedJson<Site>("/api/site").then((d) => alive && setSite(d));
    fetch("/api/content")
      .then((r) => (r.ok ? r.json() : {}))
      .then((m) => alive && setEdits(m || {}))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const can = !!site && site.lifetimeOpen !== false && site.plans?.lifetime !== false && !!site.lifetime && !paid && !loading && !edits["hide:offer"];

  // Pro-only buttons ask for the popup. When it can't show (Lifetime closed, prices still loading), go to /pricing.
  const canGate = !!site?.lifetime && site.lifetimeOpen !== false && site.plans?.lifetime !== false && !edits["hide:offer"];
  const canGateRef = useRef(canGate);
  canGateRef.current = canGate;
  useEffect(() => {
    const on = (e: Event) => {
      if (!canGateRef.current) return void (location.href = "/pricing");
      setGate({ name: (e as CustomEvent<{ name?: string }>).detail?.name });
      setOpen(true);
    };
    window.addEventListener(PRO_GATE_EVENT, on);
    return () => window.removeEventListener(PRO_GATE_EVENT, on);
  }, []);

  // The timer: visible seconds across pages of one visit, after the first sign of engagement.
  useEffect(() => {
    if (!can || skip || open) return;
    const force = /[?&]offer=1\b/.test(location.search);
    if (force) {
      setOpen(true);
      return;
    }
    let done = false;
    try {
      done = sessionStorage.getItem(SEEN) === "1";
    } catch {}
    if (done || snoozed()) return;
    let engaged = false;
    const engage = () => (engaged = true);
    const evs = ["scroll", "pointerdown", "keydown", "wheel", "touchstart"] as const;
    evs.forEach((e) => window.addEventListener(e, engage, { passive: true, once: true }));
    const tick = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      let t = 0;
      try {
        t = Number(sessionStorage.getItem(TIME) || 0) + 1;
        sessionStorage.setItem(TIME, String(t));
      } catch {}
      // another dialog (search, menus, cookie settings) is open: wait for it
      const busy = document.querySelector("dialog[open]:not(#lifetime-offer), [role=dialog][aria-modal=true]");
      if (t >= DELAY_S && engaged && !busy) setOpen(true);
    }, 1000);
    return () => {
      window.clearInterval(tick);
      evs.forEach((e) => window.removeEventListener(e, engage));
    };
  }, [can, skip, open]);

  useEffect(() => {
    const d = ref.current;
    if (!open || !d) return;
    if (!d.open) d.showModal();
    try {
      localStorage.setItem(SEEN, String(Date.now()));
      sessionStorage.setItem(SEEN, "1");
    } catch {}
  }, [open]);

  if (!open || !site?.lifetime) return null;

  const full = site.deal?.price ?? site.lifetime.price;
  const price = pppPrice(full, off && !site.deal ? { discount: off } : null);
  const strike = site.deal && site.lifetime.after > full ? site.lifetime.after : off && !site.deal && price < full ? full : 0;
  const left = site.deal?.endsAt && site.deal.showTimer !== false ? endsIn(site.deal.endsAt) : "";
  const t = (key: string, text: string) => edits["offer." + key] ?? text;
  const hidden = (key: string) => !!edits["hide:offer." + key];
  const E = (key: string) => ({ "data-edit": "offer." + key });

  const close = () => ref.current?.close();

  return (
    <dialog
      id="lifetime-offer"
      ref={ref}
      aria-labelledby="lifetime-offer-h"
      onClose={() => {
        setOpen(false);
        setGate(null);
      }}
      onClick={(e) => e.target === e.currentTarget && close()}
      className="lifetime-offer m-0 mt-auto w-full max-w-none bg-transparent p-0 text-ink backdrop:bg-black/45 backdrop:backdrop-blur-[2px] sm:m-auto sm:w-[440px]"
    >
      <div className="relative rounded-t-[20px] border border-hair-2 bg-card p-2 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.45)] sm:rounded-[20px]">
        <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 z-10 grid size-8 place-items-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white">
          <I name="cancel-01" size={16} />
        </button>

        <div className="relative overflow-hidden rounded-[14px] bg-[#0b0b0b] px-6 pb-6 pt-6 text-white">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full bg-[#4b55e6] opacity-50 blur-[70px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-10 size-56 rounded-full bg-[#ff5a2c] opacity-25 blur-[70px]" />
          <div className="relative">
            {gate ? (
              <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[12px] text-white/85">
                <I name="key-01" size={14} />
                <span {...E("gate-eyebrow")}>{t("gate-eyebrow", "Pro component")}</span>
              </p>
            ) : left && !hidden("ends") ? (
              <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[12px] text-white/85">
                <I name="timer-02" size={14} />
                <span>Launch price ends in {left}</span>
              </p>
            ) : (
              <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[12px] text-white/85">
                <I name="infinity-01" size={14} />
                <span {...E("eyebrow")}>{t("eyebrow", "Lifetime access")}</span>
              </p>
            )}
            <h2 id="lifetime-offer-h" className="mt-4 text-[30px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[34px]">
              {gate ? (
                <>
                  <span className="block" {...E("gate-title-1")}>{t("gate-title-1", "This one is Pro.")}</span>
                  <span className="block text-[#aeb3ff]" {...E("gate-title-2")}>{t("gate-title-2", "Unlock all of it.")}</span>
                </>
              ) : (
                <>
                  <span className="block" {...E("title-1")}>{t("title-1", "Pay once.")}</span>
                  <span className="block text-[#aeb3ff]" {...E("title-2")}>{t("title-2", "Keep every update.")}</span>
                </>
              )}
            </h2>
            <div className="mt-5 flex items-center">
              {systems.slice(0, 11).map((s, i) => (
                <span key={s.slug} title={s.name} className="-ml-2 rounded-[9px] ring-2 ring-[#0b0b0b] first:ml-0 sm:-ml-1.5" style={{ zIndex: 20 - i }}>
                  <SystemLogo slug={s.slug} size={28} />
                </span>
              ))}
              <span className="ml-2.5 hidden whitespace-nowrap text-[12px] text-white/60 sm:inline">{systems.length} design systems</span>
            </div>
          </div>
        </div>

        <div className="px-4 pb-4 pt-5 sm:px-5">
          {gate && (
            <p className="mb-2 text-[14px] font-medium leading-snug">
              {gate.name ? <>&ldquo;{gate.name}&rdquo; is in a Pro design system.</> : "This component is in a Pro design system."} Copying, Figma layers, code and downloads come with Lifetime.
            </p>
          )}
          {!hidden("body") && (
            <p className="text-[14px] leading-relaxed text-ink-2" {...E("body")}>
              {t("body", `All ${systems.length} design systems and ${fmt(components)} components in React and Figma, the MCP server for your AI agent, and every system we add later. No renewals.`)}
            </p>
          )}

          <div className="mt-4 flex items-baseline gap-2">
            {strike > 0 && <span className="text-[18px] text-mute line-through tabular-nums">${strike}</span>}
            <span className="text-[40px] font-semibold leading-none tracking-[-0.03em] tabular-nums">${price}</span>
            <span className="text-[14px] text-mute">once</span>
          </div>

          <form action="/api/checkout" method="post" className="mt-4">
            <input type="hidden" name="option" value="lifetime" />
            <button type="submit" className="btn-ink h-11 w-full text-[14px]">
              <span {...E("cta")}>{t("cta", "Get Lifetime")}</span>
            </button>
          </form>

          <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[12px] text-mute">
            <li className="inline-flex items-center gap-1.5">
              <I name="money-receive-square" size={14} />
              <Link href="/refund" onClick={close} className="hover:text-ink">7-day refund</Link>
            </li>
            <li className="inline-flex items-center gap-1.5">
              <I name="refresh" size={14} />
              <span>Updates included</span>
            </li>
            <li className="inline-flex items-center gap-1.5">
              <I name="layers-01" size={14} />
              <Link href="/pricing" onClick={close} className="hover:text-ink">All plans</Link>
            </li>
            {gate && !signedIn && (
              <li className="inline-flex items-center gap-1.5">
                <I name="user-account" size={14} />
                <Link href={"/sign-in?next=" + encodeURIComponent(path || "/")} onClick={close} className="hover:text-ink">Already bought? Log in</Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </dialog>
  );
}
