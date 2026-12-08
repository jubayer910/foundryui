import Link from "next/link";
import { edl, edv } from "@/lib/content/edit";
import { entries, getFigmaItem } from "@/lib/library";
import { TEMPLATES } from "@/components/site/templates/data";
import { fmt } from "@/lib/seo";
import { Btn, Section } from "./ui";
import { CategoryPreview } from "./categories-live";

/**
 * "Every part of a dashboard" (Figma s06): six category tiles, each the real component rendered live from its
 * coded preview (dark version in dark mode) on the tile fill, building itself in a loop like the components section, with the category name and its real count, then a
 * link to every category. Each pick is a QA-passed coded component with a dark preview, sized to read clearly
 * in a small tile.
 */
type Tile = { name: string; href: string; slug: string; count: number; frame?: boolean; still?: boolean };

const inCategory = (c: string) => entries.filter((e) => e.category === c).length;

const TILES: Tile[] = [
  // the templates count is what /templates lists; the whole page, framed like a screen, without the build-in
  // (owner, 2026-12-08: one full template, nothing cut)
  { name: "Templates", href: "/categories/page-templates", slug: "montra-dashboard-page-3821482", count: TEMPLATES.length, frame: true, still: true },
  // detailed picks (owner, 2026-12-08: "more creative, not basic"), each shown whole: never cut by the tile
  { name: "Charts", href: "/charts", slug: "abotix-attack-graph-card-826819", count: inCategory("Charts") },
  { name: "KPI and stats", href: "/categories/kpi-cards", slug: "montra-system-status-card-3823780", count: inCategory("KPI and stats") },
  { name: "Tables and lists", href: "/categories/tables", slug: "spendix-request-table-3634109", count: inCategory("Tables and lists") },
  { name: "Cards and panels", href: "/categories/cards", slug: "spendix-wallet-card-6530078", count: inCategory("Cards and panels") },
  { name: "Modals", href: "/categories/modals", slug: "axon-add-a-connector-modal-73337940", count: inCategory("Modals") },
];

function CategoryTile({ t, index }: { t: Tile; index: number }) {
  const f = getFigmaItem(t.slug);
  return (
    <Link href={t.href} className="group flex min-w-0 flex-col gap-3" {...edl(`home.categories.${t.slug.split("-")[0]}-${index}`)}>
      {f && <CategoryPreview system={f.system} slug={f.slug} alt={`${f.name} preview`} frame={t.frame} animate={!t.still} index={index} />}
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-[13px] font-medium leading-[18px] text-ink" {...edv("home.categories", t.name)}>{t.name}</span>
        <span className="text-[12px] leading-[16.8px] text-ink/45 tabular-nums">{fmt(t.count)}</span>
      </span>
    </Link>
  );
}

export function HomeCategories() {
  return (
    <Section id="categories" label="Categories" title="Every part of a dashboard">
      <div className="mt-12 grid gap-x-4 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        {TILES.map((t, i) => (
          <CategoryTile key={t.name} t={t} index={i} />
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
