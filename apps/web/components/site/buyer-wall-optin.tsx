"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

type State = { eligible: boolean; on: boolean; role: string; name: string; image: string | null };

/**
 * "Show me as a Lifetime buyer" (optional, owner 2026-12-02: never push a buyer to share their photo): a Lifetime buyer can choose to appear (photo, name, what they build) next to the
 * Lifetime buyers row on the Wall of love. Off until they tick it, and they can untick any time. Shown on Account and in the
 * thank-you banner after checkout (`tone="dark"`).
 */
export function BuyerWallOptIn({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [s, setS] = useState<State | null>(null);
  const [role, setRole] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    fetch("/api/account/buyer-wall", { credentials: "include" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: State | null) => {
        if (d) {
          setS(d);
          setRole(d.role || "");
        }
      })
      .catch(() => {});
  }, []);
  if (!s?.eligible) return null;

  const save = async (on: boolean) => {
    setBusy(true);
    setMsg("");
    const r = await fetch("/api/account/buyer-wall", { method: "POST", credentials: "include", headers: { "content-type": "application/json" }, body: JSON.stringify({ on, role }) }).catch(() => null);
    setBusy(false);
    if (r?.ok) {
      setS({ ...s, on });
      setMsg(on ? "Done. You'll show on the Wall of love within a minute." : "Removed. You no longer show on the site.");
    } else setMsg("That didn't save. Try again.");
  };

  const dark = tone === "dark";
  return (
    <div className={dark ? "mt-3 rounded-[8px] bg-white/10 p-3 text-white" : "card mt-5 p-4"}>
      <label className="flex cursor-pointer items-start gap-2.5 text-[13px]">
        <input type="checkbox" checked={s.on} disabled={busy} onChange={(e) => save(e.target.checked)} className="mt-0.5 size-4 shrink-0 accent-[#4b55e6]" />
        <span>
          <span className="font-medium">Show me as a Lifetime buyer</span> <span className={dark ? "text-white/60" : "text-faint"}>(optional)</span>
          <span className={"block " + (dark ? "text-white/70" : "text-mute")}>
            Your photo and name ({s.name}) in the Lifetime buyers row on the <Link href="/wall-of-love" className="underline underline-offset-2">Wall of love</Link>. Only if you want to; leave it off and nothing about you is shown. Untick any time.
          </span>
        </span>
      </label>
      {s.on && (
        <div className="mt-3 flex flex-wrap items-center gap-2 pl-[26px]">
          <input
            value={role}
            onChange={(e) => setRole(e.target.value)}
            maxLength={60}
            placeholder="What you build, e.g. Founder, Lumen CRM (optional)"
            className={"h-8 min-w-0 flex-1 rounded-[6px] px-2.5 text-[13px] " + (dark ? "bg-white/10 text-white placeholder:text-white/50" : "bg-tile text-ink placeholder:text-faint")}
          />
          <button type="button" disabled={busy} onClick={() => save(true)} className={dark ? "h-8 rounded-full bg-white px-3 text-[12px] font-medium text-ink" : "btn-line !h-8 !text-[12px]"}>
            Save
          </button>
        </div>
      )}
      {msg && <p role="status" className={"mt-2 pl-[26px] text-[12px] " + (dark ? "text-white/70" : "text-mute")}>{msg}</p>}
    </div>
  );
}
