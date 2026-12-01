import type { Metadata } from "next";
import { PageHero } from "@/components/site/hero/page-hero";
import { NOINDEX } from "@/lib/seo";
import { entries } from "@/lib/library";
import { SavedList } from "@/components/site/saved-list";

export const metadata: Metadata = { title: "Saved and recent", robots: NOINDEX };

export default function SavedPage() {
  return (
    <div>
      <PageHero art="saved" title="Saved and recent" sub="Your shortlist and everything you copied, kept in this browser." />
      <SavedList items={entries} />
    </div>
  );
}
