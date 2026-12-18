import Link from "next/link";
import { thinReason } from "@/lib/index-policy";
import { getSystem } from "@/lib/catalog";
import { catArticle, catWord, entries, figmaQA, hasTailwind, isFreeTemplate, type FigmaItem } from "@/lib/library";
import { FigmaCodePanel } from "./figma-code-panel";
import { FigmaCopy } from "./templates/figma-copy";
import { figmaPath } from "@/lib/code-paths";
import { ItemCard } from "./item-card";
import { SaveButton } from "./save-button";
import { categoryHref } from "@/lib/hubs";
import { GeneratedStage } from "./generated-stage";
import { ComponentSpecs } from "./component-specs";
import { getSpecs } from "@/lib/component-specs";
import { surfaceStyle } from "@/lib/system-surface";
import { QaBadge } from "./qa-badge";
import { A11yNotes } from "./a11y-notes";
import { MoreDetails } from "./more-details";
import { PlanCta } from "./plan-cta";
import { AgentPrompts } from "./agent-prompts";
import { InstallLine } from "./install-line";
import { mcpUrlFor } from "./connect-agent-config";
import { SITE_URL } from "@/lib/catalog";
import figmaSteps from "@/lib/figma-steps.generated.json";
import { OpenInV0 } from "./open-in-v0";
import { v0Kind, v0OpenUrl } from "@/lib/v0";
import { hasVue } from "@/lib/vue";
import { FreeItemOffer } from "./free-item-offer";
import { systems } from "@/lib/catalog";
import { STATS } from "@/lib/seo";

