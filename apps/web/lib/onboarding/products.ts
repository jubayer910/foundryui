import { FIT, INDUSTRIES, PRODUCT_TYPES } from "@/app/systems/fit";

/**
 * "What are you building?" on /welcome, and the system recommendation it drives on the next step.
 *
 * Every answer, a tile, an industry chip or free text, goes through one scorer: its words are matched against
 * each system's own description (FIT.goodFor and seoType, the "Which system fits my product?" rows, the gallery
 * industry chips, the catalog tagline and description, plus a few synonyms below). A new system with a FIT entry
 * and a PRODUCT_TYPES row is recommended without touching this file. `prefer` only breaks ties for the tiles.
 */

export type ProductOption = {
  id: string;
  label: string;
  /** short example line under the tile */
  hint?: string;
  /** hugeicons name in components/site/onboarding-icons.json (tiles only) */
  icon?: string;
  /** words matched against the systems */
  terms: string;
  /** systems put first, in order, when the scorer agrees they fit */
  prefer?: string[];
};

/** The main tiles, the products most people build with Ingot UI. */
export const PRODUCTS: ProductOption[] = [
  { id: "store", label: "Online store", hint: "E-commerce, Shopify app", icon: "shopping-bag-01", terms: "store ecommerce shop orders revenue audience analytics", prefer: ["loopo"] },
  { id: "saas", label: "SaaS admin", hint: "Customers, plans, billing", icon: "dashboard-square-01", terms: "saas admin subscription billing customers plans", prefer: ["vantage", "loopo"] },
  { id: "finance", label: "Finance or fintech", hint: "Cash flow, cards, spend", icon: "money-bag-02", terms: "finance fintech accounting cash flow spend cards budgets invoices", prefer: ["montra", "spendix"] },
  { id: "marketing", label: "Email or marketing", hint: "Newsletters, creators", icon: "mail-01", terms: "email newsletter marketing creator campaigns audience", prefer: ["mailpulse", "loopo"] },
  { id: "ai", label: "AI agent or copilot", hint: "Agent console, evals", icon: "ai-brain-01", terms: "ai agent copilot llm evaluation agents", prefer: ["auton", "hue"] },
  { id: "automation", label: "Automation or data", hint: "Workflows, pipelines, jobs", icon: "workflow-square-01", terms: "workflow automation pipelines jobs runs data", prefer: ["axon"] },
  { id: "security", label: "Security or compliance", hint: "Devtools, threats, CCTV", icon: "shield-01", terms: "security compliance devtools threat vulnerabilities secrets", prefer: ["veriq", "abotix", "vigil"] },
  { id: "analytics", label: "Analytics or reporting", hint: "KPIs, charts, reports", icon: "analytics-01", terms: "analytics reporting kpi metrics charts dashboards", prefer: ["loopo", "axon"] },
];

/** "Other industry": products we have no system named for; each lists the systems whose screens come closest. */
export const INDUSTRY_OPTIONS: ProductOption[] = [
  { id: "healthcare", label: "Healthcare", terms: "healthcare clinic patients appointments customers admin records", prefer: ["vantage", "loopo"] },
  { id: "education", label: "Education", terms: "education school students courses learning creator audience", prefer: ["loopo", "mailpulse"] },
  { id: "realestate", label: "Real estate", terms: "real estate property listings rent payments customers", prefer: ["vantage", "montra"] },
  { id: "hr", label: "HR and recruiting", terms: "hr recruiting people team approvals employees requests", prefer: ["spendix", "vantage"] },
  { id: "crm", label: "CRM and sales", terms: "crm sales pipeline customers outreach revenue", prefer: ["vantage", "mailpulse"] },
  { id: "logistics", label: "Logistics and delivery", terms: "logistics delivery shipments fleet tracking runs operations", prefer: ["axon", "vigil"] },
  { id: "travel", label: "Travel and hospitality", terms: "travel hotel booking reservations revenue customers", prefer: ["loopo", "vantage"] },
  { id: "food", label: "Restaurants and food", terms: "restaurant food orders delivery revenue store", prefer: ["loopo"] },
  { id: "fitness", label: "Fitness and wellness", terms: "fitness gym members subscription customers audience", prefer: ["vantage", "loopo"] },
  { id: "media", label: "Media and streaming", terms: "media streaming content creator audience subscribers", prefer: ["mailpulse", "loopo"] },
  { id: "insurance", label: "Insurance", terms: "insurance claims policies compliance verification finance", prefer: ["veriq", "montra"] },
  { id: "legal", label: "Legal", terms: "legal contracts compliance documents audit", prefer: ["veriq", "vantage"] },
  { id: "crypto", label: "Crypto and Web3", terms: "crypto web3 wallet finance transactions security", prefer: ["montra", "abotix"] },
  { id: "iot", label: "IoT and devices", terms: "iot devices sensors cameras fleet monitoring", prefer: ["vigil", "axon"] },
  { id: "gaming", label: "Gaming", terms: "gaming players audience analytics revenue", prefer: ["loopo"] },
  { id: "nonprofit", label: "Nonprofit", terms: "nonprofit donations donors newsletter campaigns", prefer: ["mailpulse", "montra"] },
];

