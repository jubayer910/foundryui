#!/usr/bin/env node
/**
 * SEO audit: crawl every sitemap URL (plus every internal link they contain) the way Googlebot would and fail on
 * anything that breaks the rules in docs/SEO-SYSTEM.md. Run against a local production build before every deploy:
 *
 *   npx next build && npx next start -p 3311 &
 *   node scripts/seo-audit.mjs http://localhost:3311          (exit 1 if a blocking rule fails)
 *   node scripts/seo-audit.mjs https://ingotui.com            (audit the live site)
 *
 * Writes the full report to seo-audit-report.json next to this script's working directory.
 */
import { writeFileSync } from "node:fs";

const BASE = (process.argv[2] || "http://localhost:3311").replace(/\/$/, "");
const SITE = "https://ingotui.com";
const UA = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";
const CONC = 12;
const local = (u) => u.replace(SITE, BASE);
const canon = (u) => u.replace(BASE, SITE);

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");
const pick = (html, re) => { const m = html.match(re); return m ? decode(m[1]) : null; };

async function fetchPage(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(local(url), { headers: { "user-agent": UA }, redirect: "manual" });
      const html = res.status === 200 && (res.headers.get("content-type") || "").includes("html") ? await res.text() : "";
      return { status: res.status, location: res.headers.get("location"), xrobots: res.headers.get("x-robots-tag"), html };
    } catch (e) { if (i === 2) return { status: 0, error: String(e), html: "" }; }
  }
}

