import Link from "next/link";
import { entries, getFigmaItem } from "@/lib/library";
import { TEMPLATES } from "@/components/site/templates/data";
import { fmt } from "@/lib/seo";
import { Btn, Section } from "./ui";
import { CategoryPreview } from "./categories-live";

/**
 * "Every part of a dashboard" (Figma s06): six category tiles, each the real component rendered live from its
 * coded preview (dark version in dark mode) on the tile fill, with the category name and its real count, then a
 * link to every category. Each pick is a QA-passed coded component with a dark preview, sized to read clearly
 * in a small tile.
 */
type Tile = { name: string; href: string; slug: string; count: number; crop?: number };

const inCategory = (c: string) => entries.filter((e) => e.category === c).length;

const TILES: Tile[] = [
  // the templates count is what /templates lists; a page is shown as a window onto its top-left at a readable scale
  { name: "Templates", href: "/templates", slug: "montra-dashboard-page-3821482", count: TEMPLATES.length, crop: 0.4 },
  { name: "Charts", href: "/charts", slug: "loopo-sources-18845767", count: inCategory("Charts") },
  { name: "KPI and stats", href: "/categories/kpi-cards", slug: "loopo-step-stats-18852767", count: inCategory("KPI and stats") },
  { name: "Tables and lists", href: "/categories/tables", slug: "mailpulse-top-locations-13829549", count: inCategory("Tables and lists") },
  { name: "Cards and panels", href: "/categories/cards", slug: "loopo-stripe-integration-card-18953517", count: inCategory("Cards and panels") },
  { name: "Modals", href: "/categories/modals", slug: "mailpulse-pause-automation-modal-13928941", count: inCategory("Modals") },
];

function CategoryTile({ t }: { t: Tile }) {
  const f = getFigmaItem(t.slug);
  return (
    <Link href={t.href} className="group flex min-w-0 flex-col gap-3">
      {f && <CategoryPreview system={f.system} slug={f.slug} alt={`${f.name} preview`} crop={t.crop} />}
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-[13px] font-medium leading-[18px] text-ink">{t.name}</span>
        <span className="text-[12px] leading-[16.8px] text-ink/45 tabular-nums">{fmt(t.count)}</span>
      </span>
    </Link>
  );
}

export function HomeCategories() {
  return (
    <Section id="categories" title="Every part of a dashboard">
      <div className="mt-12 grid gap-x-4 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        {TILES.map((t) => (
          <CategoryTile key={t.name} t={t} />
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <Btn href="/components" kind="secondary">
          All categories
        </Btn>
      </div>
    </Section>
  );
}
