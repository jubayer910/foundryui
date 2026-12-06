import { headers } from "next/headers";
import { z } from "zod";
import { getSessionUser } from "@/lib/auth";
import { createTicket, notifyNewTicket, takeRateLimit } from "@/lib/support/tickets";

const Body = z.object({
  /** What the person searched for or wants, e.g. "bread" or "bakery order tracker". */
  want: z.string().trim().min(2, "Tell us what you need.").max(160),
  note: z.string().trim().max(1000).optional().default(""),
  /** Required when signed out, so we can say when it is added. */
  email: z.string().trim().toLowerCase().email().max(200).optional(),
  /** Where it was asked from: the search words and the filters at the time. */
  context: z.object({ q: z.string().max(160).optional(), system: z.string().max(40).optional(), category: z.string().max(60).optional() }).optional(),
  website: z.string().max(0).optional(), // honeypot
});

/**
 * POST /api/requests: a component or icon request from an empty library search (components/site/request-component.tsx).
 * Saved as a support ticket with source "request", so it lands in Admin → Support inbox → Component requests.
 */
export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    const field = String(parsed.error.issues[0]?.path[0] ?? "");
    return Response.json({ error: "invalid", field, message: field === "email" ? "Enter a valid email so we can tell you when it's added." : field === "want" ? "Tell us what you need." : "Check the form and try again." }, { status: 400 });
  }
  const b = parsed.data;
  if (b.website) return Response.json({ error: "rejected" }, { status: 400 });
  const ip = (await headers()).get("cf-connecting-ip") ?? "local";
  if (!(await takeRateLimit(ip))) return Response.json({ error: "rate_limited", message: "Too many requests from this network. Try again in an hour, or ask on Discord." }, { status: 429 });

  const user = await getSessionUser().catch(() => null);
  const email = user?.email ?? b.email;
  if (!email) return Response.json({ error: "invalid", field: "email", message: "Enter your email so we can tell you when it's added." }, { status: 400 });

  const filters = [b.context?.system && b.context.system !== "all" ? "system: " + b.context.system : "", b.context?.category && b.context.category !== "all" ? "category: " + b.context.category : ""].filter(Boolean).join(", ");
  const message = [
    "Component request: " + b.want,
    b.context?.q ? "Searched for: \"" + b.context.q + "\"" + (filters ? " (" + filters + ")" : "") : "",
    user ? "Plan: " + user.plan : "Signed out",
    b.note ? "\n" + b.note : "",
  ].filter(Boolean).join("\n");
  const input = { name: user?.name ?? "", email, subject: "Component request: " + b.want, message: message.length >= 10 ? message : message + " (no details)", source: "request" as const, website: "" };
  try {
    const t = await createTicket(input, user?.id ?? null);
    await notifyNewTicket(t, input);
    return Response.json({ ok: true, id: t.id });
  } catch {
    return Response.json({ error: "server", message: "We couldn't save that. Ask on Discord instead and we'll add it." }, { status: 500 });
  }
}
