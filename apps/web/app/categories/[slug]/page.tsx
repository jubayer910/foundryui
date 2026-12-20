import type { Metadata } from "next";
import { ed, edv, sec } from "@/lib/content/edit";
import Link from "next/link";
import { notFound } from "next/navigation";
import { entries, hasCode, type Entry } from "@/lib/library";
import { HUBS, getHub } from "@/lib/hubs";
import { getPost, posts } from "@/lib/blog";
import { Browser } from "@/components/site/browser";
import { railSystems } from "@/components/site/rail";
import { clientEntries } from "@/lib/seo-entries";
import { INDUSTRIES } from "@/app/systems/fit";
import { JsonLd, ORG_ID, abs, breadcrumbLd, faqLd, fmt, isPart, pageMeta } from "@/lib/seo";

export const dynamicParams = false;
const BUILD_DAY = Math.floor(Date.now() / 86_400_000);

export function generateStaticParams() {
  return HUBS.map((h) => ({ slug: h.slug }));
}

const listFor = (h: { category: string; slugs?: string[] }) =>
  h.slugs ? entries.filter((e) => h.slugs!.includes(e.slug)) : entries.filter((e) => e.category === h.category && !isPart(e.name));

export async function generateMetadata({ params }: PageProps<"/categories/[slug]">): Promise<Metadata> {
  const h = getHub((await params).slug);
  if (!h) return {};
  const list = listFor(h);
  return pageMeta({
    title: h.title,
    description: `${fmt(list.length)} ${h.h1.toLowerCase()} components from nine dashboard design systems, ${fmt(list.filter(hasCode).length)} with React + Tailwind code checked against Figma. ${h.intro.split(". ")[0]}.`,
    path: "/categories/" + h.slug,
  });
}

/**
 * Order for the first screen of a hub: free and Pro mixed, not all free first (owner, 2026-11-27).
 * Coded items lead inside each group. Pro items go round the systems so no system runs in a row.
 * Rhythm: free, Pro, free, then Pro, Pro, free over and over until the free ones run out, then the rest of Pro.
 */
function mixFreePro(list: Entry[]) {
  const coded = (xs: Entry[]) => [...xs.filter(hasCode), ...xs.filter((e) => !hasCode(e))];
  const free = coded(list.filter((e) => e.tier === "free"));
  const by = new Map<string, Entry[]>();
  for (const e of coded(list.filter((e) => e.tier !== "free"))) (by.get(e.system) ?? by.set(e.system, []).get(e.system)!).push(e);
  const pro: Entry[] = [];
  for (let i = 0; pro.length < list.length - free.length; i++) for (const xs of by.values()) if (xs[i]) pro.push(xs[i]);
  const out: Entry[] = [];
  const take = (xs: Entry[], n: number) => out.push(...xs.splice(0, n));
  take(free, 1); take(pro, 1); take(free, 1);
  while (free.length || pro.length) { take(pro, 2); take(free, 1); }
  return out;
}

export default async function HubPage({ params }: PageProps<"/categories/[slug]">) {
  const h = getHub((await params).slug);
  if (!h) notFound();
  const list = listFor(h);
  const coded = list.filter(hasCode);
  const featured = mixFreePro(list).slice(0, 24);
  const guide = h.guide ? getPost(h.guide) : undefined;
  const more = posts.filter((p) => p.slug !== h.guide).slice(0, 2);
  const url = "/categories/" + h.slug;
  const k = "hub." + h.slug;

  const top = (
    <div className="mb-6">
      <nav className="flex items-center gap-1 text-[12px] text-mute" aria-label="Breadcrumb">
        <Link href="/components" className="hover:text-ink">Components</Link>
        <span aria-hidden="true">/</span>
        <Link href="/categories" className="hover:text-ink">Categories</Link>
      </nav>
      <div {...sec(k + ".top", "Top of page")}>
      <header className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <h1 className="page-title" {...ed(k + ".title")}>{h.h1}</h1>
        <p className="page-sub">{fmt(list.length)} components, {fmt(coded.length)} with React code</p>
      </header>
      <p className="mt-3 max-w-2xl text-[13px] leading-snug text-mute" {...ed(k + ".intro")}>{h.intro}</p>
      <p className="mt-3 flex flex-wrap gap-1.5 text-[12px]">
        {h.uses.map((u) => (
          <span key={u} className="rounded-full bg-chip px-2.5 py-0.5" {...edv(k + ".use", u)}>{u}</span>
        ))}
      </p>
      </div>

    </div>
  );

  return (
    <div className="max-w-[1400px]">
      <JsonLd
        data={[
          breadcrumbLd([["Components", "/"], ["Categories", "/categories"], [h.h1, url]]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: h.h1,
            description: h.intro,
            url: abs(url),
            publisher: { "@id": ORG_ID },
            mainEntity: { "@type": "ItemList", numberOfItems: list.length, itemListElement: featured.map((e, i) => ({ "@type": "ListItem", position: i + 1, url: abs("/components/" + e.slug), name: e.name })) },
          },
          faqLd(h.faq),
        ]}
      />
      {/* The whole category as a gallery: search, industry chips and every library filter. Owner 2026-12-20: a name index
          beside it (every component of the category by name, click to filter), shadcn AI Elements / affectUI style. */}
      <section aria-label={h.h1} {...sec(k + ".browser", "Search and filters")}>
        <Browser
          entries={clientEntries(list)}
          categories={[h.category]}
          systems={railSystems.filter((r) => list.some((e) => e.system === r.slug))}
          industries={INDUSTRIES.filter((i) => list.some((e) => e.system === i.system))}
          seedDay={BUILD_DAY}
          nameIndex
          top={top}
        />
      </section>

      <section className="mt-12 max-w-3xl lg:ml-[248px]" aria-labelledby="hub-faq" {...sec(k + ".faq", "Questions (FAQ)")}>
        <h2 id="hub-faq" className="text-[13px] font-medium" {...ed(k + ".faq.title")}>Questions</h2>
        <div className="mt-3 border-t border-hair">
          {h.faq.map((f, i) => (
            <div key={f.q} className="border-b border-hair py-3">
              <h3 className="text-[13px] font-medium" {...ed(`${k}.faq.q${i + 1}`)}>{f.q}</h3>
              <p className="mt-1 text-[13px] leading-snug text-mute" {...ed(`${k}.faq.a${i + 1}`)}>{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {(guide || more.length > 0) && (
        <section className="mt-12 lg:ml-[248px]" aria-labelledby="hub-guides" {...sec(k + ".guides", "Guides")}>
          <h2 id="hub-guides" className="text-[13px] font-medium" {...ed(k + ".guides.title")}>Guides</h2>
          <ul className="mt-3 grid gap-3 md:grid-cols-3">
            {[...(guide ? [guide] : []), ...more].slice(0, 3).map((p) => (
              <li key={p.slug}><Link href={"/blog/" + p.slug} className="card block h-full p-4 text-[13px] font-medium leading-snug hover:bg-tile">{p.title}</Link></li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
