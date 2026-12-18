"use client";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { sharedJson } from "@/lib/shared-fetch";
import { pppPrice } from "@/lib/ppp";
import { usePppDiscount } from "@/lib/use-ppp-offer";
import { useViewer } from "@/lib/viewer";
import { NotPaidOnly } from "@/components/site/viewer-gate";

/**
 * The live half of the home pricing cards: price, unit and button. The home page is prerendered, so the server only
 * gives a starting price book (lib/plans getPriceBook); in the browser the same sources the hero, the top bar and
 * /pricing use take over, so the price shown is the price Creem charges:
 * - /api/site: Lifetime price, deal on/off (deal price, spots, end date), Lifetime closed
 * - /api/ppp (usePppDiscount): the visitor's regional percent; it applies to Pro yearly and to Lifetime outside the
 *   deal, never to the deal price (checkout sends no code for lifetimeDeal)
 * - /api/usage (useViewer): a paid viewer is never asked to buy what their plan already covers (same rules as PlanSlot)
 * The buttons post to /api/checkout exactly like /pricing (option proYearly / proMonthly / lifetime / teamLifetime).
 * On /pricing (rendered per request) the server book is already live and the server knows the visitor's regional
 * percent, so it passes `live={false}` and `off`: no client refetch, no flash from the full to the regional price.
 */

/** How a card gets its live values: `live` refetches /api/site, `off` is a regional percent the server already knows. */
export type LiveOpts = { live: boolean; off?: number };

export type PlanBook = {
  proYearly: number;
  proStrike: number;
  /** Pro monthly price, null when monthly is switched off in admin (then the cards show yearly only) */
  proMonthly: number | null;
  proMonthlyStrike: number;
  teamLifetime: number;
  teamLifetimeStrike: number;
  teamLifetimeSeats: number;
  /** Lifetime price on sale right now, null = closed */
  lifetime: number | null;
  lifetimeAfter: number;
  lifetimeStrikeMode: "after" | "custom" | "none";
  lifetimeStrikeCustom: number;
  deal: {
    price: number;
    left: number;
    total: number;
    endsAt: string | null;
    showSpots: boolean;
    showTimer: boolean;
  } | null;
};

type Site = {
  lifetime?: { price: number; after: number };
  lifetimeOpen?: boolean;
  deal?: {
    price: number;
    left: number;
    total: number;
    endsAt: string | null;
    showSpots: boolean;
    showTimer: boolean;
  } | null;
  /** read when /api/site exposes it; until then the server book's Pro price is used */
  proYearly?: number;
  /** which plan cards admin → Pricing & deal → Plans has on (Free always shows) */
  plans?: { pro: boolean; lifetime: boolean; team: boolean };
  teamLifetime?: { price: number; strike: number; seats: number };
};

type Card = "free" | "pro" | "lifetime";
const NAME: Record<string, string> = {
  free: "Free",
  pro: "Pro",
  team: "Team",
  lifetime: "Lifetime",
};
// same as components/site/plan-slot.tsx: Team counts as Pro, Lifetime covers Pro and Free
const COVERS: Record<string, Card[]> = {
  free: ["free"],
  pro: ["free", "pro"],
  team: ["free", "pro"],
  lifetime: ["free", "pro", "lifetime"],
};

/** The live book: server values first, then /api/site once it answers. `pending` is true on the prerendered home
 *  until /api/site answers: the build-time book holds default prices, so prices stay hidden instead of flashing a
 *  wrong number (owner 2026-12-18: "$49 shows for a second, then the real price"). */
function useBook(initial: PlanBook, live: boolean): PlanBook & { pending: boolean } {
  const [site, setSite] = useState<Site | null>(null);
  useEffect(() => {
    if (!live) return;
    let alive = true;
    sharedJson<Site>("/api/site").then((d) => alive && setSite(d));
    return () => {
      alive = false;
    };
  }, [live]);
  if (!site) return { ...initial, pending: live };
  const open = site.lifetimeOpen !== false;
  const deal = site.deal ?? null;
  return {
    ...initial,
    proYearly: typeof site.proYearly === "number" && site.proYearly > 0 ? site.proYearly : initial.proYearly,
    lifetime: !open ? null : (deal?.price ?? site.lifetime?.price ?? initial.lifetime),
    lifetimeAfter: site.lifetime?.after ?? initial.lifetimeAfter,
    ...(site.teamLifetime
      ? {
          teamLifetime: site.teamLifetime.price,
          teamLifetimeStrike: site.teamLifetime.strike,
          teamLifetimeSeats: site.teamLifetime.seats,
        }
      : {}),
    deal,
    pending: false,
  };
}

/** Holds a price's space but hides it until the live price is known. */
const Hold = ({ pending, children }: { pending: boolean; children: ReactNode }) => (pending ? <div className="invisible" aria-hidden="true">{children}</div> : <>{children}</>);

/** Grid columns for n plan cards (pricing-cards.tsx keeps the same rule for the server grid). */
function gridCols(n: number) {
  return n >= 4 ? "md:grid-cols-2 xl:grid-cols-4" : n === 3 ? "md:grid-cols-3" : n === 2 ? "md:grid-cols-2" : "";
}

