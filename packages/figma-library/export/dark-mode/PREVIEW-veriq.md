# Dark live previews: Veriq (2026-12-02)

Figma file `PB3XpCt9pnD9EiJfqXAiN3` ("Veriq"). The run used the Abotix pilot pipeline unchanged: dark-pairs → serialize (dark) → `qa.mjs --dark --bg=#161616` → `regen.mjs --dark` → `library-finalize.mjs --dark --systems=veriq`. It used the shared receiver on 127.0.0.1:9227.

## Result
- **249 / 261 pass dark pixel QA ≥ 99.** 261 is the number of slugs with a light preview.
  - Scores across those 261: min 93.5, mean 99.82. Passing scores: min 99.0, 210 at 100.
  - The 249 pages are written as `apps/web/public/library-preview/veriq/<slug>.dark.html`, and their slugs are merged into `apps/web/lib/dark-previews.json`.
- **Pairs:** 263 main components map to a dark instance. No duplicates, no size differences. Bound-paint check: 6,032 paints, 0 mismatches, so no `resolveForConsumer` pass was needed.
  - 2 of the 263 have no light preview, so they are not published: `veriq-tile-github-6524015` (dark 94.9, light 94.7) and `veriq-top-6524249` (dark 93.0, light 92.7).
- **Serialize:** 263/263 written, `err` empty. The 9 page templates are last in the pairs list and take 5–15 s each, so they ran 3 per call.
- **Dark card surface:** resolved automatically: `#ffffff` → `#161616`. Finalize logged no "no dark card surface" warning.
- **Dark TSX:** 263 files in `out-dark/veriq/`.
- **Light untouched:** no file in `data/veriq`, `out/veriq`, `public/library-code` or the light `veriq/*.html` is newer than the start of this run. No pipeline code was changed.
- **Figma file:** all 14 `Grid` frames on the dark page are still clipped after the run.

## Failures (12 with a light preview)
| slug | dark | strict | layout | light |
|---|---|---|---|---|
| veriq-header-drawer-critical-6618570 | 93.5 | 88.4 | 95.0 | 92.5 (approved-extra) |
| veriq-list-6520240 | 95.9 | 90.5 | 95.8 | 95.6 (approved-extra) |
| veriq-list-row-jon-lee-admin-6619822 | 96.0 | 89.3 | 96.2 | 95.2 (approved-extra) |
| veriq-header-drawer-6519038 | 96.5 | 93.1 | 97.7 | 96.4 (approved-extra) |
| veriq-path-row-1-6618329 | 97.0 | 88.4 | 97.5 | 97.5 (approved-extra) |
| veriq-top-paths-6618115 | 97.1 | 92.4 | 97.8 | 97.6 (approved-extra) |
| veriq-sign-ins-6619709 | 97.6 | 92.3 | 97.2 | 99.9 |
| veriq-notifications-popover-6520187 | 98.0 | 97.3 | 97.7 | 94.7 (approved-extra) |
| veriq-path-table-6618304 | 98.0 | 94.8 | 98.6 | 98.3 (approved-extra) |
| veriq-simulation-proof-6618594 | 98.5 | 97.5 | 98.9 | 98.8 (approved-extra) |
| veriq-metric-2fa-coverage-6619338 | 98.9 | 92.7 | 100 | 99.4 |
| veriq-recent-changes-6619733 | 98.9 | 96.5 | 99.2 | 98.7 (approved-extra) |

Reasons:
- **10 of 12 also fail in light.** Light publishes them only through `data/approved-extra.json`; dark applies the threshold strictly. Their dark scores are within about ±1 of the light scores, with the same causes: row drift and chart geometry.
- **Sign-ins (light 99.9 → dark 97.6) has a dark-specific cause.** The light and dark trees have the same geometry; only the colours differ.
  - The diff sits on the left and right edges of the 14 bars. The bars are 10.4 px wide at fractional x positions such as 4.09, so their anti-aliased edges are rasterised differently in Figma and in the browser.
  - In light, a bar edge against the `#f6f6f4` track on white is not "ink". In dark, the orange bars against `#161616` are high-contrast, so every AA column counts.
  - It is not a converter colour error: sampled fills match within 1 level (Figma `#f68d33` vs render `#f58e32`, tracks `#1f1f1f` on both).
- **Metric, 2FA coverage (99.4 → 98.9):** the same sub-pixel cause on a row of thin tick bars, plus text AA on "9 of 9 members". Layout scores 100.
- I made no fixes: both are rasterisation differences, not wrong colours. A fix would mean snapping chart bar x/width to whole pixels, which would change light output too.

## Eye check (10 random passing dark previews, localhost:3219)
All 10 render correctly with readable contrast, no missing layers and correct dark surfaces. No light colours leaked through.
- Settings page (full template)
- Request a fix modal
- SLA stats
- Tabs, All
- Pagination
- Button Block, Start review
- VERIQ widget, VERIQ (sidebar)
- Slack submenu
- Footer drawer
- Role item, Security

## Odd
- Nothing blocking.
- The pairs list has 263 items while the serializer's `total` field says 250. That field counts the library page's own grouping and is informational only.
