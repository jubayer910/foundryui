import { getSessionUser } from "@/lib/auth";
import { getEnv } from "@/lib/db";
import { getItem } from "@/lib/catalog";
import { getFigmaItem } from "@/lib/library";
import { hasVue } from "@/lib/vue";

/**
 * "Want this in Vue?" votes, the demand signal for the roadmap card "Vue versions".
 * Stored in roadmap_vote as item_id "vue:<slug>" (no new table). The roadmap's own counts only read its
 * listed ids, so these rows never show up there. Same voter rules and cookie as /api/roadmap:
 * user id when signed in, else an HMAC of an httpOnly cookie id (cookie path /api/roadmap covers this route).
 * GET ?slug=x → { count, voted }   GET (no slug) → { total, top: [{ slug, n }] }   POST { slug, vote }
 */

const COOKIE = "ingot_voter";
const LIMIT_PER_HOUR = 40;
const YEAR_S = 365 * 86_400;
const PREFIX = "vue:";

async function hmacHex(key: string, text: string) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(text));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 40);
}

const readCookie = (req: Request) => req.headers.get("cookie")?.match(new RegExp("(?:^|;\\s*)" + COOKIE + "=([a-f0-9]{32})(?:;|$)"))?.[1] ?? null;

async function voterKey(req: Request, secret: string, create: boolean) {
  const uid = await getSessionUser().then((u) => u?.id ?? null, () => null);
  if (uid) return { voter: "u:" + uid, setCookie: null as string | null };
  let id = readCookie(req);
  let setCookie: string | null = null;
  if (!id) {
    if (!create) return { voter: null, setCookie };
    id = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");
    const secure = new URL(req.url).protocol === "https:" ? "; Secure" : "";
    setCookie = `${COOKIE}=${id}; Path=/api/roadmap; Max-Age=${YEAR_S}; HttpOnly; SameSite=Lax${secure}`;
  }
  // same HMAC label as /api/roadmap, so one browser is one voter everywhere
  return { voter: "a:" + (await hmacHex(secret + "|roadmap-voter", id)), setCookie };
}

const json = (data: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...extra } });

const known = (slug: string) => !!(getItem(slug) || getFigmaItem(slug));

export async function GET(req: Request) {
  const env = await getEnv();
  const slug = new URL(req.url).searchParams.get("slug");
  if (!slug) {
    const { results } = await env.DB.prepare("SELECT substr(item_id, 5) AS slug, COUNT(*) AS n FROM roadmap_vote WHERE item_id LIKE 'vue:%' GROUP BY item_id ORDER BY n DESC LIMIT 50").all<{ slug: string; n: number }>();
    const t = await env.DB.prepare("SELECT COUNT(*) AS n FROM roadmap_vote WHERE item_id LIKE 'vue:%'").first<{ n: number }>();
    return json({ total: t?.n ?? 0, top: results });
  }
  if (!known(slug)) return json({ error: "not_found" }, 404);
  const { voter } = await voterKey(req, env.BETTER_AUTH_SECRET ?? "ingot", false);
  const [n, mine] = await Promise.all([
    env.DB.prepare("SELECT COUNT(*) AS n FROM roadmap_vote WHERE item_id = ?").bind(PREFIX + slug).first<{ n: number }>(),
    voter ? env.DB.prepare("SELECT 1 AS ok FROM roadmap_vote WHERE item_id = ? AND voter = ?").bind(PREFIX + slug, voter).first<{ ok: number }>() : Promise.resolve(null),
  ]);
  return json({ count: n?.n ?? 0, voted: !!mine, hasVue: hasVue(slug) });
}

export async function POST(req: Request) {
  // Same-origin only: a vote must come from our own page, not a form on another site.
  const origin = req.headers.get("origin");
  if (origin) {
    let same = false;
    try {
      same = new URL(origin).host === new URL(req.url).host;
    } catch {}
    if (!same) return json({ error: "bad_origin" }, 403);
  }
  let body: { slug?: unknown; vote?: unknown } = {};
  try {
    body = await req.json();
  } catch {}
  const slug = typeof body.slug === "string" ? body.slug : "";
  if (!known(slug) || hasVue(slug) || typeof body.vote !== "boolean") return json({ error: "bad_request" }, 400);

  const env = await getEnv();
  const secret = env.BETTER_AUTH_SECRET ?? "ingot";
  const db = env.DB;
  const ip = req.headers.get("cf-connecting-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const win = Math.floor(Date.now() / 3_600_000);
  const ipKey = await hmacHex(secret + "|roadmap-ip", ip);
  const hit = await db
    .prepare("INSERT INTO roadmap_rate (key, win, hits) VALUES (?, ?, 1) ON CONFLICT(key, win) DO UPDATE SET hits = hits + 1 RETURNING hits")
    .bind(ipKey, win)
    .first<{ hits: number }>();
  if ((hit?.hits ?? 0) > LIMIT_PER_HOUR) return json({ error: "rate_limited" }, 429, { "retry-after": "3600" });

  const { voter, setCookie } = await voterKey(req, secret, true);
  if (!voter) return json({ error: "no_voter" }, 400);
  if (body.vote) await db.prepare("INSERT OR IGNORE INTO roadmap_vote (item_id, voter, created_at) VALUES (?, ?, ?)").bind(PREFIX + slug, voter, Date.now()).run();
  else await db.prepare("DELETE FROM roadmap_vote WHERE item_id = ? AND voter = ?").bind(PREFIX + slug, voter).run();
  const n = await db.prepare("SELECT COUNT(*) AS n FROM roadmap_vote WHERE item_id = ?").bind(PREFIX + slug).first<{ n: number }>();
  return json({ slug, voted: body.vote, count: n?.n ?? 0 }, 200, setCookie ? { "set-cookie": setCookie } : {});
}
