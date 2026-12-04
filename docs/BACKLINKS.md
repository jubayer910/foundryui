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

## D. Log

| Date | Link | Status |
|---|---|---|
| 2026-11-24 | Figma Community Loopo file | live (check that the description link is present) |
| 2026-12-05 | GitHub repo README (github.com/jubayer910/foundryui) | live |
| 2026-12-05 | Official MCP Registry, com.ingotui/ingot-ui | live |
