import { Hi, type HiName } from "./pricing-icons";
import { ed } from "@/lib/content/edit";
import { FreeLive, LifetimeLive, LiveGrid, ProLive, TeamLifetimeLive, type LiveOpts, type PlanBook } from "./pricing-live";
import type { PriceBook } from "@/lib/plans";
import { STATS } from "@/lib/seo";
import { entries } from "@/lib/library";
import { systems } from "@/lib/catalog";
import { TEMPLATES } from "@/components/site/templates/data";
import iconStats from "@/lib/icon-stats.json";

/**
 * The plan cards (Figma "Pricing · plans with full lists", jiggicons style), shared by the home #pricing section and
 * /pricing: a head card per plan (name, one line, price, button) over its feature list (lead count, tree, grouped
 * rows). Prices never come from this file: the server's price book (lib/plans getPriceBook) seeds the cards and
 * pricing-live.tsx keeps them on the live price, deal, regional percent and the viewer's plan.
 * Counts come from the catalog, so they move with the library.
 */

const fmt = (n: number) => n.toLocaleString("en-US");
const FREE_COUNT = entries.filter((e) => e.tier === "free").length;
const CHARTS = entries.filter((e) => e.category === "Charts").length;

type Row = { icon: HiName; t: string };
type Plan = {
  key: "free" | "pro" | "lifetime" | "team";
  name: string;
  line: string;
  lead: [string, string];
  tree: string[];
  groups: { h: string; rows: Row[] }[];
};

const PLANS: Plan[] = [
  {
    key: "free",
    name: "Free",
    line: "For personal projects.",
    lead: [fmt(FREE_COUNT) + " components", "/ free forever"],
    tree: ["The Loopo design system", TEMPLATES.length + " dashboard templates", fmt(iconStats.line) + " stroke icons"],
    groups: [
      {
        h: "In your code",
        rows: [
          { icon: "source-code", t: "React and Tailwind v4 code" },
          { icon: "command-line", t: "CLI and shadcn installs" },
          { icon: "plug-socket", t: "MCP server, 50 calls a day" },
        ],
      },
      {
        h: "In Figma",
        rows: [{ icon: "figma", t: "Copy to Figma as real layers" }],
      },
      {
        h: "Licence",
        rows: [{ icon: "user", t: "Loopo under MIT, the rest non-commercial" }],
      },
    ],
  },
  {
    key: "pro",
    name: "Pro",
    line: "One person, billed yearly.",
    lead: [fmt(STATS.components) + " components", "/ code and Figma"],
    tree: ["All " + systems.length + " design systems", fmt(CHARTS) + " dashboard charts", fmt(iconStats.line) + " icons in " + iconStats.styles + " styles"],
    groups: [
      {
        h: "In your code",
        rows: [
          { icon: "plug-socket", t: "Unlimited MCP with your agent" },
          {
            icon: "checkmark-badge-01",
            t: "Every component checked against Figma",
          },
          { icon: "source-code", t: "Pro code on every component page" },
        ],
      },
      {
        h: "In Figma",
        rows: [
          { icon: "figma", t: "Every system in Figma" },
          { icon: "plug-socket", t: "Your agent builds in your Figma file" },
        ],
      },
      {
        h: "Licence",
        rows: [
          { icon: "user", t: "One person, unlimited projects" },
          { icon: "briefcase-01", t: "Client and commercial work" },
        ],
      },
      {
        h: "Billing",
        rows: [{ icon: "cancel-circle", t: "Cancel any time from Account" }],
      },
    ],
  },
  {
    key: "lifetime",
    name: "Lifetime",
    line: "One person, forever.",
    lead: [fmt(STATS.components) + " components", "/ yours forever"],
    tree: ["Everything in Pro", "Every future design system", "Light and dark mode"],
    groups: [
      {
        h: "Updates",
        rows: [
          { icon: "refresh", t: "Every future update, no renewal" },
          { icon: "tag-01", t: "A later price change never applies" },
        ],
      },
      {
        h: "Licence",
        rows: [
          { icon: "user", t: "One person, unlimited projects" },
          { icon: "briefcase-01", t: "Client and commercial work" },
        ],
      },
      {
        h: "Support",
        rows: [
          { icon: "money-receive-02", t: "7-day refund, no questions asked" },
          { icon: "mail-01", t: "Direct email support" },
        ],
      },
    ],
  },
];

