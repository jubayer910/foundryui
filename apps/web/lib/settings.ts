import "server-only";
import { PPP_DEFAULT, type PppSettings } from "./ppp";
import { getDb, getEnv, schema } from "./db";
import { DEFAULT_WALL, type WallConfig } from "./wall-of-love";

/** Every admin-controlled value, with the launch defaults (owner decisions 2026-11-15). */
export type Settings = {
  prices: {
    proMonthly: number; // USD per month; 0 = no monthly plan (yearly only)
    proYearly: number; // USD per year
    lifetimeDeal: number; // USD once, while deal spots last
    lifetimeAfter: number; // USD once, after the deal (used when deal.after = "price")
    teamMonthly: number; // USD per month, Team (5 seats); 0 = no monthly plan
    teamYearly: number; // USD per year, Team (5 seats)
    teamLifetime: number; // USD once, Team Lifetime (plans.teamLifetimeSeats seats)
  };
  /** Lemon Squeezy variant IDs, one per paid option. Empty = that option shows the waitlist. */
  variants: { proMonthly: string; proYearly: string; lifetimeDeal: string; lifetimeAfter: string; teamMonthly: string; teamYearly: string; teamLifetime: string };
  /** External checkout page per option (e.g. a Contra product link), used when Lemon Squeezy checkout is not set up. Empty = waitlist. */
  externalCheckout: { proMonthly: string; proYearly: string; lifetimeDeal: string; lifetimeAfter: string; teamMonthly: string; teamYearly: string; teamLifetime: string };
  /**
   * Creem (creem.io, Merchant of Record) product IDs per paid option ("prod_..."), lib/creem.ts. Not secret: the
   * API key and webhook secret are Worker secrets (CREEM_API_KEY, CREEM_WEBHOOK_SECRET). Empty product = that
   * option falls back to Lemon Squeezy, then the Contra link, then the waitlist. preferContra: send buyers to the
   * Contra link (when the option has one) even while Creem is set up, to fall back fast.
   */
  creem: { products: { proMonthly: string; proYearly: string; lifetimeDeal: string; lifetimeAfter: string; teamMonthly: string; teamYearly: string; teamLifetime: string }; preferContra: boolean };
  deal: {
    enabled: boolean;
    spotsTotal: number; // "first N buyers"
    /** when spots run out: switch Lifetime to lifetimeAfter price, or close Lifetime */
    after: "price" | "closed";
    /** Real end of the deal as a UTC ISO string; "" = no end date (ends only when spots run out). */
    endsAt: string;
    /** Show "N of TOTAL spots left" on the bar and the pricing card. */
    showSpots: boolean;
    /** Show the countdown to endsAt (only when endsAt is set). */
    showTimer: boolean;
    /** Optional start as a UTC ISO string: before it, the deal price is not on sale yet. "" = starts when switched on. */
    startsAt: string;
    /** What the deal is called on the site ("Year-end deal", "Launch deal"); "" = just "Deal". Fills {deal} in the bar. */
    name?: string;
  };
  /**
   * What the pricing cards show besides the price (admin → Pricing & deal → On the cards). strike: a crossed-out
   * "compare at" price per option, 0 = none. lifetimeStrike: during the deal, cross out the after-deal price, a custom
   * price (strike.lifetime) or nothing.
   */
  /** Which plan cards sell (admin → Pricing & deal → Plans). Hidden plans keep working for people who bought them. */
  plans: { showPro: boolean; showLifetime: boolean; showTeamLifetime: boolean; teamLifetimeSeats: number };
  display: {
    strike: { proMonthly: number; proYearly: number; teamMonthly: number; teamYearly: number; lifetime: number; teamLifetime: number };
    lifetimeStrike: "after" | "custom" | "none";
    showYearsOfPro: boolean;
    showDealRule: boolean;
  };
  support: { email: string; contactEmail: string; notify: boolean };
  /** `more`: extra messages the bar rotates to every 5 seconds (admin → Announcement). */
  announcement: {
    enabled: boolean;
    text: string;
    href: string;
    /** extra messages; `off` keeps one saved but not shown */
    more: { text: string; href: string; off?: boolean }[];
    /** colours of the bar: ink (black), brand (indigo) or plum */
    tone?: "ink" | "brand" | "plum" | "indigo" | "violet" | "coral" | "navy" | "paper";
    /** a lightning icon before the text */
    icon?: boolean;
    /** the first part (text) in bold */
    bold?: boolean;
    /** a countdown after the first part, to a time the owner sets here; it stops at zero and then hides */
    countdown?: { on: boolean; endsAt: string };
    /** words after the countdown, e.g. "– get everything for $99 now" */
    tail?: string;
    /** offer: the bar shows exactly while the deal (the offer) is on sale; always: until switched off; off: hidden.
     *  Missing (older saves): `enabled` plus the showFrom / showUntil window below. */
    show?: "offer" | "always" | "off";
    /** Older saves only: show the bar between these UTC ISO times; "" = no limit. */
    showFrom?: string;
    showUntil?: string;
    /** smart: everyone, but buyers don't see price or deal messages. notPaid: hidden from buyers. signedOut: only visitors who aren't signed in. */
    audience?: "smart" | "notPaid" | "signedOut";
    /** the countdown: off, to its own date (countdown.endsAt), or to the deal's end date (admin → Pricing & deal) */
    timer?: {
      mode: "off" | "date" | "deal";
      /** chips: white boxes with hundredths; chipsCalm: white boxes, no hundredths; text: plain "2d 04h 12m" */
      style: "chips" | "chipsCalm" | "text";
      /** words before the countdown, e.g. "Ends in" */
      label: string;
      /** only show the countdown in the last N days before the end; 0 = always */
      lastDays: number;
    };
    /** shorter main text for phones (under 640 px); "" = same as desktop */
    phoneText?: string;
    /** visitors can close the bar with the × (it comes back when the text changes) */
    dismissible?: boolean;
    /** the bar stays on top while scrolling */
    sticky?: boolean;
    /** pages the bar is not shown on, e.g. /pricing or /account (a path also hides everything under it) */
    hideOn?: string[];
  };
  /** The Lifetime offer box under the preview of free component pages (admin → Top bar & offers). */
  offerBox?: { enabled: boolean };
  /** Sidebar sign-up card for signed-out visitors (admin → Announcement). Text is the owner's; avatars are image URLs
   *  or, when empty, the first letter of the newest members' names. */
  signupCard: { enabled: boolean; title: string; note: string; button: string; avatars: string[]; showAvatars: boolean };
  /** Referral links made in admin → Referral links (lib/ref.ts). `to` is the page the link opens. */
  refLinks: { name: string; note: string; to: string; createdAt: string }[];
  /** Regional pricing tiers and their Creem discount codes (lib/ppp.ts). */
  ppp: PppSettings;
  /** extra admins besides ADMIN_EMAILS and user.role = admin */
  adminEmails: string[];
  /** Wall of love posts, the home hero faces and the Pricing quotes (admin → Wall of love) */
  wall: WallConfig;
};

