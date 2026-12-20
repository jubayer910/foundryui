import Link from "next/link";
import { thinReason } from "@/lib/index-policy";
import { getSystem } from "@/lib/catalog";
import { catArticle, catWord, entries, figmaQA, hasTailwind, isFreeTemplate, type FigmaItem } from "@/lib/library";
import { FigmaCodePanel } from "./figma-code-panel";
import { FigmaCopy } from "./templates/figma-copy";
import { figmaPath } from "@/lib/code-paths";
import { ItemCard } from "./item-card";
import { SaveButton } from "./save-button";
import { HUBS, categoryHref, hubFor } from "@/lib/hubs";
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
import { SystemLogo } from "./system-logo";
import { CopyMenu } from "./copy-menu";
import { OpenInAi } from "./open-in-ai";
import { NameLinks } from "./name-index";
import { baseName } from "@/lib/base-name";
import { isPart } from "@/lib/seo";
import { CIcon } from "./chrome-icon";
import { Icon } from "@/registry/components/icons";

/** Page for a component that lives in a system's Figma library (code still in progress). */
/** A fact as a small chip under the title (layout options a and b). */
function Chip({ children, href }: { children: React.ReactNode; href?: string }) {
  const c = "inline-flex h-7 items-center gap-1.5 rounded-full bg-chip px-2.5 text-[12px] text-ink";
  return href ? <Link href={href} className={c + " transition-colors hover:bg-chip-2"}>{children}</Link> : <span className={c}>{children}</span>;
}

/**
 * `layout` (owner review 2026-12-20, from shadcn AI Elements + affectUI): "current" is the live page (facts column on
 * the left). "a" is a docs page: title, actions and facts on top, the preview full width under them. "b" puts the
 * same header on top and moves actions + facts into a sticky column on the right of a wide preview.
 */
