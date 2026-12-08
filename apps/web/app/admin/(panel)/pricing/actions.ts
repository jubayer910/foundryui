"use server";
import { revalidatePath } from "next/cache";
import { audit, requireStaff } from "@/lib/admin";
import { dealEndMs, getDeal } from "@/lib/plans";
import { getSettings, setSetting, type Settings } from "@/lib/settings";
import { PRODUCT_ID_RE } from "@/lib/creem";
import type { PppPlan } from "@/lib/ppp";

export type PricingState = { ok?: string; errors?: Record<string, string> };

const PRICE_KEYS = ["proMonthly", "proYearly", "teamMonthly", "teamYearly", "lifetimeDeal", "lifetimeAfter", "teamLifetime"] as const;

export async function savePricing(_prev: PricingState, f: FormData): Promise<PricingState> {
  const { user: me } = await requireStaff("pricing");
  const errors: Record<string, string> = {};
  const str = (k: string) => String(f.get(k) ?? "").trim();

  const prices = {} as Settings["prices"];
  for (const k of PRICE_KEYS) {
    const v = Number(str("price_" + k));
    const canBeOff = k === "proMonthly" || k === "teamMonthly"; // 0 = no monthly plan, yearly only
    if (!Number.isFinite(v) || v < 0 || (v === 0 && !canBeOff)) errors["price_" + k] = canBeOff ? "Enter 0 (no monthly plan) or a price" : "Enter a price above 0";
    else if (v > 100000) errors["price_" + k] = "That looks too high";
    prices[k] = Math.round(v * 100) / 100;
  }

  const variants = {} as Settings["variants"];
  for (const k of PRICE_KEYS) {
    const v = str("variant_" + k);
    if (v && !/^\d{1,12}$/.test(v)) errors["variant_" + k] = "Variant IDs are numbers";
    variants[k] = v;
  }

  const externalCheckout = {} as Settings["externalCheckout"];
  for (const k of PRICE_KEYS) {
    const v = str("ext_" + k);
    if (v && !/^https:\/\/[^\s]+$/.test(v)) errors["ext_" + k] = "Paste a full https:// link";
    else if (v.length > 500) errors["ext_" + k] = "That link is too long";
    externalCheckout[k] = v;
  }

  const creemProducts = {} as Settings["creem"]["products"];
  for (const k of PRICE_KEYS) {
    const v = str("creem_" + k);
    if (v && !PRODUCT_ID_RE.test(v)) errors["creem_" + k] = "Creem product IDs look like prod_…";
    creemProducts[k] = v;
  }
  const creem: Settings["creem"] = { products: creemProducts, preferContra: f.get("creem_preferContra") === "on" };

  const deal = await getDeal();
  const spots = Number(str("spotsTotal"));
  if (!Number.isInteger(spots) || spots < 1) errors.spotsTotal = "Whole number, at least 1";
  else if (spots < deal.sold) errors.spotsTotal = `${deal.sold} spots are already sold, so the total can't go below that`;
  else if (spots > 100000) errors.spotsTotal = "That looks too high";
  const after = str("after");
  if (after !== "price" && after !== "closed") errors.after = "Choose what happens after the deal";


  const before = await getSettings();
  const enabled = f.get("deal_enabled") === "on";
  // End date: the form sends UTC ISO (converted from the owner's local time in the browser), or "" for no end.
  const rawEnd = str("deal_endsAt");
  const endMs = dealEndMs(rawEnd);
  let endsAt = "";
  if (rawEnd && endMs === null) errors.deal_endsAt = "Pick a valid date and time";
  else if (endMs !== null) {
    endsAt = new Date(endMs).toISOString();
    const prevEnd = dealEndMs(before.deal.endsAt);
    const changed = prevEnd !== endMs;
    // A past end date can't be set or switched on. Keeping an end date that already passed (deal over) is fine.
    if (enabled && endMs <= Date.now() && (changed || !before.deal.enabled)) errors.deal_endsAt = "Pick a time in the future, or clear the end date";
    else if (endMs > Date.now() + 366 * 86400000) errors.deal_endsAt = "Keep the end within a year";
  }

  // Optional start: before it the deal price is not on sale yet ("upcoming").
  const rawStart = str("deal_startsAt");
  const startMs = dealEndMs(rawStart);
  let startsAt = "";
  if (rawStart && startMs === null) errors.deal_startsAt = "Pick a valid date and time";
  else if (startMs !== null) {
    startsAt = new Date(startMs).toISOString();
    if (endMs !== null && startMs >= endMs) errors.deal_startsAt = "The start must be before the end";
  }

  // Crossed-out "compare at" prices on the cards: 0 or empty = none.
  const strike = {} as Settings["display"]["strike"];
  for (const k of ["proMonthly", "proYearly", "teamMonthly", "teamYearly", "lifetime", "teamLifetime"] as const) {
    const raw = str("strike_" + k);
    const n = raw === "" ? 0 : Number(raw);
    if (!Number.isFinite(n) || n < 0) errors["strike_" + k] = "A price, or empty for none";
    else if (n > 100000) errors["strike_" + k] = "That looks too high";
    strike[k] = Math.round((Number.isFinite(n) ? n : 0) * 100) / 100;
  }
  const ls = str("lifetimeStrike");
  const display: Settings["display"] = {
    strike,
    lifetimeStrike: ls === "custom" || ls === "none" ? ls : "after",
    showYearsOfPro: f.get("showYearsOfPro") === "on",
    showDealRule: f.get("showDealRule") === "on",
  };

  // Which plan cards sell; hidden plans keep working for everyone who already bought them.
  const seatsN = Number(str("teamLifetimeSeats"));
  if (!Number.isInteger(seatsN) || seatsN < 2 || seatsN > 500) errors.teamLifetimeSeats = "Whole number, 2 to 500";
  const plans: Settings["plans"] = {
    showPro: f.get("showPro") === "on",
    showLifetime: f.get("showLifetime") === "on",
    showTeamLifetime: f.get("showTeamLifetime") === "on",
    teamLifetimeSeats: Number.isInteger(seatsN) ? seatsN : 10,
  };

  if (Object.keys(errors).length) return { errors };

  const dealNext: Settings["deal"] = {
    enabled,
    spotsTotal: spots,
    after: after as "price" | "closed",
    endsAt,
    showSpots: f.get("deal_showSpots") === "on",
    showTimer: f.get("deal_showTimer") === "on",
    startsAt,
    name: String(f.get("deal_name") ?? "").replace(/\s+/g, " ").trim().slice(0, 40),
  };
  await setSetting("prices", prices);
  await setSetting("variants", variants);
  await setSetting("externalCheckout", externalCheckout);
  await setSetting("creem", creem);
  await setSetting("deal", dealNext);
  await setSetting("display", display);
  await setSetting("plans", plans);
  await audit(me.email, "settings.pricing", "prices,variants,creem,deal", {
    before: { prices: before.prices, variants: before.variants, externalCheckout: before.externalCheckout, creem: before.creem, deal: before.deal, display: before.display, plans: before.plans },
    after: { prices, variants, externalCheckout, creem, deal: dealNext, display, plans },
  });
  revalidatePath("/pricing");
  revalidatePath("/", "layout");
  return { ok: "Saved. Pricing and the deal use the new values now." };
}

