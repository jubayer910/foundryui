"use server";
import { revalidatePath } from "next/cache";
import { audit, requireStaff } from "@/lib/admin";
import { getSettings, setSetting } from "@/lib/settings";
import { dealEndMs } from "@/lib/plans";

export type AnnouncementState = { ok?: string; err?: string; field?: "text" | "href" | "cd" | "until" | "hideOn"; at?: number };

const iso = (v: FormDataEntryValue | null) => {
  const ms = Date.parse(String(v ?? "").trim());
  return Number.isFinite(ms) ? new Date(ms).toISOString() : "";
};
const oneOf = <T extends string>(v: FormDataEntryValue | null, list: readonly T[], d: T): T => ((list as readonly string[]).includes(String(v)) ? (String(v) as T) : d);
const okHref = (h: string) => /^(\/(?!\/)|https:\/\/)\S*$/.test(h);

/** Save the top bar (settings.announcement). The bar reads /api/site, so it updates within a minute. */
export async function saveAnnouncement(_prev: AnnouncementState, f: FormData): Promise<AnnouncementState> {
  const { user: me } = await requireStaff("content");
  const fail = (field: AnnouncementState["field"], err: string): AnnouncementState => ({ field, err, at: Date.now() });
  const clean = (k: string, n: number) => String(f.get(k) ?? "").replace(/\s+/g, " ").trim().slice(0, n);
  // with the offer (default), always, or off: the only "when" the bar has now
  const show = oneOf(f.get("show"), ["offer", "always", "off"] as const, "offer");
  const enabled = show !== "off";
  const text = String(f.get("text") ?? "").replace(/\s+/g, " ").trim().slice(0, 200);
  const href = String(f.get("href") ?? "").trim().slice(0, 300);
  if (enabled && !text) return fail("text", "Write the message or turn the bar off.");
  if (text.length > 160) return fail("text", "Keep it under 160 characters.");
  if (href && !okHref(href)) return fail("href", "Start the link with / (a page on the site) or https://.");
  // more messages: a JSON list from the form, each with its own show/hide switch
  let rawMore: { text?: unknown; href?: unknown; off?: unknown }[] = [];
  try {
    const v = JSON.parse(String(f.get("more") ?? "[]"));
    if (Array.isArray(v)) rawMore = v;
  } catch {}
  const more = rawMore
    .slice(0, 8)
    .map((m) => {
      const h = String(m.href ?? "").trim();
      return { text: String(m.text ?? "").replace(/\s+/g, " ").trim().slice(0, 160), href: okHref(h) ? h.slice(0, 300) : "", off: !!m.off };
    })
    .filter((m) => m.text);
  const tone = oneOf(f.get("tone"), ["ink", "brand", "plum", "indigo", "violet", "coral", "navy", "paper"] as const, "ink");
  // countdown: none, or to the offer's end (the bar's own dates are gone: the offer is the one clock)
  const mode = oneOf(f.get("timer_mode"), ["off", "deal"] as const, "off");
  const style = oneOf(f.get("timer_style"), ["chips", "chipsCalm", "text"] as const, "chips");
  const lastDays = Math.max(0, Math.min(60, Math.round(Number(f.get("timer_lastDays")) || 0)));
  const label = clean("timer_label", 30);
  const cdEnd = "";
  // pages to skip: one path per line
  const hideOn = String(f.get("hideOn") ?? "")
    .split(/[\n,]+/)
    .map((p) => p.trim().replace(/\/+$/, ""))
    .filter(Boolean)
    .slice(0, 20);
  if (hideOn.some((p) => !/^\/[\w\-./]*$/.test(p))) return fail("hideOn", "Each page starts with /, like /pricing.");
  const before = (await getSettings()).announcement;
  const after = {
    enabled,
    text,
    href,
    more,
    tone,
    icon: f.get("icon") === "on",
    bold: f.get("bold") === "on",
    tail: clean("tail", 60),
    phoneText: clean("phoneText", 120),
    // the old switch stays in step, so an older build reading this still does the right thing
    countdown: { on: false, endsAt: cdEnd },
    timer: { mode, style, label, lastDays },
    show,
    // older builds read these: empty means no limit
    showFrom: "",
    showUntil: "",
    audience: oneOf(f.get("audience"), ["smart", "notPaid", "signedOut"] as const, "smart"),
    dismissible: f.get("dismissible") === "on",
    sticky: f.get("sticky") === "on",
    hideOn,
  };
  await setSetting("announcement", after);
  await audit(me.email, "settings.announcement", "announcement", { before, after });
  revalidatePath("/admin/announcement");
  revalidatePath("/admin/pricing");
  return {
    ok: show === "off" ? "Saved. The bar is off; visitors stop seeing it within a minute." : show === "offer" ? "Saved. The bar shows while the offer runs, and hides when it ends." : "Saved. Visitors see the new bar within a minute.",
    at: Date.now(),
  };
}

