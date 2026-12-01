interface CloudflareEnv {
  DB: D1Database;
  KV: KVNamespace;
  ASSETS: Fetcher;
  BETTER_AUTH_SECRET: string;
  BETTER_AUTH_URL?: string;
  /** Comma-separated emails that are always admins (bootstraps the first admin). */
  ADMIN_EMAILS?: string;
  /** Lemon Squeezy (set by the owner with `wrangler secret put`). Checkout falls back to a waitlist when missing. */
  LEMONSQUEEZY_API_KEY?: string;
  LEMONSQUEEZY_STORE_ID?: string;
  LEMONSQUEEZY_WEBHOOK_SECRET?: string;
  /** "1" lets test-mode webhook events grant plans (local testing only; never set on the live site). */
  LEMONSQUEEZY_ALLOW_TEST?: string;
  /** Creem (lib/creem.ts), set with `wrangler secret put`. creem_test_ keys use the test API. Product ids live in admin → Pricing. */
  CREEM_API_KEY?: string;
  /** Creem webhook signing secret (Developers → Webhooks), checks the creem-signature header. */
  CREEM_WEBHOOK_SECRET?: string;
  /** "1" lets test-mode Creem events grant plans (local testing only; never set on the live site). */
  CREEM_ALLOW_TEST?: string;
  /** Resend API key: lib/mail.ts sends every email through Resend when set. */
  RESEND_API_KEY?: string;
  /** Local testing only: point the revenue sync at a mock API on localhost. Ignored in production. */
  LEMONSQUEEZY_API_BASE?: string;
  /** "1" makes lib/mail.ts send nothing (local tests). Never set on the live site. */
  MAIL_DRY_RUN?: string;
  /** Key for the Contra OAuth tokens at rest (AES-GCM). Optional: falls back to BETTER_AUTH_SECRET. */
  CONTRA_TOKEN_KEY?: string;
  /** Shared secret for POST /api/internal/contra-sync (the cron). Optional: derived from BETTER_AUTH_SECRET. */
  CONTRA_SYNC_SECRET?: string;
  /** Contra username for list_products (payment-link discovery). Optional: defaults to the owner's. */
  CONTRA_USERNAME?: string;
  /** Cloudflare Email Routing send_email binding, present once the owner enables Email Routing. */
  SUPPORT_MAIL?: { send(message: unknown): Promise<void> };
  /** Cloudflare Turnstile on the sign-up form (lib/auth-guard.ts). Both must be set, or sign-up runs without it. */
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET?: string;
  /** Cloudflare Web Analytics / GraphQL (lib/analytics/cloudflare.ts). */
  CF_API_TOKEN?: string;
  CF_ZONE_ID?: string;
}
