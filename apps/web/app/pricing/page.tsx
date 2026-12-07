import type { Metadata } from "next";
import { LoveCard } from "@/components/site/love-card";
import { findPost } from "@/lib/wall-of-love";
import { PageHero } from "@/components/site/hero/page-hero";
import { Suspense } from "react";
import Link from "next/link";
import { JsonLd, ORG_ID, abs, faqLd, pageMeta } from "@/lib/seo";
import { items, systems } from "@/lib/catalog";
import { FIGMA_TOTAL } from "@/lib/figma-library";
import { dealAudience, dealEndText, dealRule, getPriceBook, usd, yearlySaving, type PriceBook } from "@/lib/plans";
import { IlloTile } from "@/components/site/illo";
import { PricingCards } from "@/components/site/home-v4/pricing-cards";
import { Icon } from "@/registry/components/icons";
import iconStats from "@/lib/icon-stats.json";
import { PricingNotice } from "./notice";
import { BillingToggle } from "./billing-toggle";
import { Payback } from "./payback";
import { TEMPLATES } from "@/components/site/templates/data";
import { entries, getFigmaItem } from "@/lib/library";
import { ed, edv } from "@/lib/content/edit";
import { headers } from "next/headers";
import { countryFrom, pppOffer } from "@/lib/ppp";
import { Flag } from "@/components/site/flag";

/** Spots left and admin price changes show within a minute. */
// Dynamic on purpose: the static-assets page cache never revalidates, and prices + real deal spots come from D1.
export const dynamic = "force-dynamic";

const free = items.filter((i) => i.tier === "free").length;
const fmt = (n: number) => n.toLocaleString("en-US");
const cents = (n: number) => usd(Math.round(n)); // whole dollars only: "about $5 a month"

export async function generateMetadata(): Promise<Metadata> {
  const pb = await getPriceBook();
  const plans = pb.settings.plans;
  const pro = pb.monthly ? usd(pb.proMonthly) + "/mo" : usd(pb.proYearly) + "/yr";
  const showLife = plans.showLifetime && pb.lifetime !== null;
  const showTeam = plans.showTeamLifetime;
  // the title and description name only the plans the page shows (admin → Pricing & deal → Plans)
  const parts = ["Free"];
  if (plans.showPro) parts.push("Pro " + pro);
  if (showLife) parts.push("Lifetime " + usd(pb.lifetime!));
  if (showTeam) parts.push("Team Lifetime " + usd(pb.teamLifetime));
  const desc = ["Start free."];
  if (plans.showPro) desc.push("Pro is " + (pb.monthly ? usd(pb.proMonthly) + " a month" : usd(pb.proYearly) + " a year") + " for one founder.");
  if (showLife) desc.push("Lifetime is " + usd(pb.lifetime!) + " once" + (pb.dealActive ? " for " + dealAudience(pb) : "") + " for one person.");
  desc.push(showTeam ? "Team Lifetime is " + usd(pb.teamLifetime) + " once for " + pb.teamLifetimeSeats + " people." : "Buying for a team? Talk to us.");
  desc.push("All nine systems, React + Figma.");
  return pageMeta({
    title: "Pricing: " + parts.join(", "),
    description: desc.join(" "),
    path: "/pricing", image: "/pricing/opengraph-image",
  });
}

