/**
 * scaffold_screen's dashboard writer. From any brief, even a vague one ("make me a CRM dashboard"), it writes a whole
 * working app on the chosen system's shell kit: sidebar pages named after what the product manages, an overview
 * (KPI cards, a main visual, a side list, a small activity table), a working list page per entity (status tabs,
 * search, sort, pagination, row menu, create modal, details drawer) and a settings page. Pure string building, no I/O.
 */

export type Entity = {
  key: string; label: string; singular: string; icon: string;
  statuses: [string, "pos" | "neg" | "warn" | "info" | "neutral"][];
  seeds: string[]; detail: string; metric: string;
};

const E = (key: string, label: string, singular: string, icon: string, statuses: Entity["statuses"], seeds: string[], detail: string, metric: string): Entity => ({ key, label, singular, icon, statuses, seeds, detail, metric });

/** What a product manages, matched from the brief. Order = priority when the sidebar has few slots. */
const ENTITIES: [RegExp, Entity][] = [
  [/agent|\bai\b|assistant|bot/, E("agents", "Agents", "agent", "Robot", [["Active", "pos"], ["Paused", "neutral"], ["Error", "neg"]], ["Orchestrator", "Research Agent", "Support Agent", "Data Agent", "Writer Agent", "QA Reviewer", "Billing Agent", "Scheduler"], "Model", "Runs")],
  [/automat|workflow|trigger|pipeline|flow/, E("automations", "Automations", "automation", "Bolt", [["On", "pos"], ["Off", "neutral"], ["Failing", "neg"]], ["Triage new tickets", "Weekly report", "Research brief on request", "Follow up on leads", "Sync new signups", "Nightly cleanup"], "Trigger", "Runs")],
  [/connect|integrat|tool|api|plugin/, E("integrations", "Integrations", "integration", "PlugConnected", [["Connected", "pos"], ["Available", "neutral"], ["Error", "neg"]], ["Slack", "GitHub", "Gmail", "Notion", "Postgres", "Stripe", "Zendesk", "HubSpot"], "Scope", "Calls")],
  [/customer|client|crm|contact|lead|account/, E("customers", "Customers", "customer", "Users", [["Active", "pos"], ["Trial", "info"], ["At risk", "warn"], ["Churned", "neg"]], ["Northwind Labs", "Acme Robotics", "Lumen Health", "Orbit Freight", "Kestrel Studio", "Halcyon Bank", "Pine & Co", "Vela Systems"], "Plan", "MRR")],
  [/deal|pipeline|opportunit|sales/, E("deals", "Deals", "deal", "Target", [["Open", "info"], ["Won", "pos"], ["Lost", "neg"]], ["Northwind renewal", "Acme expansion", "Lumen pilot", "Orbit annual", "Kestrel upgrade", "Halcyon enterprise"], "Stage", "Value")],
  [/invoice|billing|payment|transaction|expense|spend|finance/, E("invoices", "Invoices", "invoice", "FileText", [["Paid", "pos"], ["Pending", "warn"], ["Overdue", "neg"]], ["INV-2041", "INV-2040", "INV-2039", "INV-2038", "INV-2037", "INV-2036", "INV-2035"], "Customer", "Amount")],
  [/campaign|newsletter|email|marketing|subscriber/, E("campaigns", "Campaigns", "campaign", "Mail", [["Sent", "pos"], ["Scheduled", "info"], ["Draft", "neutral"]], ["Spring launch", "Weekly digest", "Win-back offer", "Product update", "Webinar invite", "Onboarding series"], "Audience", "Opens")],
  [/order|product|inventory|store|shop|ecommerce/, E("orders", "Orders", "order", "Database", [["Fulfilled", "pos"], ["Processing", "info"], ["Refunded", "neutral"], ["Failed", "neg"]], ["#10482", "#10481", "#10480", "#10479", "#10478", "#10477", "#10476"], "Customer", "Total")],
  [/project|task|issue|sprint|ticket/, E("projects", "Projects", "project", "LayoutGrid", [["On track", "pos"], ["At risk", "warn"], ["Blocked", "neg"], ["Done", "neutral"]], ["Website relaunch", "Mobile app v2", "Data warehouse", "Billing migration", "Help center", "Onboarding flow"], "Lead", "Progress")],
  [/security|threat|incident|vulnerab|risk|complian/, E("incidents", "Incidents", "incident", "Shield", [["Open", "neg"], ["Investigating", "warn"], ["Resolved", "pos"]], ["Leaked API key", "Unusual login", "Prompt injection", "Expired certificate", "Public bucket", "Admin role change"], "Severity", "Assets")],
  [/team|member|people|employee|hr\b/, E("team", "Team", "member", "Users", [["Active", "pos"], ["Invited", "info"], ["Suspended", "neg"]], ["Priya Nair", "Leo Martins", "Hana Sato", "Omar Haddad", "Ava Chen", "Sam Rivera"], "Role", "Seats")],
  [/report|analytic|insight|metric/, E("reports", "Reports", "report", "Reports", [["Ready", "pos"], ["Scheduled", "info"], ["Draft", "neutral"]], ["Weekly summary", "Monthly revenue", "Usage by team", "Retention", "Funnel", "Quarterly review"], "Schedule", "Views")],
  [/run|log|history|activity|event|job/, E("runs", "Runs", "run", "ActivityI", [["Running", "info"], ["Completed", "pos"], ["Failed", "neg"]], ["R-2318", "R-2317", "R-2316", "R-2315", "R-2314", "R-2313", "R-2312"], "Source", "Duration")],
];
const FALLBACK = [ENTITIES[11][1], ENTITIES[3][1], ENTITIES[8][1]];

