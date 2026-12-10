import "server-only";
import { sql } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { isPaid } from "@/lib/plans";

/**
 * Insights > Countries: per country, visitors (stat_daily kind "country", from /api/track), new accounts
 * (user.country), accounts on a paid plan now, and sales with gross amount (purchase.country, else the buyer
 * account's country). Country columns come from migrations/0028_country.sql and are read with raw SQL, so before
 * the migration the page shows visitors only. Rows with no known country are summed under "Unknown" (code "").
 */
export type CountryRow = {
  code: string;
  visitors: number;
  signups: number;
  /** of those new accounts, how many are on Pro, Team or Lifetime today */
  paidNow: number;
  /** distinct paying customers (accounts, or emails for guest buyers) with a sale in the period */
  customers: number;
  orders: number;
  /** gross USD cents of those sales (paid and partly refunded) */
  cents: number;
};

export type CountriesReport = {
  rows: CountryRow[];
  totals: Omit<CountryRow, "code">;
  /** new accounts in the period with a known country */
  known: number;
  /** false when migration 0028 is not applied yet */
  ready: boolean;
};

type R = Record<string, unknown>;
const n = (v: unknown) => Number(v) || 0;
const code = (v: unknown) => (typeof v === "string" && /^[A-Z]{2}$/.test(v) && v !== "XX" && v !== "T1" ? v : "");

export async function loadCountries(days: number | null): Promise<CountriesReport> {
  const db = await getDb();
  const sinceSec = days ? Math.floor(Date.now() / 1000) - days * 86_400 : 0;
  const sinceDay = days ? new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10) : "0000-00-00";
  const all = <T extends R>(q: ReturnType<typeof sql>) => db.all<T>(q).catch(() => null);

  const [visits, users, sales] = await Promise.all([
    all(sql`SELECT key, sum(n) v FROM stat_daily WHERE kind = 'country' AND day >= ${sinceDay} GROUP BY key`),
    all(sql`SELECT country, plan, count(*) v FROM user WHERE createdAt >= ${sinceSec} GROUP BY country, plan`),
    all(sql`SELECT coalesce(p.country, u.country) country, count(*) orders, count(DISTINCT coalesce(p.userId, lower(p.email))) customers,
              sum(CASE WHEN upper(p.currency) = 'USD' THEN p.amountCents ELSE 0 END) cents
            FROM purchase p LEFT JOIN user u ON u.id = p.userId
            WHERE p.status IN ('paid', 'partial_refund') AND p.amountCents > 0 AND p.createdAt >= ${sinceSec}
            GROUP BY 1`),
  ]);

  const map = new Map<string, CountryRow>();
  const row = (c: string) => {
    let r = map.get(c);
    if (!r) map.set(c, (r = { code: c, visitors: 0, signups: 0, paidNow: 0, customers: 0, orders: 0, cents: 0 }));
    return r;
  };
  for (const v of visits ?? []) row(code(v.key)).visitors += n(v.v);
  for (const u of users ?? []) {
    const r = row(code(u.country));
    r.signups += n(u.v);
    if (isPaid(u.plan as string)) r.paidNow += n(u.v);
  }
  for (const s of sales ?? []) {
    const r = row(code(s.country));
    r.orders += n(s.orders);
    r.customers += n(s.customers);
    r.cents += n(s.cents);
  }

  const rows = [...map.values()];
  const totals = rows.reduce(
    (t, r) => ({ visitors: t.visitors + r.visitors, signups: t.signups + r.signups, paidNow: t.paidNow + r.paidNow, customers: t.customers + r.customers, orders: t.orders + r.orders, cents: t.cents + r.cents }),
    { visitors: 0, signups: 0, paidNow: 0, customers: 0, orders: 0, cents: 0 },
  );
  const known = totals.signups - (map.get("")?.signups ?? 0);
  return { rows, totals, known, ready: users !== null && sales !== null };
}