type Flags = { pro: boolean; lifetime: boolean; team: boolean };

/**
 * The prerendered home's plan grid: every card is in the HTML, and the browser keeps the ones admin has switched on
 * (/api/site plans), so a build-time setting never shows a hidden plan.
 */
export function LiveGrid({ cards, initial, className }: { cards: { key: "free" | "pro" | "lifetime" | "team"; node: ReactNode }[]; initial: Flags; className: string }) {
  const [flags, setFlags] = useState<Flags>(initial);
  useEffect(() => {
    let alive = true;
    sharedJson<Site>("/api/site").then((d) => alive && d?.plans && setFlags(d.plans));
    return () => {
      alive = false;
    };
  }, []);
  const shown = cards.filter((c) => c.key === "free" || flags[c.key]);
  return <div className={gridCols(shown.length) + " " + className}>{shown.map((c) => c.node)}</div>;
}

/** ?ppp=IN on localhost stands in for the country, the same as on /pricing (checkout ignores it in production). */
const noSub = () => () => {};
function useDevPpp() {
  return useSyncExternalStore(
    noSub,
    () => location.search.match(/[?&]ppp=([A-Za-z]{2})/)?.[1] ?? null,
    () => null,
  );
}

const usd = (n: number) => "$" + (Number.isInteger(n) ? n : n.toFixed(2));

const PRICE = "text-[36px] font-medium leading-[1.06] tracking-[-0.04em] tabular-nums sm:text-[44px]";
const BTN =
  "inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-5 text-[15px] font-medium leading-6 transition-[background-color,transform] duration-150 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50";
const BTN_INK = BTN + " bg-ink text-on-ink hover:bg-ink-hover";
// the Lifetime card stays #111 in both themes, so its button stays white
const BTN_WHITE = BTN + " bg-[#fff] text-[#0a0a0a] hover:bg-[#fff]/90";

function Price({ value, unit, strike, dark }: { value: string; unit: string; strike?: string | null; dark?: boolean }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-2">
      {strike && <span className={"text-[20px] tabular-nums line-through " + (dark ? "text-[#fff]/40" : "text-ink/40")}>{strike}</span>}
      <span className={PRICE}>{value}</span>
      <span className={"text-[15px] leading-6 " + (dark ? "text-[#fff]/60" : "text-ink/60")}>{unit}</span>
    </p>
  );
}

/** What a card's button slot shows for a viewer's plan (null = signed out): the buy button, "Your plan" or "Included". */
export function slotFor(viewerPlan: string | null, card: Card): "buy" | "mine" | "included" {
  if (viewerPlan === null) return "buy";
  const plan = viewerPlan in COVERS ? viewerPlan : "free";
  if (plan === card || (plan === "team" && card === "pro")) return "mine";
  return COVERS[plan].includes(card) ? "included" : "buy";
}

/** The plan's own button, or "Your plan" / "Included in your X plan" for a viewer who already has it. */
function Slot({ card, dark, children }: { card: Card; dark?: boolean; children: ReactNode }) {
  const { me } = useViewer();
  const state = slotFor(me ? me.plan : null, card);
  if (state === "buy") return <>{children}</>;
  const plan = me!.plan in COVERS ? me!.plan : "free";
  const mine = state === "mine";
  const quiet = "flex h-11 w-full items-center justify-center rounded-full text-[15px] font-medium leading-6 " + (dark ? "bg-[#fff]/[.14] text-[#fff]" : "bg-chip text-ink");
  if (mine)
    return (
      <Link href="/account" className={quiet}>
        Your plan
      </Link>
    );
  return <p className={quiet + " font-normal opacity-80"}>Included in your {NAME[plan]} plan</p>;
}

/** The regional percent: the server's when it knows it, else /api/ppp. */
function useOff(o: LiveOpts) {
  const fetched = usePppDiscount();
  return o.off ?? fetched;
}

/** Shown only for the billing period that is switched on (/pricing's BillingToggle sets data-billing on #plans). */
const M = "group-data-[billing=yearly]/plans:hidden";
const Y = "hidden group-data-[billing=yearly]/plans:block";

/** Hidden ppp field for localhost testing, the same as /pricing. */
function DevPpp() {
  const cc = useDevPpp();
  return cc ? <input type="hidden" name="ppp" value={cc} /> : null;
}

export function FreeLive() {
  return (
    <>
      <Price value="$0" unit="free forever" />
      <div className="mt-7">
        <Slot card="free">
          <Link href="/sign-up" className={BTN_INK}>
            Start for free
          </Link>
        </Slot>
      </div>
    </>
  );
}