const OWNERS = ["Priya Nair", "Leo Martins", "Hana Sato", "Omar Haddad", "Ava Chen", "Sam Rivera"];
const WHEN = ["2 min ago", "18 min ago", "1 h ago", "3 h ago", "Yesterday", "2 days ago", "Last week", "Nov 28"];

/** How many pages the brief asks for ("3-4 features" counts Overview), or null when it doesn't say. */
export function requestedPages(brief: string): number | null {
  const m = brief.toLowerCase().match(/(\d)\s*(?:-|to|or)?\s*(\d)?\s*(?:features?|items?|links?|pages?|menus?|tabs?|sections?)/);
  return m ? Number(m[2] ?? m[1]) : null;
}

function rowsFor(e: Entity, n = 8) {
  return e.seeds.slice(0, n).map((name, i) => ({
    id: e.key + "-" + (i + 1),
    name,
    owner: OWNERS[i % OWNERS.length],
    status: e.statuses[i % 5 === 3 ? Math.min(2, e.statuses.length - 1) : i % 4 === 2 ? 1 : 0][0],
    detail: e.detail === "Model" ? ["GPT-4.1", "Claude Sonnet", "Llama 3.1 70B"][i % 3] : e.detail === "Trigger" ? ["Every day 09:00", "On new ticket", "On Slack message", "Every Monday"][i % 4] : e.detail === "Plan" ? ["Pro", "Team", "Enterprise", "Starter"][i % 4] : e.detail === "Severity" ? ["High", "Critical", "Medium", "Low"][i % 4] : e.detail === "Stage" ? ["Proposal", "Negotiation", "Discovery", "Closed"][i % 4] : e.detail === "Customer" ? ["Northwind Labs", "Acme Robotics", "Lumen Health", "Orbit Freight"][i % 4] : e.detail === "Audience" ? ["All subscribers", "Trial users", "Churned", "Paid"][i % 4] : e.detail === "Scope" ? ["Read", "Read and write", "Admin", "Read"][i % 4] : e.detail === "Role" ? ["Admin", "Editor", "Viewer", "Editor"][i % 4] : e.detail === "Lead" ? OWNERS[(i + 2) % 6] : e.detail === "Schedule" ? ["Weekly", "Monthly", "Daily", "On demand"][i % 4] : ["Web", "API", "Schedule", "Manual"][i % 4],
    metric: e.metric === "MRR" || e.metric === "Amount" || e.metric === "Total" || e.metric === "Value" ? "$" + (((i * 37) % 9) * 1240 + 860).toLocaleString("en-US") : e.metric === "Progress" ? ((i * 23) % 80) + 15 + "%" : e.metric === "Duration" ? ((i * 17) % 90) + 8 + "s" : String(((i * 131) % 900) + 40),
    updated: WHEN[i % WHEN.length],
  }));
}

export type ShellTheme = { layout: "frame" | "panel" | "flat"; rail: boolean; railOnly?: boolean; dark: boolean; fontLink: string };
export type Visual = { name: string; importPath: string; label: string };

/* ------------------------------------------------------------------------------------------------------------
 * Recipes: what a good overview of each kind of product shows. A 10-year product designer's defaults, so a
 * one-line brief still gets the right metrics (not "Total reports: 18"), a trend chart, a share chart and a
 * ranked list, and lands on the systems that look right for it.
 * ------------------------------------------------------------------------------------------------------------ */

type Fmt = "usd" | "num" | "pct" | "sec" | "days";
type Kpi = { label: string; icon: string; value: string; unit?: string; delta: string; good?: "down"; base: number; drift: number };
export type Recipe = {
  key: string; systems: string[]; entities: string[]; sub: string; kpis: Kpi[];
  main: { title: string; sub: string; chart: "area" | "bar"; period: "months" | "days" | "weeks"; series: string[]; base: number; growth: number; fmt: Fmt };
  share: { title: string; sub: string; parts: [string, number][]; fmt: Fmt };
  list: { title: string; sub: string; items: [string, number][]; fmt: Fmt };
};
const K = (label: string, icon: string, value: string, delta: string, base: number, drift: number, extra: Partial<Kpi> = {}): Kpi => ({ label, icon, value, delta, base, drift, ...extra });

