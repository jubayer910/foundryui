# SEO system for ingotui.com

The rules every page, post and deploy follows, written after the drop of Nov 27, 2026. Read this before you add pages,
write a post, change robots.txt or the sitemap, or deploy. Run the check at the end before every deploy.

## 1. What happened (Nov 27, 2026)

| Date | Event |
|---|---|
| Nov 10 | 21 guides published on one day; Google's November core update starts |
| Nov 20 | 5 more guides |
| Nov 24 | 10 more "10 best X design examples" guides on one day, all from one template, every "best" example our own component. robots.txt starts blocking the component preview iframes and share images. Core update finishes |
| Nov 26 | 72 more component pages |
| Nov 27 | Impressions fall from 500 to 770 a day to about 50. Home page holds (position 2.5 to 3.9); guides fall from position 8 to 19 to 47 to 79 |

No manual action, no security issue, no crawl error. Google re-rated the site's quality after the core update. The causes, most likely first:

1. **Self-serving "best" lists.** "10 best dashboard UI kits" had 9 of its 13 kits from Ingot UI; ten "10 best X examples" posts listed only our own components as "the best". Google's reviews and helpful-content systems demote rankings that exist to sell the publisher's product.
2. **Content at scale.** 39 guides in 17 days, many from one template, under no named author. That pattern matches Google's "scaled content" policy, whether a person or AI writes it.
3. **Thousands of thin, templated pages.** About 2,300 component pages in the sitemap, about 950 of them fragments ("Field, To", a 34 px strip, one list row). Google had already left 2,200 URLs as "crawled / discovered, not indexed". A large share of low-value pages lowers how Google rates the whole site.
4. **No author and no trust signals.** Guides were "By Ingot UI", with no person, no credentials and no disclosure.
5. **No backlinks.** Search Console showed 0 external links. With no outside trust, a sudden quality question hits harder.
6. **Rendering blocked.** robots.txt blocked `/library-preview/`, the iframe holding each component page's main content, so Google saw an empty frame.

## 2. Hard rules (never break these)

These follow Google Search Essentials, the spam policies and the helpful-content guidance. If a tactic is not clearly allowed, we don't do it.

**Content**
- **No self-serving "best" lists.** A "best X" or "top X" list must contain real third-party options. Our own product appears at most once, labelled "(our product)", with the same "Best for" and "Watch out for" treatment as the others.
- A post that shows only our own components is a showcase, not a ranking. Title it "10 dashboard sidebars with Figma and code", never "10 best sidebars".
- Every Lists and Comparisons page shows the disclosure (`components/site/blog/post-article.tsx`; compare pages have their own).
- **Pace:** at most 2 new guides a week. Never publish a batch from one template on one day.
- Every guide needs something only we can say: real build notes, measurements, screenshots from our systems, mistakes we made. If a post could be written by anyone from the top 10 results, don't publish it.
- **Honest years:** a year in a title is the current year, and only when the content was checked that year. No "for 2027" before January 2027.
- **Honest dates:** bump `updated` only for a substantive change to the content, never for a title tweak or to look fresh.
- No fake reviews, testimonials, ratings or `AggregateRating` schema. The Wall of love shows only real public posts, linked to the original.
- Third-party facts come from the vendor's own site. No prices for other products, since they go stale.

**Author and trust (E-E-A-T)**
- Every guide and comparison is by a named person: `AUTHOR` in `apps/web/lib/author.ts` (Maniruzzaman Jubayer, maniruzzamanjubayer.com).
- The Person `@id` is the same one the author's own site publishes, `https://maniruzzamanjubayer.com/#person`. Keep both sites in step.
- Article schema `author` is always the Person (`authorLd()`), never the Organization.
- No Wolfpixel bylines or client-work claims on ingotui.com.

**Index control**
- A page is in the sitemap if and only if it is indexable (200, self-canonical, no noindex). The audit enforces this.
- Thin component pages are noindex and out of the sitemap, but stay live for people, the CLI and the MCP server. The rule lives in `apps/web/lib/index-policy.ts`:
  - Figma items with no React code
  - instance names ("Part, Value")
  - strips under 60 px tall or 120 px wide
  - small pieces under 40,000 px² (KPI cards under 25,000 px²)
  - same-name duplicates in one system (the largest one is kept)
  - helpers such as `cx`
- A new kind of programmatic page (one template × many items) needs unique, useful content on every page before it goes in the sitemap. If unsure, ship it noindex first and open it up page by page.
- Sub-parts (`isPart` in `lib/seo.tsx`) stay noindex.
- Related links on component pages point only at indexable pages.

