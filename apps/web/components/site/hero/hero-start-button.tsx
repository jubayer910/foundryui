"use client";
import Link from "next/link";
import type { ComponentProps } from "react";
import { useViewer } from "@/lib/viewer";

/** "Start for free" in the home hero, only for visitors who are not signed in yet: someone with an account already started. */
export function HeroStartButton(props: Omit<ComponentProps<typeof Link>, "href">) {
  const { signedIn } = useViewer();
  if (signedIn) return null;
  return (
    <Link href="/sign-up" {...props}>
      Start for free
    </Link>
  );
}