export const RECIPES: [RegExp, Recipe][] = [
  [/agent|agentic|\bai\b|llm|copilot|assistant|model|eval/, {
    key: "ai", systems: ["abotix", "hue", "auton", "nuvio"], entities: ["agents", "automations", "integrations", "runs"], sub: "How your agents ran in the selected period.",
    kpis: [K("Runs", "ActivityI", "12,840", "+18.2%", 300, 6), K("Success rate", "Check", "97.6", "+0.8 pts", 95, 0.05, { unit: "%" }), K("Avg response", "Clock", "1.24", "-0.21s", 1.6, -0.02, { unit: "s", good: "down" }), K("Model spend", "Coins", "$1,284", "-6.4%", 60, -0.5, { good: "down" })],
    main: { title: "Runs per day", sub: "This period against the one before", chart: "area", period: "days", series: ["This period", "Previous"], base: 340, growth: 6, fmt: "num" },
    share: { title: "Runs by model", sub: "Where your tokens go", parts: [["GPT-4.1", 5120], ["Claude Sonnet", 4210], ["Llama 3.1 70B", 2380], ["Other", 1130]], fmt: "num" },
    list: { title: "Busiest agents", sub: "Runs this period", items: [["Support Agent", 4210], ["Orchestrator", 3180], ["Research Agent", 2240], ["Data Agent", 1690], ["Writer Agent", 1520]], fmt: "num" },
  }],
  [/crm|sales|lead|pipeline|deal/, {
    key: "crm", systems: ["axon", "loopo", "vantage"], entities: ["deals", "customers", "campaigns", "reports"], sub: "Pipeline, wins and where deals come from.",
    kpis: [K("Pipeline value", "Target", "$1.24M", "+9.6%", 900, 14), K("Won this month", "Coins", "$186k", "+21.4%", 120, 3), K("Win rate", "Percent", "28.4", "+2.1 pts", 24, 0.2, { unit: "%" }), K("Avg deal size", "TrendingUp", "$14.2k", "+3.8%", 12, 0.1)],
    main: { title: "Deals won and lost", sub: "By month", chart: "bar", period: "months", series: ["Won", "Lost"], base: 38, growth: 2, fmt: "num" },
    share: { title: "Pipeline by stage", sub: "Value in each stage", parts: [["Discovery", 410000], ["Proposal", 362000], ["Negotiation", 288000], ["Closing", 180000]], fmt: "usd" },
    list: { title: "Top reps", sub: "Won this month", items: [["Priya Nair", 48200], ["Leo Martins", 41800], ["Hana Sato", 36100], ["Omar Haddad", 31600], ["Ava Chen", 28300]], fmt: "usd" },
  }],
  [/financ|bank|invoice|billing|accounting|expense|spend|payment|fintech|cash|treasury/, {
    key: "finance", systems: ["montra", "spendix", "vantage"], entities: ["invoices", "customers", "reports", "team"], sub: "Cash, spend and what's due.",
    kpis: [K("Cash balance", "Coins", "$482,300", "+4.2%", 420, 2), K("Net cash flow", "TrendingUp", "$64,120", "+12.8%", 40, 1.2), K("Monthly burn", "ActivityI", "$38,400", "-5.1%", 44, -0.3, { good: "down" }), K("Runway", "Clock", "14", "+2 mo", 11, 0.1, { unit: "months" })],
    main: { title: "Cash in and out", sub: "Inflow against outflow, by month", chart: "area", period: "months", series: ["Inflow", "Outflow"], base: 120000, growth: 3500, fmt: "usd" },
    share: { title: "Spend by category", sub: "This month", parts: [["Payroll", 182000], ["Software", 46000], ["Marketing", 38000], ["Office", 21000], ["Other", 12000]], fmt: "usd" },
    list: { title: "Largest expenses", sub: "This month", items: [["AWS", 18400], ["Google Ads", 12900], ["WeWork", 9800], ["Salesforce", 6200], ["Figma", 2900]], fmt: "usd" },
  }],
  [/e-?commerce|store|shop|order|inventory|retail|product catalog|bakery|cafe|coffee|restaurant|food|grocery|boutique|florist|menu|stock/, {
    key: "ecommerce", systems: ["loopo", "montra", "vantage"], entities: ["orders", "customers", "campaigns", "reports"], sub: "Sales, orders and what's selling.",
    kpis: [K("Revenue", "Coins", "$128,400", "+14.6%", 3200, 60), K("Orders", "Cart", "3,214", "+9.2%", 90, 1.4), K("Avg order value", "TrendingUp", "$39.95", "+4.9%", 37, 0.08), K("Refund rate", "Percent", "1.8", "-0.3 pts", 2.3, -0.02, { unit: "%", good: "down" })],
    main: { title: "Revenue", sub: "Daily, against the previous period", chart: "area", period: "days", series: ["This period", "Previous"], base: 3600, growth: 55, fmt: "usd" },
    share: { title: "Sales by channel", sub: "Share of revenue", parts: [["Online store", 64200], ["Marketplace", 31800], ["Social", 19600], ["Retail", 12800]], fmt: "usd" },
    list: { title: "Top products", sub: "Units sold", items: [["Linen shirt", 842], ["Canvas tote", 691], ["Wool beanie", 540], ["Leather wallet", 412], ["Ceramic mug", 388]], fmt: "num" },
  }],
  [/project|task|agile|sprint|issue|kanban|linear|jira|roadmap/, {
    key: "projects", systems: ["axon", "spendix", "loopo"], entities: ["projects", "team", "reports", "integrations"], sub: "What shipped, what's stuck and who's busy.",
    kpis: [K("Open issues", "LayoutGrid", "128", "-12", 150, -1.2, { good: "down" }), K("Closed this week", "Check", "46", "+18%", 30, 0.8), K("Cycle time", "Clock", "3.2", "-0.6 days", 4.1, -0.05, { unit: "days", good: "down" }), K("Projects on track", "Target", "9", "+2", 7, 0.1, { unit: "of 12" })],
    main: { title: "Issues closed and opened", sub: "By week", chart: "bar", period: "weeks", series: ["Closed", "Opened"], base: 34, growth: 1, fmt: "num" },
    share: { title: "Issues by status", sub: "Across all projects", parts: [["Backlog", 54], ["Todo", 31], ["In progress", 27], ["In review", 16]], fmt: "num" },
    list: { title: "Team workload", sub: "Open issues per person", items: [["Hana Sato", 18], ["Leo Martins", 15], ["Priya Nair", 13], ["Omar Haddad", 11], ["Ava Chen", 9]], fmt: "num" },
  }],
  [/security|threat|soc|vulnerab|complian|risk|incident|cctv|camera/, {
    key: "security", systems: ["veriq", "abotix", "vigil"], entities: ["incidents", "integrations", "reports", "team"], sub: "Findings, how fast they're fixed and what's exposed.",
    kpis: [K("Open findings", "Shield", "42", "-8", 58, -0.6, { good: "down" }), K("Critical", "Alert", "3", "-2", 6, -0.1, { good: "down" }), K("Mean time to fix", "Clock", "2.4", "-0.7 days", 3.4, -0.05, { unit: "days", good: "down" }), K("Coverage", "Percent", "94", "+3 pts", 88, 0.2, { unit: "%" })],
    main: { title: "Findings over time", sub: "New against resolved", chart: "area", period: "weeks", series: ["Resolved", "New"], base: 22, growth: 0.6, fmt: "num" },
    share: { title: "Open findings by severity", sub: "Right now", parts: [["Critical", 3], ["High", 11], ["Medium", 17], ["Low", 11]], fmt: "num" },
    list: { title: "Most exposed assets", sub: "Open findings", items: [["api-gateway", 9], ["billing-service", 7], ["customer-db", 6], ["admin-portal", 5], ["mobile-api", 4]], fmt: "num" },
  }],
  [/newsletter|email|marketing|campaign|subscriber|audience|social/, {
    key: "marketing", systems: ["mailpulse", "nuvio", "loopo"], entities: ["campaigns", "customers", "automations", "reports"], sub: "Audience growth and how campaigns land.",
    kpis: [K("Subscribers", "Users", "18,420", "+6.8%", 15000, 140), K("Open rate", "Mail", "47.8", "+1.9 pts", 44, 0.15, { unit: "%" }), K("Click rate", "TrendingUp", "6.2", "+0.4 pts", 5.4, 0.03, { unit: "%" }), K("Unsubscribes", "Percent", "0.4", "-0.1 pts", 0.6, -0.008, { unit: "%", good: "down" })],
    main: { title: "Subscribers", sub: "Growth by month", chart: "area", period: "months", series: ["Subscribers", "Last year"], base: 12000, growth: 520, fmt: "num" },
    share: { title: "Where subscribers come from", sub: "All time", parts: [["Website form", 8420], ["Referrals", 4120], ["Social", 3260], ["Imports", 2620]], fmt: "num" },
    list: { title: "Top campaigns", sub: "Open rate", items: [["Spring launch", 61], ["Weekly digest", 54], ["Product update", 49], ["Webinar invite", 44], ["Win-back offer", 38]], fmt: "pct" },
  }],
  [/support|helpdesk|ticket|customer service|inbox/, {
    key: "support", systems: ["auton", "axon", "loopo"], entities: ["projects", "customers", "automations", "reports"], sub: "Queue, response times and customer happiness.",
    kpis: [K("Open tickets", "Inbox", "86", "-14", 110, -1, { good: "down" }), K("First response", "Clock", "1.4", "-0.3h", 2, -0.02, { unit: "h", good: "down" }), K("CSAT", "Check", "94", "+2 pts", 90, 0.1, { unit: "%" }), K("Resolved today", "TrendingUp", "132", "+11%", 100, 1)],
    main: { title: "Tickets opened and solved", sub: "By day", chart: "bar", period: "days", series: ["Solved", "Opened"], base: 110, growth: 1, fmt: "num" },
    share: { title: "Tickets by channel", sub: "This period", parts: [["Email", 412], ["Chat", 338], ["Phone", 96], ["Social", 54]], fmt: "num" },
    list: { title: "Top topics", sub: "Tickets", items: [["Billing", 142], ["Login issues", 118], ["Integrations", 86], ["Exports", 54], ["Other", 40]], fmt: "num" },
  }],
  [/./, {
    key: "analytics", systems: ["loopo", "vantage", "montra"], entities: ["customers", "reports", "invoices", "team"], sub: "Revenue, growth and where it comes from.",
    kpis: [K("MRR", "Coins", "$48,290", "+12.4%", 38000, 420), K("Active users", "Users", "2,847", "+6.1%", 2300, 22), K("Churn rate", "Percent", "2.1", "-0.4 pts", 2.8, -0.03, { unit: "%", good: "down" }), K("Trial conversion", "TrendingUp", "4.8", "+0.6 pts", 4, 0.03, { unit: "%" })],
    main: { title: "Revenue", sub: "Monthly recurring revenue, this year against last", chart: "area", period: "months", series: ["This year", "Last year"], base: 32000, growth: 1450, fmt: "usd" },
    share: { title: "Revenue by plan", sub: "This month", parts: [["Starter", 8700], ["Pro", 22200], ["Team", 11600], ["Enterprise", 5790]], fmt: "usd" },
    list: { title: "Top channels", sub: "New sign-ups", items: [["Organic search", 1240], ["Paid search", 860], ["Referral", 610], ["Social", 420], ["Email", 310]], fmt: "num" },
  }],
];
export const recipeFor = (brief: string) => RECIPES.find(([re]) => re.test(brief.toLowerCase()))![1];

