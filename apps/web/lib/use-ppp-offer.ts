"use client";
import { useEffect, useState } from "react";

/**
 * The visitor's regional pricing percent (lib/ppp.ts) for client parts of prerendered pages: the top bar and the home
 * hero. 0 = full price. One request per page load, shared by every caller. On localhost ?ppp=IN in the address
 * stands in for the country, the same as on /pricing.
 */
let pending: Promise<number> | null = null;
function load(): Promise<number> {
  if (!pending) {
    const dev = typeof location !== "undefined" ? (location.search.match(/[?&]ppp=([A-Za-z]{2})/)?.[1] ?? "") : "";
    pending = fetch("/api/ppp" + (dev ? "?ppp=" + dev : ""))
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { offer?: { discount: number } | null } | null) => d?.offer?.discount ?? 0)
      .catch(() => 0);
  }
  return pending;
}

export function usePppDiscount(): number {
  const [off, setOff] = useState(0);
  useEffect(() => {
    let alive = true;
    load().then((d) => alive && setOff(d));
    return () => {
      alive = false;
    };
  }, []);
  return off;
}
