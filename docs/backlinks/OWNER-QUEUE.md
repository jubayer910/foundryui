# Owner queue: sign-in submissions (opened in Chrome 2026-12-10)

Each of these needs your own account or GitHub sign-in, so Claude stopped at the sign-in step. Copy below is ready to paste. Use `support@ingotui.com` wherever a contact email is asked (it is the public address on the site). Facts to keep true: **eleven** design systems, **4,128** components, Loopo is free.

After each one, tell Claude "done: <site>" and it logs it in `docs/BACKLINKS.md` section D.

## Order (best links first)

| # | Site (DR) | Tab already open | Why it matters | What you do |
|---|---|---|---|---|
| 1 | awesome-shadcn/ui (awesomeshadcn.dev, 21k-star repo) | awesomeshadcn.dev | Its links are **dofollow** (checked 2026-12-10). shadcnblocks and others are listed | Submit, then Sign in with GitHub, then paste entry A |
| 2 | 21st.dev (73) | 21st.dev/publish | shadcnblocks has 32 links there | Sign in with GitHub, then follow `docs/backlinks/21st-dev/README.md` (5 components ready) |
| 3 | Glama (79) | glama.ai connector page | Our connector exists; claiming it adds the verified badge and our details | Click "claim ownership", sign in, copy the token it shows, and send it to Claude. Claude puts it in `/.well-known/glama.json` and deploys only when you say so |
| 4 | LobeHub MCP (76) | lobehub.com/mcp | Big MCP marketplace | Sign in with GitHub, choose "Submit MCP", give `https://github.com/jubayer910/foundryui`, endpoint `https://mcp.ingotui.com/mcp`, copy B |
| 5 | Uneed (77) | uneed.best (draft already filled) | Launch directory; listing stays if the launch gets upvotes | Continue with Google, then schedule the free launch |
| 6 | SaaSHub (82) | saashub.com/submit | Free product page, alternatives pages | Register, then Submit Product, copy C, alternatives: shadcn/ui, Untitled UI, Tailwind Plus |
| 7 | AlternativeTo (?) | alternativeto.net | Alternative-to pages rank on Google | Sign in, add app, copy C, alternative to shadcn/ui, Untitled UI, Tailwind Plus. No links in the description (their rule) |
| 8 | Indie Hackers (82) | indiehackers.com/products/new | Untitled UI has 29 links there | Sign in, product page with copy C; later one honest build post |
| 9 | TinyLaunch (75) | tinylaunch.com/submit | Launch directory | Sign in, submit, copy C |


## Status after the owner's sign-ins (2026-12-10)

Done by Claude: awesome-shadcn PR #844, Uneed free launch (2027-08-06), Indie Hackers page live, AlternativeTo submitted with 3 alternatives, 21st.dev Capsule Bars in review.

Still the owner's:
- **TinyLaunch:** the form is filled. Tick "I will not upvote my own launch more than once" and press Create Startup (Claude may not accept pledges for you).
- **SaaSHub:** their submit page asks that a person, not an AI agent, submits. Paste copy C, URL https://ingotui.com, competitors shadcn/ui, Untitled UI, Tailwind Plus.
- **Glama claim:** add a Cloudflare DNS TXT record, name `_glama-claim` on ingotui.com, value from the Glama claim page, then press "Check DNS record". Claude's Cloudflare token has no DNS access. (The other way is a file in the site, which needs a deploy.)
- **LobeHub:** publishing runs through their CLI with GitHub verification of a public repo. Later, when a public repo (for example Loopo) is ready.
- **21st.dev:** publish the other 4 components one per day or two (Claude can do it from the sandbox when asked).

## Copy

**A. awesome-shadcn entry** (category: Registries or Libraries & Components)
- Name: Ingot UI
- URL: https://ingotui.com
- Description: Eleven dashboard design systems installable with the shadcn CLI: charts, KPI cards, tables and full pages in React + Tailwind CSS v4, with Figma layers. Loopo is free; the other systems are paid.

**B. MCP listing**
- Name: Ingot UI
- One-liner: Gives AI coding agents real dashboard components, tokens and Figma layers to build screens with.
- Description: Remote MCP server (Streamable HTTP, OAuth or API key). Agents can scaffold a full dashboard screen with the system's shell, fetch React + Tailwind CSS v4 component code and tokens, get Figma layers and audit the result. Registry name com.ingotui/ingot-ui. Free plan: Loopo system and 50 calls a day.

**C. Product directory**
- Tagline (60): Dashboard design systems in Figma and React
- Short: Ingot UI is a library of eleven dashboard design systems built from real product screens. Each has Figma layers and React 19 + Tailwind CSS v4 components, checked against the Figma original. Install with the CLI or shadcn, or let your AI agent build screens through the MCP server. Loopo is free.
- Pricing: Freemium (Loopo free; Pro monthly or lifetime)
- Category: Developer tools / UI kits / Design systems
- Images: `apps/web/public/blog/sites/ingotui-light.webp`, `ingotui-dark.webp`

## Done by Claude without sign-in

| Date | Site | Status |
|---|---|---|
| 2026-12-10 | mcpservers.org (free plan) | submitted, review within 2 weeks. Free listings are not promised dofollow |

## Skipped on purpose (break our link rules)

| Site | Why |
|---|---|
| mcp.so | Dofollow only with the $69 paid listing: a bought link |
| mcpservers.org premium | Dofollow only for $39: a bought link (free plan used instead) |
| postmake.io | Free plan needs their badge on our site (a link swap); paid plans are bought links |
| curated.design | Paid reviews only, and new bookings are paused |
| onepagelove.com | Lists one-page sites only; ingotui.com is multi-page |
