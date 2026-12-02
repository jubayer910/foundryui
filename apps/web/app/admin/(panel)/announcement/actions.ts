"use server";
import { revalidatePath } from "next/cache";
import { audit, requireStaff } from "@/lib/admin";
import { getSettings, setSetting } from "@/lib/settings";

export type AnnouncementState = { ok?: string; err?: string; field?: "text" | "href" | "cd"; at?: number };

/** Save the announcement bar (settings.announcement). The bar reads /api/site, so it updates within a minute. */
export async function saveAnnouncement(_prev: AnnouncementState, f: FormData): Promise<AnnouncementState> {
  const { user: me } = await requireStaff("content");
  const enabled = f.get("enabled") === "on";
  const text = String(f.get("text") ?? "").replace(/\s+/g, " ").trim().slice(0, 200);
  const href = String(f.get("href") ?? "").trim().slice(0, 300);
  if (enabled && !text) return { field: "text", err: "Write the bar text or turn the bar off.", at: Date.now() };
  if (text.length > 160) return { field: "text", err: "Keep it under 160 characters.", at: Date.now() };
  if (href && (!/^(\/(?!\/)|https:\/\/)/.test(href) || /\s/.test(href))) return { field: "href", err: "Start the link with / (a page on the site) or https://.", at: Date.now() };
  // more messages: a JSON list from the form, each with its own show/hide switch
  let rawMore: { text?: unknown; href?: unknown; off?: unknown }[] = [];
  try {
    const v = JSON.parse(String(f.get("more") ?? "[]"));
    if (Array.isArray(v)) rawMore = v;
  } catch {}
  const more = rawMore.slice(0, 8).map((m) => {
    const h = String(m.href ?? "").trim();
    return { text: String(m.text ?? "").replace(/\s+/g, " ").trim().slice(0, 160), href: /^(\/(?!\/)|https:\/\/)\S*$/.test(h) ? h.slice(0, 300) : "", off: !!m.off };
  }).filter((m) => m.text);
  const toneRaw = String(f.get("tone") ?? "ink");
  const TONES = ["ink", "brand", "plum", "indigo", "violet", "coral", "navy", "paper"] as const;
  const tone = (TONES as readonly string[]).includes(toneRaw) ? (toneRaw as (typeof TONES)[number]) : "ink";
  const icon = f.get("icon") === "on";
  const bold = f.get("bold") === "on";
  const tail = String(f.get("tail") ?? "").replace(/\s+/g, " ").trim().slice(0, 160);
  const cdOn = f.get("cd_on") === "on";
  const cdRaw = String(f.get("cd_endsAt") ?? "").trim();
  const cdMs = cdRaw ? Date.parse(cdRaw) : NaN;
  if (cdOn && !Number.isFinite(cdMs)) return { field: "cd", err: "Pick when the countdown ends.", at: Date.now() };
  const countdown = { on: cdOn, endsAt: Number.isFinite(cdMs) ? new Date(cdMs).toISOString() : "" };
  const before = (await getSettings()).announcement;
  const after = { enabled, text, href, more, tone, icon, bold, tail, countdown } as const;
  await setSetting("announcement", after);
  await audit(me.email, "settings.announcement", "announcement", { before, after });
  revalidatePath("/admin/announcement");
  revalidatePath("/admin/pricing");
  return { ok: enabled ? "Saved. Visitors see the new bar within a minute." : "Saved. The bar is off; visitors stop seeing it within a minute.", at: Date.now() };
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
