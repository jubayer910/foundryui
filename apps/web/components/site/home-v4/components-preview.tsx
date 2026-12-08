import { entries, type Entry } from "@/lib/library";
import { clientEntries } from "@/lib/seo-entries";
import { Section } from "./ui";
import { ComponentsTabs, type ComponentsTab } from "./components-preview-tabs";

/**
 * The "All" tab draws 6 from this pool on the client (a fresh draw on every visit and every return to the tab):
 * at least 3 rich charts, the rest other kinds, spread across systems. The server renders the first draw
 * below as is, so the HTML stays stable. `rich` marks the dense, detailed charts.
 */
const ALL_POOL: { slug: string; rich?: boolean }[] = [
  // rich charts: dense bars, stacked bars, lines with bands, lollipops, donuts
  { slug: "veriq-10-chart-6518615", rich: true },
  { slug: "montra-cash-position-card-3821736", rich: true },
  { slug: "loopo-flow-revenue-card-18851657", rich: true },
  { slug: "veriq-12-chart-6624096", rich: true },
  { slug: "mailpulse-revenue-over-time-13938377", rich: true },
  { slug: "axon-runs-over-time-73348800", rich: true },
  { slug: "abotix-new-vs-fixed-card-814988", rich: true },
  { slug: "montra-daily-cash-movement-card-3820031", rich: true },
  { slug: "loopo-audience-growth-card-18844909", rich: true },
  { slug: "spendix-daily-spend-april-card-3620347", rich: true },
  { slug: "veriq-exposures-vs-rotations-6526362", rich: true },
  { slug: "mailpulse-audience-growth-13829449", rich: true },
  { slug: "vantage-weekly-trend-26237371", rich: true },
  // KPIs, tables, cards, payments, modals
  { slug: "auton-kpi-registered-agents-16931650" },
  { slug: "montra-money-in-kpi-3819890" },
  { slug: "vantage-kpi-card-26230816" },
  { slug: "mailpulse-top-locations-13829549" },
  { slug: "veriq-severity-table-6521341" },
  { slug: "spendix-top-merchants-card-3620398" },
  { slug: "abotix-model-mix-card-823808" },
  { slug: "auton-credential-health-16937954" },
  { slug: "veriq-wallet-card-14326941" },
  { slug: "axon-credit-card-widget-81355533" },
  { slug: "montra-invite-modal-3836162" },
  { slug: "loopo-add-funds-modal-18843352" },
];

/**
 * Home v4 · "Real components" (Figma s03): a centred tab row over a 3×2 grid of real library cards
 * (the same ItemCard the /components grid uses, each preview building itself in a loop), "View all components" below.
 * Items are picked here, on the server, so the page only ships the 6 entries per tab it shows (one system each where possible).
 * Every slug is a QA-passed coded component; a slug that leaves the library is simply skipped.
 */
const TABS: { id: string; label: string; slugs: string[] }[] = [
  {
    id: "all",
    label: "All",
    slugs: [
      // the server's draw from ALL_POOL (the client re-draws after mount)
      "veriq-10-chart-6518615",
      "auton-kpi-registered-agents-16931650",
      "montra-cash-position-card-3821736",
      "mailpulse-top-locations-13829549",
      "loopo-flow-revenue-card-18851657",
      "axon-credit-card-widget-81355533",
    ],
  },
  {
    id: "charts",
    label: "Charts",
    slugs: [
      "montra-cash-position-card-3821736",
      "mailpulse-best-time-to-send-13935062",
      "loopo-sources-card-18845034",
      "vantage-weekly-trend-26237371",
      "abotix-new-vs-fixed-card-814988",
      "spendix-daily-spend-april-card-3620347",
    ],
  },
  {
    id: "kpis",
    label: "KPIs",
    slugs: [
      "auton-kpi-running-now-16931665",
      "montra-money-in-kpi-3819890",
      "spendix-card-total-spend-kpi-3620226",
      "abotix-open-findings-kpi-814802",
      "axon-kpi-card-73241007",
      "vantage-kpi-card-26230816",
    ],
  },
  {
    id: "tables",
    label: "Tables",
    slugs: [
      "loopo-top-locations-card-18845320",
      "veriq-severity-table-6521341",
      "vantage-top-members-26231428",
      "montra-top-categories-card-3820115",
      "spendix-top-merchants-card-3620398",
      "abotix-model-mix-card-823808",
    ],
  },
  {
    id: "cards",
    label: "Cards",
    slugs: [
      "auton-credential-health-16937954",
      "vantage-renewals-26230712",
      "montra-allocation-card-3825454",
      "mailpulse-reading-devices-13829583",
      "loopo-stripe-integration-card-18953517",
      "abotix-sso-block-817337",
    ],
  },
  {
    id: "payments",
    label: "Payments",
    slugs: [
      "veriq-wallet-card-14326941",
      "axon-credit-card-widget-81355533",
      "loopo-payment-methods-card-25252578",
      "spendix-credit-card-ethan-cole-3630684",
      "mailpulse-credit-card-widget-20246786",
      "vantage-billing-history-26337503",
    ],
  },
  {
    id: "modals",
    label: "Modals",
    slugs: [
      "montra-invite-modal-3836162",
      "loopo-add-funds-modal-18843352",
      "auton-register-agent-modal-16932729",
      "mailpulse-connect-stripe-modal-13833181",
      "vantage-set-a-revenue-target-modal-26231083",
      "veriq-run-a-scan-modal-6519291",
    ],
  },
];

const BY_SLUG = new Map(entries.map((e) => [e.slug, e]));

export function HomeComponents() {
  const tabs: ComponentsTab[] = TABS.map((t) => ({
    id: t.id,
    label: t.label,
    items: clientEntries(t.slugs.map((s) => BY_SLUG.get(s)).filter((e): e is Entry => !!e)),
  }));
  const poolItems = clientEntries(ALL_POOL.map((p) => BY_SLUG.get(p.slug)).filter((e): e is Entry => !!e));
  const rich = ALL_POOL.filter((p) => p.rich).map((p) => p.slug);
  const all = tabs.find((t) => t.id === "all");
  if (all && poolItems.length >= 6) all.pool = poolItems.map((item) => ({ item, rich: rich.includes(item.slug) }));
  return (
    <Section id="home-components" label="Components" title={"Real components,\nready to drop into your product"}>
      <ComponentsTabs tabs={tabs} />
    </Section>
  );
}