function faq(pb: PriceBook): [string, string][] {
  const save = yearlySaving(pb);
  const out: [string, string][] = [
    ["Which plan should I pick?", "Building alone: Pro, or Lifetime if you would rather pay once. Buying for a team, an agency or a larger company: talk to us, tell us how many people, and we will set up seats and a price for you."],
    ["Do you have a team plan?", "Yes, set up for you. Write to us from the support page with how many people need access and we will send you an offer. Each person gets their own login, API keys and MCP, on one bill."],
  ];
  out.push(["What does Lifetime include?", "Everything in Pro for one person: all " + systems.length + " design systems, every component in React and Figma, the Figma kits, unlimited MCP and CLI, and every future update and new system. Forever, for one payment."]);
  if (pb.deal.enabled)
    out.push([
      "How does the Lifetime deal work?",
      pb.deal.reason === "ended" || pb.deal.reason === "sold_out"
        ? dealRule(pb) + " It includes every system, every update and every new system."
        : "Lifetime costs " + usd(pb.settings.prices.lifetimeDeal) + " for " + dealAudience(pb) + (pb.deal.endsAt ? ", until " + dealEndText(pb.deal.endsAt) : "") + ". " + (pb.deal.showSpots ? "The spots counter on this page counts real paid orders" + (pb.deal.endsAt ? " and the countdown runs to that real end date; it never resets" : "") + ". " : pb.deal.endsAt ? "The countdown runs to that real end date and never resets. Seats are limited, so we may close it earlier once they are filled. " : "Seats are limited, so we may close it once they are filled. ") + dealRule(pb),
    ]);
  out.push(
    pb.monthly ? ["Monthly or yearly?", "Same plan either way. Pro yearly is " + usd(pb.proYearly) + " instead of " + usd(pb.proMonthly * 12) + (save > 0 ? ", " + save + "% less" : "") + ". Cancel any time from your account; the plan stays on until the end of the period you paid for."]
      : ["Why yearly and not monthly?", "One payment a year keeps the price low: Pro is " + usd(pb.proYearly) + " a year, about " + cents(pb.proYearly / 12) + " a month, and card fees on small monthly charges would push it up. Cancel any time; the plan stays on until the end of the year you paid for. Would rather pay once? Lifetime covers everything, forever."],
    ["Do you have an agency or enterprise plan?", "Not as a checkout plan. If you need seats for a team, terms for client work, custom invoices or SSO, write to us from the support page and we will set it up."],
    ["Is there a refund?", "Yes. 7 days on every paid plan, no questions asked. Write to " + pb.settings.support.email + "."],
    ["Can I try before paying?", "Yes. Browse and preview everything, copy 5 items without an account, then a free account gives unlimited copies of free components and the Loopo system."],
    ["Can I use the Free plan for commercial work?", "No. Free is for personal, learning and non-commercial projects. Commercial use, such as a paid SaaS, client work or a product you sell, needs Pro or Lifetime. Buying for a team? Write to us and we will set up a deal that covers it."],
    ["Which icons come with Free?", "All " + fmt(iconStats.line) + " icons in the stroke styles (rounded and sharp). Solid, bulk, duotone and twotone come with Pro and Lifetime, " + fmt(iconStats.total) + " icons in all " + iconStats.styles + " styles."],
    ["What happens to my code if I stop paying?", "Everything you already copied stays yours to ship. You just can’t copy new Pro items."],
    ["Who handles the payment?", "Creem, our Merchant of Record. It takes cards, Apple Pay and Google Pay, handles tax and emails your receipt. Your plan switches on within seconds on the account with the same email."],
  );
  return out;
}

/** Stable key for a question: its first words, so the edit stays on the same question when others are added. */
const faqId = (q: string) => q.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").split("-").slice(0, 6).join("-");

const TABLE = (pb: PriceBook): [string, string, string, string][] => [
  ["Price", "$0", (pb.monthly ? usd(pb.proMonthly) + " a month or " : "") + usd(pb.proYearly) + " a year", pb.lifetime === null ? "Closed" : usd(pb.lifetime) + " once"],
  ["People", "1", "1", "1"],
  ["Design systems", "Loopo", "All " + systems.length, "All " + systems.length + ", plus future ones"],
  ["Components in code", fmt(free) + " free", "All", "All"],
  ["Figma library", "Loopo free items", fmt(FIGMA_TOTAL) + "+", fmt(FIGMA_TOTAL) + "+"],
  ["Icons", fmt(iconStats.line) + " stroke icons", "All " + iconStats.styles + " styles (" + fmt(iconStats.total) + ")", "All " + iconStats.styles + " styles (" + fmt(iconStats.total) + ")"],
  ["MCP calls", "50 a day", "Unlimited", "Unlimited"],
  ["Copies before you need an account", "5", "Unlimited", "Unlimited"],
  ["Updates and new systems", "Loopo updates", "While subscribed", "Forever"],
  ["Dark mode (first update after launch)", "", "Yes", "Yes"],
  ["Commercial use", "", "Yes", "Yes"],
];

