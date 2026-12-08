"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { sharedJson } from "@/lib/shared-fetch";
import { useViewer } from "@/lib/viewer";

type Site = {
  lifetime?: { price: number; after: number };
  lifetimeOpen?: boolean;
  deal?: { price: number; endsAt: string | null; name?: string } | null;
  offerBox?: boolean;
};

const usd = (n: number) => "$" + (Number.isInteger(n) ? n : n.toFixed(2));
const endDay = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

/**
 * Under the preview of a free component: what the paid plan adds, with the live Lifetime price (owner, 2026-12-08).
 * Free components bring the traffic (one free Montra screen took 288 visitors from X on Dec 7), and nothing on the
 * page said the rest of the system is in Lifetime. Prices come from /api/site, the same source as the top bar and
 * /pricing, so the price shown is the price Creem charges. Hidden for people who already paid and when Lifetime is closed.
 */
export function FreeItemOffer({ system, systemCount, freeSystem, systems, total }: { system: string; systemCount: number; freeSystem: boolean; systems: number; total: number }) {
  const { paid } = useViewer();
  const [site, setSite] = useState<Site | null>(null);
  useEffect(() => {
    let alive = true;
    sharedJson<Site>("/api/site").then((d) => alive && setSite(d));
    return () => {
      alive = false;
    };
  }, []);
  // admin → Top bar & offers can hide the box
  if (paid || !site || site.offerBox === false || site.lifetimeOpen === false || !site.lifetime) return null;
  const price = site.deal?.price ?? site.lifetime.price;
  const after = site.lifetime.after;
  const strike = site.deal && after > price ? usd(after) : null;
  const fmt = (n: number) => n.toLocaleString("en-US");
  const title = freeSystem ? `${system} is free. Lifetime adds the other ${systems - 1} systems.` : `This screen is free. The full ${system} system is in Lifetime.`;
  const body = freeSystem
    ? `All ${systems} design systems, ${fmt(total)} components in React and Figma, and every future update, for one payment.`
    : `All ${fmt(systemCount)} ${system} components in React and Figma, plus every other design system (${systems} in all) and every future update, for one payment.`;
  return (
    <section aria-labelledby="free-offer-h" className="mt-6 flex flex-col gap-5 rounded-[12px] bg-tile p-5 md:flex-row md:items-center md:justify-between md:gap-8 md:p-6">
      <div className="min-w-0 max-w-[620px]">
        <h2 id="free-offer-h" className="text-[16px] font-medium leading-snug tracking-[-0.01em]">
          {title}
        </h2>
        <p className="mt-1.5 text-[13px] leading-relaxed text-ink-2">{body}</p>
      </div>
      <div className="flex shrink-0 flex-col gap-2 md:items-end">
        <p className="flex items-baseline gap-2">
          {strike && <span className="text-[14px] text-mute line-through tabular-nums">{strike}</span>}
          <span className="text-[24px] font-medium tracking-[-0.02em] tabular-nums">{usd(price)}</span>
          <span className="text-[13px] text-mute">once</span>
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <form action="/api/checkout" method="post">
            <input type="hidden" name="option" value="lifetime" />
            <button type="submit" className="btn-ink">
              Get Lifetime for {usd(price)}
            </button>
          </form>
          <Link href="/pricing" className="btn-line">
            Compare plans
          </Link>
        </div>
        {site.deal?.endsAt && <p className="text-[12px] text-mute">{site.deal.name || "Deal"} price until {endDay(site.deal.endsAt)}, then {usd(after)}</p>}
      </div>
    </section>
  );
}
