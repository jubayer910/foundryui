import "server-only";
import { getEnv } from "./db";
import { sha256Hex } from "./hash";

/**
 * MCP OAuth: the authorization server for the Ingot UI MCP server (MCP authorization spec, OAuth 2.1).
 *
 *   1. The agent calls mcp.ingotui.com/mcp with no key → 401 with `resource_metadata` (apps/mcp/src/index.ts).
 *   2. It reads /.well-known/oauth-protected-resource there, then this site's /.well-known/oauth-authorization-server.
 *   3. It registers itself at /api/oauth/register (RFC 7591, public client, no secret).
 *   4. It opens /oauth/authorize in the browser (PKCE S256). The person logs in if needed and presses Approve.
 *   5. It swaps the code at /api/oauth/token for an access token (24 h) and a refresh token (90 days, rotated).
 *   6. The MCP server checks the access token against oauth_token, the same way it checks fu_ API keys.
 *
 * Tables: migration 0026_mcp_oauth.sql. Every code and token is stored only as its SHA-256.
 * One approval = one oauth_grant row = one "connected agent" under Account → API keys, with Revoke.
 */

export const SCOPE = "mcp";
export const CODE_TTL = 10 * 60;
export const ACCESS_TTL = 24 * 3600;
export const REFRESH_TTL = 90 * 24 * 3600;

const now = () => Math.floor(Date.now() / 1000);
const rand = (bytes: number) => Array.from(crypto.getRandomValues(new Uint8Array(bytes)), (b) => b.toString(16).padStart(2, "0")).join("");

/** This site's origin, the OAuth issuer: https://ingotui.com in production, http://localhost:3217 in dev. */
export async function issuer() {
  const env = await getEnv();
  return (env.BETTER_AUTH_URL || "https://ingotui.com").replace(/\/+$/, "");
}

export function metadata(iss: string) {
  return {
    issuer: iss,
    authorization_endpoint: iss + "/oauth/authorize",
    token_endpoint: iss + "/api/oauth/token",
    registration_endpoint: iss + "/api/oauth/register",
    revocation_endpoint: iss + "/api/oauth/revoke",
    response_types_supported: ["code"],
    grant_types_supported: ["authorization_code", "refresh_token"],
    code_challenge_methods_supported: ["S256"],
    token_endpoint_auth_methods_supported: ["none"],
    revocation_endpoint_auth_methods_supported: ["none"],
    scopes_supported: [SCOPE],
    service_documentation: iss + "/mcp",
  };
}

export const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "authorization, content-type, mcp-protocol-version",
  "access-control-allow-methods": "GET, POST, OPTIONS",
};
export const oauthJson = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { ...CORS, "cache-control": "no-store", pragma: "no-cache" } });
export const oauthError = (error: string, description: string, status = 400) => oauthJson({ error, error_description: description }, status);

/** Reads a form-encoded (the OAuth default) or JSON body into a flat string map. */
export async function readParams(req: Request): Promise<Record<string, string>> {
  const type = req.headers.get("content-type") || "";
  const out: Record<string, string> = {};
  if (type.includes("application/json")) {
    const j = (await req.json().catch(() => ({}))) as Record<string, unknown>;
    for (const [k, v] of Object.entries(j)) if (typeof v === "string") out[k] = v;
  } else {
    const f = new URLSearchParams(await req.text().catch(() => ""));
    f.forEach((v, k) => (out[k] = v));
  }
  return out;
}

// ---------- clients ----------

export type Client = { id: string; name: string; redirectUris: string[] };

const isLoopback = (u: URL) => u.hostname === "localhost" || u.hostname === "127.0.0.1" || u.hostname === "[::1]";

/** https anywhere, http only on this machine (RFC 8252), or an app scheme like cursor:// or vscode://. */
export function redirectAllowed(raw: string) {
  if (raw.length > 500) return false;
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    return false;
  }
  if (u.hash) return false;
  if (u.protocol === "https:") return true;
  if (u.protocol === "http:") return isLoopback(u);
  return /^[a-z][a-z0-9.+-]*:$/.test(u.protocol) && !["javascript:", "data:", "file:", "blob:", "about:", "vbscript:"].includes(u.protocol);
}

/** Exact match; a loopback redirect may use any port (RFC 8252 §7.3), since native apps pick a free one. */
export function redirectMatches(registered: string[], given: string) {
  if (registered.includes(given)) return true;
  try {
    const g = new URL(given);
    if (g.protocol !== "http:" || !isLoopback(g)) return false;
    return registered.some((r) => {
      const u = new URL(r);
      return u.protocol === "http:" && u.hostname === g.hostname && u.pathname === g.pathname && u.search === g.search;
    });
  } catch {
    return false;
  }
}

export async function registerClient(name: string, redirectUris: string[]): Promise<Client> {
  const env = await getEnv();
  const id = "ic_" + rand(16);
  await env.DB.prepare("INSERT INTO oauth_client (id, name, redirectUris, createdAt) VALUES (?, ?, ?, ?)").bind(id, name, JSON.stringify(redirectUris), now()).run();
  return { id, name, redirectUris };
}

