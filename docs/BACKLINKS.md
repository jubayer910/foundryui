# Backlink plan for ingotui.com

The rules are in `docs/SEO-SYSTEM.md` section 2, under Links. In short: earn links, never buy them, never swap them,
and never use link networks. Each link below is one a real person would follow to find Ingot UI.
Tick an item when it is live, and log the date in the table at the end.

## A. Links we control (do these first, about 1 hour)

| # | Where | What to add | Who |
|---|---|---|---|
| 1 | maniruzzamanjubayer.com | Ingot UI project page and home link (prompt in section C) | owner, in that project's chat |
| 2 | LinkedIn profile | Featured link to ingotui.com; Experience entry "Founder, Ingot UI" with the URL | owner |
| 3 | X bio (@jubayer6910) | Website field set to ingotui.com | owner |
| 4 | GitHub repo jubayer910/foundryui | README top link plus the repo "Website" field set to ingotui.com | Claude can draft, owner pushes |
| 5 | npm package (packages/cli) | `homepage: "https://ingotui.com"` in package.json, live on the next publish | Claude |
| 6 | Figma Community (Loopo file and profile) | Description first line: "Code and docs: https://ingotui.com/systems/loopo"; profile website field | owner |
| 7 | Behance and Dribbble profiles | Website field; a short Ingot UI project linking to the site | owner |
| 8 | dev.to and Indie Hackers profiles | Website field; Indie Hackers product page | owner |

## B. Earned links (researched 2026-12-05; one or two a week, never in a batch)

Copy for every form: `docs/backlinks/listing-kit.md`.

**Submission queue, in order**

| # | Target | How | Who | Status |
|---|---|---|---|---|
| 1 | GitHub repo README and npm README | committed e4914ea; needs `git push`, and the npm README needs the next `npm publish` of packages/cli | Claude pushes on OK; owner publishes npm | GitHub done 2026-12-05; npm on next publish |
| 2 | Official MCP Registry (`com.ingotui/ingot-ui`) | Domain proof already live at /.well-known/mcp-registry-auth. Run `brew install mcp-publisher`, then `MCP_PRIVATE_KEY=$(cat ~/.config/ingotui/mcp-registry-key.hex) mcp-publisher login http --domain ingotui.com`, then `mcp-publisher publish` in apps/mcp | Claude on OK | done 2026-12-05 (com.ingotui/ingot-ui 1.0.0) |
| 3 | Glama connectors | Imported from the registry within an hour, automatically. Then claim it with a token in /.well-known/glama.json | automatic, then Claude | after #2 |
| 4 | PulseMCP | New submissions paused; it imports from the registry when it reopens | automatic | after #2 |
| 5 | awesome-shadcn-ui | Form at awesomeshadcn.dev (opens a PR). Section Registries. Row: `\| ingot-ui \| Dashboard design systems installable with the shadcn CLI; Loopo is free, other systems are paid. \| [Link](https://ingotui.com) \|` | owner (GitHub sign-in) | ready |
| 6 | Smithery | smithery.ai/new with the endpoint URL. OAuth returns 401, which is what it expects | owner (account) | ready |
| 7 | mcp.so | mcp.so/submit, type Remote Server. Free review; don't pay the $39 | owner | ready |
| 8 | mcpservers.org | mcpservers.org/submit, tick remote, registry name com.ingotui/ingot-ui. Free; don't pay | owner | ready |
| 9 | AlternativeTo | Suggest new application, as an alternative to shadcn/ui, Untitled UI and Tailwind Plus. No links in the description | owner (account) | ready |
| 10 | Uneed, SaaSHub | Free queue. Uneed keeps the link only if the launch gets upvotes | owner | later |
| 11 | awesome-remote-mcp-servers | PR after the Glama badge exists. Its CI needs `initialize` to answer; our server returns 401 without auth, so check this before opening the PR | Claude on OK | blocked: check CI |

**Stay off (their rules exclude us):**
- aniftyco/awesome-tailwindcss: no freemium products, no AI-assisted PRs.
- punkpeye/awesome-mcp-servers: remote-only servers go to the sister list.

