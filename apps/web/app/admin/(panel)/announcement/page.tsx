import type { Metadata } from "next";
import { requireStaff } from "@/lib/admin";
import { getPriceBook } from "@/lib/plans";
import { barShows } from "@/lib/announcement";
import { AdminHead, Tag } from "@/components/admin/ui";
import { AnnouncementForm, DealForm, OfferBoxForm } from "@/components/admin/content/announcement-form";
import { SignupCardForm } from "@/components/admin/content/signup-card-form";

export const metadata: Metadata = { title: "Top bar & offers" };

export default async function AdminAnnouncement() {
  await requireStaff("content", "/admin/announcement");
  const book = await getPriceBook();
  const a = book.settings.announcement;
  const live = barShows(a, book.dealActive);
  const deal = book.dealActive ? { price: book.settings.prices.lifetimeDeal, left: book.deal.left, total: book.deal.total, endsAt: book.deal.endsAt, showSpots: book.deal.showSpots, showTimer: book.deal.showTimer, name: book.settings.deal.name || "" } : null;
  return (
    <div className="max-w-[880px]">
      <AdminHead title="Top bar & offers" sub="The bar above every page, and the Lifetime offer on free components. Prices come from Pricing & deal.">
        <Tag tone={live ? "good" : "plain"}>{live ? "On" : "Off"}</Tag>
      </AdminHead>
      <DealForm
        initial={{ enabled: book.settings.deal.enabled, name: book.settings.deal.name ?? "", endsAt: book.settings.deal.endsAt }}
        price={book.settings.prices.lifetimeDeal}
        after={book.settings.prices.lifetimeAfter}
        startsAt={book.settings.deal.startsAt}
        spotsLeft={book.deal.left}
        barShow={a.show ?? (a.enabled ? "offer" : "off")}
      />
      <AnnouncementForm
        initial={a}
        prices={{ price: book.lifetime ?? book.settings.prices.lifetimeAfter, after: book.settings.prices.lifetimeAfter }}
        deal={deal}
        dealEnd={book.settings.deal.endsAt || null}
      />
      <OfferBoxForm enabled={book.settings.offerBox?.enabled !== false} deal={deal} />
      <SignupCardForm initial={book.settings.signupCard} />
    </div>
  );
}
