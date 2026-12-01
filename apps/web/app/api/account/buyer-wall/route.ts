import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { getEffectivePlan } from "@/lib/plans";
import { getMine, setMine } from "@/lib/buyer-wall";

/**
 * Account → "Show me as a Lifetime buyer".
 *   GET               { eligible, on, name, role }
 *   POST {on, role?}  tick or untick (Lifetime only). Uses the account's name and photo.
 */
const Body = z.object({ on: z.boolean(), role: z.string().transform((s) => s.replace(/\s+/g, " ").trim().slice(0, 60)).optional() });

export async function GET() {
  const user = await getSessionUser();
  if (!user) return Response.json({ eligible: false }, { status: 401 });
  const plan = await getEffectivePlan(user).catch(() => user.plan ?? "free");
  const mine = await getMine(user.id);
  return Response.json({ eligible: plan === "lifetime", on: !!mine, role: mine?.role ?? "", name: user.name, image: user.image ?? null }, { headers: { "cache-control": "no-store" } });
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "Sign in first." }, { status: 401 });
  const plan = await getEffectivePlan(user).catch(() => user.plan ?? "free");
  if (plan !== "lifetime") return Response.json({ error: "This is for Lifetime buyers." }, { status: 403 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Something was off. Try again." }, { status: 400 });
  await setMine(user.id, parsed.data.on, { name: user.name || "Lifetime buyer", role: parsed.data.role || null, image: user.image ?? null });
  return Response.json({ ok: true, on: parsed.data.on });
}