export const DEFAULT_SETTINGS: Settings = {
  // Option B with Lifetime launch at $49 (owner 2026-11-18, Documents/Design Library Platform/PRICING-PLAN.md): yearly + Lifetime, no monthly.
  prices: { proMonthly: 0, proYearly: 39, lifetimeDeal: 49, lifetimeAfter: 99, teamMonthly: 0, teamYearly: 129, teamLifetime: 549 },
  variants: { proMonthly: "", proYearly: "", lifetimeDeal: "", lifetimeAfter: "", teamMonthly: "", teamYearly: "", teamLifetime: "" },
  externalCheckout: { proMonthly: "", proYearly: "", lifetimeDeal: "", lifetimeAfter: "", teamMonthly: "", teamYearly: "", teamLifetime: "" },
  creem: { products: { proMonthly: "", proYearly: "", lifetimeDeal: "", lifetimeAfter: "", teamMonthly: "", teamYearly: "", teamLifetime: "" }, preferContra: false },
  plans: { showPro: true, showLifetime: true, showTeamLifetime: false, teamLifetimeSeats: 10 },
  deal: { enabled: true, spotsTotal: 100, after: "price", endsAt: "", showSpots: true, showTimer: true, startsAt: "" },
  display: { strike: { proMonthly: 0, proYearly: 0, teamMonthly: 0, teamYearly: 0, lifetime: 0, teamLifetime: 0 }, lifetimeStrike: "after", showYearsOfPro: true, showDealRule: true },
  support: { email: "support@ingotui.com", contactEmail: "support@ingotui.com", notify: true },
  announcement: { enabled: true, text: "Launch deal: Lifetime for $49 instead of $99, every future update included", href: "/pricing", more: [] },
  // photos off by default (owner 2026-12-02): the home hero already shows real faces, two rows of faces read twice
  signupCard: { enabled: true, title: "", note: "", button: "Sign up", avatars: [], showAvatars: false },
  refLinks: [],
  ppp: PPP_DEFAULT,
  adminEmails: [],
  wall: DEFAULT_WALL,
};

const KV_KEY = "settings:v1";
type Key = keyof Settings;

/** All settings merged over the defaults. Cached in KV for 60 s; writes clear the cache. */
export async function getSettings(): Promise<Settings> {
  try {
    const env = await getEnv();
    const cached = await env.KV.get(KV_KEY, "json");
    if (cached) return merge(cached as Partial<Settings>);
    const db = await getDb();
    const rows = await db.select().from(schema.setting);
    const stored: Partial<Settings> = {};
    for (const r of rows) {
      try {
        (stored as Record<string, unknown>)[r.key] = JSON.parse(r.value);
      } catch {}
    }
    await env.KV.put(KV_KEY, JSON.stringify(stored), { expirationTtl: 60 });
    return merge(stored);
  } catch {
    // Build time / no bindings: defaults keep pages rendering.
    return structuredClone(DEFAULT_SETTINGS);
  }
}

function merge(stored: Partial<Settings>): Settings {
  const out = structuredClone(DEFAULT_SETTINGS) as Record<string, unknown>;
  for (const [k, v] of Object.entries(stored)) {
    const d = out[k];
    out[k] = d && typeof d === "object" && !Array.isArray(d) && v && typeof v === "object" && !Array.isArray(v) ? { ...(d as object), ...(v as object) } : v;
  }
  return out as Settings;
}

/** Replace one top-level settings group. Callers must check requireAdmin() first. */
export async function setSetting<K extends Key>(key: K, value: Settings[K]) {
  const db = await getDb();
  const env = await getEnv();
  const now = new Date();
  await db
    .insert(schema.setting)
    .values({ key, value: JSON.stringify(value), updatedAt: now })
    .onConflictDoUpdate({ target: schema.setting.key, set: { value: JSON.stringify(value), updatedAt: now } });
  await env.KV.delete(KV_KEY);
}
