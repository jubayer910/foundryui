/**
 * One request for the same JSON endpoint, however many components ask at once.
 *
 * A page load used to call /api/site up to 4 times (announcement bar, hero, deal button, sign-up card),
 * /api/usage 2-3 times and the session twice (desktop rail + mobile bar), all at the same moment and all hitting
 * the Worker and D1. Callers that start within `ttl` ms share one promise; after that the next call fetches fresh,
 * so a later page in the same tab still sees changes. Resolves to null on any failure, never throws.
 */
const cache = new Map<string, { at: number; p: Promise<unknown> }>();

export function sharedJson<T>(url: string, ttl = 5000): Promise<T | null> {
  const now = Date.now();
  const hit = cache.get(url);
  if (hit && now - hit.at < ttl) return hit.p as Promise<T | null>;
  // admin → Pages previews a page "as a visitor" (?view=visitor): the account calls go out without the session
  const visitor = url.startsWith("/api/usage") && isVisitorPreview();
  const p = fetch(url, { credentials: visitor ? "omit" : "include" })
    .then((r) => (r.ok ? (r.json() as Promise<T>) : null))
    .catch(() => null);
  cache.set(url, { at: now, p });
  return p;
}

/** true inside admin → Pages' "Visitor" preview: the page is shown as a signed-out visitor sees it. */
export function isVisitorPreview() {
  try {
    return typeof window !== "undefined" && new URLSearchParams(window.location.search).get("view") === "visitor";
  } catch {
    return false;
  }
}