export function ProLive({ initial, o }: { initial: PlanBook; o: LiveOpts }) {
  const book = useBook(initial, o.live);
  const off = useOff(o);
  // regional pricing applies to Pro yearly only (checkout sends a code for proYearly, never for proMonthly)
  const regional = off > 0;
  const shown = pppPrice(book.proYearly, regional ? { discount: off } : null);
  const strike = regional ? usd(book.proYearly) : book.proStrike > shown ? usd(book.proStrike) : null;
  const both = book.proMonthly !== null;
  const yearly = (
    <>
      <Hold pending={book.pending}>
        <Price value={usd(shown)} unit="a year" strike={strike} />
      </Hold>
      <div className="mt-7">
        <Slot card="pro">
          <form action="/api/checkout" method="post">
            <input type="hidden" name="option" value="proYearly" />
            <DevPpp />
            <button type="submit" className={BTN_INK}>
              {both ? "Get Pro yearly" : "Get Pro"}
            </button>
          </form>
        </Slot>
      </div>
    </>
  );
  if (!both) return yearly;
  const m = book.proMonthly!;
  return (
    <>
      <div className={M}>
        <Hold pending={book.pending}>
          <Price value={usd(m)} unit="a month" strike={book.proMonthlyStrike > m ? usd(book.proMonthlyStrike) : null} />
        </Hold>
        <div className="mt-7">
          <Slot card="pro">
            <form action="/api/checkout" method="post">
              <input type="hidden" name="option" value="proMonthly" />
              <DevPpp />
              <button type="submit" className={BTN_INK}>
                Get Pro monthly
              </button>
            </form>
          </Slot>
        </div>
      </div>
      <div className={Y}>{yearly}</div>
    </>
  );
}

export function LifetimeLive({ initial, o, rule }: { initial: PlanBook; o: LiveOpts; rule?: string }) {
  const book = useBook(initial, o.live);
  const off = useOff(o);
  const router = useRouter();
  const closed = book.lifetime === null;
  const running = !closed && !!book.deal;
  // the card shows no timer, but still swaps to the full price the moment the deal ends while the page is open
  const endsAt = running ? book.deal!.endsAt : null;
  useEffect(() => {
    if (!endsAt) return;
    const left = new Date(endsAt).getTime() - Date.now();
    if (left <= 0 || left > 2_000_000_000) return; // setTimeout's limit is ~24.8 days
    const t = setTimeout(() => router.refresh(), left + 400);
    return () => clearTimeout(t);
  }, [endsAt, router]);
  // regional pricing never applies to the deal price, the same as /pricing and the hero button
  const regional = off > 0 && !closed && !running;
  const shown = closed ? book.lifetimeAfter : regional ? pppPrice(book.lifetime!, { discount: off }) : book.lifetime!;
  const strikeAt = book.lifetimeStrikeMode === "none" ? 0 : book.lifetimeStrikeMode === "custom" ? book.lifetimeStrikeCustom : running ? book.lifetimeAfter : 0;
  const strike = regional ? usd(book.lifetime!) : strikeAt > shown ? usd(strikeAt) : null;
  return (
    <>
      <Hold pending={book.pending}>
        <Price value={usd(shown)} unit="once" strike={strike} dark />
      </Hold>
      {/* no countdown on the card (owner, 2026-12-08): the top bar carries it; the real spots count stays when it's on */}
      {running && book.deal!.showSpots && (
        <p className="mt-2 text-[12px] leading-[18px] text-[#fff]/60 tabular-nums">
          {book.deal!.left.toLocaleString("en-US")} of {book.deal!.total.toLocaleString("en-US")} spots left
        </p>
      )}
      <div className="mt-7">
        <Slot card="lifetime" dark>
          <form action="/api/checkout" method="post">
            <input type="hidden" name="option" value="lifetime" />
            <DevPpp />
            <button type="submit" disabled={closed} className={BTN_WHITE}>
              {closed ? "Lifetime is closed" : running && !book.pending ? "Get Lifetime for " + usd(shown) : "Get Lifetime"}
            </button>
          </form>
        </Slot>
      </div>
      {running && rule && (
        <NotPaidOnly>
          <p className="mt-3 text-[12px] leading-[16.8px] text-[#fff]/60">{rule}</p>
        </NotPaidOnly>
      )}
    </>
  );
}

/** Team Lifetime: one payment for a set number of seats. On the prerendered home the price refreshes from /api/site. */
export function TeamLifetimeLive({ initial, o }: { initial: PlanBook; o: LiveOpts }) {
  const off = useOff(o);
  const book = useBook(initial, !!o.live);
  const full = book.teamLifetime;
  // checkout applies the regional code to teamLifetime, deal or not (same as the old /pricing card)
  const shown = pppPrice(full, off > 0 ? { discount: off } : null);
  const strike = off > 0 ? usd(full) : book.teamLifetimeStrike > shown ? usd(book.teamLifetimeStrike) : null;
  return (
    <>
      <Hold pending={book.pending}>
        <Price value={usd(shown)} unit="once" strike={strike} />
      </Hold>
      <div className="mt-7">
        <form action="/api/checkout" method="post">
          <input type="hidden" name="option" value="teamLifetime" />
          <DevPpp />
          <button type="submit" className={BTN_INK}>
            Get Team Lifetime
          </button>
        </form>
      </div>
    </>
  );
}
