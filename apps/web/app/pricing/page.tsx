import type { Metadata } from "next";
import type { Settings } from "@/lib/settings";
import { LoveCard } from "@/components/site/love-card";
import { findPost } from "@/lib/wall-of-love";
import { PageHero } from "@/components/site/hero/page-hero";
import { PlanSlot } from "@/components/site/plan-slot";
import { NotPaidOnly } from "@/components/site/viewer-gate";
import { Suspense } from "react";
import Link from "next/link";
import { JsonLd, ORG_ID, STATS, abs, faqLd, pageMeta } from "@/lib/seo";
import { items, systems } from "@/lib/catalog";
import { FIGMA_TOTAL } from "@/lib/figma-library";
import { dealAudience, dealEndText, dealRule, getPriceBook, usd, yearlySaving, type CheckoutOption, type PriceBook } from "@/lib/plans";
import { IlloTile } from "@/components/site/illo";
import { FeatureLi, type Point } from "@/components/site/pricing-feature";
import { Icon } from "@/registry/components/icons";
import iconStats from "@/lib/icon-stats.json";
import { PricingNotice } from "./notice";
import { BillingToggle } from "./billing-toggle";
import { LifetimeCountdown } from "./countdown";
import { Payback } from "./payback";
import { TEMPLATES } from "@/components/site/templates/data";
import { entries, getFigmaItem } from "@/lib/library";
import { ed, edv } from "@/lib/content/edit";
import { headers } from "next/headers";
import { countryFrom, pppOffer, pppPrice, type PppOffer } from "@/lib/ppp";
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

/** One price as the card shows it, monthly or yearly. */
type Price = { option: CheckoutOption | null; price: string; per: string; note: string; badge?: string; cta: string };
/** One line on a plan card; `tip` opens from the ⓘ next to it. Every line must be true of the product today. */
type Card = {
  key: "free" | "pro";
  scene: string;
  name: string;
  fits: string;
  monthly: Price;
  yearly: Price;
  points: Point[];
};

const charts = entries.filter((e) => e.category === "Charts").length;
const systemNames = systems.map((s) => s.name).join(", ");

