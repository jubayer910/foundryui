import type { Metadata } from "next";
import Link from "next/link";
import { can, requireStaff } from "@/lib/admin";
import { loadCountries, type CountryRow } from "@/lib/analytics/countries";
import { AdminHead, Empty, Kpi, Section, Table, money, num, td, tdNum } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Countries, Insights" };
export const dynamic = "force-dynamic";

const RANGES: [string, string, number | null][] = [["all", "All time", null], ["90", "90 days", 90], ["30", "30 days", 30], ["7", "7 days", 7]];
const SORTS = [
  ["signups", "Sign-ups"],
  ["visitors", "Visitors"],
  ["customers", "Customers"],
  ["cents", "Sales"],
] as const;
type Sort = (typeof SORTS)[number][0];

const pct = (a: number, b: number) => (!b ? "–" : a && a / b < 0.01 ? "<1%" : Math.round((a / b) * 100) + "%");
const names = new Intl.DisplayNames(["en"], { type: "region" });
const nameOf = (c: string) => {
  if (!c) return "Unknown";
  try {
    return names.of(c) ?? c;
  } catch {
    return c;
  }
};
const flag = (c: string) => (c ? String.fromCodePoint(...[...c].map((ch) => 0x1f1a5 + ch.charCodeAt(0))) : "");

/** Insights > Countries: where visitors, new accounts, paying customers and sales come from. */
export default async function CountriesPage({ searchParams }: PageProps<"/admin/analytics/countries">) {
  const { role } = await requireStaff("analytics", "/admin/analytics/countries");
  const revenue = can(role, "revenue");
  const q = await searchParams;
  const range = RANGES.find(([id]) => id === q.range) ?? RANGES[0];
  const sorts = SORTS.filter(([id]) => revenue || (id !== "cents" && id !== "customers"));
  const sort: Sort = sorts.find(([id]) => id === q.sort)?.[0] ?? "signups";
  const r = await loadCountries(range[2]);
  const t = r.totals;
  const known = r.rows.filter((x) => x.code);
  // Unknown goes last whatever the sort
  const rows = [...known.sort((a, b) => b[sort] - a[sort] || b.signups - a.signups || b.visitors - a.visitors), ...r.rows.filter((x) => !x.code)].filter((x) => x.visitors || x.signups || x.orders);
  const top = (k: keyof Omit<CountryRow, "code">) => [...known].sort((a, b) => b[k] - a[k])[0];
  const max = Math.max(1, ...rows.map((x) => x[sort]));
  const href = (p: { range?: string; sort?: string }) => {
    const s = new URLSearchParams(Object.entries({ range: p.range ?? range[0], sort: p.sort ?? sort }).filter(([k, v]) => !(k === "range" && v === "all") && !(k === "sort" && v === "signups")));
    return "/admin/analytics/countries" + (s.size ? "?" + s : "");
  };
  const place = (x?: CountryRow, v?: string) => (x && (v ?? "") !== "0" ? `${flag(x.code)} ${nameOf(x.code)}` : "–");
  const head = ["Country", "Visitors", "Sign-ups", "Share", "Sign-up rate", "Paying now", ...(revenue ? ["Customers", "Sales"] : [])];

  return (
    <div>
      <AdminHead
        title="Countries"
        sub={range[1]}
        info="Visitors come from page views (Cloudflare's country of the visitor). New accounts keep the country they signed up from; older accounts get it the next time they sign in, so they show as Unknown until then. Sales use the buyer's country at checkout, else the account's country."
      />
      <nav aria-label="Date range" className="mt-4 flex flex-wrap gap-1">
        {RANGES.map(([id, label]) => (
          <Link key={id} href={href({ range: id })} data-on={id === range[0]} className="pill !h-7 !px-2.5 text-[12px]">
            {label}
          </Link>
        ))}
      </nav>

      <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4">
        <Kpi label="Most sign-ups" value={place(top("signups"), String(top("signups")?.signups ?? 0))} hint={top("signups")?.signups ? `${num(top("signups").signups)} of ${num(t.signups)} new accounts` : undefined} />
        <Kpi label="Most visitors" value={place(top("visitors"), String(top("visitors")?.visitors ?? 0))} hint={top("visitors")?.visitors ? `${num(top("visitors").visitors)} of ${num(t.visitors)} visitors` : undefined} />
        {revenue ? (
          <>
            <Kpi label="Most paying customers" value={place(top("customers"), String(top("customers")?.customers ?? 0))} hint={top("customers")?.customers ? `${num(top("customers").customers)} of ${num(t.customers)} customers` : undefined} />
            <Kpi label="Most sales" value={place(top("cents"), String(top("cents")?.cents ?? 0))} hint={top("cents")?.cents ? `${money(top("cents").cents)} of ${money(t.cents)}` : undefined} />
          </>
        ) : (
          <Kpi label="Most paying now" value={place(top("paidNow"), String(top("paidNow")?.paidNow ?? 0))} />
        )}
      </div>
      <p className="mt-2 text-[12px] text-mute">
        {num(known.length)} countries. Country known for {pct(r.known, t.signups)} of new accounts in this period ({num(r.known)} of {num(t.signups)}).
      </p>

      <Section
        title="By country"
        sub={`Sorted by ${sorts.find(([id]) => id === sort)?.[1].toLowerCase()}`}
        info="Share = share of new accounts. Sign-up rate = new accounts per visitor. Paying now = new accounts in the period on Pro, Team or Lifetime today. Customers and Sales = paid orders in the period (gross, USD), refunds excluded."
        action={
          <div className="flex flex-wrap gap-1" role="group" aria-label="Sort by">
            {sorts.map(([id, label]) => (
              <Link key={id} href={href({ sort: id })} data-on={id === sort} className="pill !h-7 !px-2.5 text-[12px]">
                {label}
              </Link>
            ))}
          </div>
        }
      >
        {!r.ready && <p className="mb-3 text-[13px] text-mute">Sign-ups and sales by country start once the country columns are added at the next deploy. Visitors are shown already.</p>}
        {rows.length ? (
          <Table head={head} right={[1, 2, 3, 4, 5, 6, 7]}>
            {rows.map((x) => (
              <tr key={x.code || "unknown"}>
                <td className={td}>
                  <span className="flex items-center gap-2">
                    {x.code && <span aria-hidden="true">{flag(x.code)}</span>}
                    <span className={x.code ? "" : "text-mute"}>{nameOf(x.code)}</span>
                  </span>
                  <span className="mt-1 block h-1 rounded-full bg-chip-2" aria-hidden="true">
                    <span className="block h-1 rounded-full bg-ink" style={{ width: `${(x[sort] / max) * 100}%` }} />
                  </span>
                </td>
                <td className={tdNum}>{num(x.visitors)}</td>
                <td className={tdNum}>{num(x.signups)}</td>
                <td className={tdNum}>{pct(x.signups, t.signups)}</td>
                <td className={tdNum}>{x.code ? pct(x.signups, x.visitors) : "–"}</td>
                <td className={tdNum}>{num(x.paidNow)}</td>
                {revenue && <td className={tdNum}>{num(x.customers)}</td>}
                {revenue && <td className={tdNum}>{x.cents ? money(x.cents) : "–"}</td>}
              </tr>
            ))}
          </Table>
        ) : (
          <Empty>No data for this period yet.</Empty>
        )}
      </Section>
    </div>
  );
}
