"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import icons from "./onboarding-icons.json";
import { INDUSTRY_OPTIONS, PRODUCTS, productById, recommend, type SysInfo } from "@/lib/onboarding/products";

type Sys = SysInfo & { free: boolean };
type Option = { id: string; label: string };
type IconName = keyof typeof icons;

function Ico({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" data-icon={name} className={className} dangerouslySetInnerHTML={{ __html: icons[name] }} />;
}

/**
 * Onboarding right after sign-up (/welcome): three quick steps, one tap each.
 *   1. What are you building?  Eight product tiles; "Other industry" opens 16 more and a free-text box.
 *   2. Pick your system.  The best match for step 1 first with the reason, then what else fits, then the rest
 *      (ranked by lib/onboarding/products.ts from each system's own description, so new systems join by themselves).
 *   3. How did you hear about Ingot UI?  (optional, Skip always there)
 * Then the chosen system opens with a short "start here" banner; without a system, back to where they came from.
 * Answers go to user_profile (POST /api/feedback/profile); the system is also kept in this browser (fu_system).
 */
export function OnboardingFlow({ systems, heard, next }: { systems: Sys[]; heard: readonly Option[]; next: string }) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [product, setProduct] = useState<string | null>(null);
  const [productText, setProductText] = useState("");
  const [moreOpen, setMoreOpen] = useState(false);
  const [system, setSystem] = useState<string | null>(null);
  const [other, setOther] = useState(false);
  const [otherText, setOtherText] = useState("");
  const [busy, setBusy] = useState(false);
  const otherRef = useRef<HTMLInputElement>(null);
  const moreRef = useRef<HTMLInputElement>(null);
  const head = useRef<HTMLHeadingElement>(null);

  // move focus to the new question so keyboard and screen-reader users follow the step change
  useEffect(() => { head.current?.focus(); window.scrollTo({ top: 0 }); }, [step]);
  useEffect(() => { if (other) otherRef.current?.focus(); }, [other]);

  const save = (body: Record<string, string>) =>
    fetch("/api/feedback/profile", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body), keepalive: true }).catch(() => {});

  const chooseProduct = (id: string | null, text = "") => {
    setProduct(id);
    setProductText(text);
    if (id) void save({ product: id, ...(id === "other" && text ? { productOther: text } : {}) });
    setStep(2);
  };

  const pickSystem = (slug: string | null) => {
    setSystem(slug);
    if (slug) {
      try { localStorage.setItem("fu_system", slug); } catch {}
      void save({ system: slug });
    }
    setStep(3);
  };

  // where to go at the end: the chosen system's page (with the start-here banner), unless the visitor
  // signed up from a specific page (a component they wanted to copy), which wins
  const finish = () => {
    setBusy(true);
    const specific = next !== "/" && next !== "/account";
    router.push(specific || !system ? next : `/systems/${system}?welcome=1`);
  };

  const answer = async (id: string) => {
    if (id === "other") return setOther(true);
    setBusy(true);
    await save({ heardFrom: id });
    finish();
  };

  // step 2: best match, what else fits (within reach of the best), then everything else in catalogue order
  const picks = useMemo(() => (product ? recommend(systems, { product, text: productText }) : []), [systems, product, productText]);
  const best = picks[0];
  const also = best ? picks.slice(1).filter((p) => p.score >= best.score * 0.4).slice(0, 2) : [];
  const shown = new Set([best?.slug, ...also.map((a) => a.slug)]);
  const rest = systems.filter((s) => !shown.has(s.slug));
  const bySlug = (slug: string) => systems.find((s) => s.slug === slug)!;
  const productLabel = product === "other" ? productText : product ? productById(product)?.label : null;
  const isIndustry = !!product && INDUSTRY_OPTIONS.some((i) => i.id === product);

  return (
    <div className="mx-auto max-w-[760px] pt-10 lg:pt-16">
      {/* thin segments: where you are and how much is left */}
      <div className="flex gap-1.5" role="progressbar" aria-label="Setup progress" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step}>
        {[1, 2, 3].map((n) => (
          <span key={n} className={"h-1 flex-1 rounded-full transition-colors duration-300 " + (n <= step ? "bg-ink" : "bg-chip-2")} />
        ))}
      </div>
      <p className="mt-4 text-[12px] text-mute">Step {step} of 3</p>

      {step === 1 && (
        <section key="s1" className="animate-[fade-up_.28s_ease-out]">
          <h1 ref={head} tabIndex={-1} className="page-title mt-1 !outline-none">What are you building?</h1>
          <p className="page-sub mt-1">We’ll suggest the design system that fits it best.</p>
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {PRODUCTS.map((p) => (
              <button
                key={p.id}
                onClick={() => chooseProduct(p.id)}
                className="card flex flex-col items-start gap-3 p-3.5 text-left transition-shadow duration-150 hover:shadow-[inset_0_0_0_1.5px_var(--color-ink)] focus-visible:shadow-[inset_0_0_0_1.5px_var(--color-ink)]"
              >
                <span className="grid size-9 place-items-center rounded-[10px] bg-tile text-ink">
                  <Ico name={p.icon as IconName} />
                </span>
                <span>
                  <span className="block text-[13px] font-medium leading-tight">{p.label}</span>
                  <span className="mt-0.5 block text-[12px] leading-snug text-mute">{p.hint}</span>
                </span>
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              setMoreOpen((o) => !o);
              setTimeout(() => moreRef.current?.focus(), 50);
            }}
            aria-expanded={moreOpen}
            className="card mt-2.5 flex w-full items-center gap-3 p-3.5 text-left transition-shadow duration-150 hover:shadow-[inset_0_0_0_1.5px_var(--color-ink)]"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-tile text-ink">
              <Ico name="more-horizontal-circle-01" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-medium">Another industry</span>
              <span className="block text-[12px] text-mute">Healthcare, education, real estate, HR, logistics and more</span>
            </span>
            <Ico name="arrow-left-01" size={16} className={"shrink-0 text-mute transition-transform duration-200 " + (moreOpen ? "rotate-90" : "-rotate-90")} />
          </button>

          {moreOpen && (
            <div className="card mt-2.5 animate-[fade-up_.2s_ease-out] p-4">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Industries">
                {INDUSTRY_OPTIONS.map((i) => (
                  <button key={i.id} onClick={() => chooseProduct(i.id)} className="pill h-9 px-3.5 text-[13px]">
                    {i.label}
                  </button>
                ))}
              </div>
              <form
                className="mt-4 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  const t = productText.trim();
                  if (t) chooseProduct("other", t);
                }}
              >
                <label className="field-pill flex h-9 min-w-0 flex-1 items-center gap-2 rounded-full bg-chip px-3.5">
                  <Ico name="search-01" size={16} className="shrink-0 text-mute" />
                  <span className="sr-only">Describe what you’re building</span>
                  <input
                    ref={moreRef}
                    value={productText}
                    onChange={(e) => setProductText(e.target.value)}
                    maxLength={80}
                    placeholder="Not listed? Type it, e.g. a clinic booking app"
                    className="min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-mute"
                  />
                </label>
                <button type="submit" disabled={!productText.trim()} className="btn-ink h-9 shrink-0 disabled:opacity-50">Continue</button>
              </form>
            </div>
          )}

          <button onClick={() => chooseProduct(null)} className="mt-4 text-[13px] text-mute underline underline-offset-2 hover:text-ink">
            Skip, show me every system
          </button>
        </section>
      )}

      {step === 2 && (
        <section key="s2" className="animate-[fade-up_.28s_ease-out]">
          <h1 ref={head} tabIndex={-1} className="page-title mt-1 !outline-none">
            {best ? <>Best fit for {product === "other" ? <>“{productLabel}”</> : productLabel?.toLowerCase()}</> : "Which system are you building with?"}
          </h1>
          <p className="page-sub mt-1">
            {best
              ? isIndustry || product === "other"
                ? "We don’t have a system made only for this yet. These come closest, and every one can be restyled with its tokens."
                : "Picked from what each system’s screens are built for. You can switch any time."
              : productLabel
                ? `We don’t have a close match for “${productLabel}” yet. Here is every system; each can be restyled with its tokens.`
                : "We’ll open it for you. You can switch any time."}
          </p>

          {best && (
            <>
              <button
                onClick={() => pickSystem(best.slug)}
                className="card mt-5 flex w-full flex-col overflow-hidden p-1.5 text-left transition-shadow duration-150 hover:shadow-[inset_0_0_0_1.5px_var(--color-ink)] focus-visible:shadow-[inset_0_0_0_1.5px_var(--color-ink)] sm:flex-row"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/systems/${best.slug}-card.webp`} alt="" className="aspect-[16/10] w-full rounded-[6px] bg-tile object-cover object-top sm:w-[52%]" />
                <span className="flex flex-1 flex-col justify-center gap-2 p-3 sm:p-5">
                  <span className="inline-flex w-fit items-center gap-1 rounded-full bg-ink px-2 py-0.5 text-[11px] font-medium text-on-ink">
                    <Ico name="checkmark-circle-02" size={13} />
                    Best match
                  </span>
                  <span className="text-[18px] font-medium leading-tight">
                    {bySlug(best.slug).name}
                    {bySlug(best.slug).free && <span className="ml-2 align-middle text-[11px] font-normal text-mute">Free</span>}
                  </span>
                  <span className="text-[13px] text-mute">{bySlug(best.slug).tagline}</span>
                  {best.why && <span className="text-[13px] leading-snug text-ink-2">{best.why}</span>}
                  <span className="btn-ink mt-1 h-8 w-fit px-3.5 text-[13px]">Start with {bySlug(best.slug).name}</span>
                </span>
              </button>

              {also.length > 0 && (
                <>
                  <h2 className="mt-7 text-[13px] font-medium">Also a good fit</h2>
                  <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                    {also.map((a) => (
                      <SystemCard key={a.slug} s={bySlug(a.slug)} why={a.why} onPick={pickSystem} />
                    ))}
                  </div>
                </>
              )}
              <h2 className="mt-7 text-[13px] font-medium">All other systems</h2>
            </>
          )}

          <div className={(best ? "mt-2.5" : "mt-5") + " grid grid-cols-2 gap-2.5 sm:grid-cols-3"}>
            {(best ? rest : systems).map((s) => (
              <SystemCard key={s.slug} s={s} onPick={pickSystem} compact />
            ))}
          </div>
          <div className="mt-6 flex items-center gap-4">
            <button onClick={() => setStep(1)} className="text-[13px] text-mute hover:text-ink">Back</button>
            <button onClick={() => pickSystem(null)} className="text-[13px] text-mute underline underline-offset-2 hover:text-ink">Not sure yet, show me everything</button>
          </div>
        </section>
      )}

      {step === 3 && (
        <section key="s3" className="animate-[fade-up_.28s_ease-out]">
          <h1 ref={head} tabIndex={-1} className="page-title mt-1 !outline-none">One last question: how did you hear about Ingot UI?</h1>
          <p className="page-sub mt-1">Optional, but it helps us a lot. One tap and you’re in.</p>
          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="How did you hear about Ingot UI?">
            {heard.map((h) => (
              <button
                key={h.id}
                disabled={busy}
                aria-pressed={h.id === "other" ? other : undefined}
                data-on={h.id === "other" && other}
                onClick={() => answer(h.id)}
                className="pill h-9 px-3.5 text-[13px] disabled:opacity-60"
              >
                {h.label}
              </button>
            ))}
          </div>
          {other && (
            <form
              className="mt-3 flex max-w-[440px] gap-2"
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                await save({ heardFrom: "other", ...(otherText.trim() ? { heardFromOther: otherText.trim() } : {}) });
                finish();
              }}
            >
              <label className="field-pill flex h-9 min-w-0 flex-1 items-center rounded-full bg-chip px-3.5">
                <span className="sr-only">Where did you hear about us?</span>
                <input
                  ref={otherRef}
                  value={otherText}
                  onChange={(e) => setOtherText(e.target.value)}
                  maxLength={80}
                  placeholder="Where? e.g. a course, a Slack group"
                  className="min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-mute"
                />
              </label>
              <button type="submit" disabled={busy} className="btn-ink h-9 shrink-0">Continue</button>
            </form>
          )}
          {busy && (
            <p className="mt-4 text-[13px] text-mute" role="status">
              Opening {systems.find((s) => s.slug === system)?.name ?? "the library"}…
            </p>
          )}
          <div className="mt-6 flex items-center gap-4">
            <button onClick={() => setStep(2)} className="text-[13px] text-mute hover:text-ink">Back</button>
            <button onClick={finish} disabled={busy} className="text-[13px] text-mute underline underline-offset-2 hover:text-ink">Skip</button>
          </div>
        </section>
      )}
    </div>
  );
}

function SystemCard({ s, why, onPick, compact }: { s: Sys; why?: string; onPick: (slug: string) => void; compact?: boolean }) {
  return (
    <button
      onClick={() => onPick(s.slug)}
      className="group card flex flex-col overflow-hidden p-1.5 text-left transition-shadow duration-150 hover:shadow-[inset_0_0_0_1.5px_var(--color-ink)] focus-visible:shadow-[inset_0_0_0_1.5px_var(--color-ink)]"
    >
      {/* the system's real look, not a colour swatch */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/systems/${s.slug}-card.webp`} alt="" loading="lazy" className="aspect-[16/10] w-full rounded-[6px] bg-tile object-cover object-top" />
      <span className="px-1.5 pb-1.5 pt-2">
        <span className="block text-[13px] font-medium">
          {s.name}
          {s.free && <span className="ml-1.5 text-[11px] font-normal text-mute">Free</span>}
        </span>
        <span className={"block text-[12px] text-mute " + (compact ? "truncate" : "")}>{s.tagline}</span>
        {why && <span className="mt-1 block text-[12px] leading-snug text-ink-2">{why}</span>}
      </span>
    </button>
  );
}
