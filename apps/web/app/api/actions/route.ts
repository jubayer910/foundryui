import { z } from "zod";
import { ACTIONS, checkAndRecord } from "@/lib/gate";
import { getItem, resolveFiles } from "@/lib/catalog";
import { getFigmaItem } from "@/lib/library";
import { codePath, figmaPath, tailwindCodePath } from "@/lib/code-paths";
import { vueCodePath, vueFiles } from "@/lib/vue";

const Body = z.object({ slug: z.string().min(1), action: z.enum(ACTIONS), framework: z.enum(["react", "vue"]).optional(), style: z.enum(["tailwind", "plain"]).optional() });

/** Every copy / download goes through here: checks the 5-action gate, records usage, returns code when needed. */
export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "bad_request" }, { status: 400 });
  const { slug, action, framework, style } = parsed.data;
  const vue = framework === "vue" && action === "copy_code";
  const gate = await checkAndRecord(slug, action);
  if (!gate.ok) return Response.json({ error: gate.reason, remaining: gate.remaining }, { status: gate.reason === "not_found" ? 404 : 403 });
  const fig = !getItem(slug) && getFigmaItem(slug);
  // generated code sits at an unguessable static path (scripts/code-gate.mjs); the URL is handed out only after the gate says yes
  if (fig)
    return Response.json({
      ok: true,
      remaining: gate.remaining,
      codeUrl: action === "copy_code" ? (vue ? vueCodePath(slug) : (style === "tailwind" && tailwindCodePath(slug)) || codePath(slug)) ?? undefined : undefined,
      // templates with a captured Figma clipboard payload: pasting it in Figma gives editable layers
      figmaUrl: action === "copy_figma" ? figmaPath(slug) ?? undefined : undefined,
    });
  const files = action === "copy_code" ? (vue ? vueFiles(slug) : resolveFiles(slug)) : undefined;
  return Response.json({ ok: true, remaining: gate.remaining, files });
}
