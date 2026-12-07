"use client";
import { useEffect, useState } from "react";
import { sharedJson } from "@/lib/shared-fetch";
import { pppPrice } from "@/lib/ppp";
import { usePppDiscount } from "@/lib/use-ppp-offer";
import { useViewer } from "@/lib/viewer";
import { Btn } from "./ui";

type SiteLife = { lifetime?: { price: number }; lifetimeOpen?: boolean; deal?: { price: number } | null };

/**
 * The Ingot Lifetime price as the visitor would pay it, the same rule as the hero's Buy Lifetime button:
 * the home page is prerendered, so the live price comes from /api/site and the regional percent from /api/ppp;
 * the launch deal never takes the regional percent; whole dollars.
 */
export function LifetimePrice({ fallback }: { fallback: number }) {
  const [site, setSite] = useState<SiteLife | null | undefined>(undefined);
  const off = usePppDiscount();
  useEffect(() => {
    let alive = true;
    sharedJson<SiteLife>("/api/site").then((d) => alive && setSite(d));
    return () => {
      alive = false;
    };
  }, []);
  const full = site?.deal?.price ?? site?.lifetime?.price ?? fallback;
  const price = pppPrice(full, off && !site?.deal ? { discount: off } : null);
  return <>${price}</>;
}

/** "Get Lifetime" for visitors; people who already paid see the components instead (never sell them what they own). */
export function ComparisonCta() {
  const { paid } = useViewer();
  return paid ? (
    <Btn href="/components">Browse components</Btn>
  ) : (
    <Btn href="/pricing">Get Lifetime</Btn>
  );
}
