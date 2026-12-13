import { headers } from "next/headers";
import { getEnv } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { SENDERS, sendMail } from "@/lib/mail";
import { takeLimit } from "@/app/api/feedback/store";
import { AFFILIATE_TERMS } from "@/lib/affiliate";
import { AUDIENCES, PLATFORMS, WHO } from "@/lib/affiliate-apply";

/**
 * POST /api/affiliates/apply: an application to the invite-only affiliate program (/affiliates).
 * Emails the owner (reply goes straight to the applicant), sends the applicant a short confirmation and keeps a
 * copy in KV ("aff:app:<id>", one year). The owner then invites the person from the Creem Affiliate Hub.
 */
const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]+$/;
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");
const cleanLong = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\r\n/g, "\n").trim().slice(0, max) : "");
const url = (v: unknown) => {
  const s = clean(v, 300);
  if (!s) return "";
  const withScheme = /^https?:\/\//i.test(s) ? s : "https://" + s;
  try {
    const u = new URL(withScheme);
    return u.hostname.includes(".") ? u.toString() : "";
  } catch {
    return "";
  }
};

export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  // Honeypot: the hidden "website" field is only ever filled in by bots.
  if (clean(b.website, 200)) return Response.json({ error: "rejected", message: "Could not send this application." }, { status: 400 });

  const name = clean(b.name, 100);
  const email = clean(b.email, 200).toLowerCase();
  const platform = clean(b.platform, 60);
  const profile = url(b.profile);
  const more = cleanLong(b.more, 600);
  const audience = clean(b.audience, 40);
  const who = clean(b.who, 40);
  const plan = cleanLong(b.plan, 2000);
  const country = clean(b.country, 60);
  const agree = b.agree === true;

  const bad = (field: string, message: string) => Response.json({ error: "invalid", field, message }, { status: 400 });
  if (name.length < 2) return bad("name", "Enter your name.");
  if (!EMAIL_RE.test(email)) return bad("email", "Enter a valid email. Your Creem invitation goes to this address.");
  if (!PLATFORMS.includes(platform as (typeof PLATFORMS)[number])) return bad("platform", "Pick where you will share Ingot UI.");
  if (!profile) return bad("profile", "Add a link to your main profile or site.");
  if (!AUDIENCES.includes(audience as (typeof AUDIENCES)[number])) return bad("audience", "Pick your audience size.");
  if (!WHO.includes(who as (typeof WHO)[number])) return bad("who", "Pick who your audience is.");
  if (plan.length < 30) return bad("plan", "Tell us in a few sentences how you plan to share Ingot UI (30 characters or more).");
  if (!agree) return bad("agree", "Please accept the program rules.");

  const ip = (await headers()).get("cf-connecting-ip") ?? "local";
  if (!(await takeLimit("aff-apply", ip, 5))) return Response.json({ error: "rate_limited", message: "Too many applications from this network. Try again in an hour." }, { status: 429 });

  const user = await getSessionUser().catch(() => null);
  const id = "app_" + crypto.randomUUID().slice(0, 8);
  const at = new Date().toISOString();
  const record = { id, at, name, email, platform, profile, more, audience, who, plan, country, account: user ? { id: user.id, email: user.email, plan: user.plan } : null };
  try {
    const env = await getEnv();
    await env.KV.put("aff:app:" + at + ":" + id, JSON.stringify(record), { expirationTtl: 365 * 86400 });
  } catch {}

  const lines = [
    "New affiliate application (" + id + ")",
    "",
    "Name: " + name,
    "Email: " + email,
    "Country: " + (country || "not given"),
    "Ingot UI account: " + (user ? user.email + " (" + user.plan + ")" : "none, or not signed in"),
    "",
    "Main platform: " + platform,
    "Main profile: " + profile,
    ...(more ? ["Other links:", more] : []),
    "Audience size: " + audience,
    "Audience: " + who,
    "",
    "How they will share Ingot UI:",
    plan,
    "",
    "To accept: Creem → Growth → Affiliate Hub → Invite Partner, with the email above.",
    "Reply to this email to write to the applicant.",
  ];
  const toOwner = await sendMail({
    to: SENDERS.sales.email,
    subject: "Affiliate application: " + name + " (" + platform + ", " + audience + ")",
    text: lines.join("\n"),
    replyTo: email,
  });
  if (!toOwner.sent) console.error("affiliate application mail", toOwner.reason);

  await sendMail({
    to: email,
    from: SENDERS.sales,
    replyTo: SENDERS.sales.email,
    subject: "We got your Ingot UI affiliate application",
    text: [
      "Hi " + name.split(" ")[0] + ",",
      "",
      "Thanks for applying to the Ingot UI affiliate program. I read every application myself and reply within two working days.",
      "",
      "If it is a fit, you get an invitation from Creem, our payment partner, at this address. Accept it at " + AFFILIATE_TERMS.portal + " and your link, clicks, sales and payouts are all there. You earn " + AFFILIATE_TERMS.commission + " of every sale you send.",
      "",
      "Questions? Just reply to this email.",
      "",
      "Jubayer",
      "Ingot UI",
    ].join("\n"),
  }).catch(() => null);

  return Response.json({ ok: true, id });
}