export function FigmaItemPage({ item, layout = "a", pageHref = (slug: string) => "/components/" + slug }: { item: FigmaItem; layout?: "current" | "a" | "b"; pageHref?: (slug: string) => string }) {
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
  const sysName = sys?.name ?? item.system;
  const crumbs = (
    <nav className="flex items-center gap-1 text-[12px] text-mute" aria-label="Breadcrumb">
      <Link href="/" className="hover:text-ink">Components</Link>
      <span aria-hidden="true">/</span>
      <Link href={"/systems/" + item.system} className="hover:text-ink">{sysName}</Link>
      <span aria-hidden="true">/</span>
      {categoryHref(item.category) ? <Link href={categoryHref(item.category)!} className="hover:text-ink">{item.category}</Link> : <span>{item.category}</span>}
    </nav>
  );
  const lede = `${catArticle(item.category) === "an" ? "An" : "A"} ${catWord(item.category)} component from the ${sysName} design system, taken from a real product screen and kept in its Figma library.`;
  const stage = (
    <GeneratedStage
      slug={item.slug}
      system={item.system}
      src={qa ? `/library-preview/${item.system}/${item.slug}.html` : null}
      w={item.w}
      h={item.h}
      thumb={item.thumb}
      alt={qa ? item.name + ", rendered from its React code" : item.name + ", " + catWord(item.category) + " component from the " + sysName + " design system"}
      hasCode={!!qa}
      interactive={!!specs?.interactive}
      surface={surfaceStyle(item.system)}
      hasVue={hasVue(item.slug)}
      hasTailwind={hasTailwind(item.slug)}
      segmented={layout !== "current"}
      // Option A (owner 2026-12-20): the system logo, Free / Pro, Save and Copy all sit in the bar above the preview
      toolbarLead={layout === "a" && qa ? <OpenInAi slug={item.slug} name={item.name} systemName={sysName} category={item.category} url={SITE_URL + "/components/" + item.slug} /> : undefined}
      toolbarInfo={layout === "a" ? (
        <div className="flex items-center gap-1.5 pr-1">
          <Link href={"/systems/" + item.system} aria-label={sysName + " design system"} title={sysName} className="grid size-8 place-items-center rounded-full transition-colors hover:bg-chip">
            <SystemLogo slug={item.system} size={20} className="rounded-[5px]" />
          </Link>
          {free ? (
            <span className="inline-flex h-6 items-center rounded-[6px] bg-chip px-2 text-[12px] font-medium text-ink">Free</span>
          ) : (
            // a warm glow on a dark tile: Pro reads as the premium tier, not as a warning
            <span className="inline-flex h-6 items-center gap-1 rounded-[6px] bg-[linear-gradient(135deg,#171717,#3a2812)] px-2 text-[12px] font-medium text-[#fff] shadow-[0_0_0_1px_rgb(255_190_100/0.35),0_0_16px_-3px_rgb(255_166_60/0.65)] [:root[data-theme=dark]_&]:bg-[linear-gradient(135deg,#4a3214,#7a4f16)] [:root[data-theme=dark]_&]:text-[#ffe2b0] [:root[data-theme=dark]_&]:shadow-[0_0_0_1px_rgb(255_190_100/0.45)]">
              <CIcon name="bolt" size={12} className="text-[#ffc46b]" />Pro
            </span>
          )}
        </div>
      ) : undefined}
      toolbarEnd={layout === "a" ? (
        <div className="flex items-center gap-1.5">
          <SaveButton slug={item.slug} compact />
          {(qa || figmaPath(item.slug)) && (
        <CopyMenu>
          {qa && <FigmaCodePanel slug={item.slug} score={qa.score} compact hasVue={free && hasVue(item.slug)} hasTailwind={hasTailwind(item.slug)} />}
          {figmaPath(item.slug) && <FigmaCopy slug={item.slug} label={item.name} variant="wide" next={"/components/" + item.slug} />}
        </CopyMenu>
          )}
        </div>
      ) : undefined}
    />
  );
  const prompts = <AgentPrompts menu slug={item.slug} name={item.name} systemName={sysName} category={item.category} template={item.category === "Templates"} hasCode={!!qa} hasFigma={item.slug in (figmaSteps as Record<string, number>)} mcpUrl={mcpUrlFor(SITE_URL)} />;
  const chips = (
    <ul className="flex flex-wrap gap-1.5" aria-label="About this component">
      <li><Chip href={"/systems/" + item.system}><SystemLogo slug={item.system} size={14} className="rounded-[4px]" />{sysName}</Chip></li>
      <li><Chip href={categoryHref(item.category) ?? undefined}>{item.category}</Chip></li>
      <li><Chip>{free ? "Free" : <><Icon name="lock" size={12} />Pro</>}</Chip></li>
      {qa && <li><Chip><Icon name="check" size={12} /><span className="tabular-nums">{qa.score}% match with Figma</span></Chip></li>}
      <li><Chip>{qa ? (hasVue(item.slug) ? "React + Vue" : "React + Tailwind") : "Figma, code in progress"}</Chip></li>
      <li><Chip><span className="tabular-nums">{item.w} × {item.h}</span></Chip></li>
    </ul>
  );
  const facts = (
    <dl className="border-t border-hair">
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between gap-4 border-b border-hair py-1.5 text-[13px]">
          <dt className="shrink-0 text-mute">{k}</dt>
          <dd className="text-right">{v}</dd>
        </div>
      ))}
    </dl>
  );
  const after = (
    <>
      {free && <FreeItemOffer system={sysName} systemCount={entries.filter((e) => e.system === item.system).length} freeSystem={sys?.tier === "free"} systems={systems.length} total={STATS.components} />}
      <MoreDetails name={item.name}>
        {specs && <ComponentSpecs s={specs} name={item.name} w={item.w} h={item.h} system={sysName} />}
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
        </section>
      )}
    </>
  );

  // Option A: a docs page. Everything you need to decide sits above the fold in one band, the preview gets the full width.
  if (layout === "a") {
    // the category's name index on the left (as on the category page): one row per component name, linking to
    // the version in this system when there is one, otherwise the first system that has it
    // a hand-picked hub that holds this component (Auth and payments) beats its broad category (Cards: 892 names)
    const hub = HUBS.find((h) => h.slugs?.includes(item.slug)) ?? hubFor(item.category);
    const inList = hub?.slugs ? (e: (typeof entries)[number]) => hub.slugs!.includes(e.slug) : (e: (typeof entries)[number]) => e.category === item.category && !isPart(e.name);
    const byName = new Map<string, { href: string; count: number; mine: boolean }>();
    for (const e of entries) {
      if (!inList(e)) continue;
      const n = baseName(e.name);
      const mine = e.system === item.system;
      const had = byName.get(n);
      if (!had) byName.set(n, { href: pageHref(e.slug), count: 1, mine });
      else {
        had.count++;
        if (mine && !had.mine) Object.assign(had, { href: pageHref(e.slug), mine });
      }
    }
    // the exact page you are on wins for its own name
    byName.set(baseName(item.name), { ...(byName.get(baseName(item.name)) ?? { count: 1 }), href: pageHref(item.slug), mine: true });
    const index = [...byName].map(([name, v]) => ({ name, href: v.href, count: v.count })).sort((a, b) => a.name.localeCompare(b.name));
    return (
      <div className="lg:grid lg:grid-cols-[216px_minmax(0,1fr)] lg:gap-8">
        <aside className="hidden lg:block">
          <div className="sticky top-[calc(1.25rem+var(--bar-h,0px))] flex max-h-[calc(100vh-2.5rem-var(--bar-h,0px))] flex-col">
            <NameLinks title={hub?.h1 ?? item.category} titleHref={hub ? "/categories/" + hub.slug : undefined} items={index} current={baseName(item.name)} />
          </div>
        </aside>
      <div className="min-w-0 max-w-[1180px]">
        {/* Owner 2026-12-20: affectUI's header, simple but nothing a buyer needs is hidden. Breadcrumb, a big title,
            a description that says what it is, then the actions as one labelled row (with the facts that decide a
            purchase: plan and Figma match). Preview / Code is one switch right above the preview. */}
        <header>
          {crumbs}
          <h1 className="mt-4 text-[32px] font-medium leading-[1.15] tracking-[-0.03em]">{item.name}</h1>
          <p className="mt-2 max-w-[680px] text-[15px] leading-relaxed text-mute">{lede}</p>
        </header>
        <div className="mt-6">{stage}</div>
        <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <section aria-labelledby="facts-a">
            <h2 id="facts-a" className="mb-2 text-[13px] font-medium">Details</h2>
            {facts}
          </section>
          <section aria-labelledby="use-a" className="flex flex-col gap-3">
            <h2 id="use-a" className="text-[13px] font-medium">Use it</h2>
            {qa && free && <InstallLine cmd={"npx ingotui add " + item.slug} />}
            {prompts}
            {!free && <PlanCta pro href={"/pricing?from=" + item.slug} label="Unlock with Pro" />}
            {!qa && <p className="text-[12px] leading-snug text-mute">React code for this component is being converted and checked against the Figma original; save it to see it first when it lands.</p>}
            <QaBadge slug={item.slug} />
          </section>
        </div>
        {after}
      </div>
      </div>
    );
  }

  // Option B: the same header on top, a wide preview, and a sticky right column with the actions and facts,
  // so the copy buttons stay in reach while you scroll the code.
  if (layout === "b")
    return (
      <div className="max-w-[1400px]">
        <header className="flex flex-col gap-3">
          {crumbs}
          <div className="max-w-[720px]">
            <h1 className="text-[28px] font-medium leading-tight tracking-[-0.025em]">{item.name}</h1>
            <p className="mt-2 text-[14px] leading-relaxed text-mute">{lede}</p>
          </div>
          {chips}
        </header>
        <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_288px]">
          {stage}
          <aside className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-[calc(1.25rem+var(--bar-h,0px))] lg:self-start lg:pt-[42px]">
            <div className="flex flex-col gap-1.5">
              {qa && <FigmaCodePanel slug={item.slug} score={qa.score} compact hasVue={free && hasVue(item.slug)} hasTailwind={hasTailwind(item.slug)} />}
              {figmaPath(item.slug) && <FigmaCopy slug={item.slug} label={item.name} variant="wide" next={"/components/" + item.slug} />}
              {v0Kind(item.slug) && <OpenInV0 slug={item.slug} href={v0OpenUrl(item.slug)} className="btn-line w-full" />}
              <SaveButton slug={item.slug} quiet={!!qa} />
              {!free && <PlanCta pro href={"/pricing?from=" + item.slug} label="Unlock with Pro" />}
            </div>
            {qa && free && <InstallLine cmd={"npx ingotui add " + item.slug} />}
            {prompts}
            <div>
              <h2 className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.06em] text-mute/70">Details</h2>
              {facts}
            </div>
            <QaBadge slug={item.slug} />
          </aside>
        </div>
        {after}
      </div>
    );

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
