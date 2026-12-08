"use client";
import Link from "next/link";
import { useViewer } from "@/lib/viewer";
import { ArrowRight } from "./ui";
import { ed, edl } from "@/lib/content/edit";

/** "Start for free" in the final CTA, hidden for signed-in visitors like the hero's (hero/hero-start-button.tsx). */
export function CtaStartButton({ className }: { className: string }) {
  const { signedIn } = useViewer();
  if (signedIn) return null;
  return (
    <Link href="/sign-up" {...edl("home.cta.primary")} className={className}>
      <span {...ed("home.cta.primary")}>Start for free</span>
      <ArrowRight size={14} />
    </Link>
  );
}
