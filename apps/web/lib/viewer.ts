"use client";
import { useEffect, useLayoutEffect, useState } from "react";

/**
 * Who is looking at this page, read in the browser so prerendered pages stay static.
 * One /api/usage call per page load, shared by every component that asks.
 * Two localStorage hints ("signed in", "paid") let components hide signed-out-only UI before the first paint on
 * repeat visits, so existing users don't see marketing blocks flash and disappear.
 */
export type Viewer = { name: string; plan: string; paid: boolean; agent: boolean };
/** undefined = still loading (use the hint), null = signed out. */
export type ViewerState = Viewer | null | undefined;

const HINT = "ingot-signed-in";
const PAID = "ingot-paid";
const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

let pending: Promise<Viewer | null> | null = null;
function load() {
  pending ??= fetch("/api/usage", { credentials: "include" })
    .then((r) => (r.ok ? r.json() : null))
    .then((d: { user?: { name?: string } | null; plan?: string; paid?: boolean; agent?: boolean } | null) => {
      const v = d?.user ? { name: d.user.name || "", plan: d.plan || "free", paid: !!d.paid, agent: !!d.agent } : null;
      try {
        if (v) localStorage.setItem(HINT, "1");
        else localStorage.removeItem(HINT);
        if (v?.paid) localStorage.setItem(PAID, "1");
        else localStorage.removeItem(PAID);
      } catch {}
      return v;
    })
    .catch(() => null);
  return pending;
}

function hint(key: string) {
  try {
    return localStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}

/** The live viewer plus the before-paint guesses. `signedIn`/`paid` use the hint until the answer arrives. */
export function useViewer() {
  const [me, setMe] = useState<ViewerState>(undefined);
  const [guess, setGuess] = useState({ signedIn: false, paid: false });
  useIso(() => setGuess({ signedIn: hint(HINT), paid: hint(PAID) }), []);
  useEffect(() => {
    let alive = true;
    load().then((v) => alive && setMe(v));
    return () => {
      alive = false;
    };
  }, []);
  const signedIn = me === undefined ? guess.signedIn : !!me;
  const paid = me === undefined ? guess.paid : !!me?.paid;
  return { me, signedIn, paid, loading: me === undefined };
}
