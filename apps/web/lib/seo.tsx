import { SITE_URL as CATALOG_SITE_URL, systems, items } from "./catalog";
import { FIGMA_TOTAL } from "./figma-library";
import { CODED_TOTAL } from "./library";
import iconStats from "./icon-stats.json";

/**
 * Canonical origin for every absolute URL (canonicals, sitemap, JSON-LD, OG).
 * Set NEXT_PUBLIC_SITE_URL when the custom domain is live; until then the Workers URL is used.
 */
export const SITE = (process.env.NEXT_PUBLIC_SITE_URL || CATALOG_SITE_URL).replace(/\/$/, "");
export const SITE_NAME = "Ingot UI";
export const PUBLISHER = "Ingot UI";
export const abs = (path = "/") => SITE + (path.startsWith("/") ? path : "/" + path);

/** Date the catalogue data last changed; used as lastmod for library URLs. Bump with a data release. */
export const CATALOG_UPDATED = "2026-12-05";

export const COMPONENT_TOTAL = items.length + FIGMA_TOTAL;
export const fmt = (n: number) => n.toLocaleString("en-US");
/** Small counts written as words in copy ("Eleven dashboard design systems"). */
export const NUM_WORD: Record<number, string> = { 9: "Nine", 10: "Ten", 11: "Eleven", 12: "Twelve", 13: "Thirteen", 14: "Fourteen", 15: "Fifteen" };
export const STATS = { components: COMPONENT_TOTAL, coded: CODED_TOTAL, figma: FIGMA_TOTAL, icons: iconStats.line, systems: systems.length };

type Json = Record<string, unknown>;

/** Server-rendered JSON-LD script. `<` is escaped so content can never close the tag. */
export function JsonLd({ data }: { data: Json | Json[] }) {
  // Several nodes go out as one @graph, not a bare top-level array: some parsers (and Clarity's page scan) read
  // data["@context"] and fail on an array.
  const doc = Array.isArray(data) ? { "@context": "https://schema.org", "@graph": data.map((n) => Object.fromEntries(Object.entries(n).filter(([k]) => k !== "@context"))) } : data;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(doc).replace(/</g, "\\u003c") }} />;
}

export const ORG_ID = SITE + "/#organization";
export const WEBSITE_ID = SITE + "/#website";

export function organizationLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    // Spellings people search for, plus the old name. Google's AI Overview mixed "Ingot UI" up with a Minecraft
    // resource pack of the same name (Nov 2026); sameAs and a precise description tell it which entity this is.
    alternateName: ["IngotUI", "ingotui", "Ingot UI design systems", "Foundry UI"],
    sameAs: ["https://x.com/ingotui", "https://github.com/jubayer910/foundryui", "https://www.npmjs.com/package/ingotui", "https://www.figma.com/community/file/1707021146274870386/loopo-free-dashboard-ui-kit-figma-react-code"],
    url: SITE + "/",
    logo: abs("/logo.png"),
    description: "Ingot UI is a web design library of dashboard UI components for SaaS products: nine dashboard design systems with React and Tailwind CSS code checked against Figma, Figma libraries, icons and an MCP server for AI coding agents such as Claude Code and Cursor.",
    knowsAbout: ["Dashboard UI design", "Design systems", "React components", "Tailwind CSS", "Figma UI kits", "Model Context Protocol (MCP)"],
    founder: { "@type": "Person", "@id": "https://maniruzzamanjubayer.com/#person", name: "Maniruzzaman Jubayer", url: SITE + "/authors/maniruzzaman-jubayer" },
  };
}

export function websiteLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    alternateName: ["IngotUI", "ingotui.com"],
    url: SITE + "/",
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: SITE + "/?q={search_term_string}" },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbLd(trail: [name: string, path: string][]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
  };
}

export function faqLd(faq: { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** Strip the tiny inline markup used in post copy ([text](href), **bold**, `code`). */
export const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1");

/** Short meta description: whole words, at most n characters. */
export function clip(s: string, n = 158) {
  const t = plain(s).replace(/\s+/g, " ").trim();
  if (t.length <= n) return t;
  return t.slice(0, t.lastIndexOf(" ", n - 1)).replace(/[,;:]$/, "") + "…";
}

/** Robots value for pages that should never be in the index but whose links may be followed. */
export const NOINDEX = { index: false, follow: true } as const;

/**
 * Complete metadata for one page. Next merges openGraph/twitter shallowly, so each page
 * sets the whole object; this keeps siteName, card type and canonical consistent.
 */
export function pageMeta({ title, description, path, absoluteTitle, noindex, type = "website", published, modified, image = "/opengraph-image.jpg" }: { title: string; description: string; path: string; absoluteTitle?: boolean; noindex?: boolean; type?: "website" | "article"; published?: string; modified?: string; /** route of the segment's opengraph-image, or the site card */ image?: string }) {
  // Google shows about 60 characters of a title: add the brand only when it still fits.
  const branded = title + " | " + SITE_NAME;
  const full = absoluteTitle || branded.length > 60 ? title : branded;
  // ...and about 160 characters of a description: trim longer ones at a word boundary.
  if (description.length > 160) description = description.slice(0, 157).replace(/[\s,;:.]+\S*$/, "") + "…";
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    robots: noindex ? NOINDEX : undefined,
    // An explicit image wins over segment opengraph-image files, so pass the segment's own route.
    openGraph: { type, siteName: SITE_NAME, locale: "en_US", url: path, title: full, description, images: [{ url: image, width: 1200, height: 630, alt: full }], ...(type === "article" ? { publishedTime: published, modifiedTime: modified ?? published, authors: [SITE + "/authors/maniruzzaman-jubayer"] } : {}) },
    twitter: { card: "summary_large_image" as const, site: "@ingotui", creator: "@ingotui", title: full, description, images: [image] },
  };
}

/**
 * Sub-parts of a larger component (a modal's header or body, a table's header row).
 * Their pages stay live for people who need them, but they are thin on their own,
 * so they are noindex and left out of the sitemap.
 */
const PART_RE = /^(header|body|footer)( (modal|drawer|card)\b| row\b|,|$)/i;
export const isPart = (name: string) => PART_RE.test(name);
