import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";
import { systems } from "@/lib/catalog";
import { sql } from "drizzle-orm";
import { PRODUCT_IDS } from "@/lib/onboarding/products";
import { HEARD_FROM, SEGMENTS, saveProfile, takeLimit } from "../store";

const Body = z
  .object({
    /** "What are you building?" */
    segment: z.enum(SEGMENTS.map((s) => s.id) as [string, ...string[]]).optional(),
    segmentOther: z
      .string()
      .max(80)
      .optional()
      .transform((s) => s?.replace(/\s+/g, " ").trim() || undefined),
    /** "How did you hear about Ingot UI?" (optional last step of /welcome) */
    heardFrom: z.enum(HEARD_FROM.map((h) => h.id) as [string, ...string[]]).optional(),
    heardFromOther: z
      .string()
      .max(80)
      .optional()
      .transform((s) => s?.replace(/\s+/g, " ").trim() || undefined),
    /** "What are you building?" (step 1 of /welcome): a product tile, an industry, or "other" with free text */
    product: z.enum(PRODUCT_IDS as unknown as [string, ...string[]]).optional(),
    productOther: z
      .string()
      .max(80)
      .optional()
      .transform((s) => s?.replace(/\s+/g, " ").trim() || undefined),
    /** the system picked on /welcome (kept in this browser until now) */
    system: z.enum(systems.map((s) => s.slug) as [string, ...string[]]).optional(),
    /** items saved in this browser's library, copied into the account */
    saved: z.array(z.string().regex(/^[a-z0-9][a-z0-9:_./-]{0,119}$/i)).max(50).optional(),
    dismiss: z.enum(["survey", "feedback"]).optional(),
  })
  .refine((b) => b.product || b.segment || b.heardFrom || b.system || b.saved?.length || b.dismiss, { message: "empty" });

/** POST /api/feedback/profile: onboarding answers and dismissals for the signed-in user. */
export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "login_required" }, { status: 401 });
  if (!(await takeLimit("profile", user.id, 30))) return Response.json({ error: "rate_limited", message: "Too many requests. Please wait an hour." }, { status: 429 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid" }, { status: 400 });
  const b = parsed.data;
  const now = new Date();

  await saveProfile(user.id, {
    ...(b.segment ? { segment: b.segment, segmentOther: b.segment === "other" ? b.segmentOther ?? null : null, segmentAt: now } : {}),
    ...(b.system ? { system: b.system, systemAt: now } : {}),
    ...(b.heardFrom ? { heardFrom: b.heardFrom, heardFromOther: b.heardFrom === "other" ? b.heardFromOther ?? null : null, heardAt: now } : {}),
    ...(b.dismiss === "survey" ? { surveyDismissedAt: now } : {}),
    ...(b.dismiss === "feedback" ? { feedbackDismissedAt: now } : {}),
  });
  // product columns come from migrations/0032; raw SQL and a swallowed error so this works before the migration runs
  if (b.product) {
    try {
      const db = await getDb();
      await db.run(sql`UPDATE user_profile SET product = ${b.product}, productOther = ${b.product === "other" ? b.productOther ?? null : null} WHERE userId = ${user.id}`);
    } catch {}
  }
  if (b.saved?.length) {
    const db = await getDb();
    await db
      .insert(schema.favorite)
      .values(b.saved.map((target) => ({ userId: user.id, target, createdAt: now })))
      .onConflictDoNothing();
  }
  return Response.json({ ok: true });
}
