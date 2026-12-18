import figmaItems from "./figma-items.json";
import generatedCode from "./figma-code.json";
import templateCode from "./template-code.json";

/**
 * Systems whose library lists only components with QA-passed code (owner rule, 2026-12-06: no image cards, every
 * card is the live component on its fill). Their few held-back pieces stay in the Figma file only.
 */
export const CODE_ONLY = new Set(["vigil", "hue", "nuvio"]);
const coded = { ...generatedCode, ...templateCode } as Record<string, unknown>;
/** true when a Figma library item is listed on the site (and counted): every item, except held pieces of CODE_ONLY systems */
export const isListed = (f: { system: string; slug: string }) => !CODE_ONLY.has(f.system) || f.slug in coded;

/** Components listed per system, counted from the exported data (lib/figma-items.json), so every count matches the library. */
const rows = (figmaItems as { system: string; category: string; slug: string }[]).filter(isListed);
export const FIGMA_LIBRARY: Record<string, Record<string, number>> = {};
for (const r of rows) {
  const s = (FIGMA_LIBRARY[r.system] ||= {});
  s[r.category] = (s[r.category] || 0) + 1;
}

export const figmaCount = (slug: string) => Object.values(FIGMA_LIBRARY[slug] ?? {}).reduce((a, b) => a + b, 0);
export const FIGMA_TOTAL = rows.length;
