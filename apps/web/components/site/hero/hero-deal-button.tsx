"use client";
import { sharedJson } from "@/lib/shared-fetch";
import Link from "next/link";
import { useEffect, useState } from "react";
import { pppPrice } from "@/lib/ppp";
import { usePppDiscount } from "@/lib/use-ppp-offer";
import { useViewer } from "@/lib/viewer";

type SiteLife = { lifetime?: { price: number }; lifetimeOpen?: boolean; deal?: { price: number } | null };

/**
 * Secondary hero CTA: "Buy Lifetime at $X", straight to checkout (POST /api/checkout, option lifetime), the same as
 * the Lifetime button on /pricing. The home page is prerendered, so the live price comes from /api/site and the
 * visitor's regional percent from /api/ppp: X is the same whole-dollar price the pricing page and the top bar show
 * for their country (owner, 2026-12-05). Buyers, and everyone while Lifetime is closed, get Browse components.
 */
export function HeroDealButton({ fallbackPrice }: { fallbackPrice: number }) {
  const [site, setSite] = useState<SiteLife | null | undefined>(undefined);
  const off = usePppDiscount();
  const { paid } = useViewer();
  useEffect(() => {
    let alive = true;
    sharedJson<SiteLife>("/api/site").then((d) => alive && setSite(d));
    return () => {
      alive = false;
    };
  }, []);
  const full = site === undefined ? fallbackPrice : site?.lifetimeOpen === false ? 0 : (site?.deal?.price ?? site?.lifetime?.price ?? 0);
  if (!full || paid) {
    return (
      <Link href="/components" className="hero-btn hero-btn-line">
        Browse components
      </Link>
    );
  }
  // The launch deal never takes the regional percent (checkout sends no code for it, /pricing shows it full).
  const price = pppPrice(full, off && !site?.deal ? { discount: off } : null);
  return (
    <form action="/api/checkout" method="post" className="contents">
      <input type="hidden" name="option" value="lifetime" />
      <button type="submit" className="hero-btn hero-btn-line cursor-pointer">
        {site?.deal ? "Buy lifetime deal at" : "Buy Lifetime at"}{" "}
        {/* until /api/site answers the price is the build-time default, so keep its space but hide it (owner 2026-12-18) */}
        <span className={"tabular-nums text-[#4b55e6]" + (site === undefined ? " invisible" : "")}>${price}</span>
      </button>
    </form>
  );
}
