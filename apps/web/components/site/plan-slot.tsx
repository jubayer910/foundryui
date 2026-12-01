"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { useViewer } from "@/lib/viewer";

type Card = "free" | "pro" | "lifetime";
const NAME: Record<string, string> = { free: "Free", pro: "Pro", team: "Team", lifetime: "Lifetime" };
// what each plan already covers: Team counts as Pro, Lifetime covers Pro and Free
const COVERS: Record<string, Card[]> = { free: ["free"], pro: ["free", "pro"], team: ["free", "pro"], lifetime: ["free", "pro", "lifetime"] };

/**
 * The button at the bottom of a pricing card. The page is static, so the viewer's plan is read in the browser:
 * the card for the plan they're on says "Your plan", cards their plan already covers say so, and only real
 * upgrades keep the buy button (children).
 */
export function PlanSlot({ card, children }: { card: Card; children: ReactNode }) {
  const { me } = useViewer();
  if (!me) return <>{children}</>;
  const plan = me.plan in COVERS ? me.plan : "free";
  const mine = plan === card || (plan === "team" && card === "pro");
  if (mine)
    return (
      <Link href="/account" className="mt-6 flex h-9 w-full items-center justify-center rounded-full bg-tile text-[13px] font-medium text-ink">
        Your plan
      </Link>
    );
  if (COVERS[plan].includes(card))
    return <p className="mt-6 flex h-9 w-full items-center justify-center rounded-full bg-tile text-[13px] text-ink-2">Included in your {NAME[plan]} plan</p>;
  return <>{children}</>;
}
