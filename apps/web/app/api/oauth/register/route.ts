import { CORS, oauthError, oauthJson, redirectAllowed, registerClient, SCOPE } from "@/lib/oauth";
import { ipOf, rateLimit } from "@/lib/auth-guard";

/** RFC 7591 dynamic client registration: Claude Code, Cursor and other MCP clients register themselves here. */
export async function POST(req: Request) {
  const limited = await rateLimit("oauth-register", ipOf(req), "");
  if (limited) return oauthError("slow_down", "Too many registrations from this address. Try again later.", 429);
  const body = (await req.json().catch(() => null)) as { redirect_uris?: unknown; client_name?: unknown; token_endpoint_auth_method?: unknown } | null;
  if (!body) return oauthError("invalid_client_metadata", "Send the client metadata as JSON.");
  const uris = Array.isArray(body.redirect_uris) ? body.redirect_uris.filter((u): u is string => typeof u === "string") : [];
  if (!uris.length || uris.length > 10) return oauthError("invalid_redirect_uri", "Send 1 to 10 redirect_uris.");
  const bad = uris.find((u) => !redirectAllowed(u));
  if (bad) return oauthError("invalid_redirect_uri", "Not allowed: " + bad.slice(0, 120) + ". Use https, http on localhost, or an app scheme.");
  if (body.token_endpoint_auth_method && body.token_endpoint_auth_method !== "none")
    return oauthError("invalid_client_metadata", "Only public clients (token_endpoint_auth_method=none) are supported.");
  const name = (typeof body.client_name === "string" ? body.client_name : "").replace(/[\u0000-\u001f]/g, "").trim().slice(0, 80) || "MCP client";
  const c = await registerClient(name, uris);
  return oauthJson(
    {
      client_id: c.id,
      client_id_issued_at: Math.floor(Date.now() / 1000),
      client_name: c.name,
      redirect_uris: c.redirectUris,
      grant_types: ["authorization_code", "refresh_token"],
      response_types: ["code"],
      token_endpoint_auth_method: "none",
      scope: SCOPE,
    },
    201,
  );
}
export function OPTIONS() {
  return new Response(null, { headers: CORS });
}