export const ALL_PRODUCTS = [...PRODUCTS, ...INDUSTRY_OPTIONS];
export const PRODUCT_IDS = [...ALL_PRODUCTS.map((p) => p.id), "other"] as const;
export const productById = (id: string) => ALL_PRODUCTS.find((p) => p.id === id);

/** Extra words people use that the system texts don't, so free text like "bank" or "cctv" still lands. */
const SYNONYMS: Record<string, string> = {
  loopo: "shop shopify ecommerce e-commerce store orders sales conversion cohort retention marketplace dtc revenue kpi",
  mailpulse: "email newsletter substack mailchimp esp creator subscribers campaigns open click audience",
  auton: "agent agents copilot assistant llm ai governance credentials permissions access",
  axon: "workflow automation zapier pipeline etl jobs queue runs logs integration data orchestration",
  veriq: "security devtools developer secrets compliance soc2 audit verification identity kyc trust",
  vantage: "saas admin backoffice back-office customers subscription billing plans churn crm members patients clinic portal",
  montra: "finance accounting bookkeeping bank banking cash invoices forecast fpa treasury payments",
  spendix: "spend expense expenses corporate cards procurement approvals reimbursements budgets",
  abotix: "threat threats pentest red-team firewall vulnerabilities attack ai-security soc",
  vigil: "video cctv camera cameras surveillance guard door access physical-security alarm",
  hue: "eval evals evaluation benchmark testing qa llm simulation regression judge model",
  nuvio: "marketing campaign campaigns creative creatives ads content brief briefs social email workflow automation agency brand",
};

const STOP = new Set("a an and or the of for to in on with my our your app apps tool tools product products platform system dashboard dashboards software".split(" "));
const words = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/[\s/]+/)
    .map((w) => w.replace(/^-+|-+$/g, ""))
    .filter((w) => w.length > 1 && !STOP.has(w));
// light stemming so "stores" meets "store" and "payments" meets "payment"
const stem = (w: string) => w.replace(/(ies)$/, "y").replace(/(s)$/, "");

export type SysInfo = { slug: string; name: string; tagline: string; description?: string; live: boolean };
export type Pick = { slug: string; score: number; why: string };

function corpus(s: SysInfo): Map<string, number> {
  const f = FIT[s.slug];
  const rows = PRODUCT_TYPES.filter((p) => p.system === s.slug);
  const chips = INDUSTRIES.filter((i) => i.system === s.slug).map((i) => i.label);
  // what the system is for counts twice as much as how it looks
  const strong = [f?.goodFor, f?.seoType, ...rows.map((r) => r.type + " " + r.example), ...chips, SYNONYMS[s.slug]].filter(Boolean).join(" ");
  const weak = [s.tagline, s.description, ...rows.map((r) => r.why)].filter(Boolean).join(" ");
  const m = new Map<string, number>();
  for (const w of words(strong)) m.set(stem(w), 2);
  for (const w of words(weak)) if (!m.has(stem(w))) m.set(stem(w), 1);
  return m;
}

/** The reason line shown on a recommended card. */
export function whyFor(slug: string): string {
  const row = PRODUCT_TYPES.find((p) => p.system === slug);
  return row?.why ?? FIT[slug]?.goodFor ?? "";
}

/**
 * Rank the systems for an answer: a product id, or free text the visitor typed. Returns only systems that match
 * at least one word, best first; an empty list means nothing fits and the step shows every system unranked.
 */
export function recommend(systems: SysInfo[], answer: { product?: string | null; text?: string | null }): Pick[] {
  const opt = answer.product ? productById(answer.product) : undefined;
  const query = [opt?.terms, opt?.label, answer.text].filter(Boolean).join(" ");
  const q = [...new Set(words(query).map(stem))];
  if (!q.length) return [];
  const prefer = opt?.prefer ?? [];
  return systems
    .map((s) => {
      const c = corpus(s);
      let score = 0;
      for (const w of q) score += c.get(w) ?? 0;
      const p = prefer.indexOf(s.slug);
      if (p >= 0) score += 6 - p; // the hand-checked order wins ties and near-ties
      return { slug: s.slug, score, why: whyFor(s.slug) };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
}
