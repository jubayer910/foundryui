/**
 * POST /api/account/affiliate used to send a Creem invitation to anyone who clicked "Become an affiliate".
 * The program is invite only now (owner 2026-12-14): people apply at /affiliates and the owner invites them
 * from the Creem Affiliate Hub, so this no longer invites anyone.
 */
export async function POST() {
  return Response.json({ error: "apply", message: "The program is invite only. Apply at ingotui.com/affiliates and we will email you." }, { status: 410 });
}
