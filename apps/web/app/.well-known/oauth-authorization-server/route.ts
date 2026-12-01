import { CORS, issuer, metadata } from "@/lib/oauth";

/** RFC 8414 authorization server metadata for MCP OAuth (lib/oauth.ts). MCP clients find it on their own. */
export async function GET() {
  return Response.json(metadata(await issuer()), { headers: { ...CORS, "cache-control": "public, max-age=3600" } });
}
export function OPTIONS() {
  return new Response(null, { headers: CORS });
}
