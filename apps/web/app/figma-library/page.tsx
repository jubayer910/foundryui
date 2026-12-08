import type { Metadata } from "next";
import { ed, edv, sec } from "@/lib/content/edit";
import Link from "next/link";
import { systems } from "@/lib/catalog";
import { FIGMA_LIBRARY, FIGMA_TOTAL, figmaCount } from "@/lib/figma-library";
import { LOOPO_FIGMA_COMMUNITY } from "@/lib/brand";
import { JsonLd, ORG_ID, abs, breadcrumbLd, fmt, pageMeta } from "@/lib/seo";
import { PageHead } from "@/components/site/page-head";
import { SystemLogo } from "@/components/site/system-logo";
import { Icon } from "@/registry/components/icons";

export const metadata: Metadata = pageMeta({
  title: `Figma dashboard component library: ${fmt(FIGMA_TOTAL)} components with variables`,
  description: `${fmt(FIGMA_TOTAL)} Figma components with variables across ${systems.length} dashboard design systems. Copy any one into your file as editable layers, browse by system or category, or start with the free Loopo kit.`,
  path: "/figma-library",
});

/** Category totals across every system, largest first. */
const CATS = Object.entries(
  Object.values(FIGMA_LIBRARY).reduce<Record<string, number>>((acc, s) => {
    for (const [c, n] of Object.entries(s)) acc[c] = (acc[c] || 0) + n;
    return acc;
  }, {}),
).sort((a, b) => b[1] - a[1]);

const STEPS: { icon: "layers" | "search" | "sparkle"; h: string; b: React.ReactNode }[] = [
  { icon: "layers", h: "Copy to Figma", b: "Every component card has a Copy to Figma button. Paste into any file and you get editable layers with the system's variables, not a picture." },
  { icon: "search", h: "Browse by system or category", b: "Open a system below to see all of its Figma components, or pick a category to compare the same piece across systems." },
  { icon: "sparkle", h: "Or ask your AI agent", b: <>The <Link href="/mcp" className="text-ink underline underline-offset-2">Ingot MCP server</Link> builds any component or full screen straight into your Figma file.</> },
];

export default function FigmaLibraryPage() {
  const sorted = [...systems].sort((a, b) => (a.tier === "free" ? -1 : b.tier === "free" ? 1 : figmaCount(b.slug) - figmaCount(a.slug)));
  return (
    <div className="max-w-[1400px]">
      <JsonLd
        data={[
          breadcrumbLd([["Ingot UI", "/"], ["Figma library", "/figma-library"]]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Figma dashboard component library",
            url: abs("/figma-library"),
            isPartOf: { "@id": abs("/#website") },
            publisher: { "@id": ORG_ID },
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: systems.length,
              itemListElement: sorted.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: `${s.name} Figma library`, url: abs("/components?s=" + s.slug) })),
            },
          },
        ]}
      />
      <PageHead edit="figma-library" title="Figma library" sub={`${fmt(FIGMA_TOTAL)} components with variables, in ${systems.length} design systems.`} />
      <p className="mt-3 max-w-2xl text-[13px] leading-snug text-mute" {...ed("figma-library.intro")}>
        Every component comes from a real dashboard product and uses its system&rsquo;s colour, type and spacing variables, so a screen you build from them stays consistent. The Loopo system is free; the rest are in Pro.
      </p>

      <ul className="mt-6 grid gap-3 md:grid-cols-3" {...sec("figma-library.steps", "Three ways to use it")}>
        {STEPS.map((s) => (
          <li key={s.h} className="card p-4">
            <span className="grid size-8 place-items-center rounded-[8px] bg-chip text-ink"><Icon name={s.icon} size={16} /></span>
            <h2 className="mt-3 text-[14px] font-medium" {...edv("figma-library.step", s.h)}>{s.h}</h2>
            <p className="mt-1 text-[13px] leading-snug text-mute">{s.b}</p>
          </li>
        ))}
      </ul>

      <div {...sec("figma-library.systems", "Libraries by system")}>
      <h2 className="mt-12 text-[16px] font-medium tracking-[-0.01em]" {...ed("figma-library.systems.title")}>Libraries by system</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {sorted.map((s) => {
          const cats = Object.entries(FIGMA_LIBRARY[s.slug] ?? {}).sort((a, b) => b[1] - a[1]);
          return (
            <li key={s.slug} className="card flex min-w-0 flex-col p-4">
              <div className="flex items-center gap-2">
                <SystemLogo slug={s.slug} size={18} />
                <h3 className="text-[14px] font-medium">{s.name}</h3>
                <span className={"rounded-full px-2 py-0.5 text-[11px] " + (s.tier === "free" ? "bg-ink text-on-ink" : "bg-chip text-mute")}>{s.tier === "free" ? "Free" : "Pro"}</span>
                <span className="ml-auto text-[13px] font-medium tabular-nums">{fmt(figmaCount(s.slug))}</span>
              </div>
              <p className="mt-1 text-[12px] text-mute">{s.tagline}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {cats.slice(0, 6).map(([c, n]) => (
                  <li key={c}>
                    <Link href={`/components?s=${s.slug}&c=${encodeURIComponent(c)}`} className="inline-flex items-center gap-1 rounded-full bg-chip px-2 py-0.5 text-[12px] hover:bg-chip-2">
                      {c} <span className="tabular-nums text-mute">{n}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-4 text-[13px]">
                <Link href={"/components?s=" + s.slug} className="inline-flex items-center gap-1 font-medium text-ink hover:underline">
                  Open library <Icon name="chevron-right" size={14} />
                </Link>
                <Link href={"/systems/" + s.slug} className="text-mute hover:text-ink">About {s.name}</Link>
                {s.tier === "free" && (
                  <a href={LOOPO_FIGMA_COMMUNITY} target="_blank" rel="noopener" className="text-mute hover:text-ink">Figma Community file</a>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      </div>

      <div {...sec("figma-library.categories", "Libraries by category")}>
      <h2 className="mt-12 text-[16px] font-medium tracking-[-0.01em]" {...ed("figma-library.categories.title")}>Libraries by category</h2>
      <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
        {CATS.map(([c, n]) => (
          <li key={c}>
            <Link href={"/components?c=" + encodeURIComponent(c)} className="card flex items-baseline justify-between gap-2 px-3 py-2.5 transition-colors hover:bg-tile">
              <span className="truncate text-[13px]">{c}</span>
              <span className="text-[13px] font-medium tabular-nums">{fmt(n)}</span>
            </Link>
          </li>
        ))}
      </ul>
      </div>
    </div>
  );
}
