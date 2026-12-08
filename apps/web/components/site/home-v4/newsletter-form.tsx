"use client";
import { ed } from "@/lib/content/edit";
import { useEffect, useId, useState, type FormEvent } from "react";

/**
 * Newsletter pill form. There is no newsletter opt-in endpoint yet (app/unsubscribe only records offer-email
 * opt-outs and the `waitlist` table belongs to checkout), so this form validates the address and then says plainly
 * that sign-up is not open: it never stores the address and never claims a subscription.
 * When an endpoint exists, POST the email there in `submit` and add loading, success and error states.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = { kind: "idle" } | { kind: "invalid" } | { kind: "soon" };

export function NewsletterForm() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  // Until hydration the button stays disabled, so a native submit can never put the address in the URL.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  function submit(e: FormEvent) {
    e.preventDefault();
    setStatus(EMAIL.test(email.trim()) ? { kind: "soon" } : { kind: "invalid" });
  }

  const invalid = status.kind === "invalid";
  return (
    <form onSubmit={submit} method="post" noValidate className="relative flex w-full flex-col gap-2.5 xl:w-[380px] xl:shrink-0 sm:max-w-[440px]">
      <div
        className={`flex h-[50px] items-center rounded-full bg-[#fff]/[.06] py-[5px] pl-5 pr-[5px] transition-shadow ${invalid ? "shadow-[inset_0_0_0_1px_rgb(248_113_113/0.7)]" : "shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)] focus-within:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.4)]"}`}
      >
        <label htmlFor={id + "-email"} className="sr-only">
          Email address
        </label>
        <input
          id={id + "-email"}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status.kind !== "idle") setStatus({ kind: "idle" });
          }}
          aria-invalid={invalid || undefined}
          aria-describedby={id + "-status"}
          className="min-w-0 flex-1 bg-transparent text-[15px] leading-6 text-[#fff] outline-none placeholder:text-[#fff]/40"
        />
        <button
          type="submit"
          disabled={!ready}
          className="h-[38px] shrink-0 rounded-full bg-[#fff] px-[18px] text-[13px] font-medium leading-[18px] text-[#0a0a0a] transition-[background-color,transform] duration-150 hover:bg-[#fff]/90 active:translate-y-px disabled:cursor-default"
        >
          <span {...ed("home.newsletter.button")}>Subscribe</span>
        </button>
      </div>
      <p id={id + "-status"} aria-live="polite" className={`min-h-[17px] px-5 text-[12px] xl:absolute xl:inset-x-0 xl:top-full xl:mt-2.5 xl:min-h-0 leading-[16.8px] ${invalid ? "text-[#fca5a5]" : "text-[#fff]/55"}`}>
        {invalid && "Enter a valid email address, like you@company.com."}
        {status.kind === "soon" && (
          <>
            Email updates are not open yet, so nothing was saved. For now, follow{" "}
            <a href="https://x.com/ingotui" target="_blank" rel="noopener" className="text-[#fff] underline underline-offset-2">
              @ingotui on X
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}
