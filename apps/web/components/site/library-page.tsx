import Link from "next/link";
import { PageHero } from "@/components/site/hero/page-hero";
import { CATEGORIES, entries } from "@/lib/library";
import { railSystems } from "./rail";
import { Browser } from "./browser";
import { IlloTile, PostCover } from "./illo";
import { ShowcaseBand } from "./home-hero";
import { HomeHeroV2 } from "./hero/home-hero-v2";
import { HomeTop } from "./hero/home-top";
import { NotPaidOnly, SignedOutOnly } from "./viewer-gate";
import { FeatureRow } from "./feature-row";
import { ProofStrip, HOME_PROOF } from "./proof-strip";
import { posts, readingTime } from "@/lib/blog";
import { clientEntries } from "@/lib/seo-entries";
import { HUBS } from "@/lib/hubs";
import { ed, edv } from "@/lib/content/edit";

/** Day the page was rendered: seeds the library order so server HTML and first client render match. */
const BUILD_DAY = Math.floor(Date.now() / 86_400_000);

/**
 * Guides that already rank on Google (Search Console, Nov 2026) and get a link from the home page, which carries
 * the most weight on the site. Update the list from Search Console's pages report when rankings move.
 */
const POPULAR = [
  "best-dashboard-ui-kits",
  "dashboard-design-examples",
  "kpi-card-examples",
  "sidebar-design-examples",
  "card-ui-design",
  "dashboard-design-best-practices",
  "ai-agent-dashboard-design",
  "admin-dashboard-templates-nextjs",
  "email-marketing-dashboard",
  "login-page-design",
  "ui-kits-for-ai-coding-agents",
];

const MORE = [
  { href: "/mcp", scene: "server", h: "Connect your AI agent", b: "One line in Claude Code or Cursor, and your agent builds with the system." },
  { href: "/dashboard-ui-kit", scene: "six", h: "Nine dashboard UI kits", b: "Each one complete in Figma and code: tokens, components, charts and screens in one look." },
  { href: "/pricing", scene: "ingots", h: "Free, Pro or Lifetime", b: "Start free with Loopo, or get Lifetime once and keep every update." },
];

/** The home page: a compact founder hero, the agent showcase (collapsed), three output cards, then the library.
 *  Other routes (/components) get the plain title row and the grid. */
export function LibraryPage({ q = "", c = "all", s = "all", intro = true, home = false, sideFilters }: { q?: string; c?: string; s?: string; intro?: boolean; home?: boolean; sideFilters?: "a" | "b" | "c" }) {
  return (
    <div>
      {home ? (
        <HomeTop>
          <HomeHeroV2 />
        </HomeTop>
      ) : (
        <PageHero edit="components" art="components" title="Components" sub="Dashboard components that look finished, in code, Figma and for your AI agent." />
      )}

      {/* what the product is and why to trust it: for new visitors only, an existing user goes straight to the grid */}
      <SignedOutOnly>
        {home && <ProofStrip {...HOME_PROOF} />}
        {home && <ShowcaseBand />}
        {intro && <FeatureRow />}
      </SignedOutOnly>

      <div id="library" className="mt-5 scroll-mt-4">
        <Browser entries={clientEntries(entries)} categories={CATEGORIES} systems={railSystems} initialQuery={q} initialCategory={c} initialSystem={s} seedDay={BUILD_DAY} sideFilters={sideFilters} />
      </div>
      {intro && (
        <section className="mt-16 grid gap-3 md:grid-cols-3" aria-label="More">
          {MORE.map((m) => {
            const card = (
              <Link key={m.href} href={m.href} className="card group flex items-center gap-3 p-2 transition-colors hover:bg-tile">
                <IlloTile scene={m.scene} label="" className="h-[76px] w-[104px] shrink-0" />
                <span className="min-w-0 pr-2">
                  <span className="block text-[13px] font-medium" {...edv("home", m.h)}>{m.h}</span>
                  <span className="mt-1 block text-[12.5px] leading-snug text-mute" {...edv("home", m.b)}>{m.b}</span>
                </span>
              </Link>
            );
            // the plans card means nothing to someone who already bought
            return m.href === "/pricing" ? <NotPaidOnly key={m.href}>{card}</NotPaidOnly> : card;
          })}
        </section>
      )}

      {intro && (
        <nav className="mt-10" aria-labelledby="home-categories">
          <h2 id="home-categories" className="text-[13px] font-medium" {...ed("home.browse-by-category")}>Browse by category</h2>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {[...HUBS.map((h) => ({ href: "/categories/" + h.slug, name: h.h1 })), { href: "/charts", name: "Charts" }].map((l) => (
              <li key={l.href}><Link href={l.href} className="pill" {...edv("home", l.name)}>{l.name}</Link></li>
            ))}
          </ul>
        </nav>
      )}

      {intro && posts.length > 0 && (
        <section className="mt-10" aria-labelledby="home-resources">
          <div className="flex items-baseline gap-2">
            <h2 id="home-resources" className="text-[13px] font-medium" {...ed("home.resources")}>Resources</h2>
            <p className="text-[13px] text-mute max-sm:hidden" {...ed("home.guides-for-founders-building-dashboards")}>Guides for founders building dashboards.</p>
            <Link href="/blog" className="ml-auto shrink-0 text-[13px] text-mute hover:text-ink" {...ed("home.all-guides")}>All guides</Link>
          </div>
          <ul className="mt-3 grid gap-3 md:grid-cols-3">
            {posts.slice(0, 3).map((p) => (
              <li key={p.slug}>
                <Link href={"/blog/" + p.slug} className="card flex h-full flex-col p-2 transition-colors hover:bg-tile">
                  <PostCover slug={p.slug} category={p.category} title={p.title} size="small" />
                  <span className="px-2 pb-2 pt-3">
                    <span className="block text-[12px] text-mute">{p.category}, {readingTime(p)} min read</span>
                    <span className="mt-1 block text-[13px] font-medium leading-snug" {...edv("home", p.title)}>{p.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Popular guides">
            {POPULAR.map((slug) => posts.find((p) => p.slug === slug)).filter((p): p is NonNullable<typeof p> => !!p).map((p) => (
              <li key={p.slug}><Link href={"/blog/" + p.slug} className="pill">{p.metaTitle?.split(/[:(]/)[0].trim() ?? p.title}</Link></li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
