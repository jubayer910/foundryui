"use client";
import Link from "next/link";
import { useViewer } from "@/lib/viewer";
import { ArrowRight } from "./ui";

/** "Start for free" in the final CTA, hidden for signed-in visitors like the hero's (hero/hero-start-button.tsx). */
export function CtaStartButton({ className }: { className: string }) {
  const { signedIn } = useViewer();
  if (signedIn) return null;
  return (
    <Link href="/sign-up" className={className}>
      <span>Start for free</span>
      <ArrowRight size={14} />
    </Link>
  );
}
