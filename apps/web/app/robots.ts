import type { MetadataRoute } from "next";
import { SITE, abs } from "@/lib/seo";

/**
 * Crawl everything public. Private pages carry noindex instead of a Disallow,
 * so crawlers can see the noindex. AI answer engines are allowed on purpose:
 * being cited by them is part of the plan (see /llms.txt).
 */
/**
 * Crawl budget: Search Console (2026-11-24) showed Google spending most crawls on URLs that are not pages:
 * per-page share images, the git-ignored /library-code/ files (404 on purpose), /pricing?from=<component>
 * duplicates, login redirects with ?next= and the shadcn registry JSON. Those are kept out so the crawl goes to
 * components, systems and guides. Share images stay open to the link-preview bots, which need them.
 */
/*
 * Dec 2026: /library-preview/ and the share images are open again. The preview HTML is the live component shown in
 * an iframe on every component page; blocking it left Google rendering those pages with an empty frame where the main
 * content is. The files carry "X-Robots-Tag: noindex, indexifembedded" (public/_headers), so they render inside the
 * page but are never results of their own. Share images are what Article and og:image point at. Crawl budget only
 * matters for sites with about a million URLs, so blocking them saved nothing.
 */
const NOT_PAGES = ["/api/", "/blog-db/", "/library-code/", "/r/", "/*?from=", "/*?next=", "/*&next="];
const PREVIEW_BOTS = ["Twitterbot", "facebookexternalhit", "Facebot", "LinkedInBot", "Slackbot", "Slackbot-LinkExpanding", "WhatsApp", "TelegramBot", "Discordbot", "Pinterestbot", "redditbot", "Applebot"];

const AI_BOTS = ["OAI-SearchBot", "ChatGPT-User", "GPTBot", "Claude-SearchBot", "Claude-User", "ClaudeBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "bingbot", "DuckAssistBot", "meta-externalagent", "MistralAI-User"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: NOT_PAGES },
      // Named so the intent is explicit: AI search and assistant crawlers are welcome on every public page.
      { userAgent: AI_BOTS, allow: "/", disallow: NOT_PAGES },
      // Link previews (X, Facebook, LinkedIn, Slack, WhatsApp...) fetch the share images.
      { userAgent: PREVIEW_BOTS, allow: "/", disallow: ["/api/", "/library-code/"] },
    ],
    sitemap: [abs("/sitemap.xml"), abs("/sitemap-posts.xml")],
    host: SITE,
  };
}
