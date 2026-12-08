/**
 * Owner-editable page text (admin → Pages). Mark an element that holds plain text only with {...ed("page.part")};
 * the default stays in the code. Overrides live in D1 (setting "content") and KV (CONTENT_KV). The worker
 * (worker.ts) swaps them into the prerendered HTML with HTMLRewriter, and ContentPatch re-applies them after
 * client-side navigation, so pages stay static and edits are live within a minute, no deploy.
 */
export const ed = (key: string) => ({ "data-edit": key, suppressHydrationWarning: true }) as const;

/** Short stable hash (FNV-1a, base36) of a text, so a key can be derived from the default copy itself. */
const hash = (s: string) => {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(36);
};
/**
 * Editable text that comes from data (a list item, a card from an array): the key is built from the default text,
 * so `{...edv("pricing", point)}` keeps working however the list is ordered. If the default text changes in the
 * code, the old edit simply stops applying (admin shows it under "no longer on the page"). Non-strings stay as is.
 */
export const edv = (prefix: string, value: unknown) =>
  typeof value === "string" && value.trim()
    ? ed(`${prefix}.v-${value.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").trim().split(/\s+/).slice(0, 4).join("-").slice(0, 40)}-${hash(value)}`)
    : {};

/**
 * A section of a page (admin → Pages, the Navigator): `{...sec("home.wall", "Wall of love")}` on the section's
 * outer element. "hide:<key>" hides the whole section; texts inside are grouped under it in the editor.
 */
export const sec = (key: string, label: string) => ({ "data-section": key, "data-section-label": label }) as const;

/** A link or button whose address the owner can change: "href:<key>" holds the new address. */
export const edl = (key: string) => ({ "data-edit-href": key }) as const;
export const hrefKey = (key: string) => `href:${key}`;
/** Addresses the editor accepts: a site path, an in-page anchor, https, or mailto. */
export const okHref = (v: string) => /^(\/(?!\/)[^\s]*|#[\w-]*|https:\/\/[^\s]+|mailto:[^\s]+)$/.test(v);

/** "hide:<key>" = "1" hides that element (admin → Pages, the eye button). */
export const hideKey = (key: string) => `hide:${key}`;

export type ContentMap = Record<string, string>;
export const CONTENT_KV = "content:v1";
/** Admin editor asks for the page as built (no overrides), to show the default text. */
export const RAW_HEADER = "x-ingot-raw";
export const KEY_RE = /^[a-z0-9][a-z0-9._:/-]{0,160}$/;
export const seoKey = (path: string, f: "title" | "description") => `seo:${path}:${f}`;
/** "/pricing/" → "/pricing", "" → "/" */
export const normPath = (p: string) => (p.replace(/\/+$/, "") || "/").toLowerCase();
