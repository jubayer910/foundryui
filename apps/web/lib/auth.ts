import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { emailOTP } from "better-auth/plugins";
import { headers } from "next/headers";
import { eq } from "drizzle-orm";
import { getDb, getEnv, schema } from "./db";
import { getEffectivePlan } from "./plans";

/** Contra and Creem sales paid with this email (lib/claim.ts matchPaidSales). Never throws. */
async function contraMatch(email: string) {
  try {
    const { matchPaidSales } = await import("./claim");
    await matchPaidSales(email);
  } catch {}
}

/** Sign-in codes: 6 digits, 10 minutes, 5 tries, stored hashed. */
export const CODE_MINUTES = 10;

/** Google / GitHub sign-in turn on only when both the id and the secret are set (Cloudflare secrets). */
export function socialConfig(env: Record<string, unknown>) {
  const str = (k: string) => (typeof env[k] === "string" && env[k] ? (env[k] as string) : undefined);
  const out: Record<string, { clientId: string; clientSecret: string }> = {};
  const g = [str("GOOGLE_CLIENT_ID"), str("GOOGLE_CLIENT_SECRET")];
  const h = [str("GITHUB_CLIENT_ID"), str("GITHUB_CLIENT_SECRET")];
  if (g[0] && g[1]) out.google = { clientId: g[0], clientSecret: g[1] };
  if (h[0] && h[1]) out.github = { clientId: h[0], clientSecret: h[1] };
  return out;
}

export async function getAuth() {
  const env = await getEnv();
  const db = await getDb();
  const social = socialConfig(env as unknown as Record<string, unknown>);
  return betterAuth({
    secret: env.BETTER_AUTH_SECRET,
    baseURL: env.BETTER_AUTH_URL,
    database: drizzleAdapter(db, {
      provider: "sqlite",
      schema: { user: schema.user, session: schema.session, account: schema.account, verification: schema.verification },
    }),
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
      // Forgot password (/forgot-password → email → /reset-password). One-hour link; a reset signs out every other device.
      resetPasswordTokenExpiresIn: 3600,
      revokeSessionsOnPasswordReset: true,
      sendResetPassword: async ({ user, url }) => {
        const { sendResetPasswordEmail } = await import("./emails/reset-password");
        await sendResetPasswordEmail(user, url);
      },
    },
    user: { additionalFields: { plan: { type: "string", defaultValue: "free", input: false }, role: { type: "string", defaultValue: "user", input: false } } },
    // One account per email whichever way people come in: a code, Google or GitHub all land on the same user.
    socialProviders: social,
    account: { accountLinking: { enabled: true, trustedProviders: ["google", "github", "email-otp"] } },
    plugins: [
      // Email code: the main way in. The same code creates the account (first time) or logs in (after that).
      emailOTP({
        otpLength: 6,
        expiresIn: CODE_MINUTES * 60,
        allowedAttempts: 5,
        storeOTP: "hashed",
        sendVerificationOTP: async ({ email, otp }) => {
          // next dev has no mail binding: print the code so the flow can be tested locally (never in production)
          if (process.env.NODE_ENV !== "production") console.log(`[sign-in code] ${email}: ${otp}`);
          const { sendSignInCode } = await import("./emails/sign-in-code");
          const r = await sendSignInCode(email, otp, CODE_MINUTES);
          if (!r.sent && process.env.NODE_ENV === "production") throw new Error("could not send the code: " + (r.reason ?? ""));
        },
      }),
      nextCookies(),
    ],
    // Contra and Creem sales paid with this email switch the plan on as soon as the buyer signs up or signs in
    // with a proven email (lib/claim.ts matchPaidSales: local D1 only, never throws, never blocks the sign-up).
    databaseHooks: {
      // new account: match a Contra sale, then the welcome email (never blocks or fails the sign-up)
      user: {
        create: {
          // A code or GitHub sign-up may come without a name: use the part of the email before the @.
          before: async (u) => ({ data: { ...u, name: (u.name || "").trim() || String(u.email).split("@")[0].slice(0, 60) } }),
          after: async (u) => {
            await creditRef(u.id);
            try { const { saveTouch } = await import("./analytics/attribution"); await saveTouch(u.id, "signup"); } catch {}
            try { const { saveUserCountry } = await import("./geo"); await saveUserCountry(u.id); } catch {}
            await contraMatch(u.email);
            try { const { sendWelcome } = await import("./emails/welcome"); await sendWelcome(u); } catch {}
          },
        },
      },
      session: {
        create: {
          after: async (s) => {
            // older accounts get their country at the next sign-in (lib/geo.ts, never overwrites)
            try { const { saveUserCountry } = await import("./geo"); await saveUserCountry(s.userId, true); } catch {}
            const [u] = await db.select({ email: schema.user.email }).from(schema.user).where(eq(schema.user.id, s.userId)).limit(1);
            if (u) await contraMatch(u.email);
          },
        },
      },
    },
  });
}

/** Credit the new account to the referral link in the ingot_ref cookie, if any (lib/ref.ts). Never throws. */
async function creditRef(userId: string) {
  try {
    const { cookies } = await import("next/headers");
    const { REF_COOKIE, cleanRef } = await import("./ref");
    const ref = cleanRef((await cookies()).get(REF_COOKIE)?.value);
    if (!ref) return;
    const db = await getDb();
    await db.update(schema.user).set({ ref }).where(eq(schema.user.id, userId));
  } catch {}
}

export type SessionUser = { id: string; name: string; email: string; plan: string; role: string; image?: string | null; createdAt?: Date };

export async function getSessionUser(): Promise<SessionUser | null> {
  const auth = await getAuth();
  const s = await auth.api.getSession({ headers: await headers() });
  if (!s) return null;
  const u = s.user as typeof s.user & { plan?: string; role?: string };
  // Team members inherit "team" from their owner's live Team plan (one D1 lookup, free users only).
  const plan = await getEffectivePlan({ id: u.id, plan: u.plan ?? "free" });
  return { id: u.id, name: u.name, email: u.email, plan, role: u.role ?? "user", image: u.image ?? null, createdAt: u.createdAt };
}

/** Which one-click providers the sign-in and sign-up pages should show (keys set). */
export async function authProviders(): Promise<("google" | "github")[]> {
  try {
    const env = await getEnv();
    return Object.keys(socialConfig(env as unknown as Record<string, unknown>)) as ("google" | "github")[];
  } catch {
    return [];
  }
}
