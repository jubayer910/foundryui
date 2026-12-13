"use client";
import { useState } from "react";
import { AIcon } from "@/components/admin/admin-icons";
import { AUDIENCES, PLATFORMS, WHO } from "@/lib/affiliate-apply";

const field =
  "w-full rounded-[8px] bg-chip px-3 text-[13px] outline-none transition-[background-color,box-shadow] placeholder:text-mute focus:bg-white focus:shadow-[inset_0_0_0_1.5px_var(--color-ink)] aria-[invalid=true]:shadow-[inset_0_0_0_1.5px_#b42318]";
const label = "flex flex-col gap-1.5 text-[13px] font-medium";

type State = { status: "idle" | "sending" | "done" | "error"; field?: string; error?: string };

/** The /affiliates application: POST /api/affiliates/apply, which emails the owner. */
export function ApplyForm({ defaultName = "", defaultEmail = "" }: { defaultName?: string; defaultEmail?: string }) {
  const [state, setState] = useState<State>({ status: "idle" });
  const [who, setWho] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState({ status: "sending" });
    try {
      const r = await fetch("/api/affiliates/apply", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"), email: f.get("email"), country: f.get("country"), platform: f.get("platform"), profile: f.get("profile"),
          more: f.get("more"), audience: f.get("audience"), who, plan: f.get("plan"), agree: f.get("agree") === "on", website: f.get("website"),
        }),
      });
      const j = (await r.json().catch(() => ({}))) as { message?: string; field?: string };
      if (!r.ok) return setState({ status: "error", field: j.field, error: j.message ?? "Something went wrong. Try again." });
      setState({ status: "done" });
    } catch {
      setState({ status: "error", error: "You seem to be offline. Try again, or email jubayer@ingotui.com." });
    }
  }

  if (state.status === "done")
    return (
      <div role="status" className="flex flex-col items-start gap-2 py-4">
        <span className="flex size-10 items-center justify-center rounded-full bg-ink text-white">
          <AIcon name="check" size={18} />
        </span>
        <p className="mt-1 text-[16px] font-medium">Application sent</p>
        <p className="max-w-[460px] text-[13px] leading-relaxed text-mute">
          Thanks. We sent a copy to your inbox and reply within two working days. If it is a fit, your invitation comes from Creem, so look for an email from them too.
        </p>
      </div>
    );

  const bad = (name: string) => (state.status === "error" && state.field === name ? { "aria-invalid": true as const } : {});

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>
          Your name
          <input name="name" defaultValue={defaultName} autoComplete="name" maxLength={100} required className={field + " h-10"} placeholder="Full name" {...bad("name")} />
        </label>
        <label className={label}>
          Email
          <input name="email" type="email" defaultValue={defaultEmail} autoComplete="email" maxLength={200} required className={field + " h-10"} placeholder="you@example.com" {...bad("email")} />
          <span className="text-[12px] font-normal text-mute">Your Creem invitation goes here.</span>
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label}>
          Where will you share Ingot UI?
          <select name="platform" required defaultValue="" className={field + " h-10 appearance-none"} {...bad("platform")}>
            <option value="" disabled>Choose your main platform</option>
            {PLATFORMS.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
        <label className={label}>
          Audience size
          <select name="audience" required defaultValue="" className={field + " h-10 appearance-none"} {...bad("audience")}>
            <option value="" disabled>Followers, subscribers or members</option>
            {AUDIENCES.map((a) => <option key={a}>{a}</option>)}
          </select>
        </label>
      </div>

      <label className={label}>
        Main profile or site
        <input name="profile" inputMode="url" maxLength={300} required className={field + " h-10"} placeholder="x.com/yourname" {...bad("profile")} />
      </label>
      <label className={label}>
        Other links <span className="font-normal text-mute">(optional)</span>
        <textarea name="more" rows={2} maxLength={600} className={field + " resize-y py-2.5"} placeholder="YouTube channel, newsletter, past posts that did well" />
      </label>

      <fieldset className="flex flex-col gap-2">
        <legend className="text-[13px] font-medium">Who is your audience?</legend>
        <div className="mt-1.5 flex flex-wrap gap-2" role="radiogroup" {...bad("who")}>
          {WHO.map((w) => (
            <button
              key={w}
              type="button"
              role="radio"
              aria-checked={who === w}
              onClick={() => setWho(w)}
              className={"h-8 rounded-full px-3.5 text-[13px] transition-colors " + (who === w ? "bg-ink text-white" : "bg-chip text-ink-2 hover:bg-tile")}
            >
              {w}
            </button>
          ))}
        </div>
      </fieldset>

      <label className={label}>
        How will you share it?
        <textarea
          name="plan"
          rows={4}
          maxLength={2000}
          required
          className={field + " resize-y py-2.5"}
          placeholder="For example: a thread showing a dashboard I built with it, a pinned link in my bio, a section in my weekly newsletter."
          {...bad("plan")}
        />
      </label>

      <label className={label}>
        Country <span className="font-normal text-mute">(optional)</span>
        <input name="country" autoComplete="country-name" maxLength={60} className={field + " h-10 sm:max-w-[280px]"} placeholder="Where you live" />
      </label>

      {/* honeypot: hidden from people, filled in by bots */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      <label className="flex items-start gap-2.5 text-[13px] text-ink-2">
        <input name="agree" type="checkbox" required className="mt-0.5 size-4 shrink-0 accent-[var(--color-ink)]" {...bad("agree")} />
        <span>I will follow the program rules and say it is an affiliate link where my platform asks for it.</span>
      </label>

      {state.status === "error" && (
        <p role="alert" className="text-[13px] text-[#b42318]">
          {state.error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={state.status === "sending"} className="btn-ink !h-10 !px-5 disabled:opacity-60">
          {state.status === "sending" ? "Sending…" : "Send application"}
        </button>
        <span className="text-[12px] text-mute">Free to join. No card needed.</span>
      </div>
    </form>
  );
}
