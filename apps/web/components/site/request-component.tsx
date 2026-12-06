"use client";
import { useEffect, useState } from "react";
import { Icon } from "@/registry/components/icons";
import { DISCORD_URL, DiscordMark } from "./join-discord";

/**
 * Empty library search (owner, 2026-12-07): instead of a dead end, two ways to get the missing piece.
 *  1. Request it here: saved as a support ticket with source "request" (POST /api/requests), so it shows up in
 *     Admin → Support inbox → Component requests. Signed-out people leave an email so we can say when it's added.
 *  2. Ask on Discord: talk to us and the community directly.
 */
export function RequestComponent({ query, context, onClear }: { query: string; context: { system?: string; category?: string }; onClear: () => void }) {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [want, setWant] = useState(query);
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/usage", { credentials: "include" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { user?: unknown } | null) => setSignedIn(!!d?.user))
      .catch(() => setSignedIn(false));
  }, []);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (want.trim().length < 2) return setError("Tell us what you need.");
    setState("sending");
    setError(null);
    const r = await fetch("/api/requests", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ want: want.trim(), note: note.trim(), email: signedIn ? undefined : email.trim() || undefined, context: { q: query, ...context } }),
    }).catch(() => null);
    const d = (await r?.json().catch(() => null)) as { message?: string } | null;
    if (!r?.ok) {
      setState("idle");
      return setError(d?.message ?? "We couldn't send that. Try again, or ask on Discord.");
    }
    setState("sent");
  }

  const words = query.trim();
  return (
    <div className="mt-2 rounded-[8px] bg-tile px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-[620px] text-center">
        <p className="text-[15px] font-medium">{words ? <>We don’t have “{words}” yet</> : "Nothing matches these filters yet"}</p>
        <p className="mt-1 text-[13px] text-mute">Ask for it and we’ll add it. Requests go straight to our team, and we build the ones people ask for first.</p>
      </div>

      <div className="mx-auto mt-6 grid max-w-[620px] gap-3 sm:grid-cols-2">
        <section aria-labelledby="req-h" className="flex flex-col rounded-[10px] bg-white p-4 text-left shadow-[inset_0_0_0_1px_var(--color-hair)]">
          <h3 id="req-h" className="flex items-center gap-2 text-[14px] font-medium">
            <span className="flex size-7 items-center justify-center rounded-[8px] bg-ink text-white"><Icon name="plus" size={15} /></span>
            Request it here
          </h3>
          {state === "sent" ? (
            <div role="status" className="mt-3 flex flex-1 flex-col justify-center">
              <p className="flex items-center gap-1.5 text-[13px] font-medium"><Icon name="check" size={15} /> Request sent</p>
              <p className="mt-1 text-[13px] text-mute">Thanks. We’ll add “{want.trim()}” and {signedIn ? "let you know by email" : "email you"} when it’s live.</p>
            </div>
          ) : (
            <form onSubmit={send} className="mt-3 flex flex-1 flex-col gap-2">
              <label className="text-[12px] font-medium text-ink-2">
                What do you need?
                <input value={want} onChange={(e) => setWant(e.target.value)} maxLength={160} required className="mt-1 h-9 w-full rounded-[8px] bg-chip px-3 text-[13px] font-normal outline-none focus:bg-white focus:shadow-[inset_0_0_0_1.5px_var(--color-ink)]" placeholder="e.g. bakery order tracker" />
              </label>
              <label className="text-[12px] font-medium text-ink-2">
                Details <span className="font-normal text-mute">(optional)</span>
                <textarea value={note} onChange={(e) => setNote(e.target.value)} maxLength={1000} rows={2} className="mt-1 w-full resize-none rounded-[8px] bg-chip px-3 py-2 text-[13px] font-normal outline-none focus:bg-white focus:shadow-[inset_0_0_0_1.5px_var(--color-ink)]" placeholder="Which system, what it should show" />
              </label>
              {signedIn === false && (
                <label className="text-[12px] font-medium text-ink-2">
                  Your email
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required maxLength={200} autoComplete="email" className="mt-1 h-9 w-full rounded-[8px] bg-chip px-3 text-[13px] font-normal outline-none focus:bg-white focus:shadow-[inset_0_0_0_1.5px_var(--color-ink)]" placeholder="So we can tell you when it’s added" />
                </label>
              )}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              {error && <p role="alert" className="text-[12px] text-[#c4321b]">{error}</p>}
              <button type="submit" disabled={state === "sending" || signedIn === null} className="btn-ink mt-auto justify-center disabled:opacity-60">
                {state === "sending" ? "Sending…" : "Send request"}
              </button>
            </form>
          )}
        </section>

        <section aria-labelledby="dc-h" className="flex flex-col rounded-[10px] bg-white p-4 text-left shadow-[inset_0_0_0_1px_var(--color-hair)]">
          <h3 id="dc-h" className="flex items-center gap-2 text-[14px] font-medium">
            <span className="flex size-7 items-center justify-center rounded-[8px] bg-ink text-white"><DiscordMark size={16} /></span>
            Ask on Discord
          </h3>
          <p className="mt-3 text-[13px] text-mute">Join our community and ask for it directly. You talk to the people who build Ingot UI, and we add requests from there quickly.</p>
          <a href={DISCORD_URL} target="_blank" rel="noopener" className="btn-line mt-auto justify-center" aria-label="Join the Ingot UI Discord (opens in a new tab)">
            <DiscordMark size={15} /> Join the Discord
          </a>
        </section>
      </div>

      <div className="mt-5 text-center">
        <p className="text-[12px] text-mute">Or try a broader word such as chart, table or modal.</p>
        <button onClick={onClear} className="mt-2 text-[13px] font-medium text-ink underline underline-offset-2">Clear search and filters</button>
      </div>
    </div>
  );
}
