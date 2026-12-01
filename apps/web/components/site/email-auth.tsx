"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { Icon } from "@/registry/components/icons";

/**
 * One way in for everyone (/sign-in and /sign-up): type your email, get a 6-digit code, done.
 * The same code creates the account the first time and logs in after that, so nobody has to know
 * which page they need. Google and GitHub show up when their keys are set. Password stays as a
 * fallback on /sign-in for people who made one before codes existed.
 */
export type Provider = "google" | "github";
type Step = "email" | "code" | "password";

const RESEND_SECONDS = 30;
const field = "field-input h-10 w-full rounded-[8px] bg-chip px-3 text-[14px] transition-[background-color,box-shadow] placeholder:text-mute md:h-9 md:text-[13px]";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function friendly(e: { code?: string; message?: string; status?: number } | null | undefined, fallback: string) {
  const code = e?.code ?? "";
  if (code === "INVALID_OTP") return "That code isn’t right. Check the latest email from us and try again.";
  if (code === "OTP_EXPIRED") return "That code has expired. Get a new one below.";
  if (code === "TOO_MANY_ATTEMPTS") return "Too many wrong tries, so this code no longer works. Get a new one below.";
  if (code === "INVALID_EMAIL") return "That email doesn’t look right. Check for a typo.";
  if (code === "INVALID_EMAIL_OR_PASSWORD") return "Email or password is wrong. Or skip the password and get a code by email.";
  if (code === "TOO_MANY_REQUESTS" || e?.status === 429) return e?.message || "Too many tries. Wait a few minutes and try again.";
  return e?.message || fallback;
}

function GoogleMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}
function GitHubMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17.3 4.7 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z" />
    </svg>
  );
}