export type PppState = { ok?: string; err?: string; at?: number };

/** Regional pricing (lib/ppp.ts): on/off, and per tier the percent, the Creem code and the countries. */
export async function savePpp(_prev: PppState, f: FormData): Promise<PppState> {
  const { user: me } = await requireStaff("pricing");
  const enabled = f.get("enabled") === "on";
  const tiers = [0, 1, 2].map((i) => {
    const discount = Math.round(Number(f.get(`t${i}_discount`) ?? 0));
    const code = String(f.get(`t${i}_code`) ?? "").trim().toUpperCase();
    const countries = [...new Set(String(f.get(`t${i}_countries`) ?? "").toUpperCase().split(/[^A-Z]+/).filter((c) => /^[A-Z]{2}$/.test(c)))];
    // fixed-amount codes per plan (lib/ppp.ts pppCode); empty = the percent code
    const codes: Partial<Record<PppPlan, string>> = {};
    for (const plan of ["lifetimeAfter", "proYearly", "teamLifetime"] as PppPlan[]) {
      const c = String(f.get(`t${i}_${plan}`) ?? "").trim().toUpperCase();
      if (c) codes[plan] = c;
    }
    return { discount, code, codes, countries };
  }).filter((t) => t.code || t.countries.length);
  for (const t of tiers) {
    if (!(t.discount > 0 && t.discount < 100)) return { err: "Each tier needs a discount between 1 and 99 percent.", at: Date.now() };
    if (!/^[A-Z0-9]{3,14}$/.test(t.code)) return { err: "Each tier needs its Creem discount code (uppercase letters and numbers).", at: Date.now() };
    if (Object.values(t.codes).some((c) => !/^[A-Z0-9]{3,14}$/.test(c))) return { err: "Fixed codes are uppercase letters and numbers, up to 14.", at: Date.now() };
    if (!t.countries.length) return { err: "Each tier needs at least one country code, like IN or BR.", at: Date.now() };
  }
  const seen = new Set<string>();
  for (const t of tiers) for (const c of t.countries) {
    if (seen.has(c)) return { err: `${c} is in two tiers. Keep each country in one.`, at: Date.now() };
    seen.add(c);
  }
  const before = (await getSettings()).ppp;
  const after = { enabled, tiers };
  await setSetting("ppp", after);
  await audit(me.email, "settings.ppp", "ppp", { before, after });
  revalidatePath("/admin/pricing");
  return { ok: enabled ? "Saved. Regional prices are live within a minute." : "Saved. Regional pricing is off.", at: Date.now() };
}
