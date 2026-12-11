import { getPriceBook } from "@/lib/plans";
import { facesFor } from "@/lib/wall-of-love";
import { barMode, barShows, barTimer, barTimerEnd } from "@/lib/announcement";

// Live site-wide values for static pages (announcement bar, deal spots, deal end). Static pages are served from the
// static-assets cache and never revalidate, so anything an admin can change is read here instead.
export const dynamic = "force-dynamic";

export async function GET() {
  const book = await getPriceBook();
  const a = book.settings.announcement;
  const d = book.deal;
  const c = book.settings.signupCard;
  const tm = barTimer(a);
  const timerEnd = barTimerEnd(a, { active: book.dealActive, endsAt: d.endsAt });
  return Response.json(
    {
      signupCard: c.enabled ? { title: c.title, note: c.note, button: c.button || "Sign up", avatars: c.showAvatars ? c.avatars.slice(0, 5) : [], showAvatars: !!c.showAvatars } : null,
      // faces under the home hero buttons (admin → Wall of love)
      heroFaces: facesFor(book.settings.wall, book.settings.wall.heroFaces).slice(0, 5),
      announcement: barShows(a, book.dealActive)
        ? {
            text: a.text,
            href: a.href || null,
            tone: a.tone ?? "ink",
            icon: !!a.icon,
            bold: !!a.bold,
            tail: a.tail || "",
            // the countdown the bar shows now (own date or deal end), or null: only while switched on and still in the future
            countdown: timerEnd,
            // admin → Top bar & offers: the countdown's look and when it starts showing
            timer: timerEnd ? { endsAt: timerEnd, style: tm.style, label: tm.label, lastDays: tm.lastDays } : null,
            audience: a.audience ?? "smart",
            phoneText: a.phoneText || "",
            dismissible: a.dismissible !== false,
            sticky: a.sticky !== false,
            hideOn: a.hideOn ?? [],
            // the bar ends with the offer (or its old show window): the browser hides it at that moment
            until: barMode(a) === "offer" ? d.endsAt || null : null,
            more: (a.more ?? []).filter((m) => m.text && !m.off).map((m) => ({ text: m.text, href: m.href || null })) }
        : null,
      // every plan price a visitor can see: the bar rescales these for regional pricing (/api/ppp)
      planPrices: [...new Set([book.lifetime ?? 0, book.settings.prices.lifetimeAfter, book.settings.prices.teamLifetime, book.settings.prices.proYearly, ...Object.values(book.settings.display.strike)].filter((n) => n > 0))],
      // what {price} and {after} stand for in the bar text
      lifetime: { price: book.lifetime ?? book.settings.prices.lifetimeAfter, after: book.settings.prices.lifetimeAfter },
      // Pro yearly list price (before regional pricing): the prerendered home pricing cards read it live
      proYearly: book.proYearly,
      // which plan cards are on sale (admin → Pricing & deal → Plans): the prerendered home filters its cards by this
      plans: { pro: book.settings.plans.showPro, lifetime: book.settings.plans.showLifetime, team: book.settings.plans.showTeamLifetime },
      // the free-component Lifetime box (admin → Top bar & offers)
      offerBox: book.settings.offerBox?.enabled !== false,
      teamLifetime: { price: book.teamLifetime, strike: book.settings.display.strike.teamLifetime, seats: book.teamLifetimeSeats },
      // Lifetime on sale at all (the home hero's Buy Lifetime button hides when it is closed)
      lifetimeOpen: book.lifetime !== null,
      // Only while the deal is really on sale (enabled, spots left, before the end date).
      deal: book.dealActive
        ? { price: book.settings.prices.lifetimeDeal, left: d.left, total: d.total, endsAt: d.endsAt, showSpots: d.showSpots, showTimer: d.showTimer, name: book.settings.deal.name || "" }
        : null,
    },
    // Short: a cached response can't outlive the end date by more than this, and the bar re-checks at zero.
    { headers: { "cache-control": "public, max-age=30, s-maxage=30" } },
  );
}