function analyse(url, r) {
  const h = r.html;
  const head = h.slice(0, h.indexOf("</head>") + 7);
  const robotsMetas = [...head.matchAll(/<meta name="robots" content="([^"]*)"/g)].map((m) => m[1]);
  const noindex = robotsMetas.some((c) => /noindex/.test(c)) || /noindex/.test(r.xrobots || "");
  const body = h.slice(h.indexOf("<body"));
  const main = (body.match(/<main[\s\S]*<\/main>/) || [body])[0];
  const text = decode(main.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>|<nav[\s\S]*?<\/nav>/g, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
  const ld = [];
  let ldErrors = 0;
  for (const m of h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { ld.push(JSON.parse(m[1])); } catch { ldErrors++; }
  }
  const types = new Set();
  const walk = (n) => { if (Array.isArray(n)) n.forEach(walk); else if (n && typeof n === "object") { if (n["@type"]) [].concat(n["@type"]).forEach((t) => types.add(t)); Object.values(n).forEach(walk); } };
  walk(ld);
  const links = [...new Set([...body.matchAll(/<a [^>]*href="(\/[^"#?]*|https:\/\/ingotui\.com\/[^"#?]*)/g)].map((m) => (m[1].startsWith("/") ? SITE + m[1] : m[1]).replace(/\/$/, "") || SITE))];
  const imgs = [...body.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  return {
    url, status: r.status, location: r.location,
    title: pick(head, /<title>([^<]*)<\/title>/),
    description: pick(head, /<meta name="description" content="([^"]*)"/),
    canonical: pick(head, /<link rel="canonical" href="([^"]*)"/),
    robotsMetas, noindex,
    h1: (body.match(/<h1[\s>]/g) || []).length,
    words: text ? text.split(" ").length : 0,
    bytes: h.length,
    ldErrors, types: [...types],
    links,
    imgNoAlt: imgs.filter((t) => !/\balt=/.test(t)).length,
    ogImage: pick(head, /<meta property="og:image" content="([^"]*)"/),
  };
}

async function pool(list, fn) {
  const out = []; let i = 0;
  await Promise.all(Array.from({ length: CONC }, async () => { while (i < list.length) { const k = i++; out[k] = await fn(list[k], k); } }));
  return out;
}

const sm = await (await fetch(BASE + "/sitemap.xml")).text();
const sitemap = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim().replace(/\/$/, "") || SITE);
const inSitemap = new Set(sitemap);
console.log("sitemap URLs:", sitemap.length);

const pages = await pool(sitemap, async (u, k) => { if (k % 200 === 0) process.stdout.write(`  ${k}\n`); return analyse(u, await fetchPage(u)); });

// Every internal link target not in the sitemap: fetch once to find broken links and noindex/indexable leaks.
const extra = [...new Set(pages.flatMap((p) => p.links))].filter((u) => !inSitemap.has(u) && !/\/(api|r|library-code|library-preview|_next)\//.test(u) && !/\.(png|jpe?g|webp|svg|txt|json|xml|zip|ico)$/.test(u));
console.log("other linked URLs:", extra.length);
const others = await pool(extra, async (u) => analyse(u, await fetchPage(u)));

const inbound = new Map();
for (const p of [...pages, ...others]) for (const l of p.links) if (l !== p.url) inbound.set(l, (inbound.get(l) || 0) + 1);

const issues = {}; // rule -> [details]
const add = (rule, d) => (issues[rule] ??= []).push(d);
const BLOCK = new Set(["sitemap-not-200", "sitemap-noindex", "sitemap-canonical-mismatch", "missing-title", "missing-description", "broken-internal-link", "jsonld-parse-error", "no-h1", "duplicate-title", "indexable-not-in-sitemap", "fake-rating-schema"]);

for (const p of pages) {
  if (p.status !== 200) { add("sitemap-not-200", `${p.status} ${p.url} ${p.location ?? ""}`); continue; }
  if (p.noindex) add("sitemap-noindex", p.url);
  const c = p.canonical && (p.canonical.startsWith("/") ? SITE + p.canonical : p.canonical).replace(/\/$/, "");
  if (!c) add("missing-canonical", p.url); else if (c !== p.url) add("sitemap-canonical-mismatch", `${p.url} -> ${c}`);
  if (!p.title) add("missing-title", p.url); else if (p.title.length > 65) add("title-over-65", `${p.title.length} ${p.url}`);
  if (!p.description) add("missing-description", p.url); else if (p.description.length < 70) add("description-under-70", p.url);
  if (p.h1 === 0) add("no-h1", p.url); else if (p.h1 > 1) add("multiple-h1", `${p.h1} ${p.url}`);
  if (p.ldErrors) add("jsonld-parse-error", p.url);
  if (p.types.includes("AggregateRating") || p.types.includes("Review")) add("fake-rating-schema", p.url);
  if (p.words < 150) add("thin-under-150-words", `${p.words} ${p.url}`);
  if (p.bytes > 1_000_000) add("html-over-1mb", `${Math.round(p.bytes / 1024)}KB ${p.url}`);
  if (p.imgNoAlt) add("img-missing-alt", `${p.imgNoAlt} ${p.url}`);
  if (!p.ogImage) add("missing-og-image", p.url);
  if (!inbound.get(p.url) && p.url !== SITE) add("orphan-in-sitemap", p.url);
}
for (const p of others) {
  if (p.status === 404 || p.status >= 500 || p.status === 0) add("broken-internal-link", `${p.status} ${p.url} (linked from ${[...pages, ...others].filter((q) => q.links.includes(p.url)).slice(0, 2).map((q) => q.url).join(", ")})`);
  else if (p.status === 200 && !p.noindex) {
    const c = p.canonical && (p.canonical.startsWith("/") ? SITE + p.canonical : p.canonical).replace(/\/$/, "");
    if (c === p.url) add("indexable-not-in-sitemap", p.url);
  }
}
const dup = (key, rule) => {
  const m = new Map();
  for (const p of pages) if (p.status === 200 && p[key]) m.set(p[key], [...(m.get(p[key]) || []), p.url]);
  for (const [v, us] of m) if (us.length > 1) add(rule, `${us.length}x "${v}" ${us.slice(0, 3).join(" ")}`);
};
dup("title", "duplicate-title");
dup("description", "duplicate-description");

const summary = Object.fromEntries(Object.entries(issues).map(([k, v]) => [k, v.length]));
writeFileSync("seo-audit-report.json", JSON.stringify({ base: BASE, at: new Date().toISOString(), summary, issues, pages: pages.map(({ links, ...p }) => ({ ...p, inbound: inbound.get(p.url) || 0 })) }, null, 1));
console.log("\nRULE                              COUNT  BLOCKS DEPLOY");
for (const [k, n] of Object.entries(summary).sort()) console.log(k.padEnd(34), String(n).padStart(5), BLOCK.has(k) ? "  yes" : "");
for (const [k, v] of Object.entries(issues)) { console.log("\n# " + k); v.slice(0, 6).forEach((d) => console.log("  " + d)); }
const blocking = Object.keys(issues).filter((k) => BLOCK.has(k));
console.log(blocking.length ? `\nFAIL: ${blocking.join(", ")}` : "\nPASS: no blocking issues");
process.exit(blocking.length ? 1 : 0);
