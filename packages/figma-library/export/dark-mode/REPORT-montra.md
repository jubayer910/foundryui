# Montra: Dark mode report (Figma phase)

File: `toYI6MQsdYYU5sQvHPWTdY`. Dark preview page: **Foundry Library · Dark**, node `96:28761`
https://www.figma.com/design/toYI6MQsdYYU5sQvHPWTdY/?node-id=96-28761

Dark world: true neutral grey with a faint cool cast. Calm, exact finance. Page `#111213`, card `#191a1c`, raised card `#1d1e21`, overlays `#222326`. The blue series is lifted (`#4996fe` → `#5aa2ff`), positive and negative money stay clearly green and red, and primary dark buttons invert to a light button with dark labels.

## Collection stats
| | |
|---|---|
| Collection | `Color` (VariableCollectionId:89:19488), modes Light `89:0` / Dark `89:1` |
| Variables | 432 in use (465 created; 33 deleted after ending with 0 uses) |
| Groups | bg, surface, status, border (incl. `border/control-input*`), text, icon, brand (incl. `brand/card-art/*`), on-brand, chart (incl. `chart/gradient-*`), overlay (effect highlights) |
| Alpha variables | 109 `…-aNN` variables: Light = original hex at the original alpha, paint opacity 1 (so instances don't render tints solid) |
| Bound solid paints (Foundry Library) | 23,074 of 23,104 |
| Unbound left | 30 = fill/stroke of the 15 SECTION frames (canvas chrome, outside components) |
| Gradients | 3,545 opaque gradients bound stop by stop; 416 brand-blue alpha fades (`#4996fe@x→@y`) left as they are on purpose |
| Effects | 3,912 white highlight effects bound to `overlay/highlight-*` / `overlay/line-highlight` (Dark ≈30% alpha, line 3%); dark shadows left as they were |
| Icons and Page 1 | 332 icon-main paints → `icon/primary`; Shell/Frame + 3 Icon mains bound |
| Instance overrides | ≈5,000 overridden sublayers bound (sublayers that inherit a binding untouched) |
| WEB code syntax | 24 tokens → `var(--fu-*)` |

Each variable's description reads `Light #xxxxxx [@a%] · N uses`, recounted at the end.

## Dark palette (core tokens)
| Token | Light | Dark |
|---|---|---|
| bg/page (--fu-page) | #f9f9f9 | #111213 |
| bg/surface (--fu-surface) | #ffffff | #191a1c |
| bg/card (--fu-raised) | #fefefe | #1d1e21 |
| bg/sunken (--fu-sunken) | #fafafa | #1f2022 |
| bg/subtle-3 (--fu-hover) | #f4f4f5 | #252628 |
| bg/overlay (popover/modal/drawer/menu) | #ffffff | #222326 |
| bg/subtle-overlay (hover in overlays) | #f4f4f5 | #303134 |
| bg/muted (grey bars) | #d8d8d8 | #414244 |
| bg/inverse (primary button, tooltip) | #222222 | #e4e4e7 |
| on-brand/on-inverse | #ffffff | #141517 |
| surface/knob | #ffffff | #e4e4e7 |
| text/primary (--fu-ink) | #222222 | #eaebee |
| text/secondary | #3f3f46 | #c7c9cb |
| text/muted (--fu-muted) | #6b6b6b … | #b5b6b9 |
| text/faint (--fu-faint) | #a6a6a6 … | #989a9c |
| text/accent-4 (--fu-accent-text) | #1f6fe0 | #599afd |
| text/positive (--fu-positive-text) | #00a77d | #1eb186 |
| text/negative (--fu-negative-text) | #f45363 | #fc6b75 |
| text/warning | #fd872f | #fd9754 |
| icon/primary | #000000 | #dddfe1 |
| border/default (--fu-line-strong) | #e8e8e8 | #3a3b3e |
| border/subtle (gridlines) | #f6f6f6 | #292a2d |
| border/control-input* | #e8e8e8 / #dfe1e6 / #d4d4d8 | #6f7073 (3.0–3.3:1) |
| brand/primary (--fu-accent) | #4996fe | #5aa2ff |
| status/accent-soft (--fu-accent-soft) | #eef5ff | #1d2735 |
| status/teal-soft (--fu-positive-soft) | #e7fff9 | #142a25 |
| status/negative-soft (--fu-negative-soft) | #fff1f2 | #342022 |
| chart/indigo (--fu-series-2) | #8e83fd | #9c95fe |
| chart/green (--fu-series-3) | #63c093 | #72cfa1 |
| chart/orange (--fu-series-4) | #fd872f | #ff9e5f |
| chart/yellow-3 (--fu-warning) | #ecb615 | #fbc532 |
| brand/card-art/* | identical in both modes | identical |

Rules: neutral fills step from the card colour; text contrast targets primary ≈14.6, secondary ≈10.5, muted ≈8.6, faint ≥6.1 on card; chromatic text ≥6.2; main chart colours OKLCH L +0.045; soft status backgrounds become deep tints; chart alphas 20–60% ×1.8 in Dark; brand logos keep their colours.

## QA (component by component, Dark preview page)
Thresholds: text 4.5 (3 for large), icons/graphics 3, form-control borders 3, other borders ≥1.15.

| Round | Checks | Found | Fixed |
|---|---|---|---|
| R1 | ≈9,800 | ≈430 flags in ≈180 components | text lifted, `on-brand/on-tint`, borders/overlay hover lifted, `border/control-input*` (162 strokes), wordmarks rebound |
| R1 visual | 40 contact sheets + 10 tiles; every component viewed | brown expense bars, dull companions, inverted highlight stops | chart alpha ×1.8, companions/highlights lifted |
| R2 | 14,800 | Kbd border, 2 textareas, -a75 text alpha, positive text on pills, donut segments | all fixed |
| R3 | 14,800 | 100 flags, none actionable | — |

R3 flags (intentional): 55 cut-out rings, 8 tooltip pointers, 12 card-artwork texts/logos (same as Light), 4 typing-dot fades, 4 overlapping chart points, 6 slider knob rings, 4 hatch textures, 7 name-matched non-control borders.

Light unchanged: 0 mismatches between bound Light values/opacity and the original; per-hex totals equal the pre-binding inventory (23,104 solids); 6 before/after screenshots max diff 1/255.

Preview page: 17 frames, 356 instances (350 components + 6 hero), 0 empty, 0 overlaps.

## Open items
1. White on `brand/primary` in Dark (#5aa2ff) ≈2.6:1 (Light already 2.97:1). Affects tiles, pills and chips only. Recommendation: keep the brand blue.
2. Card artwork identical in both modes; its white text stays 3.2–4.2:1 as in Light.
3. Early effect binds came before the spread-reset warning; all are white highlights with no evidence of non-zero spread, Light screenshots match. Version history not checked (REST token expired).
4. Unbound on purpose: 30 section-chrome paints, 416 brand-blue alpha-fade gradients.

(Report written by the coordinator from the Montra agent's hand-back; the agent's own write was blocked.)


## Revision 1 + 2: neutral dark ladder (Montra, 2026-12-02)

Only Dark values and Dark-only variable splits changed. Every Light value is identical (see the Light check below).

### Final Dark ladder applied (Revision 2, with the Veriq corrections)
| Role | Variables | Dark |
|---|---|---|
| App shell / sidebar | `bg/shell` (new; Light #ffffff, bound to Shell/Frame Sidebar 9:231 and Navigation Sidebar 38:20396) | #0b0b0b |
| Page / canvas | `bg/page` | #101010 |
| Sunken / inset (table header band, modal footer, KPI inset boxes) | `bg/sunken*`, `bg/sunken-overlay*` | #0d0d0d |
| Card / panel (every white or near-white card: #ffffff, #fefefe) | `bg/surface`, `bg/card`, `surface/base`, `border/surface` (cut-out rings) | #161616 |
| Hover row | `bg/subtle*` | #1f1f1f |
| Selected / hover inside overlays | `bg/hover`, `bg/subtle-overlay*` | #232323 |
| Hover in overlay (strong) / chip fill | `bg/hover-overlay*`, `bg/muted-2`, `surface/neutral` | #262626 |
| Overlay (popover, menu, modal, drawer, tooltip) | `bg/overlay`, `bg/overlay-card`, `surface/base-overlay` | #1c1c1c |
| Overlay outline | `border/default-overlay`, `border/default-2-overlay`, `border/default-7-overlay` (new; root strokes of 64 overlay components) | #2e2e2e |
| Divider / subtle border | `border/subtle*` | #222222 |
| Default border (cards, rows) | `border/default-2/-3/-5/-6/-8` (--fu-line) | #262626 |
| Line-strong | `border/default/-4/-7/-9` | #2e2e2e |
| Strong border | `border/strong/-2/-3` | #333333 |
| Control border (input, select, checkbox, radio) | `border/control*`, `border/control-input*` | #6b6b6b |
| Control border inside overlays | `border/control*-overlay` (new; 96 control strokes in overlay components rebound) | #707070 |
| Text primary / secondary / muted / faint | `text/primary*` / `text/secondary` / `text/muted*` / `text/faint*` | #ededed / #b4b4b4 / #999999 / #8f8f8f |
| Icon default / muted / faint | `icon/primary*` / `icon/muted*` / `icon/faint*` | #b4b4b4 / #8f8f8f / #7a7a7a |
| Neutral chart greys / tracks | `bg/muted` #333333, `bg/gradient*` #2a2a2a–#6a6a6a, `surface/neutral-*` #262626–#707070, `chart/neutral` #575757 | pure greys |
| Inverse (primary button, tooltip body) | `bg/inverse*`, `border/inverse*`, `surface/knob` | #e4e4e4 / #e6e6e6 (on-inverse label #171717) |

All of the above are R=G=B. Brand hue stays only on accents:
- brand/primary #5aa2ff
- chart series and gradients
- status soft tints
- coloured text, icons and badges
- `brand/card-art/*` (unchanged)

Cards are consistent: every card-like light surface resolves to #161616, and the cards that have a border in Light show #262626 in Dark. Every preview cell sits on `bg/page` #101010. There are now 439 variables.

### QA after the ladder (bridge, all 353 preview cells = 350 components + 3 hero)
- **Text, icon and control-border contrast:** 12,603 checks, 0 unbound paints. 4 flags, all the chat typing-indicator dots at 60% and 30% (`bg/inverse-5-a60/-a30`, an intentional fade animation frame).
- **Full v1 scan including border visibility:** 14,800 checks. Flags, none actionable:
  - 30 cut-out rings (`border/surface` = card colour by design).
  - 9 tooltip pointers (drawn in the tooltip colour).
  - 4 overlapping chart points.
  - 6 slider knob rings (own-hue track).
  - 4 hatch textures.
  - 12 card-artwork items (identical to Light).
  - About 60 dividers and row borders at #262626 on overlay #1c1c1c (1.13:1) and Kbd chips on hover rows (1.04–1.13). These are the ladder's own divider/default values. The overlay outline itself was moved to #2e2e2e.
- **Fixes made during the revision (neutral greys only):**
  - Control borders went #666666 → #6b6b6b. They were 2.97:1 on overlays; now 3.2 on #1c1c1c and #707070 inside overlays.
  - Overlay outline set to #2e2e2e.
  - Ladder corrections applied: muted #999999, faint #8f8f8f, divider #222222.
  - Faint text on the overlay hover row (#232323) is 4.87:1, and muted is 5.6:1.
- **Visual pass:** I screenshotted all 15 sections at full resolution (cloud), cut them into 44 contact sheets and reviewed them, then re-shot the Popovers section after the final corrections. Sidebar pixels read #0b0b0b, page #101010, cards #161616. I found no tinted surfaces, no light-only leftovers and no invisible controls.

### Light re-confirmed
- 23,104 solid paints on Foundry Library: 23,074 bound + 30 section chrome. Light value mismatches 0, opacity mismatches 0, and the per-hex totals are identical to the pre-binding inventory (172 distinct hexes).
- Cloud screenshots of Money In KPI, Daily Cash Movement card, Profile menu, Description table, Credit card widget and the Dashboard template, before binding vs now: max diff 1/255, 0 pixels over 8.

### Notes
- No local script server is running. No port was ever claimed by Montra: 9232 failed with EADDRINUSE on start and the process exited. Scripts ran from plugin clientStorage (`montra_*` keys).
- Preview page: `96:28761`, https://www.figma.com/design/toYI6MQsdYYU5sQvHPWTdY/?node-id=96-28761
