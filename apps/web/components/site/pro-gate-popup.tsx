"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import PRICING_ICONS from "@/components/site/pricing-icons.json";
import { pppPrice } from "@/lib/ppp";
import { PRO_GATE_EVENT } from "@/lib/pro-gate";
import { sharedJson } from "@/lib/shared-fetch";
import { usePppDiscount } from "@/lib/use-ppp-offer";
import { useViewer } from "@/lib/viewer";
import type { GateShot } from "@/lib/gate-shots";
import { GateStyles, MotionBuild, MotionCode, MotionLibrary } from "./pro-gate-motion";

/**
 * "Get Pro" popup (owner, 2026-12-16). Opens in place, on the same page, when someone without a paid plan clicks
 * a Pro-only action: Copy React code, Copy to Figma, Unlock with Pro, Pro icon styles (openProGate in lib/pro-gate.ts).
 * It explains what Pro unlocks. It is not the timed Lifetime offer (lifetime-popup.tsx) and never names the
 * running deal at the top.
 *
 * Buying: Pro access is sold as Lifetime today, so the button checks out the Lifetime plan. The price comes from
 * /api/site and /api/ppp like the pricing page, so it matches what Creem charges (the deal never takes the
 * regional percent). If Lifetime is closed or prices haven't loaded, the click goes to /pricing instead.
 * Texts carry data-edit keys (progate.*) for the owner's admin overrides; hide:progate turns the popup off.
 */

type Site = {
  lifetime?: { price: number; after: number };
  lifetimeOpen?: boolean;
  plans?: { lifetime?: boolean };
  deal?: { price: number } | null;
};

const ICON = { ...PRICING_ICONS } as Record<string, string>;
ICON["cancel-01"] = '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 19L5 5.001M19 5L5 18.999"/>';

function I({ name, size = 16, className }: { name: string; size?: number; className?: string }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className={className} dangerouslySetInnerHTML={{ __html: ICON[name] ?? "" }} />;
}

const fmt = (n: number) => n.toLocaleString("en-US");
const DEFAULT_VARIANT: GateVariant = "b";

export type GateVariant = "a" | "b" | "c";

