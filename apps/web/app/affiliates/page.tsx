import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { getSessionUser } from "@/lib/auth";
import { AFFILIATE_TERMS } from "@/lib/affiliate";
import { ed, sec } from "@/lib/content/edit";
import { PageHead } from "@/components/site/page-head";
import { AIcon, type AdminIconName } from "@/components/admin/admin-icons";
import { ApplyForm } from "./apply-form";

export const metadata: Metadata = pageMeta({
  title: "Affiliate program: earn " + AFFILIATE_TERMS.commission + " of every sale",
  description: "Share Ingot UI with designers and developers and earn " + AFFILIATE_TERMS.commission + " of every sale you send. Invite only, tracked and paid out by Creem.",
  path: "/affiliates",
});
export const dynamic = "force-dynamic";

const c = AFFILIATE_TERMS.commission;

const FACTS: [AdminIconName, string, string][] = [
  ["coin", c, "of every sale you send"],
  ["click", "One link", "lands on ingotui.com and tracks the visit"],
  ["report-money", "Paid by Creem", "on the 1st and 15th, by bank or USDC"],
];

const STEPS: [AdminIconName, string, string][] = [
  ["file-pencil", "Apply", "Tell us where you share and who listens. It takes two minutes."],
  ["mail", "Get your invitation", "We reply within two working days. Accepted? Creem emails you an invitation."],
  ["link", "Share your link", "Post it, put it in a video or a newsletter, add it to your bio."],
  ["coin", "Earn " + c, "Every sale through your link shows in your Creem dashboard and is paid out to you."],
];

const FIT: [AdminIconName, string, string][] = [
  ["speakerphone", "Creators", "You post about UI, Figma, React or building products on X, YouTube, LinkedIn or a newsletter."],
  ["users-group", "Communities", "You run a Discord, Slack, subreddit or course where people build dashboards and SaaS."],
  ["layout-dashboard", "Agencies and freelancers", "You build dashboards for clients and want to recommend the kit you use."],
];

const FAQ: [string, string][] = [
  ["Which link do I share?", "Your Creem affiliate link (it starts with creem.io/affiliate). It opens ingotui.com, so people see the product first, and the visit is credited to you. You never share a checkout link."],
  ["How long does a visit count?", "Creem remembers the visit, so a sale still counts when someone comes back later and buys from the same browser."],
  ["When and how do I get paid?", "Creem pays out on the 1st and 15th of each month once your balance reaches $50, by bank transfer or USDC. Each sale clears after a short hold for refunds. Creem asks for a one-time ID check before your first payout."],
  ["Where do I see my numbers?", "In your Creem affiliate dashboard: clicks, sales, earnings and payouts, live. If you have an Ingot UI account, Account → Affiliate shows the same link and totals."],
  ["Do I need to buy Ingot UI?", "No. It helps to know the product, so we are happy to give accepted affiliates access to show it in their content."],
  ["Why is it invite only?", "We keep the program small so we can support every partner properly and keep the brand honest."],
];

const RULES = [
  "Say it is an affiliate link where your platform asks for it (for example #ad or “affiliate link”).",
  "No paid search ads on “Ingot UI” or close spellings of it.",
  "No coupon or deal sites, no spam, and no buying through your own link.",
  "No claims we do not make: describe Ingot UI as it is.",
];

