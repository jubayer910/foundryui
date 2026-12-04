import { entries, getFigmaItem, hasCode, type Entry } from "./library";

/**
 * Which component pages ask to be indexed (Dec 2026 cleanup).
 *
 * Google indexed only about a quarter of the ~2,300 component pages and reported most of the rest as
 * "crawled / discovered, currently not indexed". Many of them are fragments cut from a screen, not components
 * anyone searches for: one field ("Field, To"), a 34 px strip ("Access granted"), one list row for one person
 * ("Member, Ramón Feliz"). Thin pages at scale weigh on how Google rates the whole site, so these pages stay live
 * for people (and for the library, the CLI and the MCP server) but are noindex and left out of the sitemap.
 *
 * A page is thin when it is any of:
 *  - a Figma item with no React code yet;
 *  - an instance of a part, named "Part, Value" ("Stats, Monthly budget");
 *  - a strip or sliver: under 60 px tall or 120 px wide;
 *  - small: under 40,000 px² (KPI cards under 25,000 px², as small KPI cards are what people look for);
 *  - a second item with the same name in the same system (the largest one is kept).
 * Loopo's hand-written code components are always indexable.
 */
/** "Flows" and "Flows table" are one thing: drop a trailing type word before comparing names. */
const nameKey = (e: Entry) => e.system + "|" + e.name.toLowerCase().replace(/\s+(table|card|chart|modal|drawer|menu|popover|panel|list|page)$/, "");
/** Hand-written code entries that are helpers, not components anyone searches for. */
const HELPERS = new Set(["cx"]);
const largest = new Map<string, { slug: string; area: number }>();
for (const e of entries) {
  const f = getFigmaItem(e.slug);
  if (!f) continue;
  const k = nameKey(e);
  const area = f.w * f.h;
  const cur = largest.get(k);
  if (!cur || area > cur.area) largest.set(k, { slug: e.slug, area });
}

export function thinReason(e: Entry): string | null {
  if (e.kind === "code") return HELPERS.has(e.slug) ? "helper" : null;
  const f = getFigmaItem(e.slug);
  if (!f) return null;
  if (!hasCode(e)) return "no code";
  if (/, /.test(e.name)) return "instance";
  if (f.h < 60 || f.w < 120) return "strip";
  if (f.w * f.h < (e.category === "KPI and stats" ? 25000 : 40000)) return "small";
  if (largest.get(nameKey(e))?.slug !== e.slug) return "duplicate";
  return null;
}

const bySlug = new Map(entries.map((e) => [e.slug, e]));
export const isThinSlug = (slug: string) => {
  const e = bySlug.get(slug);
  return e ? thinReason(e) !== null : false;
};
