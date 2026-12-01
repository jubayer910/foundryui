import { codePath } from "@/lib/code-paths";
import { getEnv } from "@/lib/db";
import { generatedItem, handBuiltItem, v0Kind } from "@/lib/v0";

export const dynamic = "force-dynamic";

const HEADERS = {
  "content-type": "application/json",
  "cache-control": "public, max-age=3600",
  "access-control-allow-origin": "*",
  "x-robots-tag": "noindex",
};

/**
 * GET /r/v0/<slug>.json: a shadcn registry item made for "Open in v0" (files + tokens + a demo page).
 * Free components only; Pro and unknown slugs get 404, so no Pro source is ever served here.
 */
export async function GET(req: Request, ctx: { params: Promise<{ file: string }> }) {
  const slug = (await ctx.params).file.replace(/\.json$/, "");
  const kind = v0Kind(slug);
  if (!kind) return Response.json({ error: "not_found" }, { status: 404, headers: { "cache-control": "no-store", "x-robots-tag": "noindex" } });
  if (kind === "hand") return new Response(JSON.stringify(handBuiltItem(slug)), { headers: HEADERS });

  // Generated code sits at an unguessable static path (scripts/code-gate.mjs). Read it server side.
  const path = codePath(slug)!;
  let r: Response | null = null;
  try {
    const assets = ((await getEnv()) as unknown as { ASSETS?: { fetch(u: string): Promise<Response> } }).ASSETS;
    if (assets) r = await assets.fetch(new URL(path, "https://assets.local").toString());
  } catch {}
  // next dev has no ASSETS binding: the dev server serves public/c itself.
  if (!r?.ok) r = await fetch(new URL(path, req.url)).catch(() => null);
  if (!r?.ok) return Response.json({ error: "unavailable" }, { status: 502, headers: { "cache-control": "no-store" } });
  return new Response(JSON.stringify(generatedItem(slug, await r.text())), { headers: HEADERS });
}
