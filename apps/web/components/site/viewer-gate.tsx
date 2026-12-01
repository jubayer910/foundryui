"use client";
import type { ReactNode } from "react";
import { useViewer } from "@/lib/viewer";

/**
 * Marketing blocks for people who haven't signed up (or bought) yet. They stay in the prerendered HTML, so Google
 * and new visitors see them; an existing user's browser drops them before paint.
 */
export function SignedOutOnly({ children }: { children: ReactNode }) {
  const { signedIn } = useViewer();
  return signedIn ? null : <>{children}</>;
}

export function NotPaidOnly({ children }: { children: ReactNode }) {
  const { paid } = useViewer();
  return paid ? null : <>{children}</>;
}
