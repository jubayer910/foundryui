import "server-only";
import { sql } from "drizzle-orm";
import { getDb } from "./db";

/**
 * Country of accounts and sales, for admin → Insights → Countries (lib/analytics/countries.ts).
 * The columns (migrations/0028_country.sql) are read and written with raw SQL only and every call swallows its
 * errors, so sign-up and checkout never depend on them, even before the migration is applied.
 */

/** A clean ISO 3166 alpha-2 code, or null (Cloudflare's XX = unknown and T1 = Tor are dropped). */
export function cleanCountry(v: unknown): string | null {
  const c = typeof v === "string" ? v.trim().toUpperCase() : "";
  return /^[A-Z]{2}$/.test(c) && c !== "XX" && c !== "T1" ? c : null;
}

/** The visitor's country from Cloudflare, for the current request. */
export async function requestCountry(): Promise<string | null> {
  try {
    const { headers } = await import("next/headers");
    return cleanCountry((await headers()).get("cf-ipcountry"));
  } catch {
    return null;
  }
}

/** Saves the account's country. `onlyIfEmpty` fills older accounts at their next sign-in without moving anyone. */
export async function saveUserCountry(userId: string, onlyIfEmpty = false) {
  try {
    const country = await requestCountry();
    if (!country) return;
    const db = await getDb();
    await db.run(onlyIfEmpty ? sql`UPDATE user SET country = ${country} WHERE id = ${userId} AND country IS NULL` : sql`UPDATE user SET country = ${country} WHERE id = ${userId}`);
  } catch {}
}

/** Saves a sale's country (from the checkout metadata or the payment provider), keeping one set earlier. */
export async function savePurchaseCountry(purchaseId: string, country: unknown) {
  try {
    const c = cleanCountry(country);
    if (!c) return;
    const db = await getDb();
    await db.run(sql`UPDATE purchase SET country = coalesce(country, ${c}) WHERE id = ${purchaseId}`);
  } catch {}
}
