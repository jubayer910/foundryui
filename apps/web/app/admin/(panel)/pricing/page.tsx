import type { Metadata } from "next";
import { getDeal } from "@/lib/plans";
import { getSettings } from "@/lib/settings";
import { requireStaff } from "@/lib/admin";
import { getEnv } from "@/lib/db";
import { creemStatus } from "@/lib/creem";
import { AdminHead } from "@/components/admin/ui";
import { PricingForm } from "@/components/admin/pricing-form";
import { savePricing } from "./actions";
import { PppForm } from "@/components/admin/ppp-form";

export const metadata: Metadata = { title: "Pricing & deal" };

export default async function AdminPricing() {
  await requireStaff("pricing", "/admin/pricing");
  const s = await getSettings();
  const deal = await getDeal(s);
  const creem = creemStatus(await getEnv().catch(() => ({}) as CloudflareEnv), s);
  const str = (n: number) => String(n);
  return (
    <div>
      <AdminHead title="Pricing & deal" info="Prices and the Lifetime deal with its name, spots and end date. How the deal shows in the top bar is set in Top bar & offers." />
      <PricingForm
        sold={deal.sold}
        creem={creem}
        action={savePricing}
        initial={{
          price_proMonthly: str(s.prices.proMonthly),
          price_proYearly: str(s.prices.proYearly),
          price_teamMonthly: str(s.prices.teamMonthly),
          price_teamYearly: str(s.prices.teamYearly),
          price_lifetimeDeal: str(s.prices.lifetimeDeal),
          price_lifetimeAfter: str(s.prices.lifetimeAfter),
          price_teamLifetime: str(s.prices.teamLifetime),
          variant_teamLifetime: s.variants.teamLifetime ?? "",
          ext_teamLifetime: s.externalCheckout?.teamLifetime ?? "",
          creem_teamLifetime: s.creem?.products?.teamLifetime ?? "",
          strike_teamLifetime: s.display.strike.teamLifetime ? str(s.display.strike.teamLifetime) : "",
          showPro: s.plans.showPro !== false,
          showLifetime: s.plans.showLifetime !== false,
          showTeamLifetime: !!s.plans.showTeamLifetime,
          teamLifetimeSeats: str(s.plans.teamLifetimeSeats || 10),
          variant_proMonthly: s.variants.proMonthly,
          variant_proYearly: s.variants.proYearly,
          variant_teamMonthly: s.variants.teamMonthly,
          variant_teamYearly: s.variants.teamYearly,
          variant_lifetimeDeal: s.variants.lifetimeDeal,
          variant_lifetimeAfter: s.variants.lifetimeAfter,
          ext_proMonthly: s.externalCheckout?.proMonthly ?? "",
          ext_proYearly: s.externalCheckout?.proYearly ?? "",
          ext_teamMonthly: s.externalCheckout?.teamMonthly ?? "",
          ext_teamYearly: s.externalCheckout?.teamYearly ?? "",
          ext_lifetimeDeal: s.externalCheckout?.lifetimeDeal ?? "",
          ext_lifetimeAfter: s.externalCheckout?.lifetimeAfter ?? "",
          creem_proMonthly: s.creem?.products?.proMonthly ?? "",
          creem_proYearly: s.creem?.products?.proYearly ?? "",
          creem_teamMonthly: s.creem?.products?.teamMonthly ?? "",
          creem_teamYearly: s.creem?.products?.teamYearly ?? "",
          creem_lifetimeDeal: s.creem?.products?.lifetimeDeal ?? "",
          creem_lifetimeAfter: s.creem?.products?.lifetimeAfter ?? "",
          creem_preferContra: !!s.creem?.preferContra,
          deal_enabled: s.deal.enabled,
          spotsTotal: str(s.deal.spotsTotal),
          after: s.deal.after,
          deal_endsAt: s.deal.endsAt || "",
          deal_name: s.deal.name || "",
          deal_showSpots: s.deal.showSpots !== false,
          deal_showTimer: s.deal.showTimer !== false,
          deal_startsAt: s.deal.startsAt || "",
          strike_proMonthly: s.display.strike.proMonthly ? str(s.display.strike.proMonthly) : "",
          strike_proYearly: s.display.strike.proYearly ? str(s.display.strike.proYearly) : "",
          strike_teamMonthly: s.display.strike.teamMonthly ? str(s.display.strike.teamMonthly) : "",
          strike_teamYearly: s.display.strike.teamYearly ? str(s.display.strike.teamYearly) : "",
          strike_lifetime: s.display.strike.lifetime ? str(s.display.strike.lifetime) : "",
          lifetimeStrike: s.display.lifetimeStrike,
          showYearsOfPro: s.display.showYearsOfPro !== false,
          showDealRule: s.display.showDealRule !== false,
          ann_enabled: s.announcement.enabled,
          ann_text: s.announcement.text,
          ann_href: s.announcement.href,
        }}
      />
      <PppForm initial={s.ppp} />
    </div>
  );
}
