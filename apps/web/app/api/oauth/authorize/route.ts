import { getSessionUser } from "@/lib/auth";
import { approve, checkAuthorize, deny, issuer } from "@/lib/oauth";

/** The approve screen's form (app/oauth/authorize/page.tsx). A plain POST, so the redirect also works for app schemes. */
export async function POST(req: Request) {
  // Same-site form only: a page on another site can't approve on the person's behalf.
  const origin = req.headers.get("origin");
  if (origin && origin !== (await issuer()) && origin !== new URL(req.url).origin) return new Response("Forbidden", { status: 403 });
  const form = await req.formData();
  const q = Object.fromEntries([...form.entries()].map(([k, v]) => [k, typeof v === "string" ? v : undefined])) as Record<string, string | undefined>;
  const check = await checkAuthorize(q);
  if (!check.ok) return "redirect" in check ? Response.redirect(check.redirect, 303) : new Response(check.fatal, { status: 400 });
  if (q.decision !== "approve") return Response.redirect(deny(check.req), 303);
  const user = await getSessionUser();
  if (!user) return new Response("Log in first", { status: 401 });
  return Response.redirect(await approve(user.id, check.req), 303);
}
