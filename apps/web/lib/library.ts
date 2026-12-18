import { items, systems } from "./catalog";
import figmaItems from "./figma-items.json";
import generatedCode from "./figma-code.json";
import templateCode from "./template-code.json";
import figmaPaste from "./figma-paste.generated.json";
import tailwindCode from "./tailwind-code.generated.json";
import dropsData from "./drops.json";
import { isListed } from "./figma-library";

/** Items from a drop carry a hand-drawn "new" mark until the drop's newUntil date (checked again in the browser). */
const NEW_UNTIL = new Map(
  (dropsData as { slugs: string[]; newUntil?: string }[])
    .filter((d) => d.newUntil && Date.parse(d.newUntil) > Date.now())
    .flatMap((d) => d.slugs.map((s) => [s, d.newUntil!] as const)),
);
/** slugs that can be copied to Figma as editable layers (written by scripts/code-gate.mjs) */
const figmaPasteSet = new Set<string>(figmaPaste as string[]);
const tailwindSet = new Set<string>(tailwindCode as string[]);
/** Does this generated component have a Tailwind (shadcn-style) version? (written by scripts/code-gate.mjs) */
export const hasTailwind = (slug: string) => tailwindSet.has(slug);

/** QA scores of every generated file that can be copied: components (publish.mjs) and dashboard templates (scripts/templates-export.mjs). */
const figmaCode: Record<string, { score: number; strict: number }> = { ...generatedCode, ...templateCode };

/** One browsable entry: a coded component (live preview + code) or a Figma library component (image preview). */
export type Entry = {
  slug: string;
  name: string;
  system: string; // system slug
  category: string;
  tier: "free" | "pro";
  kind: "code" | "figma";
  thumb?: string;
  w?: number;
  h?: number;
  text: string; // search text
  source?: string;
  /** set when generated React code passed visual QA against the Figma original */
  qa?: { score: number; strict: number };
  /** true when a Copy to Figma payload (editable layers) exists */
  figma?: boolean;
  /** items from a recent drop show the "new" mark until this ISO date */
  newUntil?: string;
};

export type FigmaItem = { id: string; system: string; category: string; name: string; slug: string; w: number; h: number; keywords: string; source: string; thumb: string };

/** A category inside a sentence: lowercase, except "AI elements" keeps its capitals (and takes "an"). */
export const catWord = (c: string) => (c.startsWith("AI ") ? c : c.toLowerCase());
export const catArticle = (c: string) => (c.startsWith("AI ") ? "an" : "a");

/** Shared category list, in browse order. */
export const CATEGORIES = ["Templates", "Navigation", "Headers", "KPI and stats", "Charts", "Tables and lists", "Cards and panels", "Forms", "Editors", "AI elements", "Modals", "Drawers", "Menus", "Popovers", "Feedback", "Atoms", "Foundations"];

const CODE_CATEGORY: Record<string, string> = {
  tokens: "Foundations", cx: "Foundations", icons: "Foundations", "chart-kit": "Foundations",
  button: "Atoms", "icon-button": "Atoms", badge: "Atoms", "delta-chip": "Atoms", "avatar-group": "Atoms",
  input: "Forms", "search-field": "Forms", select: "Forms", switch: "Forms", checkbox: "Forms", "segmented-control": "Forms",
  tabs: "Navigation", "sidebar-nav": "Navigation", tooltip: "Popovers", "dropdown-menu": "Menus", dialog: "Modals",
  "kpi-card": "KPI and stats", "ranked-list": "Tables and lists", "data-table": "Tables and lists", "empty-state": "Feedback",
};

const tierOf = (system: string) => (systems.find((s) => s.slug === system)?.tier ?? "pro") as "free" | "pro";
export const figma = figmaItems as FigmaItem[];

const codeEntries: Entry[] = items.map((i) => ({
  slug: i.slug,
  name: i.name,
  system: "loopo",
  category: CODE_CATEGORY[i.slug] ?? (i.category === "charts" ? "Charts" : "Cards and panels"),
  tier: i.tier,
  kind: "code",
  text: [i.name, i.description, i.tags.join(" ")].join(" ").toLowerCase().slice(0, 180),
}));

// held pieces of code-only systems stay in Figma only (lib/figma-library.ts isListed)
const figmaEntries: Entry[] = figma.filter(isListed).map((f) => ({
  slug: f.slug,
  name: f.name,
  system: f.system,
  category: CATEGORIES.includes(f.category) ? f.category : "Cards and panels",
  tier: tierOf(f.system),
  kind: "figma",
  thumb: f.thumb,
  w: f.w,
  h: f.h,
  text: [f.name, f.category, f.keywords].join(" ").toLowerCase().slice(0, 180),
  source: f.source,
  qa: (figmaCode as Record<string, { score: number; strict: number }>)[f.slug],
  figma: figmaPasteSet.has(f.slug) || undefined,
  newUntil: NEW_UNTIL.get(f.slug),
}));

/** Code first inside each category (they are fully usable), then Figma components. */
export const entries: Entry[] = [...codeEntries, ...figmaEntries];
export const getFigmaItem = (slug: string) => figma.find((f) => f.slug === slug && isListed(f));
/** The dashboard templates on /templates are free for everyone (owner decision, 2026-11-18), whatever their system. */
export const isFreeTemplate = (slug: string) => slug in templateCode;
export const figmaQA = (slug: string) => (figmaCode as Record<string, { score: number; strict: number }>)[slug];
/** true when the entry can be copied as code (hand-built code or QA-passed generated code) */
export const hasCode = (e: Entry) => e.kind === "code" || !!e.qa;

/** components with QA-passed generated code, per system */
export const codeCount = (system: string) => figmaEntries.filter((e) => e.system === system && e.qa).length;
export const CODED_TOTAL = entries.filter((e) => e.kind === "code" || e.qa).length;