**Weak fit, skip for now:**
- awesome-react-components: a PR must also remove a stale entry, and paid kits are unclear.
- awesome-design-systems: lists company design systems.

**Community and guest posts** (as before):
- Show HN only with something new to show.
- A dev.to article with `canonical_url`.
- Guest articles on LogRocket, Smashing or SitePoint, with first-hand build stories.
- Qwoted or Featured.com expert quotes.

## C. Prompt for the maniruzzamanjubayer.com project

Paste the block below into that project's chat as it is.

```text
Add Ingot UI to this site as a real project of mine, so people and search engines can see I built it and follow a link to it. Keep this site's existing design, components and tone. Don't redesign anything else.

1. New page: /projects/ingot-ui (or the site's existing project or case-study route, if one exists; follow that pattern).
   - Title: "Ingot UI: dashboard design systems in Figma and React"
   - Meta description (about 150 characters): "Case study: how I built Ingot UI, nine dashboard design systems in Figma and React, with every generated component checked against its Figma design."
   - Sections, in this order:
     a) Intro (2-3 sentences). I'm the founder. Ingot UI (https://ingotui.com) is a library of nine dashboard design systems built from real product screens. Every React component is checked against its Figma original before it ships.
     b) My role: product design, design engineering, front end (Next.js, React, Tailwind), and the Figma-to-code pipeline.
     c) The problem: dashboard kits look good in Figma but drift from the code.
     d) What I built: the design systems; a pixel-match check of the code against Figma; a CLI and an MCP server so AI coding agents can use the components. Use only facts from ingotui.com; don't invent numbers. If you need a figure, open ingotui.com and take it from there.
     e) Visuals: 3-4 screenshots of ingotui.com (home, a system page such as https://ingotui.com/systems/loopo, a component page). Take them from the live site, save them in this project, and give each one descriptive alt text.
     f) Links. Plain, followed links (no rel="nofollow"), with descriptive anchor text:
        - "Visit Ingot UI" -> https://ingotui.com
        - "Free Loopo design system" -> https://ingotui.com/systems/loopo
        - "Dashboard design guides" -> https://ingotui.com/blog
        - "My author page on Ingot UI" -> https://ingotui.com/authors/maniruzzaman-jubayer
2. Add an Ingot UI card to the projects or work list on the home page, linking to the new page. Also add one plain sentence to the About section: "I founded Ingot UI (link), a library of dashboard design systems in Figma and React."
3. Structured data. Keep the existing Person node and its @id "https://maniruzzamanjubayer.com/#person"; never change that id.
   - Add to it:
     "worksFor": {"@type":"Organization","@id":"https://ingotui.com/#organization","name":"Ingot UI","url":"https://ingotui.com"}
   - Add "https://ingotui.com/authors/maniruzzaman-jubayer" to its sameAs.
   - On the new page, add a CreativeWork (or WebPage with about) whose creator is {"@id":"https://maniruzzamanjubayer.com/#person"} and whose url is https://ingotui.com.
4. Add the new page to the sitemap. Make it indexable and self-canonical, with one H1.
5. Rules:
   - Don't add pages or links that exist only for SEO.
   - No hidden text.
   - No "partner", sponsored or swapped links.
   - No fake reviews or ratings.
   - No AggregateRating schema.
6. Build, check the page on localhost and show me before you deploy. Deploy only when I say so.
```

**Progress tracker:** `docs/backlinks/tracker.csv` is the owner's progress list. The Google Sheet [Ingot UI - Backlink tracker](https://docs.google.com/spreadsheets/d/1_Xg3K9uCTRb7B-OOJBVgQqb3djip8hZtu4m3HSs7xpM/edit) (account jubayer@ingotui.com) reads it with IMPORTDATA from the raw GitHub URL, so a push updates the sheet within about an hour. After every new submission or status change, update that row there too, in the same commit as this file.

## E. Ahrefs link gap (researched 2026-12-09)

