import { CORS, exchangeCode, oauthError, readParams, refresh } from "@/lib/oauth";
import { ipOf, rateLimit } from "@/lib/auth-guard";

/** OAuth token endpoint: authorization_code (PKCE) and refresh_token. Public clients, no secret. */
export async function POST(req: Request) {
  const limited = await rateLimit("oauth-token", ipOf(req), "");
  if (limited) return oauthError("slow_down", "Too many requests. Try again in a few minutes.", 429);
  const p = await readParams(req);
  if (p.grant_type === "authorization_code") return exchangeCode(p);
  if (p.grant_type === "refresh_token") return refresh(p);
  return oauthError("unsupported_grant_type", "Use authorization_code or refresh_token.");
}
export function OPTIONS() {
  return new Response(null, { headers: CORS });
}