export type DealState = { ok?: string; err?: string; field?: "end" | "name" | "start"; at?: number };

/**
 * Save the deal's on/off, name and end from Top bar & offers (settings.deal). Prices, spots and checkout stay in
 * Pricing & deal; this only changes what the owner sets most: whether it runs, what it's called and until when.
 */
export async function saveDeal(_prev: DealState, f: FormData): Promise<DealState> {
  const { user: me } = await requireStaff("pricing");
  const before = (await getSettings()).deal;
  const enabled = f.get("enabled") === "on";
  const name = String(f.get("name") ?? "").replace(/\s+/g, " ").trim().slice(0, 40);
  const raw = String(f.get("endsAt") ?? "").trim();
  const endMs = dealEndMs(raw);
  if (raw && endMs === null) return { field: "end", err: "Pick a valid date and time.", at: Date.now() };
  if (endMs !== null) {
    const changed = dealEndMs(before.endsAt) !== endMs;
    if (enabled && endMs <= Date.now() && (changed || !before.enabled)) return { field: "end", err: "Pick a time in the future, or clear the end.", at: Date.now() };
    if (endMs > Date.now() + 366 * 86400000) return { field: "end", err: "Keep the end within a year.", at: Date.now() };
  }
  const rawStart = String(f.get("startsAt") ?? "").trim();
  const startMs = dealEndMs(rawStart);
  if (rawStart && startMs === null) return { field: "start", err: "Pick a valid date and time.", at: Date.now() };
  if (startMs !== null && endMs !== null && startMs >= endMs) return { field: "end", err: "The end has to be after the start.", at: Date.now() };
  const after = { ...before, enabled, name, endsAt: endMs === null ? "" : new Date(endMs).toISOString(), startsAt: startMs === null ? "" : new Date(startMs).toISOString() };
  await setSetting("deal", after);
  await audit(me.email, "settings.deal", "deal", { before, after });
  revalidatePath("/admin/announcement");
  revalidatePath("/admin/pricing");
  revalidatePath("/pricing");
  return { ok: !enabled ? "Saved. The offer is off: the bar hides and Lifetime sells at its normal price within a minute." : "Saved. The bar, prices and offer box follow the new offer within a minute.", at: Date.now() };
}

export type OfferBoxState = { ok?: string; err?: string; at?: number };

/** Save the Lifetime offer box on free component pages (settings.offerBox). */
export async function saveOfferBox(_prev: OfferBoxState, f: FormData): Promise<OfferBoxState> {
  const { user: me } = await requireStaff("content");
  const enabled = f.get("enabled") === "on";
  const before = (await getSettings()).offerBox ?? { enabled: true };
  const after = { enabled };
  await setSetting("offerBox", after);
  await audit(me.email, "settings.offerBox", "offerBox", { before, after });
  revalidatePath("/admin/announcement");
  return { ok: enabled ? "Saved. Free component pages show the offer within a minute." : "Saved. The offer box is hidden.", at: Date.now() };
}

export type SignupCardState = { ok?: string; err?: string; at?: number };

/** Save the sidebar sign-up card (settings.signupCard). Signed-out visitors see it within a minute (via /api/site). */
export async function saveSignupCard(_prev: SignupCardState, f: FormData): Promise<SignupCardState> {
  const { user: me } = await requireStaff("content");
  const clean = (k: string, n: number) => String(f.get(k) ?? "").replace(/\s+/g, " ").trim().slice(0, n);
  const enabled = f.get("enabled") === "on";
  const title = clean("title", 120), note = clean("note", 140), button = clean("button", 24) || "Sign up";
  const showAvatars = f.get("showAvatars") === "on";
  // photos: pasted or picked images arrive as small data URLs (resized to 96 px in the browser), or https links
  const avatars = String(f.get("avatars") ?? "").split(/\s+/).map((x) => x.trim()).filter(Boolean).slice(0, 5);
  const okPic = (a: string) => /^https:\/\/\S+$/.test(a) || (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(a) && a.length <= 60000);
  if (avatars.some((a) => !okPic(a))) return { err: "A photo couldn't be read. Paste it again or use an https link.", at: Date.now() };
  const before = (await getSettings()).signupCard;
  const after = { enabled, title, note, button, avatars, showAvatars };
  await setSetting("signupCard", after);
  await audit(me.email, "settings.signupCard", "signupCard", { before, after });
  revalidatePath("/admin/announcement");
  return { ok: enabled ? "Saved. Signed-out visitors see the card within a minute." : "Saved. The card is off.", at: Date.now() };
}
