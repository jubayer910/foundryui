"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

type Turnstile = { render(el: HTMLElement, o: Record<string, unknown>): string; reset(id?: string): void; remove(id?: string): void };
const TURNSTILE_JS = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

/** Cloudflare Turnstile (sign-up only, when a site key is set): invisible for most people, a checkbox when unsure. */
function useTurnstile(siteKey: string | undefined, box: React.RefObject<HTMLDivElement | null>) {
  const [token, setToken] = useState("");
  const id = useRef<string | null>(null);
  useEffect(() => {
    if (!siteKey || !box.current) return;
    let gone = false;
    const mount = () => {
      const ts = (window as Window & { turnstile?: Turnstile }).turnstile;
      if (gone || !ts || !box.current || id.current) return;
      id.current = ts.render(box.current, {
        sitekey: siteKey,
        appearance: "interaction-only",
        action: "sign-up",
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
  }, [siteKey, box]);
  const reset = () => {
    setToken("");
    (window as Window & { turnstile?: Turnstile }).turnstile?.reset(id.current ?? undefined);
  };
  return { token, reset };
}

export function AuthForm({ mode, next = "/account", email, siteKey }: { mode: "sign-in" | "sign-up"; next?: string; email?: string; siteKey?: string }) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const captcha = useTurnstile(mode === "sign-up" ? siteKey : undefined, box);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    if (mode === "sign-up" && siteKey && !captcha.token) {
      setError("One moment: we're checking you're a person. Try again in a few seconds.");
      return;
    }
    setPending(true);
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email"));
    const password = String(f.get("password"));
    const res =
      mode === "sign-up"
        ? await authClient.signUp.email({ email, password, name: String(f.get("name") || email.split("@")[0]), fetchOptions: captcha.token ? { headers: { "x-turnstile-token": captcha.token } } : undefined })
        : await authClient.signIn.email({ email, password });
    setPending(false);
    if (res.error) {
      setError(res.error.message ?? "Something went wrong. Try again.");
      if (mode === "sign-up" && siteKey) captcha.reset(); // a token works once
      return;
    }
    window.location.href = next;
  }

  const field = "field-input h-9 w-full rounded-[8px] bg-chip px-3 text-[13px] transition-[background-color,box-shadow] placeholder:text-mute";
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      {mode === "sign-up" && (
        <label className="flex flex-col gap-1.5 text-[13px] font-medium">
          Name
          <input name="name" autoComplete="name" className={field} placeholder="Ada Founder" />
        </label>
      )}
      <label className="flex flex-col gap-1.5 text-[13px] font-medium">
        Email
        <input name="email" type="email" required autoComplete="email" defaultValue={email} className={field} placeholder="you@company.com" />
      </label>
      <label className="flex flex-col gap-1.5 text-[13px] font-medium">
        Password
        <input name="password" type="password" required minLength={8} autoComplete={mode === "sign-up" ? "new-password" : "current-password"} className={field} placeholder="At least 8 characters" />
      </label>
      {mode === "sign-in" && (
        <Link href={"/forgot-password" + (next && next !== "/account" && next !== "/" ? "?next=" + encodeURIComponent(next) : "")} className="-my-2 inline-flex min-h-11 items-center self-end text-[13px] text-mute underline underline-offset-2 hover:text-ink md:my-0 md:min-h-0 md:text-[12px]">
          Forgot password?
        </Link>
      )}
      {mode === "sign-up" && siteKey && <div ref={box} className="empty:hidden" />}
      {error && <p role="alert" className="rounded-[8px] bg-[#fdecea] px-3 py-2 text-[13px] text-[#a3261a]">{error}</p>}
      <button disabled={pending} className="btn-ink mt-1 !h-9 w-full disabled:opacity-60">
        {pending ? "Please wait…" : mode === "sign-up" ? "Create free account" : "Log in"}
      </button>
      <p className="text-center text-[13px] text-mute">
        {mode === "sign-up" ? "Already have an account? " : "New here? "}
        <Link href={(mode === "sign-up" ? "/sign-in" : "/sign-up") + "?next=" + encodeURIComponent(next)} className="font-medium text-ink underline underline-offset-2">
          {mode === "sign-up" ? "Log in" : "Create an account"}
        </Link>
      </p>
    </form>
  );
}