export function ProGatePopup({ systems, components, shots = [] }: { systems: number; components: number; shots?: GateShot[] }) {
  const path = usePathname();
  const { signedIn } = useViewer();
  const off = usePppDiscount();
  const [site, setSite] = useState<Site | null>(null);
  const [edits, setEdits] = useState<Record<string, string>>({});
  const [open, setOpen] = useState<{ name?: string; variant: GateVariant } | null>(null);
  const ref = useRef<HTMLDialogElement>(null);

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

  const can = !!site?.lifetime && site.lifetimeOpen !== false && site.plans?.lifetime !== false && !edits["hide:progate"];
  const canRef = useRef(can);
  canRef.current = can;

  useEffect(() => {
    const on = (e: Event) => {
      if (!canRef.current) return void (location.href = "/pricing");
      const d = (e as CustomEvent<{ name?: string; variant?: GateVariant }>).detail;
      // owner 2026-12-20: three designs under review; the dev page passes one, otherwise the default
      setOpen({ name: d?.name, variant: d?.variant ?? DEFAULT_VARIANT });
    };
    window.addEventListener(PRO_GATE_EVENT, on);
    return () => window.removeEventListener(PRO_GATE_EVENT, on);
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (open && d && !d.open) d.showModal();
  }, [open]);

  if (!open || !site?.lifetime) return null;

  const full = site.deal?.price ?? site.lifetime.price;
  const price = pppPrice(full, off && !site.deal ? { discount: off } : null);
  const strike = site.deal && site.lifetime.after > full ? site.lifetime.after : off && !site.deal && price < full ? full : 0;
  const t = (key: string, text: string) => edits["progate." + key] ?? text;
  const E = (key: string) => ({ "data-edit": "progate." + key });
  const close = () => ref.current?.close();

  const ROWS: [string, string, string][] = [
    ["code", "react", "React + Tailwind code for every component"],
    ["figma", "figma", "Copy to Figma as editable layers with variables"],
    ["systems", "layers-01", `All ${systems} design systems, ${fmt(components)} components`],
    ["mcp", "ai-brain-01", "The MCP server for Claude Code, Cursor and Codex"],
    ["updates", "refresh", "Every system and update we add later"],
  ];

  const v = open.variant;
  const motion = v === "b" ? <MotionLibrary shots={shots} /> : v === "c" ? <MotionCode shot={shots[1] ?? shots[0]} /> : <MotionBuild name={open.name} />;
  const title = open.name ? `Unlock ${open.name}` : t("title", "This is a Pro component");

  const priceBlock = (center: boolean) => (
    <div className={"flex flex-wrap items-baseline gap-x-2 gap-y-1 " + (center ? "justify-center" : "")}>
      {strike > 0 && <span className="text-[16px] text-mute line-through tabular-nums">${strike}</span>}
      <span className="text-[36px] font-semibold leading-none tracking-[-0.03em] tabular-nums">${price}</span>
      <span className="text-[13px] text-mute" {...E("price-note")}>{t("price-note", "one payment, Pro access for life")}</span>
    </div>
  );
  const buy = (
    <form action="/api/checkout" method="post">
      <input type="hidden" name="option" value="lifetime" />
      <button type="submit" className="btn-ink h-11 w-full text-[14px]">
        <span {...E("cta")}>{t("cta", "Get Pro access")}</span>
      </button>
    </form>
  );
  const foot = (
    <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[12px] text-mute">
      <span className="inline-flex items-center gap-1.5">
        <I name="money-receive-square" size={14} />
        7-day refund
      </span>
      {!signedIn && (
        <Link href={"/sign-in?next=" + encodeURIComponent(path || "/")} onClick={close} className="hover:text-ink">
          Already bought? Log in
        </Link>
      )}
      <Link href="/pricing" onClick={close} className="hover:text-ink">
        Compare plans
      </Link>
    </p>
  );
  const proBadge = (
    <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-[linear-gradient(135deg,#171717,#3a2812)] px-3 text-[12px] font-medium text-white shadow-[0_0_0_1px_rgb(255_190_100/0.35),0_0_18px_-4px_rgb(255_166_60/0.7)]">
      <svg viewBox="0 0 24 24" width={13} height={13} aria-hidden="true" fill="#ffc46b"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></svg>
      Pro
    </span>
  );
  const sub = (
    <span {...E("sub")}>{t("sub", "Pro unlocks the code and the Figma layers of every Pro component.")}</span>
  );

  // Option A: centred, three pillars like a product sheet
  const COLS: [string, string, string, string][] = [
    ["c-library", "layers-01", "The whole library", `${systems} systems, ${fmt(components)} components`],
    ["c-ways", "code", "Every way in", "React code, Figma layers, MCP"],
    ["c-good", "infinity-01", "Yours for good", "Every update, commercial use"],
  ];
  const offerA = (
    <div className="flex flex-col items-center text-center">
      {proBadge}
      <h2 id="pro-gate-h" className="mt-4 text-balance text-[26px] font-semibold leading-tight tracking-[-0.025em]">{title}</h2>
      <p className="mt-2 max-w-[340px] text-[14px] leading-relaxed text-ink-2">{sub}</p>
      <ul className="mt-7 grid w-full grid-cols-3 divide-x divide-hair">
        {COLS.map(([key, icon, h, b]) => (
          <li key={key} className="flex flex-col items-center gap-1.5 px-2">
            <I name={icon} size={20} className="text-ink-2" />
            <span className="mt-1 text-[13px] font-medium" {...E(key + "-h")}>{t(key + "-h", h)}</span>
            <span className="text-[12px] leading-snug text-mute" {...E(key + "-b")}>{t(key + "-b", b)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8 w-full">{priceBlock(true)}</div>
      <div className="mt-5 w-full max-w-[340px]">{buy}</div>
      <div className="mt-4">{foot}</div>
    </div>
  );

  // Option B: left aligned, the five things Pro unlocks as a checklist
  const offerB = (
    <div className="flex flex-col">
      <div>{proBadge}</div>
      <h2 id="pro-gate-h" className="mt-4 pr-6 text-[24px] font-semibold leading-tight tracking-[-0.025em]">{title}</h2>
      <p className="mt-1.5 text-[14px] leading-relaxed text-ink-2">{sub}</p>
      <ul className="mt-5 space-y-2.5">
        {ROWS.map(([key, icon, text]) => (
          <li key={key} className="flex items-center gap-2.5 text-[14px]">
            <span className="grid size-7 shrink-0 place-items-center rounded-[8px] bg-tile text-ink-2">
              <I name={icon} size={16} />
            </span>
            <span {...E("row-" + key)}>{t("row-" + key, text)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 rounded-[14px] bg-tile p-4">
        {priceBlock(false)}
        <div className="mt-4">{buy}</div>
      </div>
      <div className="mt-3">{foot}</div>
    </div>
  );

  // Option C: short and direct, price first; the motion on the left does the explaining
  const CHIPS: [string, string][] = [
    ["react", "React + Tailwind"],
    ["figma", "Figma layers"],
    ["ai-brain-01", "MCP for agents"],
    ["refresh", "Lifetime updates"],
  ];
  const offerC = (
    <div className="flex flex-col">
      <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-mute">Ingot Pro</p>
      <h2 id="pro-gate-h" className="mt-2 pr-6 text-[28px] font-semibold leading-[1.1] tracking-[-0.03em]">{title}</h2>
      <p className="mt-2 text-[14px] leading-relaxed text-ink-2">{sub}</p>
      <ul className="mt-5 flex flex-wrap gap-1.5">
        {CHIPS.map(([icon, text]) => (
          <li key={icon} className="inline-flex h-8 items-center gap-1.5 rounded-full bg-chip px-3 text-[13px]">
            <I name={icon} size={15} className="text-ink-2" />
            {text}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-8">
        {priceBlock(false)}
        <div className="mt-4">{buy}</div>
        <div className="mt-3">{foot}</div>
      </div>
    </div>
  );

  return (
    <dialog
      id="pro-gate"
      ref={ref}
      aria-labelledby="pro-gate-h"
      onClose={() => setOpen(null)}
      onClick={(e) => e.target === e.currentTarget && close()}
      className="lifetime-offer m-0 mt-auto w-full max-w-none bg-transparent p-0 text-ink backdrop:bg-black/45 backdrop:backdrop-blur-[2px] sm:m-auto sm:w-[min(920px,calc(100vw-48px))]"
    >
      <GateStyles />
      <div className="relative grid overflow-hidden rounded-t-[20px] bg-card shadow-[0_30px_80px_-20px_rgb(0_0_0/0.45)] sm:rounded-[22px] md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 z-10 grid size-8 place-items-center rounded-full text-mute transition-colors hover:bg-chip hover:text-ink">
          <I name="cancel-01" size={16} />
        </button>
        <div className="hidden min-h-[540px] p-2.5 md:block">
          <div className="h-full overflow-hidden rounded-[16px]">{motion}</div>
        </div>
        <div className="flex flex-col justify-center p-5 sm:p-8">{v === "b" ? offerB : v === "c" ? offerC : offerA}</div>
      </div>
    </dialog>
  );
}