function Features({ plan }: { plan: Plan }) {
  return (
    <div className="flex flex-col gap-6 px-2">
      <div className="flex flex-col gap-2.5">
        <p className="flex flex-wrap items-center gap-x-2.5 text-[15px] leading-6">
          <span aria-hidden className="flex size-5 shrink-0 items-center justify-center rounded-full bg-ink text-on-ink">
            <Hi name="plus-sign" size={12} />
          </span>
          <span className="font-medium" {...ed(`pricing.${plan.key}.lead`)}>{plan.lead[0]}</span>
          <span className="text-ink/50" {...ed(`pricing.${plan.key}.lead-note`)}>{plan.lead[1]}</span>
        </p>
        <ul className="ml-[9px] flex flex-col gap-2 border-l border-ink/[.12] pl-5 text-[15px] leading-6">
          {plan.tree.map((t, i) => (
            <li key={t} {...ed(`pricing.${plan.key}.include-${i + 1}`)}>{t}</li>
          ))}
        </ul>
      </div>
      {plan.groups.map((g, gi) => (
        <div key={g.h} className="flex flex-col gap-2.5">
          <h4 className="text-[12px] leading-[16.8px] text-ink/50" {...ed(`pricing.${plan.key}.group-${gi + 1}`)}>{g.h}</h4>
          <ul className="flex flex-col gap-2.5">
            {g.rows.map((r, ri) => (
              <li key={r.t} className="flex items-start gap-2.5 text-[15px] leading-6">
                <Hi name={r.icon} size={18} className="mt-[1px]" />
                <span {...ed(`pricing.${plan.key}.group-${gi + 1}.item-${ri + 1}`)}>{r.t}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Grid columns for n plan cards (the same rule as LiveGrid in pricing-live.tsx, which is a client file). */
const gridCols = (n: number) => (n >= 4 ? "md:grid-cols-2 xl:grid-cols-4" : n === 3 ? "md:grid-cols-3" : n === 2 ? "md:grid-cols-2" : "");

/** The live-price seed for the client cards, from the server's price book. */
export function planBook(pb: PriceBook): PlanBook {
  const d = pb.settings.display;
  return {
    proYearly: pb.proYearly,
    proStrike: d.strike.proYearly,
    proMonthly: pb.monthly ? pb.proMonthly : null,
    proMonthlyStrike: d.strike.proMonthly,
    teamLifetime: pb.teamLifetime,
    teamLifetimeStrike: d.strike.teamLifetime,
    teamLifetimeSeats: pb.teamLifetimeSeats,
    lifetime: pb.lifetime,
    lifetimeAfter: pb.settings.prices.lifetimeAfter,
    lifetimeStrikeMode: d.lifetimeStrike,
    lifetimeStrikeCustom: d.strike.lifetime,
    deal: pb.dealActive
      ? {
          price: pb.settings.prices.lifetimeDeal,
          left: pb.deal.left,
          total: pb.deal.total,
          endsAt: pb.deal.endsAt,
          showSpots: pb.deal.showSpots,
          showTimer: pb.deal.showTimer,
        }
      : null,
  };
}

/** Team Lifetime, shown on /pricing when admin → Pricing & deal → Plans switches it on. */
function teamPlan(seats: number): Plan {
  return {
    key: "team",
    name: "Team Lifetime",
    line: seats + " people, one payment.",
    lead: [fmt(STATS.components) + " components", "/ for " + seats + " people"],
    tree: ["Everything in Lifetime", "Every future design system", "Each person gets their own login and MCP key"],
    groups: [
      {
        h: "Seats",
        rows: [
          { icon: "user", t: seats + " seats, the owner included" },
          { icon: "mail-01", t: "Add people by email from Account, Team" },
        ],
      },
      {
        h: "Licence",
        rows: [{ icon: "briefcase-01", t: "Client and commercial work" }],
      },
      {
        h: "Support",
        rows: [
          { icon: "money-receive-02", t: "7-day refund, no questions asked" },
          { icon: "mail-01", t: "Direct email support" },
        ],
      },
    ],
  };
}

/**
 * The plan grid. Home: `live` (the page is prerendered, so the browser refreshes prices). /pricing: the server book
 * is per request, so it passes the visitor's regional percent as `off`, `anchors` for the #free / #pro / #lifetime /
 * #team-lifetime links, monthly Pro behind its billing toggle (`billing`), the Team Lifetime card when switched on
 * and the deal rule under the Lifetime button.
 */
export function PricingCards({
  pb,
  opts,
  anchors = false,
  team = false,
  billing = false,
  dealRule,
  className = "",
}: {
  pb: PriceBook;
  opts: LiveOpts;
  anchors?: boolean;
  team?: boolean;
  billing?: boolean;
  dealRule?: string;
  className?: string;
}) {
  // monthly Pro needs the page's billing toggle (/pricing); without it the card sells yearly only
  const book = { ...planBook(pb), ...(billing ? {} : { proMonthly: null }) };
  const card = (p: Plan) => {
    const dark = p.key === "lifetime";
    return (
      <div key={p.key} id={anchors ? (p.key === "team" ? "team-lifetime" : p.key) : undefined} className="flex min-w-0 scroll-mt-6 flex-col gap-7">
        <div className={"flex flex-col rounded-[24px] p-6 " + (dark ? "bg-[#111] text-[#fff] [:root[data-theme=dark]_&]:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]" : "bg-tile text-ink")}>
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 id={anchors ? (p.key === "team" ? "team-lifetime" : p.key) + "-h" : undefined} className="text-[28px] font-medium leading-8 tracking-[-0.02em]" {...ed(`pricing.${p.key}.name`)}>
              {p.name}
            </h3>
            {dark && <span className="rounded-full bg-[#fff]/[.14] px-2.5 py-1 text-[13px] font-medium leading-[18px]" {...ed("pricing.lifetime.badge")}>Pay once</span>}
            {p.key === "team" && <span className="rounded-full bg-chip px-2.5 py-1 text-[13px] font-medium leading-[18px] tabular-nums">{book.teamLifetimeSeats} seats</span>}
          </div>
          <p className={"text-[15px] leading-6 " + (dark ? "text-[#fff]/60" : "text-ink/60")} {...ed(`pricing.${p.key}.line`)}>{p.line}</p>
          <div className="mt-9">
            {p.key === "free" ? (
              <FreeLive />
            ) : p.key === "pro" ? (
              <ProLive initial={book} o={opts} />
            ) : p.key === "lifetime" ? (
              <LifetimeLive initial={book} o={opts} rule={dealRule} />
            ) : (
              <TeamLifetimeLive initial={book} o={opts} />
            )}
          </div>
        </div>
        <Features plan={p} />
      </div>
    );
  };
  const withLine = (p: Plan) => (p.key === "pro" && book.proMonthly !== null ? { ...p, line: "One person, cancel any time." } : p);
  const flags = {
    pro: pb.settings.plans.showPro,
    lifetime: pb.settings.plans.showLifetime,
    team: pb.settings.plans.showTeamLifetime,
  };
  const on = (k: Plan["key"]) => k === "free" || flags[k];
  // every card this grid can show (Team only where the page asks for it)
  const all: Plan[] = [...PLANS.map(withLine), ...(team ? [teamPlan(book.teamLifetimeSeats)] : [])];
  // the prerendered home can't trust build-time switches: it renders every card and the browser keeps the ones
  // admin → Pricing & deal → Plans has on (/api/site plans). /pricing is per request, so the server filters.
  if (opts.live) return <LiveGrid cards={all.map((p) => ({ key: p.key, node: card(p) }))} initial={flags} className={"grid gap-x-4 gap-y-12 " + className} />;
  const shown = all.filter((p) => on(p.key));
  const cols = gridCols(shown.length);
  return <div className={"grid gap-x-4 gap-y-12 " + cols + " " + className}>{shown.map((p) => card(p))}</div>;
}