export async function getClient(id: string): Promise<Client | null> {
  if (!id || id.length > 64) return null;
  const env = await getEnv();
  const r = await env.DB.prepare("SELECT id, name, redirectUris FROM oauth_client WHERE id = ?").bind(id).first<{ id: string; name: string; redirectUris: string }>();
  if (!r) return null;
  try {
    return { id: r.id, name: r.name, redirectUris: JSON.parse(r.redirectUris) as string[] };
  } catch {
    return null;
  }
}

// ---------- the authorize request ----------

export type AuthorizeRequest = { client: Client; redirectUri: string; state: string; challenge: string; resource: string | null };

/**
 * Checks the /oauth/authorize query. `fatal` errors are shown on the page (never redirect to an unchecked URI);
 * `redirect` errors go back to the agent's redirect_uri as ?error=…
 */
export async function checkAuthorize(q: Record<string, string | undefined>): Promise<
  { ok: true; req: AuthorizeRequest } | { ok: false; fatal: string } | { ok: false; redirect: string }
> {
  const client = await getClient(q.client_id ?? "");
  if (!client) return { ok: false, fatal: "This agent isn't registered with Ingot UI. Remove the server from your agent and add it again." };
  const redirectUri = q.redirect_uri || (client.redirectUris.length === 1 ? client.redirectUris[0] : "");
  if (!redirectUri || !redirectMatches(client.redirectUris, redirectUri)) return { ok: false, fatal: "The return address this agent asked for doesn't match the one it registered." };
  const state = q.state ?? "";
  const back = (error: string, description: string) => {
    const u = new URL(redirectUri);
    u.searchParams.set("error", error);
    u.searchParams.set("error_description", description);
    if (state) u.searchParams.set("state", state);
    return { ok: false as const, redirect: u.toString() };
  };
  if (q.response_type !== "code") return back("unsupported_response_type", "Only response_type=code is supported.");
  if (!q.code_challenge || q.code_challenge_method !== "S256") return back("invalid_request", "PKCE with code_challenge_method=S256 is required.");
  if (!/^[A-Za-z0-9_-]{43,128}$/.test(q.code_challenge)) return back("invalid_request", "code_challenge is not valid.");
  const resource = q.resource ? q.resource.slice(0, 300) : null;
  return { ok: true, req: { client, redirectUri, state, challenge: q.code_challenge, resource } };
}

/** Approve: one grant per (person, agent) and a one-time code. Returns the URL to send the browser back to. */
export async function approve(userId: string, req: AuthorizeRequest) {
  const env = await getEnv();
  const existing = await env.DB.prepare("SELECT id FROM oauth_grant WHERE userId = ? AND clientId = ?").bind(userId, req.client.id).first<{ id: string }>();
  const grantId = existing?.id ?? crypto.randomUUID();
  if (!existing)
    await env.DB.prepare("INSERT INTO oauth_grant (id, userId, clientId, clientName, createdAt) VALUES (?, ?, ?, ?, ?)").bind(grantId, userId, req.client.id, req.client.name, now()).run();
  const code = "icd_" + rand(24);
  await env.DB.prepare("INSERT INTO oauth_code (hash, grantId, redirectUri, challenge, resource, expiresAt) VALUES (?, ?, ?, ?, ?, ?)")
    .bind(await sha256Hex(code), grantId, req.redirectUri, req.challenge, req.resource, now() + CODE_TTL)
    .run();
  if (Math.random() < 0.05) await env.DB.prepare("DELETE FROM oauth_code WHERE expiresAt < ?").bind(now()).run();
  const u = new URL(req.redirectUri);
  u.searchParams.set("code", code);
  if (req.state) u.searchParams.set("state", req.state);
  u.searchParams.set("iss", await issuer());
  return u.toString();
}

export function deny(req: AuthorizeRequest) {
  const u = new URL(req.redirectUri);
  u.searchParams.set("error", "access_denied");
  u.searchParams.set("error_description", "The person declined the request.");
  if (req.state) u.searchParams.set("state", req.state);
  return u.toString();
}

// ---------- tokens ----------

