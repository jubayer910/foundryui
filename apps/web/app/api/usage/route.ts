import { ANON_LIMIT, anonUsage } from "@/lib/gate";
import { getSessionUser } from "@/lib/auth";
import { getEffectivePlan, isPaid } from "@/lib/plans";
import { getEnv } from "@/lib/db";

/** True once this account's AI agent has reached our MCP: any MCP call, a used API key, or a browser (OAuth) approval. */
async function agentConnected(userId: string) {
  const db = (await getEnv()).DB;
  const one = (sql: string) => db.prepare(sql).bind(userId).first().then((r: unknown) => !!r).catch(() => false);
  const hits = await Promise.all([
    one("SELECT 1 FROM usage_event WHERE userId = ? AND client = 'mcp' LIMIT 1"),
    one("SELECT 1 FROM api_key WHERE userId = ? AND lastUsedAt IS NOT NULL LIMIT 1"),
    one("SELECT 1 FROM oauth_grant WHERE userId = ? LIMIT 1"),
  ]);
  return hits.some(Boolean);
}

export async function GET() {
  const user = await getSessionUser();
  if (user) {
    // effective plan: a Team seat counts as paid even when the user's own plan is free
    const [plan, agent] = await Promise.all([getEffectivePlan(user).catch(() => user.plan ?? "free"), agentConnected(user.id).catch(() => false)]);
    return Response.json({ user, plan, paid: isPaid(plan), agent, remaining: null }, { headers: { "cache-control": "no-store" } });
  }
  const u = await anonUsage();
  return Response.json({ user: null, paid: false, remaining: Math.max(0, ANON_LIMIT - u.used), limit: ANON_LIMIT }, { headers: { "cache-control": "no-store" } });
}
