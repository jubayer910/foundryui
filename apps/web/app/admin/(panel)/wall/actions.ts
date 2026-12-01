"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { audit, requireStaff } from "@/lib/admin";
import { getSettings, setSetting } from "@/lib/settings";
import { removeBuyer, setHidden } from "@/lib/buyer-wall";
import type { WallConfig } from "@/lib/wall-of-love";

export type WallState = { ok?: string; err?: string; at?: number };

const pic = z
  .string()
  .max(60000)
  .refine((a) => a === "" || /^\/wall\/[\w.-]+\.(jpg|jpeg|png|webp)$/.test(a) || /^https:\/\/\S+$/.test(a) || /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(a), "A photo couldn't be read.");
const Post = z.object({
  handle: z.string().regex(/^[A-Za-z0-9_]{1,15}$/, "An X handle is letters, numbers and _ only."),
  name: z.string().trim().min(1, "Every post needs a name.").max(60),
  id: z.string().regex(/^\d{5,25}$/, "Every post needs the number from its X link."),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Dates look like 2026-12-01."),
  text: z.string().trim().min(1, "Every post needs its text.").max(600),
  media: z.string().refine((m) => !m || /^\/wall\/[\w.-]+$/.test(m) || /^https:\/\/\S+$/.test(m), "A picture link must start with https:// or /wall/.").optional(),
  featured: z.boolean().optional(),
  avatar: pic.optional(),
});
const Wall = z.object({
  posts: z.array(Post).max(200),
  heroFaces: z.array(z.string()).max(5),
  beside: z.array(z.string()).max(2),
  pricingQuote: z.string(),
  pricingStrip: z.array(z.string()).max(3),
});

/** Save admin → Wall of love (settings.wall): every post, its order, the highlights and where quotes appear. */
export async function saveWall(_prev: WallState, f: FormData): Promise<WallState> {
  const { user: me } = await requireStaff("content");
  let raw: unknown;
  try {
    raw = JSON.parse(String(f.get("wall") ?? ""));
  } catch {
    return { err: "Something was off. Reload the page and try again.", at: Date.now() };
  }
  const parsed = Wall.safeParse(raw);
  if (!parsed.success) return { err: parsed.error.issues[0]?.message ?? "Check the posts and try again.", at: Date.now() };
  const w = parsed.data;
  const ids = new Set(w.posts.map((p) => p.id));
  if (ids.size !== w.posts.length) return { err: "The same X post is in the list twice.", at: Date.now() };
  // placements only point at posts that still exist
  const after: WallConfig = {
    posts: w.posts.map((p) => ({ ...p, media: p.media || undefined, avatar: p.avatar || undefined, featured: p.featured || undefined })),
    heroFaces: w.heroFaces.filter((h) => w.posts.some((p) => p.handle === h)),
    beside: w.beside.filter((id) => ids.has(id)),
    pricingQuote: ids.has(w.pricingQuote) ? w.pricingQuote : "",
    pricingStrip: w.pricingStrip.filter((id) => ids.has(id)),
  };
  const before = (await getSettings()).wall;
  await setSetting("wall", after);
  await audit(me.email, "settings.wall", "wall", { before: { posts: before.posts.length }, after: { posts: after.posts.length } });
  revalidatePath("/admin/wall");
  revalidatePath("/wall-of-love");
  revalidatePath("/pricing");
  return { ok: "Saved. The Wall of love, Pricing and the home hero update within a minute.", at: Date.now() };
}

/** A buyer who opted in: take them off the site, put them back, or remove the row (they can opt in again). */
export async function buyerAction(f: FormData) {
  const { user: me } = await requireStaff("content");
  const userId = String(f.get("userId") ?? "");
  const op = String(f.get("op") ?? "");
  if (!userId) return;
  if (op === "hide" || op === "show") await setHidden(userId, op === "hide");
  if (op === "remove") await removeBuyer(userId);
  await audit(me.email, "buyerWall." + op, userId, {});
  revalidatePath("/admin/wall");
  revalidatePath("/pricing");
}