/** What kind of screen the brief asks for. A login page is not a dashboard, a settings page opens on Settings. */
export function pageKind(brief: string): "dashboard" | "auth" | "settings" | "list" {
  const d = brief.toLowerCase();
  if (/log ?in|sign ?(in|up)|register|forgot password|auth(entication)? page/.test(d) && !/dashboard/.test(d)) return "auth";
  if (/settings|preferences|account page|profile page/.test(d) && !/dashboard/.test(d)) return "settings";
  if (/(list|table|directory|index) page|list of|page with (filters|a table)|\blist\b/.test(d) && !/dashboard/.test(d)) return "list";
  return "dashboard";
}

/** Sidebar entities: named in the brief first, then the recipe's (so a short brief still gets a full app), then fallbacks. */
export function entitiesFor(brief: string, count: number): Entity[] {
  const d = brief.toLowerCase();
  const byKey = Object.fromEntries(ENTITIES.map(([, e]) => [e.key, e]));
  const named = ENTITIES.filter(([re]) => re.test(d)).map(([, e]) => e);
  const preset = recipeFor(brief).entities.map((k) => byKey[k]);
  const seen = new Set<string>();
  const out: Entity[] = [];
  for (const e of [...named, ...preset, ...FALLBACK]) if (e && !seen.has(e.key) && out.length < count) { seen.add(e.key); out.push(e); }
  return out;
}

