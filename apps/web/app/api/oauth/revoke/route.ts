import { CORS, readParams, revokeToken } from "@/lib/oauth";

/** RFC 7009 token revocation. Always 200, even for unknown tokens. */
export async function POST(req: Request) {
  const p = await readParams(req);
  await revokeToken((p.token ?? "").slice(0, 200));
  return new Response(null, { status: 200, headers: CORS });
}
export function OPTIONS() {
  return new Response(null, { headers: CORS });
}
