import type { Metadata } from "next";
import { LibraryPage } from "@/components/site/library-page";

// The home page for signed-in visitors: the library home they had before the v4 redesign (owner 2026-12-08).
// proxy.ts rewrites "/" here when a session cookie is present, so the address bar stays "/". Never indexed:
// search engines only see the signed-out v4 home at "/".
export const metadata: Metadata = { robots: { index: false, follow: true }, alternates: { canonical: "/" } };

export default function SignedInHome() {
  return <LibraryPage home />;
}
