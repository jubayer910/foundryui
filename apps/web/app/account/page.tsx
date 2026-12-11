import type { Metadata } from "next";
import { BuyerWallOptIn } from "@/components/site/buyer-wall-optin";
import Link from "next/link";
import { NOINDEX } from "@/lib/seo";
import { redirect } from "next/navigation";
import { desc, eq, sql } from "drizzle-orm";
import { getSessionUser } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";
import { planLabel, usd } from "@/lib/plans";
import { ApiKeys } from "@/components/site/api-keys";
import { ConnectedAgents } from "@/components/site/connected-agents";
import { listGrants } from "@/lib/oauth";
import { TeamSeats } from "@/components/site/team-seats";
import { SignOut } from "@/components/site/sign-out";
import { Billing, WelcomeBanner, type BillingSub, type Receipt } from "@/components/site/billing";
import { OnboardingChecklist } from "@/components/site/onboarding-checklist";
import { contraRequestsOpen, latestClick, latestForUser, productName } from "@/lib/activation";
import { AIcon } from "@/components/admin/admin-icons";
import { Avatar, ProfileForm } from "@/components/site/account/profile-form";
import { AffiliatePanel } from "@/components/site/account/affiliate-panel";
import { ReviewForm } from "@/components/site/account/review-form";
import { AFFILIATE_TERMS, affiliateState } from "@/lib/affiliate";
import { feedback } from "@/app/api/feedback/store";

/** Account sections, one per tab (?tab=). Overview keeps onboarding and usage up front. */
const TABS = [
  ["overview", "Overview"],
  ["profile", "Profile"],
  ["billing", "Plan and billing"],
  ["keys", "Agents and keys"],
  ["team", "Team"],
  ["affiliate", "Affiliate"],
  ["feedback", "Feedback"],
] as const;
type Tab = (typeof TABS)[number][0];

export const metadata: Metadata = { title: "Account", robots: NOINDEX };

const VARIANT_LABEL: Record<string, string> = { monthly: "Pro monthly", yearly: "Pro yearly", lifetimeDeal: "Lifetime (deal price)", lifetimeAfter: "Lifetime", lifetime: "Lifetime", manual: "Manual", proMonthly: "Pro monthly", proYearly: "Pro yearly", teamMonthly: "Team monthly", teamYearly: "Team yearly" };

function receiptUrl(raw: string | null) {
  try {
    const u = raw ? (JSON.parse(raw) as { attributes?: { urls?: { receipt?: string } } }).attributes?.urls?.receipt : undefined;
    return typeof u === "string" && u.startsWith("https://") ? u : null;
  } catch {
    return null;
  }
}

