import type { Metadata } from "next";
import { HUBS } from "@/lib/hubs";
import { entries } from "@/lib/library";
import { railCounts, railSystems } from "@/components/site/rail";
import { Options } from "./options";

// Internal preview for the owner: not linked anywhere, not in the sitemap, noindex + nofollow.
export const metadata: Metadata = { title: "Sidebar options", robots: { index: false, follow: false } };

export default function SidebarOptionsPage() {
  const hubs = HUBS.map((h) => ({
    slug: h.slug,
    name: h.h1,
    count: h.slugs ? h.slugs.length : entries.filter((e) => e.category === h.category).length,
  }));
  return (
    <div className="mx-auto max-w-[1180px] pb-24">
      <h1 className="page-title">Sidebar options</h1>
      <p className="page-sub mt-1 max-w-[640px]">
        Four ways to make the sidebar easier to explore, all in the current look (232px rail, 13px rows, tile highlight, stroke icons). Each one is clickable: open groups, switch sections, focus search.
      </p>
      <Options systems={railSystems} counts={railCounts} hubs={hubs} />
    </div>
  );
}