/* ---------- demo series ---------- */

function series(base: number, growth: number, n: number, seed: number) {
  let s = seed, v = base;
  return Array.from({ length: n }, () => { s = (s * 9301 + 49297) % 233280; v = Math.max(base * 0.3, v + growth + (s / 233280 - 0.5) * Math.abs(base) * 0.12); return Math.round(v * 100) / 100; });
}
const PERIOD = {
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  weeks: Array.from({ length: 12 }, (_, i) => "W" + (i + 1)),
  days: Array.from({ length: 30 }, (_, i) => "Nov " + (i + 1)),
};
const FMT: Record<Fmt, string> = {
  usd: '(v: number) => "$" + (Math.abs(v) >= 1e6 ? (v / 1e6).toFixed(1) + "M" : Math.abs(v) >= 1e3 ? (v / 1e3).toFixed(v >= 1e4 ? 0 : 1) + "k" : Math.round(v))',
  num: '(v: number) => (Math.abs(v) >= 1e4 ? Math.round(v / 1e3) + "k" : Math.abs(v) >= 1e3 ? (v / 1e3).toFixed(1) + "k" : String(Math.round(v)))',
  pct: '(v: number) => Math.round(v) + "%"',
  sec: '(v: number) => v.toFixed(2) + "s"',
  days: '(v: number) => v.toFixed(1) + " days"',
};

