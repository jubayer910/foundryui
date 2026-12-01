import { getAuth } from "@/lib/auth";
import { actionOf, checkTurnstile, ipOf, rateLimit } from "@/lib/auth-guard";
import { isServerFailure, recordSignupFailure } from "@/lib/signup-failures";

async function handle(req: Request) {
  const auth = await getAuth();
  const action = req.method === "POST" ? actionOf(new URL(req.url).pathname) : null;
  if (!action) return auth.handler(req);

  // Sign-in, sign-up and password reset: rate limits, and Turnstile on sign-up (lib/auth-guard.ts).
  // The password is never read here.
  const body = (await req
    .clone()
    .json()
    .catch(() => null)) as { email?: unknown; name?: unknown } | null;
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase().slice(0, 254) : "";
  const ip = ipOf(req);
  const limited = await rateLimit(action, ip, email);
  if (limited) return limited;
  // Turnstile on sign-up and on "email me a code" (a code for a new email creates the account).
  if (action === "sign-up" || action === "code-send") {
    const bot = await checkTurnstile(req, ip);
    if (bot) return bot;
  }
  if (action !== "sign-up") return auth.handler(req);

  // Sign-up: keep the email and name typed when the server fails it (lib/signup-failures.ts).
  let res: Response;
  try {
    res = await auth.handler(req);
  } catch (e) {
    await recordSignupFailure({ email: body?.email, name: body?.name, code: "EXCEPTION", message: String(e), status: 500 });
    throw e;
  }
  if (res.status >= 400) {
    const err = (await res
      .clone()
      .json()
      .catch(() => null)) as { code?: unknown; message?: unknown } | null;
    const code = typeof err?.code === "string" ? err.code : `HTTP_${res.status}`;
    if (isServerFailure(res.status, code)) await recordSignupFailure({ email: body?.email, name: body?.name, code, message: typeof err?.message === "string" ? err.message : "", status: res.status });
  }
  return res;
}
export { handle as GET, handle as POST };