/** Six boxes over one real input: paste, iOS/Android code autofill and backspace all work like a normal field. */
function CodeInput({ value, onChange, disabled, invalid }: { value: string; onChange: (v: string) => void; disabled?: boolean; invalid?: boolean }) {
  const ref = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(true);
  useEffect(() => ref.current?.focus(), []);
  useEffect(() => {
    if (!value) ref.current?.focus();
  }, [value]);
  return (
    <div className="relative" onClick={() => ref.current?.focus()}>
      <input
        ref={ref}
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, 6))}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        disabled={disabled}
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="[0-9]*"
        maxLength={6}
        aria-label="6-digit code"
        aria-invalid={invalid || undefined}
        className="absolute inset-0 h-full w-full cursor-text appearance-none border-0 bg-transparent text-transparent caret-transparent !shadow-none !outline-none selection:bg-transparent"
      />
      <div className="pointer-events-none grid grid-cols-6 gap-2" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => {
          const active = focused && !disabled && (i === value.length || (i === 5 && value.length === 6));
          return (
            <span
              key={i}
              className={
                "flex h-12 items-center justify-center rounded-[8px] bg-chip text-[20px] font-medium tabular-nums transition-shadow duration-150 " +
                (invalid ? "shadow-[inset_0_0_0_1.5px_#d4402b]" : active ? "shadow-[inset_0_0_0_1.5px_var(--color-ink)]" : "")
              }
            >
              {value[i] ?? (active ? <span className="h-5 w-px animate-pulse bg-ink" /> : "")}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function EmailAuth({
  intent,
  next = "/",
  email: initialEmail = "",
  providers = [],
  turnstile,
}: {
  intent: "sign-in" | "sign-up";
  next?: string;
  email?: string;
  providers?: Provider[];
  /** Returns a fresh Turnstile token (or "" when Turnstile is off). */
  turnstile?: { token: string; reset: () => void; on: boolean };
}) {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState(initialEmail);
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [busy, setBusy] = useState<null | "send" | "verify" | "password" | Provider>(null);
  const [wait, setWait] = useState(0);
  const [sends, setSends] = useState(0); // remounts the code boxes after each send, so focus lands back in them
  const [locked, setLocked] = useState(false); // this code is used up (5 wrong tries or expired): only a new one works
  const emailRef = useRef<HTMLInputElement>(null);
  const tried = useRef("");

  const welcome = "/welcome?next=" + encodeURIComponent(next);

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const go = (isNew: boolean) => {
    window.location.href = isNew ? welcome : next;
  };

  async function sendCode(again = false) {
    const clean = email.trim().toLowerCase();
    setError(null);
    setNote(null);
    if (!EMAIL_RE.test(clean)) {
      setError("Enter your email, like you@company.com.");
      emailRef.current?.focus();
      return;
    }
    if (turnstile?.on && !turnstile.token) {
      setError("One moment: we’re checking you’re a person. Try again in a few seconds.");
      return;
    }
    setBusy("send");
    const res = await authClient.emailOtp
      .sendVerificationOtp({ email: clean, type: "sign-in", fetchOptions: turnstile?.token ? { headers: { "x-turnstile-token": turnstile.token } } : undefined })
      .catch(() => ({ error: { message: "We couldn’t reach the server. Check your connection and try again." } as { code?: string; message?: string } }));
    setBusy(null);
    if (turnstile?.on) turnstile.reset(); // a token works once
    if (res.error) {
      setError(friendly(res.error, "We couldn’t send the code. Try again in a minute."));
      return;
    }
    setEmail(clean);
    setCode("");
    tried.current = "";
    setStep("code");
    setLocked(false);
    setSends((n) => n + 1);
    setWait(RESEND_SECONDS);
    if (again) setNote("New code sent. Use the latest email; older codes stop working.");
  }

  async function verify(value: string) {
    if (value.length !== 6 || busy || tried.current === value) return;
    tried.current = value;
    setError(null);
    setBusy("verify");
    const res = await authClient.signIn
      .emailOtp({ email, otp: value })
      .catch(() => ({ data: null, error: { message: "We couldn’t reach the server. Check your connection and try again." } as { code?: string; message?: string } }));
    if (res.error || !res.data) {
      setBusy(null);
      const c = (res.error as { code?: string } | null)?.code;
      if (c === "TOO_MANY_ATTEMPTS" || c === "OTP_EXPIRED") {
        setLocked(true);
        setWait(0);
      }
      setError(friendly(res.error, "That didn’t work. Try again."));
      setCode("");
      return;
    }
    const created = new Date((res.data.user as { createdAt?: string | Date }).createdAt ?? 0).getTime();
    go(Date.now() - created < 2 * 60_000);
  }

  async function withPassword(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy("password");
    const res = await authClient.signIn.email({ email: email.trim().toLowerCase(), password }).catch(() => ({ error: { message: "We couldn’t reach the server." } as { code?: string; message?: string } }));
    if (res.error) {
      setBusy(null);
      setError(friendly(res.error, "That didn’t work. Try again."));
      return;
    }
    go(false);
  }

  async function social(p: Provider) {
    setError(null);
    setBusy(p);
    const res = await authClient.signIn
      .social({ provider: p, callbackURL: next, newUserCallbackURL: welcome, errorCallbackURL: (intent === "sign-up" ? "/sign-up" : "/sign-in") + "?error=social" })
      .catch(() => ({ error: { message: "We couldn’t reach the server." } as { code?: string; message?: string } }));
    if (res?.error) {
      setBusy(null);
      setError(friendly(res.error, "That didn’t work. Try again, or use your email."));
    }
  }

  const alert = error && (
    <p role="alert" className="rounded-[8px] bg-[#fdecea] px-3 py-2 text-[13px] leading-snug text-[#a3261a]">
      {error}
    </p>
  );

  if (step === "code")
    return (
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-[15px] font-medium">Check your email</p>
          <p className="mt-1 text-[13px] leading-snug text-mute">
            We sent a 6-digit code to <span className="break-all font-medium text-ink">{email}</span>.{" "}
            <button type="button" onClick={() => { setStep("email"); setError(null); setNote(null); setTimeout(() => emailRef.current?.focus(), 0); }} className="text-ink underline underline-offset-2">
              Change
            </button>
          </p>
        </div>
        <CodeInput
          key={sends}
          value={code}
          disabled={busy === "verify" || locked}
          invalid={!!error}
          onChange={(v) => {
            setCode(v);
            if (error) setError(null);
            if (v.length === 6) verify(v);
          }}
        />
        {alert}
        {note && !error && <p role="status" className="text-[13px] text-mute">{note}</p>}
        {locked ? (
          <button type="button" onClick={() => sendCode(true)} disabled={busy === "send"} className="btn-ink !h-10 w-full disabled:opacity-60 md:!h-9">
            {busy === "send" ? "Sending…" : "Send a new code"}
          </button>
        ) : (
          <button type="button" onClick={() => verify(code)} disabled={code.length !== 6 || busy === "verify"} className="btn-ink !h-10 w-full disabled:opacity-50 md:!h-9">
            {busy === "verify" ? "Checking…" : "Continue"}
          </button>
        )}
        {!locked && <div className="flex flex-col gap-1 text-[13px] text-mute">
          <p>
            Didn’t get it? Check spam or Promotions.{" "}
            {wait > 0 ? (
              <span className="tabular-nums">Send again in {wait}s</span>
            ) : (
              <button type="button" onClick={() => sendCode(true)} disabled={busy === "send"} className="text-ink underline underline-offset-2 disabled:opacity-60">
                {busy === "send" ? "Sending…" : "Send a new code"}
              </button>
            )}
          </p>
        </div>}
      </div>
    );

  if (step === "password")
    return (
      <form onSubmit={withPassword} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5 text-[13px] font-medium">
          Email
          <input name="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} placeholder="you@company.com" />
        </label>
        <label className="flex flex-col gap-1.5 text-[13px] font-medium">
          Password
          <input name="password" type="password" required autoFocus autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={field} />
        </label>
        <Link href={"/forgot-password" + (next !== "/" ? "?next=" + encodeURIComponent(next) : "")} className="-my-2 self-end text-[13px] text-mute underline underline-offset-2 hover:text-ink md:text-[12px]">
          Forgot password?
        </Link>
        {alert}
        <button disabled={busy === "password"} className="btn-ink !h-10 w-full disabled:opacity-60 md:!h-9">
          {busy === "password" ? "Logging in…" : "Log in"}
        </button>
        <button type="button" onClick={() => { setStep("email"); setError(null); }} className="text-[13px] text-mute underline underline-offset-2 hover:text-ink">
          Email me a code instead
        </button>
      </form>
    );

  return (
    <div className="flex flex-col gap-4">
      {providers.length > 0 && (
        <>
          <div className="flex flex-col gap-2">
            {providers.map((p) => (
              <button key={p} type="button" onClick={() => social(p)} disabled={!!busy} className="btn-line !h-10 w-full justify-center gap-2 disabled:opacity-60 md:!h-9">
                {p === "google" ? <GoogleMark /> : <GitHubMark />}
                {busy === p ? "Opening…" : `Continue with ${p === "google" ? "Google" : "GitHub"}`}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 text-[12px] text-mute" aria-hidden="true">
            <span className="h-px flex-1 bg-hair" />
            or
            <span className="h-px flex-1 bg-hair" />
          </div>
        </>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendCode();
        }}
        className="flex flex-col gap-4"
        noValidate
      >
        <label className="flex flex-col gap-1.5 text-[13px] font-medium">
          Email
          <input
            ref={emailRef}
            name="email"
            type="email"
            autoFocus
            autoComplete="email"
            inputMode="email"
            autoCapitalize="none"
            spellCheck={false}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={field}
            placeholder="you@company.com"
          />
        </label>
        {alert}
        <button disabled={busy === "send"} className="btn-ink !h-10 w-full gap-2 disabled:opacity-60 md:!h-9">
          <Icon name="mail" size={16} />
          {busy === "send" ? "Sending code…" : "Continue with email"}
        </button>
      </form>
      <p className="text-center text-[12px] leading-snug text-mute">
        {intent === "sign-up" ? "We’ll email you a 6-digit code. No password to remember." : "New or returning, the same code gets you in."}
      </p>
      {intent === "sign-in" ? (
        <button type="button" onClick={() => { setStep("password"); setError(null); }} className="text-[13px] text-mute underline underline-offset-2 hover:text-ink">
          Use a password instead
        </button>
      ) : (
        <p className="text-center text-[12px] text-mute">
          By continuing you agree to the{" "}
          <Link href="/terms" className="underline underline-offset-2 hover:text-ink">Terms</Link> and{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">Privacy policy</Link>.
        </p>
      )}
    </div>
  );
}
