# Dark live previews: Loopo (2026-12-02)

Figma file `lBBGdEStjKRYnwrTdJs1T3` ("Loopo"). Pipeline as in PREVIEW-PILOT-abotix.md, shared receiver on 127.0.0.1:9227, no pipeline code changed.

## Result
- **309 / 347 dark previews published** (QA ≥ 99). The 347 are the light-previewed slugs that have a dark instance.
  - Published set: min 99.0, mean 99.87. 183 of them score 100.
  - All 347: min 83.3, mean 99.55.
- 348 light previews exist. `loopo-badge-status-19055842` (main `190:55842`) has **no instance on `Foundry Library · Dark`**, so it has no dark version.
- Pairs: 353 main → dark instance. dup [], size [], 0 paint mismatches over 6,136 bound paints. Every paired instance resolves the `Dark` mode.
- Serialize: 353 / 353 ok, 0 errors. Templates take 3–17 s each. All 16 `Grid` frames on the dark page are clipped again afterwards.
- Output:
  - `apps/web/public/library-preview/loopo/<slug>.dark.html`: 309 files.
  - `out-dark/loopo/*.dark.tsx`: 347 files.
  - `data-dark/loopo/`: trees, PNGs, qa.json, pairs.json and vars.json.
- Manifest: all 309 Loopo slugs are in `apps/web/lib/dark-previews.json`, checked after the last finalize.
- Light data untouched: nothing in `data/loopo`, `out/loopo`, `public/library/loopo`, `public/library-code/loopo`, the light `*.html`, `figma-items.json` or `figma-code.json` is newer than the start of the run.

## Failures (38)
25 of the 38 are also below 99 in light and are published in light only through `approved-extra.json`. The other 13 pass in light (≥ 99) but fail in dark.

| slug | dark score | strict | layout | light score |
|---|---|---|---|---|
| loopo-amount-18966242 | 83.3 | 92.3 | 86.5 | 84.1 (approved-extra) |
| loopo-revenue-chart-80k-18959089 | 90.6 | 91.2 | 90.4 | 99 |
| loopo-header-card-harbor-club-plans-18958655 | 91.1 | 96.9 | 92.9 | 91.8 (approved-extra) |
| loopo-balance-18965938 | 91.4 | 96.9 | 91.5 | 91.5 (approved-extra) |
| loopo-footer-menu-18946810 | 93.3 | 97.2 | 92.7 | 99.6 |
| loopo-editor-bar-18850572 | 93.9 | 95 | 94.4 | 99.1 |
| loopo-payout-timeline-18966262 | 95.8 | 85.2 | 96.2 | 96.3 (approved-extra) |
| loopo-kpi-1-18845458 | 97.1 | 90.6 | 97.6 | 97.9 (approved-extra) |
| loopo-chat-panel-support-18964161 | 97.4 | 94.8 | 97.5 | 96.3 (approved-extra) |
| loopo-general-card-18964848 | 97.4 | 87.5 | 97.6 | 97 (approved-extra) |
| loopo-related-card-18964272 | 97.6 | 92.7 | 97.7 | 97.1 (approved-extra) |
| loopo-kpi-strip-18744127 | 97.8 | 89.4 | 98.7 | 98.5 (approved-extra) |
| loopo-email-settings-card-18850671 | 97.8 | 89.2 | 97.9 | 97.7 (approved-extra) |
| loopo-wallet-card-25066749 | 97.8 | 94.8 | 98.2 | 97.4 (approved-extra) |
| loopo-loopo-balance-card-18965736 | 97.9 | 97.1 | 97.6 | 98.4 (approved-extra) |
| loopo-search-row-18963741 | 98 | 91.2 | 98.3 | 99.2 |
| loopo-callout-next-payout-18964467 | 98 | 96.4 | 97.9 | 97.9 (approved-extra) |
| loopo-header-drawer-shopify-18954015 | 98.1 | 91.8 | 98.4 | 97.7 (approved-extra) |
| loopo-search-row-how-can-we-help-jordan-18964102 | 98.1 | 92.9 | 98.2 | 97.6 (approved-extra) |
| loopo-article-head-18964420 | 98.1 | 86.7 | 97.7 | 100 |
| loopo-kpi-strip-metric-selector-18944120 | 98.3 | 92.9 | 98.7 | 98.6 (approved-extra) |
| loopo-all-segments-card-18947782 | 98.3 | 94.9 | 98.4 | 98.3 (approved-extra) |
| loopo-search-help-card-18959702 | 98.3 | 92.3 | 98.8 | 99.4 |
| loopo-note-18945183 | 98.4 | 91.1 | 98.3 | 98.7 (approved-extra) |
| loopo-settings-nav-card-18964717 | 98.4 | 97.2 | 98 | 99.5 |
| loopo-thread-18964212 | 98.5 | 97.3 | 98.5 | 97.1 (approved-extra) |
| loopo-nav-slot-18964853 | 98.5 | 99.4 | 98.2 | 100 |
| loopo-next-payout-card-18966134 | 98.5 | 93.3 | 98.5 | 97.4 (approved-extra) |
| loopo-kpi-strip-total-audience-18844725 | 98.6 | 89 | 99.3 | 98.4 (approved-extra) |
| loopo-plan-card-growth-18965898 | 98.7 | 91.5 | 99.3 | 97 (approved-extra) |
| loopo-people-card-18946109 | 98.8 | 94.7 | 99.2 | 99.4 |
| loopo-people-table-18946573 | 98.8 | 94.8 | 99.2 | 99.3 |
| loopo-segments-table-18948176 | 98.8 | 95.6 | 98.9 | 98.6 (approved-extra) |
| loopo-workspace-identity-18964863 | 98.8 | 93.8 | 99.6 | 98.7 (approved-extra) |
| loopo-footer-modal-cancel-18943161 | 98.9 | 99.3 | 97.9 | 99.8 |
| loopo-square-pos-integration-card-18953565 | 98.9 | 90.8 | 98.9 | 99.7 |
| loopo-footer-modal-sign-in-happens-on-paypal-18953885 | 98.9 | 99 | 98.5 | 99.3 |
| loopo-harbor-club-plans-card-18958361 | 98.9 | 99 | 99.1 | 98.9 (approved-extra) |

