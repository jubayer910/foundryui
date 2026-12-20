import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getFigmaItem } from "@/lib/library";
import { FigmaItemPage } from "@/components/site/figma-item-page";

// Internal preview for the owner (2026-12-20): two detail page layouts next to the live one. Not linked, noindex.
export const metadata: Metadata = { title: "Component page options", robots: { index: false, follow: false } };

const OPTIONS = [
  ["current", "Live now"],
  ["a", "Option A · docs page"],
  ["b", "Option B · details on the right"],
] as const;

export default async function Page({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ v?: string }> }) {
  const { slug } = await params;
  const v = (await searchParams).v;
  const layout = v === "a" || v === "b" ? v : "current";
  const item = getFigmaItem(slug);
  if (!item) notFound();
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-1.5 rounded-[10px] bg-tile p-1.5 text-[13px]" role="tablist" aria-label="Layout option">
        {OPTIONS.map(([k, label]) => (
          <Link key={k} href={`/dev/component-layouts/${slug}${k === "current" ? "" : "?v=" + k}`} role="tab" aria-selected={layout === k} className={"rounded-[7px] px-3 py-1.5 transition-colors " + (layout === k ? "bg-paper text-ink shadow-sm" : "text-mute hover:text-ink")}>
            {label}
          </Link>
        ))}
      </div>
      <FigmaItemPage item={item} layout={layout} pageHref={(s) => `/dev/component-layouts/${s}${layout === "current" ? "" : "?v=" + layout}`} />
    </>
  );
}
