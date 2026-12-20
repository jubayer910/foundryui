import type { Metadata } from "next";
import Link from "next/link";
import { LibraryPage } from "@/components/site/library-page";
import { NOINDEX } from "@/lib/seo";

// Owner 2026-12-20: three versions of the filter column on /components, side by side. Local review page only.
export const metadata: Metadata = { title: "Filter options", robots: NOINDEX };

const TABS = [
  ["a", "Option A · open list"],
  ["b", "Option B · facets + chips"],
  ["c", "Option C · tiles"],
] as const;

export default async function FiltersPage({ searchParams }: { searchParams: Promise<{ v?: string }> }) {
  const v = (await searchParams).v;
  const variant = v === "a" || v === "c" ? v : "b";
  return (
    <div>
      <nav className="mb-6 inline-flex gap-1 rounded-[12px] bg-chip p-1">
        {TABS.map(([k, label]) => (
          <Link key={k} href={"/dev/filters?v=" + k} className={"rounded-[8px] px-3 py-1.5 text-[13px] " + (variant === k ? "bg-card text-ink shadow-[0_0_0_1px_var(--color-hair-2)]" : "text-mute hover:text-ink")}>
            {label}
          </Link>
        ))}
      </nav>
      <LibraryPage key={variant} intro={false} sideFilters={variant} />
    </div>
  );
}