Sign-in queue with ready copy: `docs/backlinks/OWNER-QUEUE.md` (2026-12-10).

**Where we stand (Ahrefs, ingotui.com, subdomains):**
- DR 26, 723 backlinks from 675 referring domains.
- Almost all of them are auto-generated spam directories, which Google ignores (see `docs/SEO-AUDIT-2026-12-09.md`).
- Filtered to dofollow plus "Best links: no spam", only **11 real domains** link to us: Figma Community (DR 92), AppSumo (83), Raindrop (70), MCP Marketplace (28), allMCPservers (23), Claude MCP (17), uidesignprompts (16), SkillsRegistry (5), claudecode.directory (3.8), maniruzzamanjubayer.com (1.1) and UIPicks (0).
- Ahrefs shows 0 organic keywords. It sees none of our positions yet; GSC is the source for rankings.

**Link intersect:** 699 domains link to both shadcnblocks.com and untitledui.com but not to us. The real, free, rule-safe ones are below. Each needs a real listing, launch or article, never a bought link.

| Tier | Target (DR) | How we earn it | Who |
|---|---|---|---|
| 1 | 21st.dev (73) | Publish free Loopo components to the 21st.dev community registry (shadcnblocks has 32 links from there). Pack ready: `docs/backlinks/21st-dev/README.md` (5 components, 2026-12-09) | owner signs in and pastes |
| 1 | LobeHub MCP (76) | Submit the MCP server (lobehub.com/mcp, from the GitHub repo); listing links to the site | owner (GitHub sign-in) |
| 1 | Glama (79) | Connector page already exists; claim it: owner signs in on Glama, gets the token, Claude adds /.well-known/glama.json | owner + Claude |
| 1 | Product Hunt (92) | The launch already being prepared in the ph-launch session | owner |
| 1 | Indie Hackers (82) | Product page plus one honest build/revenue post (untitledui has 29 links there) | owner |
| 1 | SaaSHub (82), Uneed (77), TinyLaunch (75) | Free listings, queue B #10; add TinyLaunch | owner |
| 2 | daily.dev (77), Hashnode (83) | Cross-post blog guides with canonical_url to ingotui.com; daily.dev picks up the Hashnode or dev.to feed | owner account, Claude writes |
| 2 | Prototypr (78) | One first-hand design article (e.g. how the 9 systems' dark modes were built) | owner submits, Claude drafts |
| 2 | Crunchbase (91), Brandfetch (74), Bluesky (94) | Company profile, brand profile, social profile with the website field | owner |
| 2 | are.na (85) | A channel of our system screenshots, each block linking to its page | owner |
| 3 | Galleries and roundups: minimal.gallery (61), curated.design (52), uithings (52), cssauthor (62), htmlrev (59), postmake (64), coliss (65, Japanese) | Submit the free Loopo kit or site where the gallery takes submissions; pitch roundup authors only with something new | owner submits |
| 3 | bestofjs (54), trendshift (66), project-awesome (52) | Only list open-source GitHub repos with stars; possible later if the free Loopo kit gets a public repo | later |

**Do not touch:** the 40+ `*.store` / `*.shop` "seoexpress", "link-baron", "rank-forge" domains and buybacklinks.agency. They are paid link networks that competitors also carry; they break Google's rules.
**Not targets:** competitors (themeselection, tailgrids, craftwork) and sites that only scrape (siteprice, c99.nl).

**Link intersect v2 (2026-12-10):** tremor, tailadmin, magicui, flowbite, shadcnblocks and untitledui, dofollow only, at least 3 of 6 linking, we not linked: 1,751 domains, mostly spam. rel checked on real listing pages:

| Target | Free route | Dofollow | Verdict |
|---|---|---|---|
| Tailwind Weekly | "submit a link" form forms.gle/2WhynnUkJTHkM7746 (or @vivgui on X) | yes (no rel) | do now |
| Web Tools Weekly | DM @LouisLazaris on X/Bluesky, Mon-Tue (webtoolsweekly.com/submit) | yes | do now |
| Dezi (dezi.gallery) | Submit button, category Design System | yes (noopener) | do now |
| htmlrev | htmlrev.com/contact.html; only free for commercial use, live preview, no gate | yes (no rel) | do now, Loopo only (MIT) |
| cssauthor | pitch a roundup via /contact/ or a 500+ word guest post via /write-for-us/ | yes (noopener) | pitch |
| bestofjs | GitHub issue, needs 100+ stars | yes | later: Loopo repo stars |
| FrontAtlas | GitHub issue on Keiichi4414/frontatlas-data, about 50+ stars | yes | later |
| libhunt, trendshift, deepwiki, softono | auto from GitHub, links to the repo, not to us | n/a | low value |
| betterlaunch (indiehub), isthereanytool | dofollow only for $9 | paid | skip (no paid links) |
| ogblocks, readmedium, ui-skills, are.na | competitor / scraper / repo-only / self-posted | n/a | skip |

Before any GitHub route: set the Loopo repo's Website field to https://ingotui.com.

Re-check in Ahrefs every 4 weeks with the same filters (dofollow, Best links: no spam, one link per domain). Goal: 11 real domains now, 25 by the end of January.

## D. Log

| Date | Link | Status |
|---|---|---|
| 2026-11-24 | Figma Community Loopo file | live (check that the description link is present) |
| 2026-12-05 | GitHub repo README (github.com/jubayer910/foundryui) | live |
| 2026-12-05 | Official MCP Registry, com.ingotui/ingot-ui | live |
| before 2026-12-09 | AppSumo listing, MCP Marketplace, allMCPservers, Claude MCP registry page, SkillsRegistry, claudecode.directory, uidesignprompts.com, UIPicks, Raindrop (kidow), maniruzzamanjubayer.com case study | live (found in Ahrefs 2026-12-09) |
| 2026-12-10 | mcpservers.org free listing (Ingot UI, remote, OAuth) | submitted, review within 2 weeks |
| 2026-12-10 | awesome-shadcn/ui (awesomeshadcn.dev, dofollow): Ingot UI under Registries | PR #844 opened, waiting for merge |
| 2026-12-10 | Uneed (DR 77): Ingot UI product page | free launch scheduled 2027-08-06 (dofollow needs upvote score 20) |
| 2026-12-10 | Indie Hackers (DR 82): indiehackers.com/product/ingot-ui | live |
| 2026-12-10 | AlternativeTo: Ingot UI, alternative to shadcn-ui, Untitled UI, Tailwind Plus | in free review queue (can take long) |
| 2026-12-10 | 21st.dev (DR 73): all 5 components (Capsule Bars, KPI Card, Trend Line with Highlight, Donut Chart, Ranked List) | live (CLI status published, pages load, rechecked 2026-12-10); profile links ingotui.com |
| 2026-12-10 | 21st.dev: Send-Time Heatmap (https://21st.dev/@mhjubayer910/components/send-time-heatmap) | live (published via CLI) |
| 2026-12-16 | 21st.dev: Cohort Retention Grid (https://21st.dev/@mhjubayer910/components/cohort-retention-grid) | live (published via CLI) |
| 2026-12-10 | TinyLaunch (DR 75): Ingot UI, free launch | waiting for approval, goes live 2027-01-11 (dofollow only if top 3 or badge; we use no badge) |
| 2026-12-10 | Glama (DR 79): connector com.ingotui/ingot-ui claimed | ownership verified by DNS TXT `_glama-claim` |
| 2026-12-10 | Recheck (live pages, rel checked in Chrome) | dofollow: 21st.dev profile (website set to ingotui.com, rel=noopener). nofollow: Indie Hackers, AlternativeTo (page live, listing still waiting for review), SaaSHub (live, owner submitted), Glama (publisher profile published: site, /mcp, /privacy). Pending: awesome-shadcn PR #844 open, 21st 5 components in review, TinyLaunch approval, Uneed 2027-08-06 |
