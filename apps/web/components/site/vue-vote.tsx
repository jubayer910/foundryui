"use client";
import { useEffect, useState } from "react";
import { LogIcon } from "@/app/changelog/icons";

/** "Want this in Vue?" — one vote per person per component (app/api/roadmap/vue). Shown where no Vue version exists yet. */
export function VueVote({ slug, className = "" }: { slug: string; className?: string }) {
  const [state, setState] = useState<{ count: number; voted: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    fetch("/api/roadmap/vue?slug=" + encodeURIComponent(slug))
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { count: number; voted: boolean } | null) => d && setState({ count: d.count, voted: d.voted }))
      .catch(() => {});
  }, [slug]);

  async function toggle() {
    if (!state || busy) return;
    const vote = !state.voted;
    setBusy(true);
    setState({ count: Math.max(0, state.count + (vote ? 1 : -1)), voted: vote }); // optimistic
    try {
      const r = await fetch("/api/roadmap/vue", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ slug, vote }) });
      const d = (await r.json()) as { count?: number; voted?: boolean };
      if (r.ok && typeof d.count === "number") setState({ count: d.count, voted: !!d.voted });
      else setState(state);
    } catch {
      setState(state);
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      onClick={toggle}
      disabled={!state || busy}
      aria-pressed={state?.voted ?? false}
      title={state?.voted ? "You asked for a Vue version. Click to take your vote back." : "Vote for a Vue version of this component"}
      className={"inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-medium transition-colors disabled:opacity-60 " + (state?.voted ? "bg-ink text-white hover:bg-[#23262c]" : "bg-chip text-ink hover:bg-chip-2") + " " + className}
    >
      <LogIcon name="arrow-up" size={13} />
      {state?.voted ? "You want this in Vue" : "Want this in Vue?"}
      {state && state.count > 0 && <span className={"tabular-nums " + (state.voted ? "text-white/70" : "text-mute")}>{state.count}</span>}
    </button>
  );
}