export default async function Affiliates() {
  const user = await getSessionUser().catch(() => null);
  return (
    <div className="max-w-[1100px]">
      <PageHead edit="affiliates" title="Affiliate program" sub="Invite only. Tracked and paid by Creem." />

      <section className="card mt-5 overflow-hidden p-6 sm:p-8" {...sec("affiliates.hero", "Hero")}>
        <p className="text-[13px] font-medium text-mute" {...ed("affiliates.hero.kicker")}>For creators, communities and agencies</p>
        <h2 className="mt-2 max-w-[640px] text-balance text-[30px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[40px]" {...ed("affiliates.hero.title")}>
          Earn {c} of every sale you send to Ingot UI
        </h2>
        <p className="mt-3 max-w-[560px] text-pretty text-[15px] leading-[1.55] text-ink-2" {...ed("affiliates.hero.sub")}>
          Designers and developers use Ingot UI to build dashboards from real React components and matching Figma layers. Share it with the people who follow you, and earn {c} of every sale they make.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a href="#apply" className="btn-ink !h-10 !px-5">Apply now</a>
          <a href="#how" className="btn-line !h-10 !px-5">How it works</a>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {FACTS.map(([icon, big, small]) => (
            <div key={big} className="rounded-[10px] bg-tile p-4">
              <span className="flex size-8 items-center justify-center rounded-full bg-white text-ink">
                <AIcon name={icon} size={16} />
              </span>
              <p className="mt-3 text-[22px] font-medium tracking-[-0.02em]">{big}</p>
              <p className="mt-0.5 text-[13px] text-mute">{small}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="mt-12 scroll-mt-6" {...sec("affiliates.how", "How it works")}>
        <h2 className="text-[20px] font-medium tracking-[-0.02em]">How it works</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([icon, t, d], i) => (
            <li key={t} className="card p-4">
              <div className="flex items-center justify-between">
                <span className="flex size-8 items-center justify-center rounded-full bg-tile text-ink">
                  <AIcon name={icon} size={16} />
                </span>
                <span className="text-[12px] tabular-nums text-mute">Step {i + 1}</span>
              </div>
              <p className="mt-3 text-[14px] font-medium">{t}</p>
              <p className="mt-1 text-[13px] leading-snug text-mute">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12" {...sec("affiliates.fit", "Who it is for")}>
        <h2 className="text-[20px] font-medium tracking-[-0.02em]">Who it is for</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {FIT.map(([icon, t, d]) => (
            <div key={t} className="card p-4">
              <span className="flex size-8 items-center justify-center rounded-full bg-tile text-ink">
                <AIcon name={icon} size={16} />
              </span>
              <p className="mt-3 text-[14px] font-medium">{t}</p>
              <p className="mt-1 text-[13px] leading-snug text-mute">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="apply" className="mt-12 grid scroll-mt-6 gap-6 lg:grid-cols-[1fr_340px]" {...sec("affiliates.apply", "Application")}>
        <div className="card p-5 sm:p-6">
          <h2 className="text-[20px] font-medium tracking-[-0.02em]">Apply to the program</h2>
          <p className="mt-1 text-[13px] text-mute">We read every application and reply within two working days.</p>
          <div className="mt-5">
            <ApplyForm defaultName={user?.name ?? ""} defaultEmail={user?.email ?? ""} />
          </div>
        </div>
        <aside className="flex flex-col gap-3">
          <div className="rounded-[10px] bg-tile p-5">
            <p className="flex items-center gap-2 text-[14px] font-medium">
              <AIcon name="shield-check" size={16} />
              Program rules
            </p>
            <ul className="mt-3 flex flex-col gap-2.5">
              {RULES.map((r) => (
                <li key={r} className="flex gap-2 text-[13px] leading-snug text-ink-2">
                  <AIcon name="check" size={14} className="mt-0.5 shrink-0 text-mute" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[10px] bg-tile p-5">
            <p className="flex items-center gap-2 text-[14px] font-medium">
              <AIcon name="message-question" size={16} />
              Questions first?
            </p>
            <p className="mt-2 text-[13px] leading-snug text-ink-2">
              Write to <a href="mailto:jubayer@ingotui.com" className="font-medium underline underline-offset-2">jubayer@ingotui.com</a>. You talk to the founder, not a bot.
            </p>
          </div>
        </aside>
      </section>

      <section className="mt-12 max-w-[760px]" {...sec("affiliates.faq", "FAQ")}>
        <h2 className="text-[20px] font-medium tracking-[-0.02em]">Questions</h2>
        <div className="mt-4 flex flex-col">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group border-b border-hair-2 py-3.5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[14px] font-medium">
                {q}
                <AIcon name="chevron-down" size={16} className="shrink-0 text-mute transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-2">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
