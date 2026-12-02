# Dark live previews — MailPulse (2026-12-02)

Figma file `HO8FIKAQjZlHdfM65hYYis` ("Mailpulse"), Bridge on the `Foundry Library` page (the owner's visible page was never switched; the Dark page was loaded inside the scripts). 307 light previews; 310 Foundry Library components paired.

## Result
- **279 / 307 dark previews pass pixel QA ≥ 99** (only slugs that have a light preview count). Published set: min 99.0, mean 99.94. Over all 307: min 88.2, mean 99.69, 216 at 100.
- Written: `apps/web/public/library-preview/mailpulse/<slug>.dark.html` (279), each with `<meta name="color-scheme" content="dark">`, `:root{color-scheme:dark}`, transparent body, dark card surface `#161616` (light `#ffffff` → `bg/card` Dark).
- Manifest `apps/web/lib/dark-previews.json`: 279 mailpulse slugs (finalize run with `--systems=mailpulse` only).
- Dark TSX: `packages/figma-library/export/out-dark/mailpulse/<slug>.dark.tsx` (310).
- Dark data: `packages/figma-library/export/data-dark/mailpulse/` (trees, dark PNGs, render/diff PNGs, `qa.json`, `pairs.json`, `vars.json`).
- 3 components have no light preview, so they are held regardless of score: `mailpulse-guides-13835049` (95.5), `mailpulse-email-paper-13837077` (95.0), `mailpulse-email-paper-am-13837226` (92.8).

## Steps and checks
- `dark-pairs.js`: 310 pairs, size diffs none, **mismatch 0** (3,008 bound paints checked against `resolveForConsumer`). `dup` lists 4 components that also appear in the `Hero · Light` / `Hero · Dark` frames; a separate check confirmed that every one of the 310 pairs points to an instance inside a frame whose explicit mode is **Dark** (the Hero · Light frame comes after the Dark section frames, so it never won). Coordinator check: `resolvedVariableModes` of all 310 dark instances equals the Dark mode of the `Color` collection; 0 repointed.
- `serialize.js` (dark): 310/310 ok, err []. Templates take 8–19 s each in this file, so the last batches were 2–4 items.
- `qa.mjs mailpulse --dark --bg=#161616`, `regen.mjs mailpulse --dark`, `library-finalize.mjs --dark --systems=mailpulse` → "279 dark previews, 31 held, 0 failed".
- No pipeline code was changed for MailPulse. Light data, light previews and the Figma file were not touched.

## Failures (28, with light preview)
Light score = the light `qa.json`; "approved-extra" = light only publishes it through `data/approved-extra.json` (it is below 99 in light too).

| slug | category | dark score | strict | layout | light score |
|---|---|---|---|---|---|
| mailpulse-guide-grid-13835367 | Cards and panels | 88.2 | 95.1 | 87.6 | 89.2 (approved-extra) |
| mailpulse-kpi-1-13829634 | KPI and stats | 92.2 | 94.1 | 93.4 | 98.8 (approved-extra) |
| mailpulse-support-chat-13834167 | Cards and panels | 95.9 | 92.2 | 94.9 | 95.1 (approved-extra) |
| mailpulse-card-google-analytics-integration-card-13832995 | Cards and panels | 96.1 | 93.8 | 95 | 95.9 (approved-extra) |
| mailpulse-course-head-13835865 | Headers | 96.3 | 88 | 97.6 | 97 (approved-extra) |
| mailpulse-card-webhooks-integration-card-13833029 | Cards and panels | 96.7 | 94.7 | 95.9 | 97 (approved-extra) |
| mailpulse-account-13937885 | Cards and panels | 96.9 | 93.7 | 96.7 | 99.2 |
| mailpulse-controls-13835812 | Cards and panels | 97 | 92.2 | 98.3 | 100 |
| mailpulse-resources-13835946 | Charts | 97 | 83.4 | 95.7 | 97.1 (approved-extra) |
| mailpulse-card-wordpress-integration-card-13832978 | Cards and panels | 97.2 | 94.6 | 96.1 | 97 (approved-extra) |
| mailpulse-card-slack-integration-card-13833012 | Cards and panels | 97.4 | 96.3 | 96.4 | 97.3 (approved-extra) |
| mailpulse-card-discord-integration-card-13833071 | Cards and panels | 97.6 | 92.6 | 97.2 | 96.7 (approved-extra) |
| mailpulse-kpi-strip-13829213 | KPI and stats | 97.7 | 98.6 | 99 | 97.7 (approved-extra) |
| mailpulse-canvas-13836940 | Editors | 97.7 | 98 | 97.8 | 94.1 (approved-extra) |
| mailpulse-canvas-paragraph-13837137 | Editors | 97.7 | 98.1 | 97.7 | 93.8 (approved-extra) |
| mailpulse-messages-13834235 | Cards and panels | 97.8 | 94.7 | 97.7 | 97.4 (approved-extra) |
| mailpulse-grid-integration-card-13832944 | Cards and panels | 97.9 | 93.3 | 97.7 | 97.2 (approved-extra) |
| mailpulse-card-stripe-integration-card-13832961 | Cards and panels | 97.9 | 96.5 | 97.4 | 97.6 (approved-extra) |
| mailpulse-card-webflow-integration-card-13833057 | Cards and panels | 97.9 | 92 | 97.7 | 96.6 (approved-extra) |
| mailpulse-workspace-13937926 | Forms | 97.9 | 86.7 | 97.2 | 96.5 (approved-extra) |
| mailpulse-card-shopify-integration-card-13833043 | Cards and panels | 98.2 | 93.3 | 98 | 97.7 (approved-extra) |
| mailpulse-card-notion-integration-card-13833085 | Cards and panels | 98.2 | 92.5 | 98.1 | 97.7 (approved-extra) |
| mailpulse-stack-welcome-series-13928821 | Cards and panels | 98.2 | 87 | 98.7 | 100 |
| mailpulse-grid-integration-card-stripe-13833483 | Cards and panels | 98.4 | 95.5 | 98.3 | 97.4 (approved-extra) |
| mailpulse-aside-13834290 | Cards and panels | 98.8 | 96.8 | 98.3 | 98.6 (approved-extra) |
| mailpulse-article-13834360 | Tables and lists | 98.8 | 91.8 | 99 | 99.2 |
| mailpulse-rows-13938708 | Tables and lists | 98.8 | 86.7 | 99.2 | 100 |
| mailpulse-metric-revenue-13940134 | KPI and stats | 98.9 | 97.9 | 98.9 | 99 |

Reasons:
- **22 of 28 are below 99 in light too** and are published in light only through the eye-approved list. The dark threshold is applied strictly (no approval list), so they are held. Causes are the light ones: integration-card logo artwork, chart/grid geometry (Guide grid, Resources, Canvas), and the 1px hug-text drift noted in the Abotix pilot.
- **6 pass in light but not in dark**: Controls (100 → 97.0), Account (99.2 → 96.9), Stack, Welcome series (100 → 98.2), Rows (100 → 98.8), Article (99.2 → 98.8), Metric Revenue (99.0 → 98.9). Composed side by side on `#161616`, all 6 look identical to the dark Figma frames: no wrong colours or missing layers. The diff pixels sit on text glyph edges. Light text on a dark background is anti-aliased differently by Chromium and Figma, and small components with lots of text (the 9–12 px time code in Controls, the 2-line Account row) lose more points. Controls also has the same −4/−5 px vertical offset as light. Not a converter colour bug; not fixed because the fix would change scoring or the light path.

## Eye check (10 random passing dark previews, in-app browser on localhost:3219)
Revenue over time, Options, Report document, Page header Subscribers, Stack, Main chart, Connect Stripe modal, Cards Monthly performance, Reading devices, Header modal Create offer: all correct dark colours, readable text, card surface and hairlines right, no light leftovers. The wide ones (page header, main chart, template cards) scroll horizontally in a bare browser tab because they are wider than the viewport, the same as their light pages.
