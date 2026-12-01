"use client";
import { useEffect, useRef, useState } from "react";
import { EmailAuth, type Provider } from "./email-auth";

type Turnstile = { render(el: HTMLElement, o: Record<string, unknown>): string; reset(id?: string): void; remove(id?: string): void };
const TURNSTILE_JS = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

/**
 * EmailAuth plus Cloudflare Turnstile in front of "send me a code" (only when a site key is set).
 * Invisible for most people; a checkbox appears only when Cloudflare is unsure.
 */
export function AuthPanel({ intent, next, providers, siteKey, email }: { intent: "sign-in" | "sign-up"; next: string; providers: Provider[]; siteKey?: string; email?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const id = useRef<string | null>(null);
  const [token, setToken] = useState("");

  useEffect(() => {
    if (!siteKey || !box.current) return;
    let gone = false;
    const mount = () => {
      const ts = (window as Window & { turnstile?: Turnstile }).turnstile;
      if (gone || !ts || !box.current || id.current) return;
      id.current = ts.render(box.current, {
        sitekey: siteKey,
        appearance: "interaction-only",
        action: "email-code",
        callback: (t: string) => setToken(t),
        "expired-callback": () => setToken(""),
        "error-callback": () => setToken(""),
      });
    };
    let s = document.querySelector<HTMLScriptElement>(`script[src="${TURNSTILE_JS}"]`);
    if (!s) {
      s = document.createElement("script");
      s.src = TURNSTILE_JS;
      s.async = true;
      document.head.appendChild(s);
    }
    s.addEventListener("load", mount);
    mount();
    return () => {
      gone = true;
      s?.removeEventListener("load", mount);
      const ts = (window as Window & { turnstile?: Turnstile }).turnstile;
      if (id.current) ts?.remove(id.current);
      id.current = null;
    };
  }, [siteKey]);

  const reset = () => {
    setToken("");
    (window as Window & { turnstile?: Turnstile }).turnstile?.reset(id.current ?? undefined);
  };

  return (
    <div className="flex flex-col gap-3">
      <EmailAuth intent={intent} next={next} providers={providers} email={email} turnstile={siteKey ? { token, reset, on: true } : undefined} />
      {siteKey && <div ref={box} className="empty:hidden" />}
    </div>
  );
}