**Crawling and rendering**
- Never block in robots.txt anything a page needs to render: preview iframes, CSS, JS, images, share images.
- To keep a resource out of results, use `X-Robots-Tag: noindex` in `public/_headers` (plus `indexifembedded` for iframes), not a Disallow.
- Disallow is only for URLs that are not pages at all: `/api/`, `/blog-db/`, `/library-code/`, `/r/`, and the query duplicates `?from=` and `?next=`.
- Crawl budget does not matter at our size (it matters around a million URLs). Don't block things "to save crawl budget".
- http and www redirect to https://ingotui.com with one 301 or 308, and every canonical is absolute https.

**Titles and descriptions**
- Every title is unique across the sitemap and at most 60 characters (the brand suffix is added only if it fits). Component titles carry the system name.
- Every description is unique, 70 to 160 characters, and says what the page actually holds.
- One H1 per page.

**Visuals and tables** (owner rule, Dec 5 2026)
- Comparisons and lists show a screenshot of each other tool's homepage header, captured by us from its official site. Each shot has a "Source: vendor.com, captured Mon YYYY" caption and a link, and is re-captured when the post is updated.
- Compare options in a `table` block, not paragraphs. Tables must stand out: a header fill, 14px text, check and cross icons, a sticky first column on mobile.
- Custom images (diagrams, mockups, illustrations) are made in our design system, from Ingot tokens and components, and rendered to PNG or WebP. No stock images or off-style AI images. Every image has descriptive alt text.
- Link each third-party tool to its official site on its first mention (an editorial link, not nofollow). Cite sources for facts. Don't repeat Ingot UI links all through a post. Paid or affiliate links use `rel="sponsored"`.

**Blog quality checklist** (owner rule, Dec 9 2026). Every new or upgraded post meets all of these before it ships.

*Pace*
- 2 new posts and 1 upgrade a week. Never one a day, never several on one day. A new, low-authority site that suddenly publishes many posts risks Google's scaled-content policy.
- After 4 weeks of rising Search Console impressions, the pace may go to 3 a week.
- Pick each keyword from Semrush data (volume, KD under 30, a first page without big brands). Check who ranks before writing, and log the pick in the current `docs/SEO-AUDIT-*.md`.

*Structure*
- Answer first: the opening 2 to 3 sentences answer the query directly.
- Author byline, published date and updated date. Bump `updated` only for a substantive change.
- Table of contents from the H2s. One H1. A clear H2 for each question the searcher has.
- Length follows the intent, usually 1,500 to 3,000 words, with no filler.

*Proof and visuals*
- At least 3 to 5 real images: our own screenshots of a tested build, and the official-site screenshots of each other tool in comparisons (`img` and `site` blocks).
- At least 2 tables: comparison, features, who each option is for.
- First-hand experience: something we actually ran, built or measured, with the date. Show what worked and what didn't.
- Steps, code or prompts in copyable `code` blocks where the reader will act on them.
- Every image has descriptive alt text. Check the page on mobile (tables scroll, nothing overflows).

*Reader first*
- Write for the reader's task, not for us. Our product appears once, labelled "(our product)", plus at most one CTA.
- Say plainly where another tool is the better choice. Name our own gaps.
- End with a "which one should you pick" section that matches options to situations, then a FAQ of 3 to 5 questions.

*Links*
- 3 to 5 internal links with descriptive anchors, to indexable pages, plus one link back to the new post from an older related post.
- Link each third-party tool to its official site on first mention, and cite sources for facts.

*Before it ships*
- `npx tsc --noEmit` passes, the post is checked on localhost on desktop and mobile, and seo-audit prints PASS.
- Deploy only when the owner says so; then send the new URLs to IndexNow.

**Links**
- Never buy links, swap links or use link networks or PBNs. No paid guest posts without `rel="sponsored"`.
- Earn links: the author's own site, GitHub, npm, Figma Community, Product Hunt, honest directory listings (G2, Capterra), useful guest articles, and open-source work people cite.

**Changes**
- No knee-jerk overhauls after a ranking drop. Change one class of thing, write down the date in section 6, and wait 2 to 4 weeks before judging.
- Don't change URLs of pages that rank. If one must change, add a 301 redirect.

## 3. Before every deploy

1. Build: `cd apps/web && npx next build`
2. Start it: `npx next start -p 3311`
3. Audit: `node scripts/seo-audit.mjs http://localhost:3311`. It must print PASS. These rules block a deploy:
   - a sitemap URL that is not 200, is noindex or has a canonical pointing elsewhere
   - a missing title or description, or a duplicate title
   - no H1, or a JSON-LD parse error
   - a broken internal link
   - an indexable page left out of the sitemap
   - rating or review schema
4. Read the warnings (thin pages, long titles, duplicate descriptions, orphans) and fix the new ones.
5. Check D1 migrations, then deploy from the main checkout (see the deploy notes).
6. After a deploy that adds or changes many URLs, run `node scripts/indexnow-sitemap.mjs`.

## 4. Search Console routine

**Weekly:**
- Performance by page: compare against the last 28 days and look for a page that lost more than 50%.
- Page indexing: watch the "crawled / discovered, not indexed" counts. They should fall as the thin pages leave.
- Manual actions and security issues: both must say none.

