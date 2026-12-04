/**
 * Regional pricing (purchasing power parity). A visitor's country comes from Cloudflare (cf-ipcountry); if it is
 * in a tier, the pricing page shows that tier's lower price on Pro and Lifetime and the checkout applies the
 * tier's Creem discount code (the code never reaches the browser). Tiers and codes are edited in
 * admin → Pricing & deal. Countries are ISO 3166-1 alpha-2 codes.
 */
/** The plans regional pricing applies to (the deal is never discounted). */
export type PppPlan = "lifetimeAfter" | "proYearly" | "teamLifetime";
/**
 * `code` is the tier's percent code in Creem. `codes` are fixed-amount codes per plan, so the checkout charges the
 * same whole-dollar price the page shows ($99 at 50% = $49, not $49.50); they are tied to today's plan prices, so a
 * price change needs new codes. A plan without its own code falls back to the percent code.
 */
export type PppTier = { discount: number; code: string; codes?: Partial<Record<PppPlan, string>>; countries: string[] };
export type PppSettings = { enabled: boolean; tiers: PppTier[] };

export const PPP_DEFAULT: PppSettings = {
  enabled: true,
  tiers: [
    {
      discount: 30,
      code: "RP30K8VW3",
      // $99 → $69, $59 → $41, $549 → $384
      codes: { lifetimeAfter: "RL30F4K8T", proYearly: "RY30J9D5P", teamLifetime: "RT30B8G4R" },
      countries: ["CN", "BR", "MX", "TR", "TH", "MY", "AR", "CL", "CO", "PE", "EC", "DO", "ZA", "PL", "RO", "BG", "HU", "HR", "RS", "BA", "MK", "AL", "ME", "GE", "AM", "KZ", "JO", "LB", "IQ"],
    },
    {
      discount: 50,
      code: "RP50H2NZ6",
      // $99 → $49, $59 → $29, $549 → $274
      codes: { lifetimeAfter: "RL50Q7M2H", proYearly: "RY50T8K2M", teamLifetime: "RT50V2X7L" },
      countries: ["IN", "BD", "PK", "LK", "NP", "ID", "VN", "PH", "KH", "MM", "LA", "EG", "NG", "KE", "GH", "UG", "TZ", "ET", "RW", "ZM", "ZW", "SN", "CI", "CM", "MA", "DZ", "TN", "UA", "UZ", "KG", "TJ", "AZ", "MD", "BO", "HN", "NI", "SV"],
    },
  ],
};

export type PppOffer = { country: string; name: string; discount: number };

const NAMES = typeof Intl !== "undefined" && "DisplayNames" in Intl ? new Intl.DisplayNames(["en"], { type: "region" }) : null;
export const countryName = (cc: string) => {
  try {
    return NAMES?.of(cc) ?? cc;
  } catch {
    return cc;
  }
};

/** The tier for a country, or null (full price). */
export function pppTier(ppp: PppSettings | undefined, country: string | null | undefined): PppTier | null {
  const cc = (country || "").toUpperCase();
  if (!ppp?.enabled || !/^[A-Z]{2}$/.test(cc) || cc === "XX" || cc === "T1") return null;
  return ppp.tiers.find((t) => t.discount > 0 && t.discount < 100 && t.code && t.countries.includes(cc)) ?? null;
}

/** The Creem code for one plan in a tier: its fixed-amount code, else the tier's percent code. */
export const pppCode = (tier: PppTier, plan: PppPlan) => tier.codes?.[plan] || tier.code;

/** What the page may show: country and percent, never the code. */
export function pppOffer(ppp: PppSettings | undefined, country: string | null | undefined): PppOffer | null {
  const t = pppTier(ppp, country);
  if (!t) return null;
  const cc = country!.toUpperCase();
  return { country: cc, name: countryName(cc), discount: t.discount };
}

/**
 * Price after the regional discount, in whole dollars with the cents dropped: 50% of $99 shows $49, 30% shows $69
 * (owner, 2026-12-05: no cents on the page, and never rounded up).
 */
export const pppPrice = (price: number, offer: { discount: number } | null) => (offer ? Math.floor(Math.round(price * (100 - offer.discount)) / 100) : price);

/**
 * The visitor's country: Cloudflare's header in production. On localhost a `ppp` cookie (or ?ppp=IN on the
 * pricing page) stands in for testing; it is ignored in production so nobody can pick a cheaper country.
 */
export function countryFrom(headers: Headers, devOverride?: string | null): string | null {
  if (process.env.NODE_ENV !== "production" && devOverride && /^[A-Za-z]{2}$/.test(devOverride)) return devOverride.toUpperCase();
  return headers.get("cf-ipcountry");
}