function cards(pb: PriceBook): Card[] {
  const save = yearlySaving(pb);
  // Monthly switched off in admin (price 0): each card shows its yearly price only.
  const m = (monthly: Price, yearly: Price) => (pb.monthly ? monthly : yearly);
  const PRO_Y: Price = { option: "proYearly", price: usd(pb.proYearly), per: "a year", note: "1 person. About " + cents(pb.proYearly / 12) + " a month.", badge: save > 0 ? "Save " + save + "%" : undefined, cta: pb.monthly ? "Get Pro yearly" : "Get Pro" };
  const freeP: Price = { option: null, price: "$0", per: "forever", note: "No card needed", cta: "Create free account" };
  return [
    {
      key: "free",
      scene: "seed",
      name: "Free",
      fits: "Personal, learning and non-commercial projects.",
      monthly: freeP,
      yearly: freeP,
      points: [
        { t: "The Loopo design system, free forever", tip: "A complete system: its components in React + Tailwind and its Figma kit, yours to use on personal projects." },
        { t: fmt(free) + " free components in React + Tailwind" },
        { t: TEMPLATES.length + " full dashboard templates", tip: "Whole screens (overview, analytics, settings and more) from all " + systems.length + " systems, ready to copy as code or paste into Figma." },
        { t: "Copy to Figma as editable layers", tip: "Paste any free item into Figma as real auto-layout layers, not a picture." },
        { t: fmt(iconStats.line) + " icons in Stroke and Sharp" },
        { t: "MCP for your AI agent, 50 calls a day", tip: "Claude Code, Cursor, Codex or any MCP client can search and pull our components while it builds your screens." },
        { t: "Open free components in v0" },
        { t: "Light and dark mode" },
        { t: "Saved items that follow your account" },
        { t: "Personal and learning projects" },
      ],
    },
    {
      key: "pro",
      scene: "six",
      name: "Pro",
      fits: "A solo founder shipping a product without a designer.",
      monthly: m({ option: "proMonthly", price: usd(pb.proMonthly), per: "a month", note: "1 person. Cancel any time.", cta: "Get Pro monthly" }, PRO_Y),
      yearly: PRO_Y,
      points: [
        { t: "Everything in Free" },
        { t: "All " + systems.length + " design systems", tip: systemNames + "." },
        { t: fmt(STATS.coded) + " React components, checked against Figma", tip: "Each component's code is compared with its Figma frame before it ships." },
        { t: fmt(charts) + " dashboard charts", tip: "Bars, lines, areas, donuts and more, each with its hover state." },
        { t: "The full Figma kit for every system", tip: fmt(FIGMA_TOTAL) + " Figma components with variables, light and dark." },
        { t: "All " + fmt(iconStats.total) + " icons in " + iconStats.styles + " styles", tip: "Stroke, Sharp, Solid, Duotone, Twotone and Bulk." },
        { t: "Unlimited MCP and the CLI" },
        { t: "Commercial use", tip: "Your SaaS, client work and products you sell." },
        { t: "New components every week" },
        { t: "Email support" },
      ],
    },
  ];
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

/** Shown only for the billing period that is switched on. Monthly is the no-JS default. */
const M = "group-data-[billing=yearly]/plans:hidden";
const Y = "hidden group-data-[billing=yearly]/plans:block";

export default async function PricingPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const pb = await getPriceBook();
  // Regional pricing (lib/ppp.ts): the visitor's country from Cloudflare; ?ppp=IN only works on localhost.
  const sp = await searchParams;
  const devPpp = typeof sp.ppp === "string" && process.env.NODE_ENV !== "production" ? sp.ppp : null;
  const offer = pppOffer(pb.settings.ppp, countryFrom(await headers(), devPpp));
  const list = cards(pb);
  const shownCards = 1 + (pb.settings.plans.showPro ? 1 : 0) + (pb.settings.plans.showLifetime ? 1 : 0) + (pb.settings.plans.showTeamLifetime ? 1 : 0);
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
      : [{ "@type": "Offer", name: pb.dealActive ? "Lifetime deal" : "Lifetime", price: String(pb.lifetime), priceCurrency: "USD", url: abs("/pricing"), availability: "https://schema.org/LimitedAvailability", description: "One person, one payment. Every system and every future update, forever." + (pb.dealActive ? " Launch price for " + dealAudience(pb) + "." : "") }]),
  ];
  const labels = {
    proMonthly: { name: "Pro monthly", price: usd(pb.proMonthly) + " a month" },
    proYearly: { name: "Pro yearly", price: usd(pb.proYearly) + " a year" },
    teamMonthly: { name: "Team monthly", price: usd(pb.teamMonthly) + " a month" },
    teamYearly: { name: "Team yearly", price: usd(pb.teamYearly) + " a year" },
    lifetime: { name: "Lifetime", price: lifeClosed ? "the launch price" : usd(pb.lifetime!) + " once" },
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
          {pb.monthly ? <BillingToggle save={maxSave} /> : <p className="text-[13px] text-ink-2" {...ed("pricing.billed-yearly-cancel-any-time")}>Billed yearly. Cancel any time.</p>}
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
        {/* the cards admin → Pricing & deal → Plans has switched on; Free always shows */}
        <div className={"mt-3 grid items-stretch gap-3 md:mt-6 " + (shownCards >= 4 ? "md:grid-cols-2 xl:grid-cols-4" : shownCards === 3 ? "md:grid-cols-3" : "md:grid-cols-2")}>
          {/* Option B order (owner, 2026-12-04): Free, Lifetime raised in the middle, Pro */}
          {[list.find((c) => c.key === "free")!, ...(pb.settings.plans.showLifetime ? [null] : []), ...(pb.settings.plans.showPro ? list.filter((c) => c.key === "pro") : [])].map((c) =>
            c === null ? (
              <LifetimeCard key="lifetime" pb={pb} offer={pb.dealActive ? null : offer} devPpp={devPpp} />
            ) : (
            <div key={c.key} id={c.key} className="ficon-card card flex scroll-mt-6 flex-col p-5">
              <div className="flex min-h-[22px] items-center justify-between gap-2">
                <h2 className="text-[13px] font-medium" {...edv("pricing", c.name)}>{c.name}</h2>
                {c.yearly.badge && <span className={"rounded-full bg-chip px-2 py-0.5 text-[11px] font-medium " + (c.monthly === c.yearly ? "" : Y)} {...edv("pricing", c.yearly.badge)}>{c.yearly.badge}</span>}
              </div>
              <p className="mt-1 text-[12px] text-mute" {...edv("pricing", c.fits)}>{c.fits}</p>
              {[c.monthly, c.yearly].map((p, i) => (
                <div key={i} className={c.monthly === c.yearly ? (i ? "hidden" : "") : i ? Y : M}>
                  <p className="mt-5 flex items-baseline gap-1.5">
                    {/* crossed-out "compare at" price from admin → Pricing & deal → On the cards */}
                    {offer && p.option === "proYearly" ? (
                      <span className="text-[17px] text-faint tabular-nums line-through">{p.price}</span>
                    ) : p.option && (pb.settings.display.strike[p.option as keyof Settings["display"]["strike"]] ?? 0) > 0 && (
                      <span className="text-[17px] text-faint tabular-nums line-through">{usd(pb.settings.display.strike[p.option as keyof Settings["display"]["strike"]])}</span>
                    )}
                    {offer && p.option === "proYearly" ? (
                      <span className="text-[32px] font-medium tracking-[-0.03em] tabular-nums">{usd(pppPrice(pb.proYearly, offer))}</span>
                    ) : (
                      <span className="text-[32px] font-medium tracking-[-0.03em] tabular-nums" {...edv("pricing", p.price)}>{p.price}</span>
                    )}
                    <span className="text-[13px] text-mute" {...edv("pricing", p.per)}>{p.per}</span>
                  </p>
                  {offer && p.option === "proYearly" ? (
                    <p className="text-[12px] text-mute">
                      {offer.discount}% regional price for <Flag cc={offer.country} className="mx-0.5" /> {offer.name}.
                    </p>
                  ) : (
                    <p className="text-[12px] text-mute" {...edv("pricing", p.note)}>{p.note}</p>
                  )}
                </div>
              ))}

              {/* Option B (owner, 2026-12-04): button right under the price, then a hairline, then the features */}
              <PlanSlot card={c.key === "free" ? "free" : "pro"}>
                {c.key === "free" ? (
                  <Link href="/sign-up" className="btn-soft mt-5 h-10 w-full" {...edv("pricing", c.monthly.cta)}>
                    {c.monthly.cta}
                  </Link>
                ) : (
                  (c.monthly === c.yearly ? [c.yearly] : [c.monthly, c.yearly]).map((p, i, all) => (
                    <form key={p.option} action="/api/checkout" method="post" className={"mt-5 " + (all.length === 1 ? "" : i ? Y : M)}>
                      <input type="hidden" name="option" value={p.option!} />
                      {devPpp && <input type="hidden" name="ppp" value={devPpp} />}
                      <button type="submit" className="btn-soft h-10 w-full" {...edv("pricing", p.cta)}>
                        {p.cta}
                      </button>
                    </form>
                  ))
                )}
              </PlanSlot>
              <div className="my-5 h-px bg-hair" />
              <ul className="flex flex-1 flex-col gap-2.5">
                {c.points.map((pt) => (
                  <FeatureLi key={pt.t} pt={pt} tone={c.key} />
                ))}
              </ul>
            </div>
            ),
          )}
          {pb.settings.plans.showTeamLifetime && <TeamLifetimeCard pb={pb} offer={offer} devPpp={devPpp} />}
        </div>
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
                {["Free", "Pro", "Lifetime"].map((h) => (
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
                  {r.slice(1).map((c, i) => (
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

/** The third plan card: Lifetime, highlighted and recommended, with the deal and the same live countdown as the top bar. */
function LifetimeCard({ pb, offer, devPpp }: { pb: PriceBook; offer: PppOffer | null; devPpp: string | null }) {
  const { deal } = pb;
  const closed = pb.lifetime === null;
  const after = usd(pb.settings.prices.lifetimeAfter);
  const running = !closed && pb.dealActive;
  // what is crossed out next to the Lifetime price (admin → Pricing & deal → On the cards)
  const d = pb.settings.display;
  const strike = d.lifetimeStrike === "none" ? 0 : d.lifetimeStrike === "custom" ? d.strike.lifetime : running ? pb.settings.prices.lifetimeAfter : 0;
  const regional = !!offer && !closed && !running;
  const shown = closed ? pb.settings.prices.lifetimeAfter : regional ? pppPrice(pb.lifetime!, offer) : pb.lifetime!;
  // Option B (owner, 2026-12-04): the recommended plan sits raised in the middle of the row. White like Free and Pro
  // (a dark card pulled too much weight), told apart by a soft black stroke, a very soft shadow and its full ink button.
  return (
    <div id="lifetime" className="ficon-card card lc-pick relative flex scroll-mt-6 flex-col p-5 md:-my-3 md:py-7">
      <div className="flex min-h-[22px] flex-wrap items-center justify-between gap-2">
        <h2 id="lifetime-h" className="text-[13px] font-medium" {...ed("pricing.lifetime")}>
          Lifetime
        </h2>
        <div className="flex flex-wrap items-center gap-1.5">
          {running && (
            <span className="rounded-full bg-[#4b55e6] px-2 py-0.5 text-[11px] font-medium text-[#fff]" {...ed("pricing.lifetime.deal")}>
              Black Friday deal
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-full bg-chip px-2 py-0.5 text-[11px] font-medium text-ink">
            <Icon name="sparkle" size={12} />
            Popular
          </span>
        </div>
      </div>
      {d.showYearsOfPro && !closed && !running && pb.settings.prices.proYearly > 0 ? (
        <p className="mt-1 text-[12px] text-mute">{`The price of ${(pb.settings.prices.lifetimeAfter / pb.settings.prices.proYearly).toFixed(1).replace(/\.0$/, "")} years of Pro. Yours forever.`}</p>
      ) : (
        <p className="mt-1 text-[12px] text-mute" {...ed("pricing.lifetime.fits")}>A solo founder who would rather pay once.</p>
      )}
      <p className="mt-5 flex items-baseline gap-1.5">
        {regional ? (
          <span className="text-[17px] text-faint tabular-nums line-through">{usd(pb.lifetime!)}</span>
        ) : (
          strike > shown && <span className="text-[17px] text-faint tabular-nums line-through">{usd(strike)}</span>
        )}
        <span className="text-[32px] font-medium tracking-[-0.03em] tabular-nums">{closed ? after : usd(shown)}</span>
        <span className="text-[13px] text-mute" {...ed("pricing.once")}>once</span>
      </p>
      <p className="text-[12px] text-mute">{closed ? "Closed for now." : regional ? <>{offer!.discount}% regional price for <Flag cc={offer!.country} className="mx-0.5" /> {offer!.name}. Pay once, keep it forever.</> : "1 person. Pay once, keep it forever."}</p>
      {running && deal.showTimer && deal.endsAt ? <div><LifetimeCountdown endsAt={deal.endsAt} /></div> : null}
      {running && deal.showSpots && <p className="mt-2 text-[12px] font-medium tabular-nums">{deal.left.toLocaleString("en-US")} of {deal.total.toLocaleString("en-US")} spots left</p>}

      <PlanSlot card="lifetime">
        <form action="/api/checkout" method="post" className="mt-5">
          <input type="hidden" name="option" value="lifetime" />
          {devPpp && <input type="hidden" name="ppp" value={devPpp} />}
          <button type="submit" disabled={closed} className="btn-ink h-10 w-full disabled:cursor-not-allowed disabled:opacity-50">
            {closed ? "Lifetime is closed" : running ? "Get Lifetime for " + usd(pb.lifetime!) : "Get Lifetime"}
          </button>
        </form>
      </PlanSlot>
      {deal.enabled && running && d.showDealRule && (
        <NotPaidOnly>
          <p className="mt-2 text-[11px] leading-snug text-mute">{dealRule(pb)}</p>
        </NotPaidOnly>
      )}
      <div className="my-5 h-px bg-hair" />
      <ul className="flex flex-1 flex-col gap-2.5">
        {(
          [
            { t: "Everything in Pro, forever" },
            { t: "All " + systems.length + " systems, plus every future one", tip: systemNames + ", and each new system we add." },
            { t: fmt(STATS.coded) + " React components, checked against Figma", tip: "Each component's code is compared with its Figma frame before it ships." },
            { t: fmt(charts) + " dashboard charts", tip: "Bars, lines, areas, donuts and more, each with its hover state." },
            { t: "The full Figma kit for every system", tip: fmt(FIGMA_TOTAL) + " Figma components with variables, light and dark." },
            { t: "All " + fmt(iconStats.total) + " icons in " + iconStats.styles + " styles", tip: "Stroke, Sharp, Solid, Duotone, Twotone and Bulk." },
            { t: "Unlimited MCP and the CLI" },
            { t: "Commercial use", tip: "Your SaaS, client work and products you sell." },
            { t: "Every future update, no renewals" },
            { t: "Email support" },
            { t: "7-day refund, no questions asked" },
          ] as Point[]
        ).map((pt) => (
          <FeatureLi key={pt.t} pt={pt} tone="lifetime" />
        ))}
      </ul>
    </div>
  );
}

/**
 * Team Lifetime: one payment, a set number of seats (admin → Pricing & deal → Plans). The owner invites people by
 * email from Account → Team; who they are is up to the buyer.
 */
function TeamLifetimeCard({ pb, offer, devPpp }: { pb: PriceBook; offer: PppOffer | null; devPpp: string | null }) {
  const seats = pb.teamLifetimeSeats;
  const full = pb.teamLifetime;
  const price = pppPrice(full, offer);
  const strike = pb.settings.display.strike.teamLifetime;
  const perSeat = price / seats;
  return (
    <div id="team-lifetime" className="ficon-card card relative flex scroll-mt-6 flex-col p-5">
      <div className="flex min-h-[22px] flex-wrap items-center justify-between gap-2">
        <h2 className="text-[13px] font-medium" {...ed("pricing.teamlifetime")}>
          Team Lifetime
        </h2>
        <span className="rounded-full bg-chip px-2 py-0.5 text-[11px] font-medium text-ink tabular-nums">{seats} seats</span>
      </div>
      <p className="mt-5 flex items-baseline gap-1.5">
        {offer ? (
          <span className="text-[17px] text-faint tabular-nums line-through">{usd(full)}</span>
        ) : (
          strike > price && <span className="text-[17px] text-faint tabular-nums line-through">{usd(strike)}</span>
        )}
        <span className="text-[32px] font-medium tracking-[-0.03em] tabular-nums">{usd(price)}</span>
        <span className="text-[13px] text-mute" {...ed("pricing.teamlifetime.once")}>once</span>
      </p>
      <p className="text-[12px] text-mute">
        <span className="font-medium text-ink tabular-nums">{usd(Math.round(perSeat * 100) / 100)}</span> per seat. {seats} people, one payment.{offer ? <> {offer.discount}% regional price for <Flag cc={offer.country} className="mx-0.5" /> {offer.name}.</> : ""}
      </p>
      <form action="/api/checkout" method="post" className="mt-5">
        <input type="hidden" name="option" value="teamLifetime" />
        {devPpp && <input type="hidden" name="ppp" value={devPpp} />}
        <button type="submit" className="btn-soft h-10 w-full">
          {"Get Team Lifetime for " + usd(price)}
        </button>
      </form>
      <div className="my-5 h-px bg-hair" />
      <ul className="flex flex-1 flex-col gap-2.5">
        {(
          [
            { t: "Everything in Lifetime, for " + seats + " people" },
            { t: seats + " seats, the owner included", tip: "Add people by email from Account, Team. Swap a seat any time." },
            { t: "Each person gets their own login and MCP key" },
            { t: "All " + systems.length + " systems, plus every future one", tip: systemNames + ", and each new system we add." },
            { t: fmt(STATS.coded) + " React components, checked against Figma", tip: "Each component's code is compared with its Figma frame before it ships." },
            { t: "The full Figma kit for every system", tip: fmt(FIGMA_TOTAL) + " Figma components with variables, light and dark." },
            { t: "All " + fmt(iconStats.total) + " icons in " + iconStats.styles + " styles", tip: "Stroke, Sharp, Solid, Duotone, Twotone and Bulk." },
            { t: "Every future update, no renewals" },
            { t: "Commercial use", tip: "Your SaaS, client work and products you sell." },
            { t: "Email support" },
            { t: "7-day refund, no questions asked" },
          ] as Point[]
        ).map((pt) => (
          <FeatureLi key={pt.t} pt={pt} tone="pro" />
        ))}
      </ul>
    </div>
  );
}