**Monthly:**
- Links: count external linking sites. Goal: 1 or more new real linking sites a month.
- Re-run `node scripts/seo-audit.mjs https://ingotui.com` on the live site.

**After every Google core update** (search "Google core update" and the month):
- Wait a full week after it finishes.
- Compare the week after with the week before.
- Change nothing in a panic; check this document first.

## 5. Recovery plan (from Dec 2026)

1. **Deployed fixes** (commit 5d2863b and the follow-up):
   - real author
   - disclosure on lists and comparisons
   - fair lists
   - honest titles and years
   - about 950 thin pages noindexed
   - robots.txt fixed
   - unique titles
2. **Next 4 weeks:**
   - Publish no batch content.
   - Upgrade the guides that ranked (best-dashboard-ui-kits, admin-dashboard-templates-nextjs, dashboard-design-best-practices, ai-agent-dashboard-design, kpi-card-examples, sidebar-design-examples) with first-hand material: build notes, real numbers, the author's own examples.
3. **Links** (owner):
   - a link to ingotui.com from maniruzzamanjubayer.com (projects page) and the LinkedIn profile
   - GitHub README and npm page linking home
   - Product Hunt launch
   - G2 profile once approved (then add it to `sameAs` in `lib/seo.tsx`)
   - 2 or 3 genuine guest articles on design or dev sites
4. **Performance:** the home page sends about 1.26 MB of catalogue data to the browser. Load the library list on demand so the HTML drops under 300 KB.
5. **Re-index:**
   - After the deploy, request indexing for the 10 posts whose titles changed, then run the IndexNow script.
   - Resubmit the sitemap in Search Console.
6. **Realistic timing:** quality re-assessment shows over weeks, and often only at the next core update (one was announced for December 2026). Judge results 4 to 6 weeks after the deploy, not after days.

## 6. Change log

| Date | Change | Commit |
|---|---|---|
| 2026-11-24 | robots.txt blocks previews and share images (reverted Dec 5) | 34112b7 |
| 2026-12-05 | Author, thin-page noindex, robots fix, disclosure | 5d2863b |
| 2026-12-05 | Fair lists, honest titles and years, unique component titles, audit script, this document | 830507b |
| 2026-12-05 | Blog meta author is the Person. Deployed (live audit PASS), sitemap resubmitted, IndexNow 1,403 URLs, indexing requested for best-dashboard-ui-kits, admin-dashboard-templates-nextjs, sidebar-design-examples, kpi-card-examples and the author page | aad9906 |
| 2026-12-05 | Blog redesign (Musemind-style index and post), stronger tables, official-site hero screenshots in all 9 comparison posts. Live audit PASS, IndexNow for /blog and the 9 posts | cc48a2c |
| 2026-12-07 | Email marketing dashboard guide: platform comparison table and official-site shots (Mailchimp, Klaviyo, HubSpot, Brevo). Live audit PASS, IndexNow | a5671f0 |
| 2026-12-09 | Semrush + GSC audit (docs/SEO-AUDIT-2026-12-09.md); new post claude-admin-dashboard-template; img block. Live audit PASS, IndexNow | d4bb5331 |
| 2026-12-09 | Blog quality checklist added to section 2 (pace 2 new + 1 upgrade a week) | this commit |
| 2026-12-11 | New post dark-mode-dashboard-design (10 systems light vs dark, measured contrast, Linear + Vercel shots); linked from dashboard-design-system-tailwind-tokens (stale dark mode FAQ fixed). Semrush session unauthorized, used Dec 9 audit figures. Deploy needed 3 upload attempts. Live audit 200, IndexNow | b26d41e7 |
| 2026-12-14 | New post design-system-examples (Material, Carbon, Atlassian, Polaris, Primer, GOV.UK, Fluent 2, Spectrum: code, tokens, Figma kit, licence table; npm data pulled Dec 14; 3 own screens). Linked from dashboard-design-system-tailwind-tokens. Semrush session unauthorized again, used Dec 9 audit figures (720 / KD 15) and a web search for the SERP. Capture script hides GOV.UK-style cookie banners. Live audit PASS, IndexNow 200 | 8906c498 |
| 2026-12-16 | Upgrade analytics-dashboard-design: definition and types table, what GA4, Mixpanel, Amplitude and PostHog put first (official-site shots, table from vendor docs read Dec 16), measured zone heights of the Loopo analytics page, customization levels table, which-to-pick section, licence FAQ fixed to MIT. Linked from kpi-card-examples. Semrush session unauthorized again, used Dec 9 figures (1,300 / KD 13) and GSC queries. Local audit PASS. Held at first because other sessions' uncommitted files sat in apps/web; deployed the same day on the owner's go-ahead. Live 200, IndexNow sent | 3d6a35da |
