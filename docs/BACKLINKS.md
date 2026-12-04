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

## B. Earned links (one or two a week, never in a batch)

**MCP directories.** These are real, relevant, and people use them.
- the official MCP Registry (publish is pending)
- mcp.so
- glama.ai/mcp
- smithery.ai
- PulseMCP
- the awesome-mcp-servers list on GitHub (a PR with a one-line entry)

**Curated GitHub lists.** Use a PR that follows each list's rules, and only where Ingot UI fits the list's scope.
- awesome-shadcn-ui
- awesome-tailwindcss
- awesome-react-components
- awesome-design-systems

**Product directories.** Each listing should be honest, with real screenshots.
- Product Hunt launch
- G2 (approval pending)
- Capterra
- AlternativeTo (as an alternative to shadcn/ui, Untitled UI and Tailwind Plus)
- SaaSHub
- Uneed

**Community posts.** Each one must be useful by itself, with the link as the source, never as spam.
- Show HN, when there is something new to show
- r/webdev or r/reactjs, only where the self-promotion rules allow it
- a dev.to article with `canonical_url` set to the ingotui.com guide

**Guest articles.** Two or three a quarter, on sites that pay or invite authors, such as LogRocket blog, Smashing Magazine, SitePoint and UX Collective. The topic is a first-hand build story, for example "Checking generated React against Figma pixel by pixel". One link in the author bio, and at most one in the body where it helps the reader.

**Expert quotes.** Qwoted and Featured.com: answer design and dev questions as the author, and the published quote links the author or the site.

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