const b64url = (buf: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

async function issueTokens(grantId: string, resource: string | null) {
  const env = await getEnv();
  const access = "ia_" + rand(32);
  const refresh = "ir_" + rand(32);
  const t = now();
  await env.DB.batch([
    env.DB.prepare("INSERT INTO oauth_token (hash, grantId, kind, resource, expiresAt) VALUES (?, ?, 'access', ?, ?)").bind(await sha256Hex(access), grantId, resource, t + ACCESS_TTL),
    env.DB.prepare("INSERT INTO oauth_token (hash, grantId, kind, resource, expiresAt) VALUES (?, ?, 'refresh', ?, ?)").bind(await sha256Hex(refresh), grantId, resource, t + REFRESH_TTL),
    env.DB.prepare("DELETE FROM oauth_token WHERE grantId = ? AND expiresAt < ?").bind(grantId, t),
  ]);
  return { access_token: access, token_type: "Bearer", expires_in: ACCESS_TTL, refresh_token: refresh, scope: SCOPE };
}

/** grant_type=authorization_code: one use only, PKCE checked, redirect_uri must be the one the code was made for. */
export async function exchangeCode(p: Record<string, string>) {
  const env = await getEnv();
  if (!p.code || !p.code_verifier) return oauthError("invalid_request", "code and code_verifier are required.");
  const hash = await sha256Hex(p.code);
  // Delete first so a code can never be used twice, even by two requests at once.
  const row = await env.DB.prepare(
    "DELETE FROM oauth_code WHERE hash = ? RETURNING grantId, redirectUri, challenge, resource, expiresAt",
  )
    .bind(hash)
    .first<{ grantId: string; redirectUri: string; challenge: string; resource: string | null; expiresAt: number }>();
  if (!row || row.expiresAt < now()) return oauthError("invalid_grant", "The code is unknown, used or expired.");
  const grant = await env.DB.prepare("SELECT clientId FROM oauth_grant WHERE id = ?").bind(row.grantId).first<{ clientId: string }>();
  if (!grant || (p.client_id && p.client_id !== grant.clientId)) return oauthError("invalid_grant", "The code was issued to another client.");
  if (p.redirect_uri && p.redirect_uri !== row.redirectUri) return oauthError("invalid_grant", "redirect_uri does not match.");
  const expected = b64url(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(p.code_verifier)));
  if (expected !== row.challenge) return oauthError("invalid_grant", "code_verifier does not match the code_challenge.");
  return oauthJson(await issueTokens(row.grantId, p.resource || row.resource));
}

/** grant_type=refresh_token: the old refresh token is spent and a new pair comes back. */
export async function refresh(p: Record<string, string>) {
  const env = await getEnv();
  if (!p.refresh_token) return oauthError("invalid_request", "refresh_token is required.");
  const row = await env.DB.prepare(
    "DELETE FROM oauth_token WHERE hash = ? AND kind = 'refresh' RETURNING grantId, resource, expiresAt",
  )
    .bind(await sha256Hex(p.refresh_token))
    .first<{ grantId: string; resource: string | null; expiresAt: number }>();
  if (!row || row.expiresAt < now()) return oauthError("invalid_grant", "The refresh token is unknown, revoked or expired.");
  const grant = await env.DB.prepare("SELECT clientId FROM oauth_grant WHERE id = ?").bind(row.grantId).first<{ clientId: string }>();
  if (!grant || (p.client_id && p.client_id !== grant.clientId)) return oauthError("invalid_grant", "The token was issued to another client.");
  return oauthJson(await issueTokens(row.grantId, row.resource));
}

/** RFC 7009: revoking any token of a grant disconnects that agent. Unknown tokens are not an error. */
export async function revokeToken(token: string) {
  const env = await getEnv();
  if (!token) return;
  const row = await env.DB.prepare("SELECT grantId FROM oauth_token WHERE hash = ?").bind(await sha256Hex(token)).first<{ grantId: string }>();
  if (row) await revokeGrant(row.grantId);
}

// ---------- connected agents (Account) ----------

export type ConnectedAgent = { id: string; name: string; createdAt: string; lastUsedAt: string | null };

export async function listGrants(userId: string): Promise<ConnectedAgent[]> {
  try {
    const env = await getEnv();
    type Row = { id: string; clientName: string; createdAt: number; lastUsedAt: number | null };
    const r = await env.DB.prepare("SELECT id, clientName, createdAt, lastUsedAt FROM oauth_grant WHERE userId = ? ORDER BY createdAt DESC").bind(userId).all<Row>();
    return (r.results as Row[]).map((g) => ({ id: g.id, name: g.clientName, createdAt: new Date(g.createdAt * 1000).toISOString(), lastUsedAt: g.lastUsedAt ? new Date(g.lastUsedAt * 1000).toISOString() : null }));
  } catch {
    return []; // table not migrated yet
  }
}

export async function revokeGrant(grantId: string, userId?: string) {
  const env = await getEnv();
  const own = userId ? " AND userId = ?" : "";
  const g = await env.DB.prepare("SELECT id FROM oauth_grant WHERE id = ?" + own).bind(...(userId ? [grantId, userId] : [grantId])).first<{ id: string }>();
  if (!g) return false;
  await env.DB.batch([
    env.DB.prepare("DELETE FROM oauth_token WHERE grantId = ?").bind(grantId),
    env.DB.prepare("DELETE FROM oauth_code WHERE grantId = ?").bind(grantId),
    env.DB.prepare("DELETE FROM oauth_grant WHERE id = ?").bind(grantId),
  ]);
  return true;
}
