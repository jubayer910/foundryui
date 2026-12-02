# Dark live previews: Montra (2026-12-02)

Figma file `toYI6MQsdYYU5sQvHPWTdY` ("montra"). The run used the Abotix pilot pipeline unchanged: dark-pairs → serialize (dark) → `qa.mjs --dark --bg=#161616` → `regen.mjs --dark` → `library-finalize.mjs --dark --systems=montra`. It used the shared receiver on 127.0.0.1:9227.

## Result
- **322 / 350 pass dark pixel QA ≥ 99.**
  - Scores across all 350: min 94.2, mean 99.67. Passing scores: min 99.0, 209 at 100.
  - The 322 pages are written as `apps/web/public/library-preview/montra/<slug>.dark.html`, and their slugs are merged into `apps/web/lib/dark-previews.json`.
- **Pairs:** 350, which equals the 350 component slugs with a light preview.
  - Light has 352 `.html` files. The other two are `showcase-montra-dashboard` and `showcase-montra-spending`, which are showcase pages, not library components.
  - Bound-paint check: 6,066 paints, 0 mismatches. No size differences.
  - `dup` reported 3 main ids (`38:19890`, `38:20031`, `38:22301`) that have more than one instance on the dark page. The first instance is used; sizes match.
- **Serialize:** 350/350 written, `err` empty. The 9 templates come first in this file's pairs list.
- **Dark card surface:** resolved automatically: `#fefefe` → `#161616`. Finalize logged no warning.
- **Dark TSX:** 350 files in `out-dark/montra/`.
- **Light untouched:** no file in `data/montra`, `out/montra`, `public/library-code` or the light `montra/*.html` is newer than the start of this run. No pipeline code was changed.
- **Figma file:** all 17 `Grid` frames on the dark page are still clipped after the run.

## Failures (28)
| slug | dark | strict | layout | light |
|---|---|---|---|---|
| montra-header-modal-edit-recurring-payment-3832028 | 94.2 | 90.1 | 92.8 | 94.1 (approved-extra) |
| montra-top-category-kpi-3826620 | 94.9 | 92.1 | 97.4 | 96.1 (approved-extra) |
| montra-header-modal-connect-an-account-3825840 | 95.1 | 92.3 | 93.5 | 95.4 (approved-extra) |
| montra-outflow-ytd-kpi-3842253 | 95.3 | 93.6 | 98.2 | 96.3 (approved-extra) |
| montra-header-modal-schedule-report-3835357 | 95.4 | 83.7 | 95.2 | 95.0 (approved-extra) |
| montra-header-modal-invite-team-members-3836171 | 95.6 | 91.3 | 93.9 | 95.5 (approved-extra) |
| montra-header-modal-3822427 | 95.8 | 92.7 | 94.6 | 95.7 (approved-extra) |
| montra-header-modal-send-payment-3830696 | 95.9 | 92.9 | 94.5 | 95.6 (approved-extra) |
| montra-header-modal-new-scenario-3833228 | 96.2 | 93.0 | 94.7 | 96.3 (approved-extra) |
| montra-rules-list-3838694 | 96.6 | 92.2 | 96.6 | 97.2 (approved-extra) |
| montra-header-modal-marketing-3829793 | 96.8 | 90.5 | 95.8 | 96.4 (approved-extra) |
| montra-header-modal-new-invoice-3844647 | 97.2 | 94.4 | 95.4 | 97.1 (approved-extra) |
| montra-client-rows-3844416 | 97.3 | 88.4 | 97.7 | 97.5 (approved-extra) |
| montra-monthly-total-kpi-3831431 | 98.2 | 95.0 | 99.2 | 98.4 (approved-extra) |
| montra-top-clients-card-3844090 | 98.2 | 90.5 | 98.2 | 98.5 (approved-extra) |
| montra-account-3822308 | 98.3 | 98.1 | 97.8 | 99.7 |
| montra-stepper-3830712 | 98.3 | 87.7 | 99.3 | 98.4 (approved-extra) |
| montra-related-articles-card-3824706 | 98.5 | 89.8 | 98.3 | 98.8 (approved-extra) |
| montra-donut-3829285 | 98.5 | 97.7 | 98.6 | 99.2 |
| montra-single-sign-on-card-3836657 | 98.5 | 93.8 | 97.9 | 99.0 |
| montra-list-payment-received-3822251 | 98.6 | 94.7 | 98.9 | 98.5 (approved-extra) |
| montra-header-drawer-mercury-operating-3826087 | 98.6 | 95.4 | 99.0 | 100 |
| montra-goal-tax-set-aside-3841348 | 98.6 | 95.3 | 98.3 | 100 |
| montra-audit-log-card-3836682 | 98.7 | 85.4 | 99.1 | 98.5 (approved-extra) |
| montra-options-3832142 | 98.8 | 94.7 | 98.7 | 99.0 |
| montra-header-drawer-inv-1048-3844890 | 98.8 | 96.0 | 99.1 | 99.3 |
| montra-support-chat-3824204 | 98.9 | 97.5 | 99.1 | 97.9 (approved-extra) |
| montra-largest-inflows-card-3842472 | 98.9 | 93.9 | 98.9 | 99.1 |

Reasons:
- **20 of 28 also fail in light** and are published there only through `data/approved-extra.json`. Their dark scores are within about ±1 of light, with the same causes:
  - all 10 "Header modal" variants;
  - KPI rows with text-height drift;
  - list and row drift.
- **8 are dark-only failures** (light ≥ 99, not approved): Account, Donut, Single sign-on card, Header drawer Mercury Operating, Goal Tax set-aside, Options, Header drawer INV-1048, Largest inflows card. All score 98.3–98.9.
  - I inspected three of them (Goal Tax set-aside, Header drawer Mercury, Account). Fills match, and the renders look the same as the dark Figma PNGs by eye.
  - The diff sits on anti-aliased edges: ring arcs, avatar photo edges, glyph edges and 0.8 px icon strokes. On white those edges were below the ink tolerance; on `#161616` they are high-contrast and count.
- **Header drawer Mercury, minor real detail:**
  - The 0.91 px bottom divider (`inset 0 -0.91px 0 0 #2e2e2e`) does not show in the 70 px-tall render. Figma rasterises it into rows 68–69.
  - The `x` and `dots` icons (0.8–1.0 px strokes) render brighter in the browser than in Figma. The browser measures 120 where Figma measures 57 at the icon centre; the colour value `#8f8f8f` is the same in both.
  - Both are converter/rasteriser behaviours that also exist in light, where they are invisible on white. Nothing was changed; fixing them would touch the light output.

## Eye check (10 random passing dark previews, localhost:3219)
All 10 render correctly with readable contrast and correct dark surfaces. Brand colours are kept on the charts, and no light colours leaked through.
- Summary
- $6.4K chart
- Footer modal
- Box KPI
- AI questions per month card
- Body drawer
- Export menu
- Receivables aging card
- Chase 7703 menu
- Invoices card

## Odd
- 3 duplicate dark instances, described under Pairs above; harmless.
- Pass rate (92%) is lower than Veriq's (95%). Most of the gap is the 10 Header modal variants, which already fail in light.