export default async function AccountPage({ searchParams }: PageProps<"/account">) {
  const user = await getSessionUser();
  const sp = await searchParams;
  // Keep an invite token through sign-in so invitees land back on their invite.
  if (!user) redirect("/sign-in?next=" + encodeURIComponent("/account" + (typeof sp.invite === "string" ? "?invite=" + sp.invite : "")));
  const tab: Tab = typeof sp.invite === "string" ? "team" : (TABS.find(([id]) => id === sp.tab)?.[0] ?? "overview");
  const db = await getDb();
  const [keys, usage, subs, purchases, activation, click, myReview, aff, agents] = await Promise.all([
    db
      .select({ id: schema.apiKey.id, name: schema.apiKey.name, prefix: schema.apiKey.prefix, createdAt: schema.apiKey.createdAt, lastUsedAt: schema.apiKey.lastUsedAt })
      .from(schema.apiKey)
      .where(eq(schema.apiKey.userId, user.id))
      .orderBy(desc(schema.apiKey.createdAt)),
    db
      .select({ action: schema.usageEvent.action, client: schema.usageEvent.client, n: sql<number>`count(*)` })
      .from(schema.usageEvent)
      .where(eq(schema.usageEvent.userId, user.id))
      .groupBy(schema.usageEvent.action, schema.usageEvent.client),
    db.select().from(schema.subscription).where(eq(schema.subscription.userId, user.id)).orderBy(desc(schema.subscription.updatedAt)),
    db.select().from(schema.purchase).where(eq(schema.purchase.userId, user.id)).orderBy(desc(schema.purchase.createdAt)),
    latestForUser(user.id).catch(() => null),
    latestClick(user).catch(() => null),
    tab === "feedback" ? db.select().from(feedback).where(eq(feedback.userId, user.id)).get().catch(() => undefined) : Promise.resolve(undefined),
    tab === "affiliate" ? affiliateState(user) : Promise.resolve(null),
    tab === "keys" ? listGrants(user.id) : Promise.resolve([]),
  ]);
  const total = usage.reduce((s, u) => s + Number(u.n), 0);
  const mcp = usage.filter((u) => u.client === "mcp").reduce((s, u) => s + Number(u.n), 0);

  // The live subscription first (active / trial / past due / cancelled-but-running), else the latest one.
  const live = subs.find((s) => ["active", "on_trial", "past_due"].includes(s.status)) ?? subs.find((s) => s.status === "cancelled" && (!s.endsAt || s.endsAt > new Date())) ?? subs[0];
  const sub: BillingSub | null = live
    ? { interval: live.interval, status: live.status, renewsAt: live.renewsAt?.toISOString() ?? null, endsAt: live.endsAt?.toISOString() ?? null, portalUrl: live.portalUrl, portal: live.provider === "creem" }
    : null;
  const receipts: Receipt[] = purchases
    .filter((p) => p.provider === "lemonsqueezy" || p.provider === "contra" || p.provider === "creem")
    .map((p) => ({
      id: p.id,
      date: p.createdAt.toISOString(),
      label: VARIANT_LABEL[p.variant ?? ""] ?? planLabel(p.plan),
      amount: usd(p.amountCents / 100) + (p.currency && p.currency !== "USD" ? " " + p.currency : ""),
      status: p.status,
      url: receiptUrl(p.raw),
    }));

  const since = user.createdAt ? user.createdAt.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : null;
  return (
    <div className="max-w-4xl">
      {/* who you are, at a glance */}
      <header className="flex flex-wrap items-center gap-3">
        <Avatar name={user.name} image={user.image} size={48} />
        <div className="min-w-0 flex-1">
          <h1 className="flex flex-wrap items-center gap-2 text-[20px] font-medium tracking-[-0.02em]">
            {user.name || "Your account"}
            <span className="rounded-full bg-tile px-2 py-px text-[11px] font-medium text-mute">{planLabel(user.plan)}</span>
          </h1>
          <p className="truncate text-[13px] text-mute">{user.email}</p>
        </div>
        <SignOut />
      </header>
      <nav aria-label="Account sections" className="-mx-1 mt-5 flex gap-1 overflow-x-auto border-b border-hair px-1 [scrollbar-width:none]">
        {TABS.map(([id, label]) => (
          <Link
            key={id}
            href={id === "overview" ? "/account" : "/account?tab=" + id}
            aria-current={tab === id ? "page" : undefined}
            className={"-mb-px shrink-0 border-b-2 px-2.5 pb-2.5 pt-1 text-[13px] transition-colors " + (tab === id ? "border-ink text-ink" : "border-transparent text-mute hover:text-ink")}
          >
            {label}
          </Link>
        ))}
      </nav>

      {tab === "overview" && (
        <>
          {(sp.welcome === "1" || sp.gift === "1") && <WelcomeBanner plan={user.plan} gift={sp.gift === "1"} />}
          {sp.already === "1" && (
            <div role="status" className="mt-5 rounded-[8px] bg-tile p-4 text-[13px]">
              <span className="font-medium">You already have {planLabel(user.plan)}.</span> <span className="text-mute">Nothing new to buy; everything it covers is unlocked.</span>
            </div>
          )}
          {activation?.status === "pending" ? (
            <Link href="/activate" className="mt-5 flex items-center gap-3 rounded-[8px] bg-tile p-4 text-[13px] hover:bg-chip">
              <AIcon name="clock-hour-4" size={18} className="shrink-0" />
              <span className="min-w-0 flex-1">
                <span className="block font-medium">We&apos;re confirming your {productName(activation.variantKey)} payment</span>
                <span className="block text-mute">We usually confirm it within an hour. See the status</span>
              </span>
              <AIcon name="chevron-right" size={16} className="shrink-0 text-faint" />
            </Link>
          ) : (
            user.plan === "free" &&
            !activation &&
            (await contraRequestsOpen()) && (
              <p className="mt-5 text-[12px] text-mute">
                Paid on Contra earlier?{" "}
                <Link href={click ? `/activate?plan=${click.option}` : "/activate"} className="underline underline-offset-2 hover:text-ink">
                  Switch that plan on
                </Link>
              </p>
            )
          )}
          <OnboardingChecklist user={user} />
          {/* the thank-you banner carries its own copy of this right after checkout */}
          {sp.welcome !== "1" && <BuyerWallOptIn />}
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              ["Plan", planLabel(user.plan)],
              ["Copies & downloads", String(total - mcp)],
              ["MCP calls", String(mcp)],
            ].map(([k, v]) => (
              <div key={k} className="card p-4">
                <p className="text-[13px] text-mute">{k}</p>
                <p className="mt-1 text-[22px] font-medium tracking-[-0.02em] tabular-nums">{v}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === "profile" && (
        <section className="mt-6" aria-label="Profile">
          <ProfileForm name={user.name} image={user.image ?? null} email={user.email} since={since} />
        </section>
      )}

      {tab === "billing" && (
        <>
          {(sp.billing === "error" || sp.billing === "unavailable") && (
            <div role="alert" className="mt-5 rounded-[8px] bg-tile p-4 text-[13px]">
              <span className="font-medium">We could not open billing right now.</span> <span className="text-mute">Try again in a minute, or use the link in your Creem receipt email.</span>
            </div>
          )}
          <Billing plan={user.plan} sub={sub} receipts={receipts} />
        </>
      )}

      {tab === "team" && <TeamSeats invite={typeof sp.invite === "string" ? sp.invite : null} />}

      {tab === "keys" && (
        <section className="mt-6" aria-label="Connected agents">
          <h2 className="text-[13px] font-medium">Connected agents</h2>
          <p className="mt-1 text-[13px] text-mute">Agents you approved in the browser. No key to copy: they share your plan and daily limit. Revoke one to sign it out at once.</p>
          <ConnectedAgents initial={agents} />
        </section>
      )}

      {tab === "keys" && (
        <section className="mt-6">
          <h2 className="text-[13px] font-medium">API keys</h2>
          <p className="mt-1 text-[13px] text-mute">For the CLI, or agents that can’t sign in with the browser. Keys are shown once and stored hashed.</p>
          <ApiKeys initial={keys.map((k) => ({ ...k, createdAt: k.createdAt.toISOString(), lastUsedAt: k.lastUsedAt?.toISOString() ?? null }))} />
        </section>
      )}

      {tab === "affiliate" && aff && (
        <section className="mt-6" aria-label="Affiliate">
          {/* localhost preview of the first-visit state: /account?tab=affiliate&aff=none (sample mode only) */}
          <AffiliatePanel state={aff.stage === "joined" && aff.sample && sp.aff === "none" ? { stage: "none" } : aff} terms={AFFILIATE_TERMS} />
        </section>
      )}

      {tab === "feedback" && (
        <section className="mt-6" aria-label="Feedback">
          <ReviewForm
            defaultName={user.name}
            prev={myReview ? { nps: myReview.nps, quote: myReview.quote, name: myReview.name, company: myReview.company, consent: myReview.consent, approved: myReview.approved, at: myReview.createdAt.toISOString() } : null}
          />
        </section>
      )}
    </div>
  );
}