Reasons:
- **None of the 13 dark-only failures is a colour error.** Side-by-side views of the dark Figma export (flattened on #161616) and the render look the same; the diffs are edge and anti-aliasing pixels:
  - Footer menu and Editor bar: the light `Button/Primary` (#f5f5f5→#d4d4d4 gradient) sits on fractional geometry (39.44 px high, component 46.01 px), so Figma and Chrome place its edge half a pixel apart. In light, a near-white button on white is not counted as ink. In dark it is the brightest ink on the tile.
  - Text glyph edges: light text on a dark ground counts as ink at every edge pixel.
- **Revenue chart, $80K (90.6, light 99):** the chart content drifts up about 2 px in the render (tooltip, legend and bars). This is the same converter row-drift family as the Abotix pilot. Against the high-contrast dark bars and dashed grid it costs much more than in light.
- The remaining failures (article head, nav slot, settings nav, search rows, people card/table, footer modals, Square POS card) are within 0.1–1 point of 99 and show the same edge and AA pattern.
- The 25 approved-extra items fail in light for the same converter reasons: chart geometry, 1 px drift, and the Amount, Balance and Harbor Club header cards.
- Fixing any of these means changing `convert.mjs`, which would change light output. That was not done.

## Eye check
10 random published previews were opened at `localhost:3219/library-preview/loopo/<slug>.dark.html`: Products, Header card Best converting, Footer card, Cohort retention card, Subscribers page, Up next card, Header card Signups by form, Plan card, Payout speeds table and Year menu.
- All render correctly on the dark tile: legible text, dark card surface with hairline, brand accents intact.
- The Subscribers page logo is blurred, but the light preview has the same `blur(3.95px)`. It is in the design.

## Odd
- Badge, status `190:55842` has no dark instance in Figma (see above).