/** Page for a component that lives in a system's Figma library (code still in progress). */
export function FigmaItemPage({ item }: { item: FigmaItem }) {
  const sys = getSystem(item.system);
  const free = sys?.tier === "free" || isFreeTemplate(item.slug);
  const qa = figmaQA(item.slug);
  const specs = qa ? getSpecs(item.slug) : null;
  const rows: [string, string][] = [
    ["System", sys?.name ?? item.system],
    ["Category", item.category],
    ["Plan", free ? "Free" : "Pro"],
    ["Size", item.w + " × " + item.h],
    ["From screen", item.source.replace(/^\d+\.\d+ · /, "") || "Product screens"],
    ["Figma", "In the " + (sys?.name ?? "") + " Figma kit"],
    ["Code", qa ? (hasVue(item.slug) ? "React (TSX) + Vue, checked" : "React (TSX), checked") : "In progress"],
  ];
  // Related items walk the category list from this item onwards (wrapping round), so every component is linked from
  // the ones just before it. Taking the first four of the category made all pages link to the same four and left the
  // rest reachable only from the category page, which kept most of them out of Google's index.
  // Only indexable neighbours go in the ring (lib/index-policy.ts), so these links point Google at the pages it can index.
  const pool = entries.filter((e) => e.system === item.system && e.category === item.category && (e.slug === item.slug || !thinReason(e)));
  const at = pool.findIndex((e) => e.slug === item.slug);
  const ring = at < 0 ? pool : [...pool.slice(at + 1), ...pool.slice(0, at)];
  const related = ring.slice(0, 4);
  const sameScreen = item.source ? entries.filter((e) => e.slug !== item.slug && e.system === item.system && e.source === item.source && !related.includes(e)).slice(0, 8) : [];
  const moreLinks = ring.slice(4, 12);
  return (
    <div className="max-w-[1400px]">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-[calc(1.25rem+var(--bar-h,0px))] lg:self-start">
          <div>
            <nav className="flex items-center gap-1 text-[12px] text-mute" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-ink">Components</Link>
              <span aria-hidden="true">/</span>
              <Link href={"/systems/" + item.system} className="hover:text-ink">{sys?.name ?? item.system}</Link>
              <span aria-hidden="true">/</span>
              {categoryHref(item.category) ? <Link href={categoryHref(item.category)!} className="hover:text-ink">{item.category}</Link> : <span>{item.category}</span>}
            </nav>
            <h1 className="mt-2 text-[20px] font-medium tracking-[-0.02em]">{item.name}</h1>
            <p className="mt-1 text-[13px] leading-snug text-mute">
              {catArticle(item.category) === "an" ? "An" : "A"} {catWord(item.category)} component from the {sys?.name} design system, taken from a real product screen and kept in its Figma library.
            </p>
            <QaBadge slug={item.slug} className="mt-3" />
          </div>
          <dl className="border-t border-hair">
            {rows.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-hair py-1.5 text-[13px]">
                <dt className="shrink-0 text-mute">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-col gap-1.5">
            {qa && <FigmaCodePanel slug={item.slug} score={qa.score} compact hasVue={free && hasVue(item.slug)} hasTailwind={hasTailwind(item.slug)} />}
            {figmaPath(item.slug) && <FigmaCopy slug={item.slug} label={item.name} variant="wide" next={"/components/" + item.slug} />}
            {v0Kind(item.slug) && <OpenInV0 slug={item.slug} href={v0OpenUrl(item.slug)} className="btn-line w-full" />}
            <SaveButton slug={item.slug} quiet={!!qa} />
            {!free && <PlanCta pro href={"/pricing?from=" + item.slug} label="Unlock with Pro" />}
          </div>
          {qa && free && <InstallLine cmd={"npx ingotui add " + item.slug} />}
          <AgentPrompts menu slug={item.slug} name={item.name} systemName={sys?.name ?? item.system} category={item.category} template={item.category === "Templates"} hasCode={!!qa} hasFigma={item.slug in (figmaSteps as Record<string, number>)} mcpUrl={mcpUrlFor(SITE_URL)} />
          {!qa && <p className="text-[12px] leading-snug text-mute">React code for this component is being converted and checked against the Figma original; save it to see it first when it lands.</p>}
        </aside>
        <GeneratedStage
          slug={item.slug}
          system={item.system}
          src={qa ? `/library-preview/${item.system}/${item.slug}.html` : null}
          w={item.w}
          h={item.h}
          thumb={item.thumb}
          alt={qa ? item.name + ", rendered from its React code" : item.name + ", " + catWord(item.category) + " component from the " + (sys?.name ?? item.system) + " design system"}
          hasCode={!!qa}
          interactive={!!specs?.interactive}
          surface={surfaceStyle(item.system)}
          hasVue={hasVue(item.slug)}
          hasTailwind={hasTailwind(item.slug)}
        />
      </div>
      {free && <FreeItemOffer system={sys?.name ?? item.system} systemCount={entries.filter((e) => e.system === item.system).length} freeSystem={sys?.tier === "free"} systems={systems.length} total={STATS.components} />}
      <MoreDetails name={item.name}>
        {specs && <ComponentSpecs s={specs} name={item.name} w={item.w} h={item.h} system={sys?.name ?? item.system} />}
        <A11yNotes slug={item.slug} category={item.category} handBuilt={false} />
      </MoreDetails>
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-[13px] font-medium">More {catWord(item.category)} in {sys?.name}</h2>
          <div className="mt-3 grid grid-cols-1 gap-x-3 gap-y-5 sm:grid-cols-2 xl:grid-cols-4">
            {related.map((r) => (
              <ItemCard key={r.slug} item={r} />
            ))}
          </div>
          {moreLinks.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={"More " + catWord(item.category)}>
              {moreLinks.map((r) => <li key={r.slug}><Link href={"/components/" + r.slug} className="pill">{r.name}</Link></li>)}
            </ul>
          )}
        </section>
      )}
      {sameScreen.length > 0 && (
        <section className="mt-8">
          <h2 className="text-[13px] font-medium">From the same {sys?.name} screen</h2>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {sameScreen.map((r) => <li key={r.slug}><Link href={"/components/" + r.slug} className="pill">{r.name}</Link></li>)}
          </ul>
        </section>
      )}
    </div>
  );
}
