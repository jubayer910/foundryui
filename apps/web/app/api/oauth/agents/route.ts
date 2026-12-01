import { getSessionUser } from "@/lib/auth";
import { revokeGrant } from "@/lib/oauth";

/** Account → API keys → Connected agents: Revoke disconnects the agent and kills its tokens at once. */
export async function DELETE(req: Request) {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "login_required" }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id") ?? "";
  const ok = await revokeGrant(id, user.id);
  return Response.json({ ok }, { status: ok ? 200 : 404 });
}
