"use client";
import { usePathname } from "next/navigation";
import { HoverLink as Link } from "./hover-link";
import { useViewer } from "@/lib/viewer";

// The signed-out home (v4) has its own footer with these links, so the rail keeps just X and Discord there.
// Signed-in visitors get the library home at "/" (proxy.ts), which has no footer, so they keep the links.

/** About, Changelog, Support, Resources, Docs: shown in the rail on every page that has no site footer. */
export function RailFooterLinks() {
  const path = usePathname();
  const { signedIn } = useViewer();
  if (path === "/" && !signedIn) return null;
  return (
    <>
      <Link href="/about" className="inline-flex min-h-6 items-center hover:text-ink">About</Link>
      <Link href="/changelog" className="inline-flex min-h-6 items-center hover:text-ink">Changelog</Link>
      <Link href="/support" className="inline-flex min-h-6 items-center hover:text-ink">Support</Link>
      <Link href="/blog" className="inline-flex min-h-6 items-center hover:text-ink">Resources</Link>
      <Link href="/docs" className="inline-flex min-h-6 items-center hover:text-ink">Docs and CLI</Link>
    </>
  );
}
