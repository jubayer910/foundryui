import type { Settings } from "./settings";

type A = Settings["announcement"];
export type BarTimerConfig = NonNullable<A["timer"]>;

/** The bar's countdown settings, with older saves (countdown.on only) read as "count to its own date". */
export function barTimer(a: A): BarTimerConfig {
  if (a.timer) return { mode: a.timer.mode, style: a.timer.style ?? "chips", label: a.timer.label ?? "Ends in", lastDays: Math.max(0, a.timer.lastDays ?? 0) };
  return { mode: a.countdown?.on ? "date" : "off", style: "chips", label: "Ends in", lastDays: 0 };
}

/** The end the bar counts down to right now, or null: its own date, or the deal's end while the deal is on sale. */
export function barTimerEnd(a: A, deal: { active: boolean; endsAt: string | null }, now = Date.now()): string | null {
  const t = barTimer(a);
  const end = t.mode === "date" ? a.countdown?.endsAt || null : t.mode === "deal" && deal.active ? deal.endsAt : null;
  return end && Date.parse(end) > now ? end : null;
}

/** The bar is inside its show window (showFrom / showUntil, either may be empty). */
export function barInWindow(a: A, now = Date.now()) {
  const from = a.showFrom ? Date.parse(a.showFrom) : NaN;
  const until = a.showUntil ? Date.parse(a.showUntil) : NaN;
  return !(Number.isFinite(from) && now < from) && !(Number.isFinite(until) && now >= until);
}

/** How the bar decides to show: with the offer, always, or off. Older saves (no `show`) follow the offer when on. */
export function barMode(a: A): "offer" | "always" | "off" {
  return a.show ?? (a.enabled ? "offer" : "off");
}

/** The bar is on the site right now. With the offer it shows exactly while the deal is on sale. */
export function barShows(a: A, dealActive: boolean) {
  if (!a.text) return false;
  const m = barMode(a);
  if (m === "offer") return dealActive;
  if (m === "always") return true;
  return false;
}

/** "Dec 31" for {date}: the day in UTC, which is how the end dates are set. */
export const shortDay = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
