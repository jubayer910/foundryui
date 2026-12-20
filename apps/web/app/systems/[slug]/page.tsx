import { WelcomeBanner } from "@/components/site/welcome-banner";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSystem, items, systems } from "@/lib/catalog";
import { figmaCount } from "@/lib/figma-library";
import { Browser } from "@/components/site/browser";
import { railSystems } from "@/components/site/rail";
import { CATEGORIES, codeCount, entries } from "@/lib/library";
import { Preview } from "@/components/site/preview";
import { clientEntries } from "@/lib/seo-entries";
import { postsFor } from "@/lib/blog";
import { JsonLd, ORG_ID, abs, breadcrumbLd, clip, fmt, pageMeta } from "@/lib/seo";
import { SystemShowcase } from "@/components/showcase/system-showcase";
import { fitFor, lc, shotSrc } from "../fit";
import { NEW_SYSTEMS } from "@/lib/new-systems";
import { SystemHeader } from "@/components/site/system-header";

/** Day the page was rendered: seeds the library order so server HTML and first client render match. */
const BUILD_DAY = Math.floor(Date.now() / 86_400_000);

export function generateStaticParams() {
  return systems.map((s) => ({ slug: s.slug }));
}

const DOMAIN: Record<string, string> = {
  loopo: "audience and revenue analytics",
  mailpulse: "newsletter and email marketing",
  auton: "AI agent governance and operations",
  axon: "workflow automation and AI pipelines",
  veriq: "security and compliance",
  vantage: "business admin and subscriptions",
  montra: "business finance and cash flow",
  spendix: "company spend, cards and approvals",
  abotix: "AI security and threat operations",
  vigil: "video security, cameras and access control",
  hue: "AI agent evaluation and testing",
  nuvio: "AI marketing, campaigns and content",
};

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/systems/[slug]">): Promise<Metadata> {
  const s = getSystem((await params).slug);
  if (!s) return {};
  const coded = (s.status === "live" ? items.length : 0) + codeCount(s.slug);
  const f = fitFor(s.slug);
  const type = f ? f.seoType : "Dashboard";
  return pageMeta({
    title: `${s.name}: ${type} dashboard template, React + Figma`,
    description: clip(`The ${s.name} ${lc(type)} dashboard template, for ${lc(f?.goodFor ?? DOMAIN[s.slug] ?? "dashboards")}. ${fmt(figmaCount(s.slug))} Figma components, ${fmt(coded)} in React checked against Figma. ${s.tier === "free" ? "Free." : "In Pro."}`, 160),
    path: "/systems/" + s.slug,
    image: "/systems/" + s.slug + "/opengraph-image",
  });
}

export default async function SystemPage({ params }: PageProps<"/systems/[slug]">) {
  const s = getSystem((await params).slug);
  if (!s) notFound();
  const coded = (s.status === "live" ? items.length : 0) + codeCount(s.slug);
  const live = coded > 0;
  const fit = fitFor(s.slug);
  // Only this system's entries go to the client browser (was the whole library).
  const own = entries.filter((e) => e.system === s.slug);
  const guides = postsFor({ system: s.slug }, 4);
  const byCat = CATEGORIES.map((c) => [c, own.filter((e) => e.category === c).sort((a, b) => a.name.localeCompare(b.name))] as const).filter(([, l]) => l.length);
  const ld = [
    breadcrumbLd([["Ingot UI", "/"], ["Systems", "/systems"], [s.name, "/systems/" + s.slug]]),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: s.name + " design system",
      description: s.description,
      url: abs("/systems/" + s.slug),
      ...(fit ? { primaryImageOfPage: { "@type": "ImageObject", contentUrl: abs(shotSrc(s.slug)), width: fit.w, height: fit.h } } : {}),
      isPartOf: { "@id": abs("/#website") },
      publisher: { "@id": ORG_ID },
      mainEntity: { "@type": "ItemList", numberOfItems: own.length, itemListElement: own.slice(0, 50).map((e, i) => ({ "@type": "ListItem", position: i + 1, url: abs("/components/" + e.slug), name: e.name })) },
    },
  ];
  const rows: [string, string][] = [
    ["Status", live ? "Code and Figma" : "Figma ready"],
    ["Plan", s.tier === "free" ? "Free" : "Pro"],
    ["In Figma", String(figmaCount(s.slug))],
    ["With code", String(coded)],
    ["Typeface", s.font],
    ["Accent", s.accent],
  ];
  return (
    <div className="max-w-[1400px]">
      <JsonLd data={ld} />
      {/* owner 2026-12-20: the system's name and details sit on top, the components below with the side filters of
          the Components page; the "In the Figma library" count grid is gone */}
      <SystemHeader v="c" slug={s.slug} name={s.name} tagline={s.tagline} description={s.description} rows={rows} tier={s.tier} live={live} newUntil={NEW_SYSTEMS[s.slug]} shot={fit ? { src: shotSrc(s.slug), w: fit.w, h: fit.h } : null} />

      <div className="mt-10 min-w-0">
        <WelcomeBanner system={s.slug} name={s.name} />
        <SystemShowcase system={s.slug} name={s.name} />
        {s.status === "live" && (
          <section className="mb-10">
            <h2 className="text-[13px] font-medium">Foundations</h2>
            <div className="mt-3 overflow-hidden rounded-[8px] shadow-[0_0_0_1px_var(--color-hair-2)]">
              <Preview slug="tokens" />
            </div>
          </section>
        )}

        <section>
          <h2 className="sr-only">Browse {s.name}</h2>
          <Browser entries={clientEntries(own)} categories={CATEGORIES} systems={railSystems.filter((r) => r.slug === s.slug)} initialSystem={s.slug} seedDay={BUILD_DAY} sideFilters="b" />
        </section>

        <section className="mt-12" aria-labelledby="all-components">
          <details className="card">
            <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-[13px] font-medium">
              <h2 id="all-components" className="font-medium">All {s.name} components, A to Z <span className="text-mute">{own.length}</span></h2>
              <span className="text-[12px] text-mute">Show list</span>
            </summary>
            <div className="grid gap-x-6 gap-y-5 border-t border-hair p-4 sm:grid-cols-2 xl:grid-cols-3">
              {byCat.map(([c, list]) => (
                <div key={c}>
                  <h3 className="text-[12px] text-mute">{c} <span className="tabular-nums">{list.length}</span></h3>
                  <ul className="mt-1">
                    {list.map((e) => (
                      <li key={e.slug}><Link href={"/components/" + e.slug} className="block truncate py-0.5 text-[13px] hover:underline">{e.name}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        </section>

        {guides.length > 0 && (
          <section className="mt-10" aria-labelledby="system-guides">
            <h2 id="system-guides" className="text-[13px] font-medium">Guides that use {s.name}</h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {guides.map((p) => (
                <li key={p.slug}><Link href={"/blog/" + p.slug} className="card block p-4 text-[13px] font-medium leading-snug hover:bg-tile">{p.title}</Link></li>
              ))}
            </ul>
          </section>
        )}

        {!live && (
          <div className="mt-10 rounded-[8px] bg-tile px-6 py-10 text-center">
            <p className="text-[14px] font-medium">{s.name} in code is next</p>
            <p className="mx-auto mt-1 max-w-md text-[13px] leading-snug text-mute">
              The components are drawn and checked in Figma. They are being converted to React and compared against the Figma originals before they appear here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
