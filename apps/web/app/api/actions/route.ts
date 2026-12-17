import { z } from "zod";
import { ACTIONS, checkAndRecord } from "@/lib/gate";
import { getItem, resolveFiles } from "@/lib/catalog";
import { getFigmaItem } from "@/lib/library";
import { codePath, figmaPath, tailwindCodePath } from "@/lib/code-paths";
import { vueCodePath, vueFiles } from "@/lib/vue";
import { getEnv } from "@/lib/db";

/** A Figma clipboard payload, read through the ASSETS binding (the public /c/ path answers 404, see worker.ts). */
async function figmaHtml(path: string, req: Request): Promise<string | undefined> {
  let r: Response | null = null;
  try {
    const assets = ((await getEnv()) as unknown as { ASSETS?: { fetch(u: string): Promise<Response> } }).ASSETS;
    if (assets) r = await assets.fetch(new URL(path, "https://assets.local").toString());
  } catch {}
  // next dev has no ASSETS binding: the dev server serves public/c itself.
  if (!r?.ok && process.env.NODE_ENV !== "production") r = await fetch(new URL(path, req.url)).catch(() => null);
  return r?.ok ? r.text() : undefined;
}

const Body = z.object({ slug: z.string().min(1), action: z.enum(ACTIONS), framework: z.enum(["react", "vue"]).optional(), style: z.enum(["tailwind", "plain"]).optional() });

/** Every copy / download goes through here: checks the free-copy and Pro gate, records usage, returns code when needed. */
export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "bad_request" }, { status: 400 });
  const { slug, action, framework, style } = parsed.data;
  const vue = framework === "vue" && action === "copy_code";
  const gate = await checkAndRecord(slug, action);
  if (!gate.ok) return Response.json({ error: gate.reason, remaining: gate.remaining }, { status: gate.reason === "not_found" ? 404 : 403 });
  const fig = !getItem(slug) && getFigmaItem(slug);
  // generated code sits at an unguessable static path (scripts/code-gate.mjs); the URL is handed out only after the gate says yes
  const figPath = fig && action === "copy_figma" ? figmaPath(slug) : null;
  if (fig)
    return Response.json({
      ok: true,
      remaining: gate.remaining,
      codeUrl: action === "copy_code" ? (vue ? vueCodePath(slug) : (style === "tailwind" && tailwindCodePath(slug)) || codePath(slug)) ?? undefined : undefined,
      // templates with a captured Figma clipboard payload: pasting it in Figma gives editable layers
      figmaHtml: figPath ? await figmaHtml(figPath, req) : undefined,
    });
  const files = action === "copy_code" ? (vue ? vueFiles(slug) : resolveFiles(slug)) : undefined;
  return Response.json({ ok: true, remaining: gate.remaining, files });
}