/** Ingot vs two kits, from their own pricing pages (Nov 2026). "+" = they list it (with a check), else muted text. */
const VERSUS: [string, string, string, string][] = [
  ["React code", "every component", "+separate $349", "+included"],
  ["Figma", "matched one to one", "+separate $129", "not listed"],
  ["Icons", fmt(iconStats.line) + ", " + iconStats.styles + " styles", "+4,600+, separate $59", "not listed"],
  ["Charts", fmt(entries.filter((e) => e.category === "Charts").length) + " dashboard charts", "+line and bar", "not listed"],
  ["Design systems", String(systems.length), "+1", "+theme generator"],
  ["MCP for AI agents", "code and Figma", "not listed", "+included"],
  ["Paste into Figma", "real layers, most components", "not listed", "not listed"],
];
const VS = [
  { name: "Ingot UI Lifetime", logo: "/icon.svg", price: "", note: "One payment, everything", href: "" },
  { name: "Untitled UI", logo: "/logos/untitled-ui.png", price: "$537", note: "Three separate purchases", href: "https://www.untitledui.com/pricing" },
  { name: "shadcn/studio", logo: "/logos/shadcn-studio.png", price: "$249", note: "One license", href: "https://shadcnstudio.com/pricing" },
];

export default async function PricingPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const pb = await getPriceBook();
  // Regional pricing (lib/ppp.ts): the visitor's country from Cloudflare; ?ppp=IN only works on localhost.
  const sp = await searchParams;
  const devPpp = typeof sp.ppp === "string" && process.env.NODE_ENV !== "production" ? sp.ppp : null;
  const offer = pppOffer(pb.settings.ppp, countryFrom(await headers(), devPpp));
  // quotes and buyer faces from admin → Wall of love
  const wall = pb.settings.wall;
  const quote = findPost(wall, wall.pricingQuote);
  const strip = wall.pricingStrip.map((id) => findPost(wall, id)).filter((p): p is NonNullable<typeof p> => !!p);
  const questions = faq(pb);
  const lifeClosed = pb.lifetime === null;
  const unit = (price: number, d: "P1M" | "P1Y") => ({ "@type": "UnitPriceSpecification", price: String(price), priceCurrency: "USD", billingDuration: d, unitText: d === "P1M" ? "month" : "year" });
  const offers = [
    { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD", url: abs("/pricing"), description: "For personal and non-commercial projects. The Loopo system, free components in code, 15 dashboard templates, " + fmt(iconStats.line) + " stroke icons, 50 MCP calls a day." },
    ...(pb.monthly ? [{ "@type": "Offer", name: "Pro monthly", price: String(pb.proMonthly), priceCurrency: "USD", url: abs("/pricing"), description: "One person. All systems, unlimited MCP.", priceSpecification: unit(pb.proMonthly, "P1M") }] : []),
    { "@type": "Offer", name: "Pro yearly", price: String(pb.proYearly), priceCurrency: "USD", url: abs("/pricing"), description: "One person. All systems, unlimited MCP.", priceSpecification: unit(pb.proYearly, "P1Y") },
    ...(lifeClosed
      ? []
      : [{ "@type": "Offer", name: pb.dealActive ? "Lifetime deal" : "Lifetime", price: String(pb.lifetime), priceCurrency: "USD", url: abs("/pricing"), availability: "https://schema.org/LimitedAvailability", description: "One person, one payment. Every system and every future update, forever." + (pb.dealActive ? " Year-end price for " + dealAudience(pb) + "." : "") }]),
  ];
  const labels = {
    proMonthly: { name: "Pro monthly", price: usd(pb.proMonthly) + " a month" },
    proYearly: { name: "Pro yearly", price: usd(pb.proYearly) + " a year" },
    teamMonthly: { name: "Team monthly", price: usd(pb.teamMonthly) + " a month" },
    teamYearly: { name: "Team yearly", price: usd(pb.teamYearly) + " a year" },
    lifetime: { name: "Lifetime", price: lifeClosed ? "the year-end price" : usd(pb.lifetime!) + " once" },
  };
  const maxSave = yearlySaving(pb);
  const lifeNow = pb.lifetime ?? pb.settings.prices.lifetimeAfter;
  const freeShots = TEMPLATES.flatMap((t) => {
    const thumb = getFigmaItem(t.slug)?.thumb;
    return thumb ? [{ slug: t.slug, title: t.title, thumb }] : [];
  }).slice(0, 4);

  return (
    <div className="max-w-[1180px]">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Ingot UI",
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Web, macOS, Windows, Linux",
            url: abs("/"),
            description: "Dashboard design systems with React + Tailwind components checked against Figma, Figma kits, icons, a CLI and an MCP server for AI coding agents.",
            publisher: { "@id": ORG_ID },
            offers,
          },
          faqLd(questions.map(([q, a]) => ({ q, a }))),
        ]}
      />
      <PageHero width={1180}
        edit="pricing"
        art="pricing"
        title="Pricing"
        sub="Start free. Go Pro, or pay once with Lifetime."
        aside={quote ? <LoveCard p={quote} variant="cover" /> : undefined}
      />
      <Suspense fallback={null}>
        <PricingNotice labels={labels} />
      </Suspense>

      <div id="plans" data-billing={pb.monthly ? "monthly" : "yearly"} className="group/plans mt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {!pb.settings.plans.showPro ? <span /> : pb.monthly ? <BillingToggle save={maxSave} /> : <p className="text-[13px] text-ink-2" {...ed("pricing.billed-yearly-cancel-any-time")}>Billed yearly. Cancel any time.</p>}
          <p className="text-[12px] text-mute" {...ed("pricing.prices-in-usd-7-day")}>Prices in USD. 7-day refund on every paid plan.</p>
        </div>

        {offer && (
          <p className="mt-3 rounded-[8px] bg-tile px-4 py-2.5 text-[13px]">
            <span className="font-medium">
              Regional pricing for <Flag cc={offer.country} className="mx-0.5" /> {offer.name}:
            </span>
            <span className="text-ink-2">{` ${offer.discount}% off ${[pb.settings.plans.showLifetime && !pb.dealActive ? "Lifetime" : "", pb.settings.plans.showTeamLifetime ? "Team Lifetime" : "", pb.settings.plans.showPro ? "Pro" : ""].filter(Boolean).join(", ").replace(/, ([^,]*)$/, " and $1")}, applied at checkout.`}</span>
          </p>
        )}
        {/* the plan cards (owner, 2026-12-07): the home page's jiggicons cards, shared from home-v4/pricing-cards.tsx.
            The page is per request, so the server's price book and regional percent go straight in (no refetch). */}
        <PricingCards
          pb={pb}
          opts={{ live: false, off: offer?.discount ?? 0 }}
          anchors
          team
          billing={pb.monthly}
          dealRule={pb.deal.enabled && pb.settings.display.showDealRule ? dealRule(pb) : undefined}
          className="mt-5 md:mt-8"
        />
      </div>
      {/* the three worries before paying, answered right under the buttons */}
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[12px] text-ink-2 md:mt-8" aria-label="Buying with confidence">
        <li className="flex items-center gap-1.5"><Icon name="wallet" size={14} className="text-mute" /><Link href="/refund" className="hover:text-ink" {...ed("pricing.7-day-refund-no-questions")}>7-day refund, no questions asked</Link></li>
        <li className="flex items-center gap-1.5"><Icon name="lock" size={14} className="text-mute" />Secure checkout by Creem</li>
        <li className="flex items-center gap-1.5"><Icon name="download" size={14} className="text-mute" />Access the moment you pay</li>
      </ul>
      <p className="mt-1.5 text-[12px] text-mute">Prices in USD, tax added at checkout. <Link href="/terms" className="underline underline-offset-2 hover:text-ink" {...ed("pricing.terms")}>Terms</Link></p>

      {/* what buyers and users said, word for word, right after the prices */}
      <section className="mt-10" aria-labelledby="said-h">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="said-h" className="text-[13px] font-medium" {...ed("pricing.what-builders-say")}>What builders say</h2>
          <Link href="/wall-of-love" className="text-[13px] text-mute hover:text-ink" {...ed("pricing.wall-of-love")}>Wall of love</Link>
        </div>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {strip.map((p) => (
            <LoveCard key={p.id} p={p} variant="tile" />
          ))}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="worth-h">
        <h2 id="worth-h" className="text-[13px] font-medium" {...ed("pricing.worth.h")}>
          What the same thing costs elsewhere
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {VS.map((c, ci) => (
            <div key={c.name} className={"card flex flex-col p-4 " + (ci === 0 ? "shadow-[inset_0_0_0_1.5px_var(--color-ink)]" : "")}>
              <div className="flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.logo} alt="" width={20} height={20} className="size-5 shrink-0 rounded-[5px] object-contain" />
                <span className="text-[13px] font-medium" {...edv("pricing", c.name)}>{c.name}</span>
              </div>
              <p className="mt-3 text-[24px] font-medium tracking-[-0.02em] tabular-nums">{ci === 0 ? usd(lifeNow) : c.price}</p>
              <p className="text-[12px] text-mute" {...edv("pricing", c.note)}>{c.note}</p>
              <ul className="mt-4 flex flex-1 flex-col gap-2 border-t border-hair pt-4">
                {VERSUS.map((r) => {
                  const v = r[ci + 1];
                  const has = ci === 0 || v.startsWith("+");
                  return (
                    <li key={r[0]} className={"flex items-start gap-2 text-[12.5px] leading-snug " + (has ? (ci === 0 ? "text-ink" : "text-ink-2") : "text-faint")}>
                      <Icon name={has ? "check" : "x"} size={14} className={"mt-0.5 shrink-0 " + (has ? (ci === 0 ? "" : "text-mute") : "")} />
                      <span>
                        <span className={has && ci === 0 ? "font-medium" : ""} {...edv("pricing", r[0])}>{r[0]}</span>
                        {(ci === 0 ? v : has ? v.slice(1) : "") && <span className="text-mute">{": " + (ci === 0 ? v : v.slice(1))}</span>}
                      </span>
                    </li>
                  );
                })}
              </ul>
              {c.href && (
                <a href={c.href} target="_blank" rel="noopener noreferrer nofollow" className="mt-3 text-[11.5px] text-faint underline underline-offset-2 hover:text-ink" {...ed("pricing.source")}>
                  Source
                </a>
              )}
            </div>
          ))}
        </div>
        <p className="mt-2 text-[11.5px] text-faint" {...ed("pricing.one-person-pay-once-from")}>One person, pay once. From each pricing page, November 2026. A cross means their pricing page doesn&rsquo;t list it.</p>
      </section>

      <section id="team" aria-labelledby="team-h" className="card mt-12 flex scroll-mt-6 flex-wrap items-center gap-4 p-5">
        <IlloTile scene="founders" label="Team plan" className="hidden h-[88px] w-[120px] shrink-0 sm:block" />
        <div className="min-w-[220px] flex-1">
          <h2 id="team-h" className="text-[13px] font-medium" {...ed("pricing.team.h")}>
            {pb.settings.plans.showTeamLifetime ? `More than ${pb.teamLifetimeSeats} people?` : "Buying for a team?"}
          </h2>
          <p className="mt-1 text-[13px] text-mute" {...ed("pricing.team.p")}>
            Tell us how many people. One bill, a login for each.
          </p>
        </div>
        <Link href="/support?topic=team" className="btn-ink">
          <Icon name="mail" size={15} />
          Talk to us
        </Link>
      </section>

      <section className="mt-12" aria-labelledby="free-worth-h">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="free-worth-h" className="text-[13px] font-medium" {...ed("pricing.free.h")}>
            15 dashboard templates, free
          </h2>
          <Link href="/templates" className="text-[13px] font-medium underline underline-offset-2 hover:text-mute" {...ed("pricing.see-all")}>
            See all
          </Link>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          {freeShots.map((t) => (
            <Link key={t.slug} href={"/components/" + t.slug} className="card group overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.thumb} alt={t.title + " dashboard template"} loading="lazy" className="aspect-[16/10] w-full bg-tile object-cover object-top transition-opacity group-hover:opacity-90" />
              <p className="border-t border-hair px-3 py-2 text-[12.5px] font-medium" {...edv("pricing", t.title)}>{t.title}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="payback-h">
        <h2 id="payback-h" className="text-[13px] font-medium" {...ed("pricing.payback.h")}>
          What Lifetime pays back
        </h2>
        <div className="mt-3">
          <Payback price={lifeNow} />
        </div>
      </section>

      <section className="mt-12" aria-labelledby="compare-h">
        <h2 id="compare-h" className="text-[13px] font-medium" {...ed("pricing.compare.h")}>
          Compare plans
        </h2>
        <div className="card mt-3 overflow-x-auto">
          <table className="w-full min-w-[620px] text-[13px]">
            <thead>
              <tr className="text-left text-mute">
                <th className="px-4 py-2.5 font-normal" scope="col">
                  <span className="sr-only" {...ed("pricing.feature")}>Feature</span>
                </th>
                {/* the Pro column only while Pro is on sale (admin → Pricing & deal → Plans) */}
                {["Free", "Pro", "Lifetime"].filter((h) => h !== "Pro" || pb.settings.plans.showPro).map((h) => (
                  <th key={h} scope="col" className="px-4 py-2.5 font-medium text-ink" {...edv("pricing", h)}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TABLE(pb).map((r) => (
                <tr key={r[0]} className="border-t border-hair">
                  <th scope="row" className="px-4 py-2.5 text-left font-normal text-mute" {...edv("pricing", r[0])}>
                    {r[0]}
                  </th>
                  {r.slice(1).filter((_, i) => i !== 1 || pb.settings.plans.showPro).map((c, i) => (
                    <td key={i} className="px-4 py-2.5">
                      {c || <span className="text-faint" {...ed("pricing.not-included")}>Not included</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="faq-h">
        <h2 id="faq-h" className="text-[13px] font-medium" {...ed("pricing.faq.h")}>
          Questions
        </h2>
        <div className="mt-3 border-t border-hair">
          {questions.map(([q, a]) => (
            <details key={q} className="group border-b border-hair">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3 text-[13px] font-medium">
                <span {...ed(`pricing.faq.${faqId(q)}.q`)}>{q}</span>
                <Icon name="plus" size={14} className="shrink-0 text-mute transition-transform group-open:rotate-45 motion-reduce:transition-none" />
              </summary>
              <p className="pb-3 pr-8 text-[13px] leading-snug text-mute" {...ed(`pricing.faq.${faqId(q)}.a`)}>{a}</p>
            </details>
          ))}
        </div>
        <p className="mt-4 text-[13px] text-mute">
          More questions? <Link href="/docs" className="font-medium text-ink underline underline-offset-2" {...ed("pricing.read-the-docs")}>Read the docs</Link> or <Link href="/support" className="font-medium text-ink underline underline-offset-2" {...ed("pricing.ask-support")}>ask support</Link>.
        </p>
      </section>
    </div>
  );
}