/* ---------- the page ---------- */

/**
 * The page file. kind "dashboard" opens on the overview; "settings" and "list" open on that page inside the same app;
 * "auth" is a standalone sign-in / sign-up screen. Lists and settings come from the kit (EntityPage, SettingsPage),
 * so this file holds only what is specific to the product: navigation, data and the overview.
 */
export function dashboardPage(opts: { name: string; brief: string; systemName: string; theme: ShellTheme; entities: Entity[]; minimal: boolean; smallTable: boolean; visual?: Visual; recipe: Recipe; kind: "dashboard" | "settings" | "list" | "auth"; dark: boolean }) {
  const { name, brief, systemName, theme, entities, minimal, visual, recipe: R, kind, dark } = opts;
  const brand = name.replace(/[^\w &-]/g, "").trim() || "Dashboard";
  const comp = brand.replace(/\W/g, "") || "Dashboard";
  if (kind === "auth")
    return `"use client";
/**
 * ${brand} sign-in and sign-up, built with the Ingot UI MCP on the ${systemName} theme.
 * Brief: ${JSON.stringify(brief.slice(0, 200))}
 * Validation, a busy state and the mode switch work. Replace onSubmit with your auth call (it may throw to show an error).
 */
import { AuthScreen } from "@/components/ingot/shell/kit";
import "@/components/ingot/shell/shell.css";
import "@/components/ingot/shell/theme.css";

export default function ${comp}AuthPage() {
  return (
    <AuthScreen
      brand=${JSON.stringify(brand)}
      mode=${/sign ?up|register/.test(brief.toLowerCase()) && !/log ?in|sign ?in/.test(brief.toLowerCase()) ? '"sign-up"' : '"sign-in"'}
      onSubmit={async ({ email }) => {
        await new Promise((r) => setTimeout(r, 700)); // your auth request goes here
        if (email.endsWith("@example.com")) throw new Error("That email isn't registered yet. Create an account instead.");
      }}
    />
  );
}
`;
  const main = entities[0];
  const side = entities[1] ?? entities[0];
  const FLOW = ["runs", "deals", "orders", "invoices", "incidents", "campaigns", "projects", "customers", "agents", "automations", "reports", "team", "integrations"];
  // Work-stream products show their own items at the bottom (recent issues, tickets); the rest show the next stream.
  const activity = R.key === "projects" || R.key === "support" ? main : FLOW.map((k) => entities.find((e) => e.key === k)).find((e) => e && e !== main) ?? entities.find((e) => e !== main) ?? main;
  const data = Object.fromEntries(entities.map((e) => [e.key, rowsFor(e)]));
  const meta = entities.map((e) => '  "' + e.key + '": { label: ' + JSON.stringify(e.label) + ", singular: " + JSON.stringify(e.singular) + ", detail: " + JSON.stringify(e.detail) + ", metric: " + JSON.stringify(e.metric) + ", statuses: " + JSON.stringify(e.statuses) + ", icon: I." + (ICON_OK.has(e.icon) ? e.icon : "LayoutGrid") + " },").join("\n");
  const kpis = R.kpis.slice(0, minimal ? 3 : 4);
  const labels = PERIOD[R.main.period];
  const mainSeries = R.main.series.map((n, i) => ({ name: n, ...(i && /previous|last/i.test(n) ? { dashed: true } : {}), data: series(R.main.base * (i ? (R.main.chart === "bar" ? 0.35 : 0.82) : 1), R.main.growth * (i ? 0.6 : 1), labels.length, 7 + i * 31) }));
  const start = kind === "settings" ? "settings" : kind === "list" ? main.key : "overview";
  const J = (v: unknown) => "{\n" + Object.entries(v as Record<string, unknown>).map(([k, x]) => "  " + JSON.stringify(k) + ": " + (Array.isArray(x) ? "[\n" + x.map((r) => "    " + JSON.stringify(r)).join(",\n") + "\n  ]" : JSON.stringify(x))).join(",\n") + "\n}";
  return `"use client";
/**
 * ${brand}: built with the Ingot UI MCP (scaffold_screen) on the ${systemName} shell (${R.key} recipe).
 * Brief: ${JSON.stringify(brief.slice(0, 200))}
 * Every control works and every page has loading, empty and error states (add ?state=error or ?state=empty to the URL
 * to see them). The numbers and rows are demo data: replace them with your API and rename anything to fit the product.
 */
import { useState } from "react";
import { AppShell, PageHeader, Card, KpiCard, DataTable, Pill, Dropdown, AreaTrend, BarTrend, Donut, BarList, Skeleton, EntityPage, SettingsPage, useDemoStatus, useToast, Icons as I, type EntityMeta, type EntityRow, type NavItem, type Tone } from "@/components/ingot/shell/kit";
import "@/components/ingot/shell/shell.css";
import "@/components/ingot/shell/theme.css";
${visual ? `import { Fit } from "@/components/ingot/shell/kit";\n// ${systemName} visual from the Ingot library (fixed size, matched to its Figma original).\nimport { ${visual.name} } from "${visual.importPath}";\n` : ""}
type Kind = ${entities.map((e) => JSON.stringify(e.key)).join(" | ")};

const META: Record<Kind, EntityMeta> = {
${meta}
};

const DATA: Record<Kind, EntityRow[]> = ${J(data)};

const NAV: NavItem[] = [
  { id: "overview", label: "Overview", icon: I.LayoutDashboard },
${entities.map((e) => `  { id: "${e.key}", label: META.${e.key}.label, icon: META.${e.key}.icon },`).join("\n")}
];
const FOOTER: NavItem[] = [{ id: "settings", label: "Settings", icon: I.Settings }];
const RANGES = [{ id: "7d", label: "Last 7 days" }, { id: "30d", label: "Last 30 days" }, { id: "90d", label: "Last 90 days" }] as const;

// Overview content (${R.key} recipe): replace with your metrics.
const KPIS: { label: string; icon: string; value: string; unit?: string; delta: string; good?: "down"; trend: number[] }[] = ${JSON.stringify(kpis.map((k) => ({ label: k.label, icon: k.icon, value: k.value, unit: k.unit, delta: k.delta, good: k.good, trend: series(k.base, k.drift, 14, k.label.length * 7) })))};
const MAIN = { labels: ${JSON.stringify(labels)}, series: ${JSON.stringify(mainSeries)} };
const SHARE = ${JSON.stringify(R.share.parts.map(([name, value]) => ({ name, value })))};
const LIST = ${JSON.stringify(R.list.items.map(([name, value]) => ({ name, value })))};
const fmtMain = ${FMT[R.main.fmt]};
const fmtShare = ${FMT[R.share.fmt]};
const fmtList = ${FMT[R.list.fmt]};

export default function ${comp}App() {
  const [page, setPage] = useState<"overview" | "settings" | Kind>(${JSON.stringify(start)});
  const [rows, setRows] = useState(DATA);
  const { status, empty, retry } = useDemoStatus();
  const shown = (k: Kind) => (empty ? [] : rows[k]);
  const update = (k: Kind, id: string, patch: Partial<EntityRow>) => setRows((r) => ({ ...r, [k]: r[k].map((x) => (x.id === id ? { ...x, ...patch } : x)) }));
  const remove = (k: Kind, id: string) => setRows((r) => ({ ...r, [k]: r[k].filter((x) => x.id !== id) }));
  const add = (k: Kind, name: string) => setRows((r) => ({ ...r, [k]: [{ id: k + "-" + Date.now(), name, owner: "You", status: META[k].statuses[0][0], detail: r[k][0]?.detail ?? "", metric: "0", updated: "Just now" }, ...r[k]] }));
  const nav = NAV.map((n) => (n.id in META ? { ...n, badge: rows[n.id as Kind].length } : n));
  return (
    <AppShell brand=${JSON.stringify(brand)} layout="${theme.layout}"${theme.rail ? " rail" : ""}${theme.railOnly ? " railOnly" : ""}${dark && !theme.dark ? ' defaultTheme="dark"' : ""}${theme.dark ? " canSwitchTheme={false}" : ""} nav={nav} footer={FOOTER} page={page} onNavigate={(id) => setPage(id as typeof page)}
      user={{ name: "Priya Nair", email: "priya@company.com", initials: "PN" }}
      notifications={[
        { id: 1, title: ${JSON.stringify(cap(main.singular) + " needs attention")}, body: ${JSON.stringify(data[main.key][3]?.name + " changed to " + main.statuses[main.statuses.length - 1][0].toLowerCase() + ".")}, time: "12 min ago", tone: "neg" },
        { id: 2, title: ${JSON.stringify("New " + side.singular)}, body: ${JSON.stringify(data[side.key][0]?.name + " was added by Leo Martins.")}, time: "1 h ago", tone: "info" },
      ]}
      commands={[${entities.map((e) => `{ id: "new-${e.key}", label: "New ${e.singular}", icon: I.Plus, run: () => setPage("${e.key}") }`).join(", ")}]}>
      {page === "overview" && <Overview rows={shown} status={status} retry={retry} go={(k) => setPage(k)} />}
      {page === "settings" && <SettingsPage workspace=${JSON.stringify(brand)} />}
      {page !== "overview" && page !== "settings" && (
        <EntityPage meta={META[page]} rows={shown(page)} status={status} onRetry={retry}
          onAdd={(n) => add(page, n)} onUpdate={(id, p) => update(page, id, p)} onRemove={(id) => remove(page, id)} />
      )}
    </AppShell>
  );
}

function Overview({ rows, status, retry, go }: { rows: (k: Kind) => EntityRow[]; status: "loading" | "ready" | "error"; retry: () => void; go: (k: Kind) => void }) {
  const toast = useToast();
  const [range, setRange] = useState<(typeof RANGES)[number]["id"]>("30d");
  const compare = "vs. prior " + range;
  const loading = status === "loading";
  const tone = (k: Kind, s: string): Tone => META[k].statuses.find(([x]) => x === s)?.[1] ?? "neutral";
  return (
    <>
      <PageHeader title="Overview" sub=${JSON.stringify(R.sub)}
        actions={<>
          <Dropdown label="Date range" value={range} onChange={setRange} icon={I.Calendar} options={[...RANGES]} />
          <button className="ig-btn" onClick={() => toast("Export started: you'll get a CSV by email")}><I.Download size={16} /> Export</button>
          <button className="ig-primary" onClick={() => go("${main.key}")}><I.Plus size={16} /> New ${main.singular}</button>
        </>} />
      <div className="ig-kpis" style={{ ["--ig-kpi-cols" as string]: ${kpis.length} }}>
        {KPIS.map((k) => <KpiCard key={k.label} loading={loading} icon={(I as unknown as Record<string, typeof I.Check>)[k.icon] ?? I.TrendingUp} label={k.label} value={k.value} unit={k.unit} delta={k.delta} good={k.good} compare={compare} trend={k.trend} />)}
      </div>
      <div className="ig-grid-2">
        <Card title=${JSON.stringify(R.main.title)} sub=${JSON.stringify(R.main.sub)}>
          {loading ? <Skeleton h={220} r={10} /> : <${R.main.chart === "bar" ? "BarTrend" : "AreaTrend"} labels={MAIN.labels} series={MAIN.series} format={fmtMain} />}
        </Card>
        <Card title=${JSON.stringify(R.share.title)} sub=${JSON.stringify(R.share.sub)}>
          {loading ? <Skeleton h={160} r={10} /> : <Donut parts={SHARE} format={fmtShare} />}
        </Card>
      </div>
${minimal ? "" : `      <div className="ig-grid-2">
`}      <DataTable title=${JSON.stringify("Recent " + activity.label.toLowerCase())} rows={rows("${activity.key}")} pageSize={5} status={status} onRetry={retry} searchText={(r) => r.name + " " + r.owner}
        empty=${JSON.stringify("No " + activity.label.toLowerCase() + " yet")} emptyAction={<button className="ig-primary" onClick={() => go("${activity.key}")}><I.Plus size={16} /> New ${activity.singular}</button>}
        tabs={{ label: "Status", value: (r) => r.status, options: META.${activity.key}.statuses.map(([s]) => s) }}
        columns={[
          { key: "name", label: ${JSON.stringify(cap(activity.singular))}, render: (r) => <span className="ig-strong">{r.name}</span>, sort: (r) => r.name },
          { key: "detail", label: META.${activity.key}.detail, render: (r) => <span className="ig-muted">{r.detail}</span> },
          { key: "metric", label: META.${activity.key}.metric, render: (r) => <span style={{ fontVariantNumeric: "tabular-nums" }}>{r.metric}</span>, sort: (r) => parseFloat(r.metric.replace(/[^\\d.]/g, "")) || 0 },
          { key: "updated", label: "Updated", render: (r) => <span className="ig-muted">{r.updated}</span> },
          { key: "status", label: "Status", render: (r) => <Pill tone={tone("${activity.key}", r.status)}>{r.status}</Pill> },
        ]}
        actions={(r) => [{ label: "Open", icon: I.Eye, onClick: () => go("${activity.key}") }, { label: "Share", icon: I.Download, onClick: () => toast(r.name + ": link copied") }]} />
${minimal ? "" : visual ? `        <Fit><${visual.name} /></Fit>
      </div>
` : `        <Card title=${JSON.stringify(R.list.title)} sub=${JSON.stringify(R.list.sub)}>
          {loading ? <Skeleton h={180} r={10} /> : <BarList items={LIST} format={fmtList} />}
        </Card>
      </div>
`}    </>
  );
}
`;
}

const cap = (s: string) => s.slice(0, 1).toUpperCase() + s.slice(1);
const ICON_OK = new Set(["Robot", "Bolt", "PlugConnected", "Users", "Target", "FileText", "Mail", "Database", "LayoutGrid", "Shield", "Reports", "ActivityI", "LayoutDashboard", "Settings"]);
