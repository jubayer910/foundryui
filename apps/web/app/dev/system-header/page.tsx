import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSystem, items } from "@/lib/catalog";
import { figmaCount } from "@/lib/figma-library";
import { codeCount } from "@/lib/library";
import { NEW_SYSTEMS } from "@/lib/new-systems";
import { SystemHeader, type HeaderVariant } from "@/components/site/system-header";
import { fitFor, shotSrc } from "../../systems/fit";

export const metadata: Metadata = { title: "System header options", robots: { index: false } };

/** Owner review page (2026-12-20): the three system page headers, one under the other. ?s=<system> */
export default async function Page({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  const s = getSystem((await searchParams).s ?? "nuvio");
  if (!s) notFound();
  const coded = (s.status === "live" ? items.length : 0) + codeCount(s.slug);
  const fit = fitFor(s.slug);
  const rows: [string, string][] = [
    ["Status", coded ? "Code and Figma" : "Figma ready"],
    ["Plan", s.tier === "free" ? "Free" : "Pro"],
    ["In Figma", String(figmaCount(s.slug))],
    ["With code", String(coded)],
    ["Typeface", s.font],
    ["Accent", s.accent],
  ];
  const props = { slug: s.slug, name: s.name, tagline: s.tagline, description: s.description, rows, tier: s.tier, live: coded > 0, newUntil: NEW_SYSTEMS[s.slug], shot: fit ? { src: shotSrc(s.slug), w: fit.w, h: fit.h } : null };
  const V: [HeaderVariant, string, string][] = [
    ["a", "Option A · Panel", "One soft tile: name and text on the left, the facts as a small grid on the right."],
    ["b", "Option B · Bar", "One slim row: name on the left, facts as chips and the buttons on the right. The least height."],
    ["c", "Option C · Cover", "Name, text and facts on the left, the system's own dashboard screen on the right."],
  ];
  return (
    <div className="flex max-w-[1400px] flex-col gap-14">
      {V.map(([v, t, d]) => (
        <section key={v}>
          <p className="mb-1 text-[13px] font-medium">{t}</p>
          <p className="mb-5 text-[12px] text-mute">{d}</p>
          <div className="rounded-[16px] p-6 shadow-[0_0_0_1px_var(--color-hair-2)]">
            <SystemHeader v={v} {...props} />
            <div className="mt-6 grid grid-cols-[232px_1fr] gap-6 opacity-40" aria-hidden="true">
              <div className="h-24 rounded-[10px] bg-tile" />
              <div className="h-24 rounded-[10px] bg-tile" />
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
