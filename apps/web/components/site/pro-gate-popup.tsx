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

export function ProGatePopup({ systems, components }: { systems: number; components: number }) {
  const path = usePathname();
  const { signedIn } = useViewer();
  const off = usePppDiscount();
  const [site, setSite] = useState<Site | null>(null);
  const [edits, setEdits] = useState<Record<string, string>>({});
  const [open, setOpen] = useState<{ name?: string } | null>(null);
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
      setOpen({ name: (e as CustomEvent<{ name?: string }>).detail?.name });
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

  return (
    <dialog
      id="pro-gate"
      ref={ref}
      aria-labelledby="pro-gate-h"
      onClose={() => setOpen(null)}
      onClick={(e) => e.target === e.currentTarget && close()}
      className="lifetime-offer m-0 mt-auto w-full max-w-none bg-transparent p-0 text-ink backdrop:bg-black/45 backdrop:backdrop-blur-[2px] sm:m-auto sm:w-[420px]"
    >
      <div className="relative rounded-t-[20px] border border-hair-2 bg-card p-5 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.45)] sm:rounded-[20px] sm:p-6">
        <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 grid size-8 place-items-center rounded-full text-mute transition-colors hover:bg-chip hover:text-ink">
          <I name="cancel-01" size={16} />
        </button>

        <span className="grid size-10 place-items-center rounded-[12px] bg-chip text-ink">
          <I name="key-01" size={20} />
        </span>
        <h2 id="pro-gate-h" className="mt-4 pr-8 text-[22px] font-semibold leading-tight tracking-[-0.02em]">
          <span {...E("title")}>{t("title", "This is a Pro component")}</span>
        </h2>
        <p className="mt-1.5 text-[14px] leading-relaxed text-ink-2">
          {open.name ? <>&ldquo;{open.name}&rdquo; is part of a Pro design system. </> : null}
          <span {...E("sub")}>{t("sub", "Pro unlocks the code and the Figma layers of every Pro component.")}</span>
        </p>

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

        <div className="mt-6 flex items-baseline gap-2">
          {strike > 0 && <span className="text-[16px] text-mute line-through tabular-nums">${strike}</span>}
          <span className="text-[32px] font-semibold leading-none tracking-[-0.03em] tabular-nums">${price}</span>
          <span className="text-[13px] text-mute" {...E("price-note")}>{t("price-note", "one payment, Pro access for life")}</span>
        </div>

        <form action="/api/checkout" method="post" className="mt-4">
          <input type="hidden" name="option" value="lifetime" />
          <button type="submit" className="btn-ink h-11 w-full text-[14px]">
            <span {...E("cta")}>{t("cta", "Get Pro access")}</span>
          </button>
        </form>

        <p className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[12px] text-mute">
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
      </div>
    </dialog>
  );
}
