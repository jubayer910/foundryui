import "server-only";
import { getEnv } from "./db";

/**
 * Guards in front of better-auth's sign-in, sign-up and password-reset endpoints
 * (app/api/auth/[...all]/route.ts):
 *   - rate limits per IP address and per email, counted in D1 (auth_rate, migration 0023) so they hold across
 *     every Worker instance. Keys are SHA-256 hashed: the table never holds an IP or an email.
 *   - Cloudflare Turnstile on sign-up, only when both TURNSTILE_SITE_KEY and TURNSTILE_SECRET are set.
 * Both fail open: if D1 or Turnstile itself is unreachable (or the table is not migrated yet), the request goes
 * through, so a guard can never lock everyone out.
 */

type Rule = { scope: "ip" | "email"; max: number; minutes: number };
const RULES: Record<string, Rule[]> = {
  "sign-in": [
    { scope: "ip", max: 20, minutes: 10 },
    { scope: "email", max: 8, minutes: 10 },
  ],
  "sign-up": [{ scope: "ip", max: 6, minutes: 60 }],
  reset: [
    { scope: "ip", max: 6, minutes: 60 },
    { scope: "email", max: 3, minutes: 60 },
  ],
  // Email sign-in codes: sending costs an email, so it is tighter than checking a code.
  "code-send": [
    { scope: "ip", max: 20, minutes: 60 },
    { scope: "email", max: 5, minutes: 60 },
  ],
  "code-check": [
    { scope: "ip", max: 30, minutes: 10 },
    { scope: "email", max: 12, minutes: 10 },
  ],
  // MCP OAuth (lib/oauth.ts): agents register themselves and swap codes for tokens without a session.
  "oauth-register": [{ scope: "ip", max: 30, minutes: 60 }],
  "oauth-token": [{ scope: "ip", max: 120, minutes: 10 }],
};
export type GuardAction = keyof typeof RULES;

export function actionOf(pathname: string): GuardAction | null {
  if (/\/sign-in\/email$/.test(pathname)) return "sign-in";
  if (/\/sign-up\/email$/.test(pathname)) return "sign-up";
  if (/\/(request-password-reset|forget-password)$/.test(pathname)) return "reset";
  if (/\/email-otp\/send-verification-otp$/.test(pathname)) return "code-send";
  if (/\/sign-in\/email-otp$/.test(pathname)) return "code-check";
  return null;
}

export const ipOf = (req: Request) => req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "";

async function sha(s: string) {
  const d = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
  return Array.from(d.subarray(0, 16), (b) => b.toString(16).padStart(2, "0")).join("");
}

const deny = (code: string, message: string, status: number, retryAfter?: number) =>
  Response.json({ code, message }, { status, headers: retryAfter ? { "retry-after": String(retryAfter) } : undefined });

/** Counts this attempt; a 429 response when any rule for the action is over its limit, else null. */
export async function rateLimit(action: GuardAction, ip: string, email: string): Promise<Response | null> {
  try {
    const env = await getEnv();
    const now = Math.floor(Date.now() / 1000);
    const checks = RULES[action].map(async (r) => {
      const who = r.scope === "ip" ? ip : email;
      if (!who) return null;
      const key = await sha(`${action}|${r.scope}|${who}|${env.BETTER_AUTH_SECRET ?? ""}`);
      const row = await env.DB.prepare(
        `insert into auth_rate (key, n, resetAt) values (?1, 1, ?2)
         on conflict(key) do update set
           n = case when auth_rate.resetAt <= ?3 then 1 else auth_rate.n + 1 end,
           resetAt = case when auth_rate.resetAt <= ?3 then ?2 else auth_rate.resetAt end
         returning n, resetAt`,
      )
        .bind(key, now + r.minutes * 60, now)
        .first<{ n: number; resetAt: number }>();
      return row && row.n > r.max ? row.resetAt - now : null;
    });
    const waits = (await Promise.all(checks)).filter((w): w is number => w !== null);
    if (Math.random() < 0.02) await env.DB.prepare("delete from auth_rate where resetAt < ?").bind(now - 86400).run();
    if (!waits.length) return null;
    const wait = Math.max(...waits, 1);
    const mins = Math.ceil(wait / 60);
    return deny("TOO_MANY_REQUESTS", `Too many tries. Wait ${mins} minute${mins === 1 ? "" : "s"} and try again.`, 429, wait);
  } catch {
    return null; // fail open
  }
}

/** The Turnstile site key for the sign-up form, or undefined when Turnstile is off. */
export async function turnstileSiteKey(): Promise<string | undefined> {
  try {
    const env = await getEnv();
    return env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET ? env.TURNSTILE_SITE_KEY : undefined;
  } catch {
    return undefined;
  }
}

/** Checks the sign-up's Turnstile token; a 403 response when it is missing or rejected, else null. */
export async function checkTurnstile(req: Request, ip: string): Promise<Response | null> {
  const env = await getEnv().catch(() => null);
  if (!env?.TURNSTILE_SITE_KEY || !env.TURNSTILE_SECRET) return null;
  const token = req.headers.get("x-turnstile-token") ?? "";
  const no = () => deny("CAPTCHA_FAILED", "We couldn't confirm you're a person. Reload the page and try again.", 403);
  if (!token || token.length > 2048) return no();
  try {
    const body = new FormData();
    body.set("secret", env.TURNSTILE_SECRET);
    body.set("response", token);
    if (ip) body.set("remoteip", ip);
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
    if (!r.ok) return null; // Turnstile unreachable: fail open
    const j = (await r.json()) as { success?: boolean };
    return j.success ? null : no();
  } catch {
    return null;
  }
}
