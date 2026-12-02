# Spendix — Dark mode report (Figma phase)

File: `LIk6T8Wj1vA1m7P3xSNCl5` (spendix). Written 2026-12-01. Writes via the Desktop Bridge (figma_execute); cloud `use_figma` is read-only on this seat.

Preview page: **Foundry Library · Dark** — node `88:35059` — https://www.figma.com/design/LIk6T8Wj1vA1m7P3xSNCl5/?node-id=88-35059  
Hero light/dark pair: `88:35060` — https://www.figma.com/design/LIk6T8Wj1vA1m7P3xSNCl5/?node-id=88-35060

## Collection stats

- Local collection **`Color`** (`VariableCollectionId:88:34671`), modes **Light** (`88:0`) / **Dark** (`88:1`). **461 variables**, every one with explicit scopes (no ALL_SCOPES) and a `Light #hex · N uses · role: …` description; 27 carry WEB code syntax `var(--fu-…)`.
- Groups: `bg/*` 6, `border/*` 58, `brand/*` 24, `chart/*` 140, `effect/*` 4, `icon/*` 36, `logo/*` 43, `on-brand/*` 7, `status/*` 50, `surface/*` 54, `text/*` 39.
- Breakdown: ~296 base (hex, role) variables; 66 `-aNN` alpha variants (alpha baked into the variable — see note); 87 gradient-stop variables (`chart/grad-*`, `surface/card-face*`); 4 `effect/*` (white emboss/sheen shadows, alpha in variable); 6 `icon/mask-*` (luminance-mask shapes, same value both modes); `logo/plate`, `border/swatch`, `on-brand/inverse-faint`.
- **Bound paints:** Foundry Library 17,788 solid fills/strokes/text fills (incl. instance-sublayer overrides) + 910 gradient paints (fill + stroke, every stop bound) + 178 effects; Foundry Icons 416 (+14 mask); main comps on Page 1 used by the library (Shell/Frame, 7 Brand/*) 132 + 5 effects. Remote-library bindings: none existed, none left.
- **Unbound left on Foundry Library: 0 solid paints.** Intentionally unbound: 32 white-fade gradients inside the Spendix logomark / navbar logo (brand artwork, read as object on the black tile in both modes) and 1 gold EMV-chip gradient (physical object). Section (canvas) fills are not components and were left alone. Drop shadows (black/navy, low alpha) left unbound by design — dark leans on surface steps.

## Light stays identical — evidence

- Aggregate inventory diff, before vs after binding, over every paint on Foundry Library (hex + opacity × node type × fill/stroke, plus gradient stops and effects): **0 differences**, except one deliberate addition: a fill on the AWS logo tile in Templates/Dashboard page (`36:21770`, white = the white card under it, so invisible in Light; becomes the light logo plate in Dark).
- Every bound paint: `paint.opacity == variable alpha` (0 mismatches); every Light variable value == its documented original hex.
- 5 before/after renders (Dashboard page, Total spend KPI card, All transactions card, Credit card Ethan Cole, Issue new card modal): max channel diff ≤19/255 on ~100 anti-alias pixels (cloud render vs plugin export); no visible change.
- Effect `spread`/`showShadowBehindNode` after `setBoundVariableForEffect`: all bound white emboss/sheen shadows have spread 0, identical to their untouched twins with the same signature → no spread lost.

## Dark world (Spendix slate)

Page `#0b1120` → cards `#111a2e` → popovers/modals/menus/drawers `#1a2540` → hover/chips `#1d2843`–`#243049`. Text `#e2e8f0` / `#cbd5e1` / `#a3b0c3` / `#94a3b8` / `#8f9cb3`, disabled `#64718a`. Accent blue keeps hue: buttons stay `#2563eb` (white label 5.17:1), text/links `#93c5fd`, icons `#60a5fa`, chart `#3b82f6`. Spendix's near-black primary buttons, toggles-on, checkboxes-on, tooltips/annotations and toasts **invert** to light slate `#e2e8f0` with `#0b1120` content (same idea as the black-on-white light identity). Status soft fills are deep tints; status text Tailwind-300/400 tints. Charts keep series hue, lifted; ghost/"last year" series dimmed; grid lines quiet.

**Payment card faces:** decided per component — card faces follow surfaces as *deep tinted card stock* (each card keeps its hue: blue, green, warm, violet gradient ~`#1e2a47`→`#18223b`) with a visible `#3b4866` edge, so they read as objects and the card text stays the normal light tokens (≥4.5:1). The gold EMV chip stays gold. Network marks (Visa/Mastercard) and the AWS logo (dark image logo) sit on a light **`logo/plate`** chip in Dark so they stay legible.

### Key tokens (token → Light → Dark)

| Token | Light | Dark | Uses / role | Web |
|---|---|---|---|---|
| `bg/page` | #fcfcfc | #0b1120 | 25 uses · role: bg | var(--fu-page) |
| `bg/card` | #ffffff | #111a2e | 164 uses · role: bg | var(--fu-surface) |
| `bg/subtle` | #fafafa | #17213a | 53 uses · role: bg | var(--fu-sunken) |
| `surface/default` | #ffffff | #111a2e | 726 uses · role: surface |  |
| `surface/overlay` | #ffffff | #1a2540 | 315 uses · role: overlay | var(--fu-raised) |
| `surface/muted` | #f4f4f5 | #1d2843 | 140 uses · role: surface | var(--fu-hover) |
| `surface/inverse` | #242424 | #e2e8f0 | 131 uses · role: inverse |  |
| `border/subtle` | #e2e8f0 | #2d3a58 | 420 uses · role: border | var(--fu-line) |
| `border/default` | #dfe1e6 | #36435f | 274 uses · role: border | var(--fu-line-strong) |
| `border/control` | #dfe1e6 | #6f7f97 | 230 uses · role: control |  |
| `text/primary` | #0f172a | #e2e8f0 | 1879 uses · role: text | var(--fu-ink) |
| `text/strong` | #344054 | #cbd5e1 | 84 uses · role: text | var(--fu-body) |
| `text/secondary` | #64748b | #a3b0c3 | 1071 uses · role: text | var(--fu-muted) |
| `text/tertiary` | #7d818c | #94a3b8 | 412 uses · role: text | var(--fu-faint) |
| `text/faint` | #a6a6a6 | #8f9cb3 | 91 uses · role: text |  |
| `text/disabled` | #c4c4c4 | #64718a | 15 uses · role: text |  |
| `text/brand` | #2563eb | #93c5fd | 63 uses · role: text | var(--fu-accent-text) |
| `brand/default-2` | #2563eb | #2563eb | 10 uses · role: brand (primary blue fills; white label 5.17:1) | var(--fu-accent) |
| `brand/default` | #0474f3 | #0474f3 | 16 uses · role: brand (KPI icon tiles) |  |
| `brand/soft` | #2563eb | #3b82f6 | 175 uses · role: tint | var(--fu-accent-soft) |
| `on-brand/default` | #ffffff | #ffffff | 241 uses · role: on-brand | var(--fu-accent-ink) |
| `on-brand/inverse` | #ffffff | #0b1120 | 358 uses · role: on-inverse |  |
| `icon/primary` | #000000 | #e2e8f0 | 687 uses · role: icon |  |
| `icon/brand` | #2563eb | #60a5fa | 300 uses · role: icon |  |
| `text/green` | #16a34a | #4ade80 | 132 uses · role: text | var(--fu-positive-text) |
| `text/red` | #c42b2b | #fca5a5 | 23 uses · role: text | var(--fu-negative-text) |
| `text/amber` | #d2a134 | #fcd34d | 69 uses · role: text | var(--fu-warning-text) |
| `chart/blue` | #2563eb | #3b82f6 | 87 uses · role: chart |  |
| `chart/amber` | #f59e0b | #fbbf24 | 62 uses · role: chart | var(--fu-series-2) |
| `chart/green` | #18b170 | #34d399 | 120 uses · role: chart | var(--fu-series-3) |
| `chart/violet` | #7c5cfc | #a78bfa | 13 uses · role: chart | var(--fu-series-4) |
| `status/green-soft` | #10b981 | #34d399 | 157 uses · role: tint | var(--fu-positive-soft) |
| `status/amber-soft` | #f59e0b | #fbbf24 | 94 uses · role: tint | var(--fu-warning-soft) |
| `status/red-soft` | #ec6a5e | #f4877c | 41 uses · role: tint | var(--fu-negative-soft) |
| `logo/plate` | #ffffff | #e2e8f0 | 26 uses · role: logo-plate (tiles holding dark image logos, e.g. AWS) |  |
| `effect/emboss` | #ffffff | #ffffff@3 | 4 uses · role: effect |  |

Full table of all variables: appendix at the end.

## QA — 3 rounds, component by component

Numbers script on the Dark preview (every visible TEXT and icon vector, resolved Dark colour composited over the real Dark background chain; borders vs outer and inner surface; light ratio computed for the same pair).

| Round | Texts checked | Icons | Borders | Text fails | Icon fails | Border fails | Fixed after round |
|---|---|---|---|---|---|---|---|
| 1 | 5,505 | 4,213 | 1,484 | 16 | 84 | 263 | KPI tile & danger fills deepened for white glyphs; border ramp raised (subtle `#2d3a58`, default `#36435f`, control `#6f7f97` ≥3:1); faint text `#8f9cb3`; toast/bulk-bar/unsaved bar content re-pointed to on-inverse tokens; AWS + Visa/Mastercard light plates; brand tiles on blue day cells; Apple glyph; legend dots/swatches graded; Remaining label alpha |
| 2 | 5,505 | 4,213 | 1,484 | 2 | 14 | 45 | luminance-mask icons fixed (icon/mask-*); legend swatch outline `border/swatch`; gauge/donut tracks raised; Period-picker selected-month ticks; donut gradient strokes bound; QA rule: mask shapes and gradient area fills excluded, border judged against the light design |
| 3 | 5,505 | 4,142 | 1,482 | 2 | 3 | 14 | credit-card limit ticks lifted; see open list — everything left is listed below |

**Round 3 remaining flags (all reviewed, with reason):**

1. `Cards and panels/Bar button` — label on transparent bg reads 1.01:1 when the component sits alone (light: 1.02:1, same). It is designed to sit on the Bulk action bar, where it reads 13:1 in Dark. Owner may want to give the standalone component its bar background.
2. `Charts/$8K chart, $8K` — the dimmed "Budget $7,000 · 22% used" annotation (layer opacity 35%, inactive state) is 2.82:1 in Dark vs 2.2:1 in Light. Kept as the design's dimmed state.
3. `Cards and panels/Gauge` (2.46:1) and `Cards and panels/Donut` (1.85:1) — the "remaining" track rings measured on the bare page; Light is 1.19:1 / 1.1:1. Decorative tracks, now more visible than Light.
4. `Checkbox / On` border (13 instances in overlays/popovers) — border colour equals its own fill by design in both modes (1:1); the control boundary is the fill `#e2e8f0` vs `#1a2540` (≈11:1). Not a real fail.
5. `Cards and panels/Credit card widget` limit ticks — raised after round 3 (`#60a5fa` @35%); decorative.

Pure `#fff` body text: 0. Pure `#000`: 0. Elevation: page < cards < overlays verified on every preview frame (overlays root `#1a2540`).

**Eyes:** every one of the 265 components was exported from the Dark preview and reviewed in contact sheets of ≤6 (templates one per close-up, 11); close-ups re-shot for everything changed in rounds 2–3 (gauge, donut, period picker, credit-card widget, header modal, renewal calendar, stats, quick actions, merchant list, wallet card, Dashboard/New Request pages). States checked: hover rows/menu items, selected tabs/chips/radios, toggles on/off, checkboxes on/off, focus inputs (blue border), disabled/faint labels, error/danger buttons, waiting/approved/declined/escalated pills.

**Preview page check:** one page, 16 top-level frames (hero + 15 sections), all section frames explicit Dark mode, 265 cells = 265 library components (all unique mains, no missing/empty instances), 0 overlapping cells, 0 overlapping frames, labels on `text/secondary`.

## Open items / decisions for the owner

- Light plates for dark image logos (AWS, Visa, Mastercard) — the only light chips in Dark; alternative is to ship a white-text AWS logo asset.
- Pre-existing light-mode issues kept as is: header icon `plus-sign-circle` renders as a plain disc (mask artwork) in both modes; white glyphs on amber/green KPI tiles are 2.2:1 in Light (Dark tiles deepened to `#d97706` / `#16a34a`, 3.2–3.3:1).
- Page 1 screens that contain `Shell/Frame` / `Brand/*` instances are now variable-bound through those mains (Light unchanged); nothing else on Page 1 was touched.
- Gotchas shared in dark-mode-learnings.md: instances ignore re-applied paint opacity (alpha must live in the variable), luminance masks, Bridge yields/createAutoLayout.

## Revision 2 — neutral ladder (owner review 2026-12-02; replaces the slate values above)

> The "Dark world (Spendix slate)" section above is **superseded**. Revision 1 (flat Vantage greys #1a1a1a/#232323) was applied then replaced the same day by Revision 2 "LADDER FINAL" plus the cross-file corrections (muted #999999, faint #8f8f8f, divider #222222, controls #6b6b6b / #707070 in overlays). Only Dark values changed; Light is untouched.

**What changed (Dark only):**
- Every background, surface, border and neutral text/icon variable is now pure neutral grey (R=G=B). No slate / brand hue left in shell, page, sidebar, cards, panels, overlays, table rows, inputs or dividers (verified: the only non-grey dark values left are brand/status tints, chart series, logos and the card-face art).
- Shell / sidebar `#0b0b0b` (new variable `bg/shell`, bound on Shell/Frame Sidebar `8:734`, Navigation/Sidebar `36:20713`, Charts/Spendix widget `36:22065`, Dashboard page Widget `36:21464` — Light value #ffffff, unchanged). Page `#101010`. Inset / table header bands `#0d0d0d`.
- **One card surface:** every card-like white (`bg/card`, `surface/default`, white-in-card controls) → `#161616`; cards keep their hairline (`border/subtle` `#2e2e2e`). Overlays (popovers, menus, modals, drawers, tooltips) `#1c1c1c` with `#2e2e2e` border; overlay footers `#161616`; hover `#1f1f1f`; selected `#232323`.
- Borders: divider `#222222`, card/default hairline `#2e2e2e`, strong `#333333`, controls `#6b6b6b` (and `#707070` inside overlays via 3 new `border/control*-overlay` variables re-bound on 77 overlay controls, same Light hex). Checkbox/toggle "on" `#ededed`.
- Text `#ededed` / `#c8c8c8` (strong) / `#b4b4b4` (secondary) / `#999999` (muted) / `#8f8f8f` (faint) / `#6b6b6b` (disabled). Icons `#ededed` / `#b4b4b4` / `#8f8f8f`.
- Inverse elements (Spendix black buttons, toggles/checkboxes on, tooltips, toasts) → `#ededed` with `#101010` content. Status soft fills re-based on the `#161616` card (deep tints keep their hue). Neutral chart tracks/grids/ghost greys between `#1f1f1f` and `#4c4c4c`.
- Card faces keep their hue as card art, re-based on neutral greys (e.g. Design Team `#3f3650→#2a2a2a`, Marketing green `#384b42`, Travel warm `#4f4635`); AWS / Visa / Mastercard keep the light `logo/plate` chip (`#ededed`).

| Token | Light | Dark (Rev 2) |
|---|---|---|
| `bg/shell` | #ffffff | #0b0b0b |
| `bg/page` | #fcfcfc | #101010 |
| `bg/subtle` | #fafafa | #0d0d0d |
| `bg/card` | #ffffff | #161616 |
| `surface/default` | #ffffff | #161616 |
| `surface/muted` | #f4f4f5 | #1f1f1f |
| `surface/overlay-muted-2` | #f4f4f5 | #232323 |
| `surface/overlay` | #ffffff | #1c1c1c |
| `surface/overlay-muted` | #fafafa | #161616 |
| `border/faint` | #ffffff | #222222 |
| `border/subtle` | #e2e8f0 | #2e2e2e |
| `border/default` | #dfe1e6 | #333333 |
| `border/heavy` | #d6d6d6 | #444444 |
| `border/control` | #dfe1e6 | #6b6b6b |
| `border/control-overlay` | #dfe1e6 | #707070 |
| `text/primary` | #0f172a | #ededed |
| `text/strong` | #344054 | #c8c8c8 |
| `text/secondary` | #64748b | #b4b4b4 |
| `text/tertiary` | #7d818c | #999999 |
| `text/faint` | #a6a6a6 | #8f8f8f |
| `text/disabled` | #c4c4c4 | #6b6b6b |
| `icon/primary` | #000000 | #ededed |
| `icon/secondary` | #646871 | #b4b4b4 |
| `icon/tertiary` | #7d818c | #8f8f8f |
| `surface/inverse` | #242424 | #ededed |
| `on-brand/inverse` | #ffffff | #101010 |
| `brand/default-2` | #2563eb | #2563eb |
| `text/brand` | #2563eb | #93c5fd |
| `brand/soft` | #2563eb | #3b82f6 |
| `status/green-soft-2` | #e7fff0 | #1a4129 |
| `logo/plate` | #ffffff | #ededed |

**QA after Revision 2 (full numeric run on all 265 preview components, then fixed and re-run):**

| Run | Texts | Icons | Borders | Text fails | Icon fails | Border fails |
|---|---|---|---|---|---|---|
| Rev 2 first pass | 5,505 | 4,142 | 1,482 | 17 | 5 | 149 |
| Rev 2 final | 5,505 | 4,142 | 1,482 | 2 | 3 | 14 |

Fixes between the two runs (neutral greys only): hairlines `#292929→#2e2e2e` (modal/drawer headers, Kbd, chips, row tiles were below their Light ratio on `#1c1c1c`), disabled text/icons `#5c5c5c→#6b6b6b` (≥3:1), gauge/rail ticks `#666666→#6b6b6b`, and two lost bindings re-applied (sidebars → `bg/shell`, Visa/Mastercard plates).

Remaining flags (same list as before, all reviewed): Bar button shown alone (1.0:1, same as Light; reads on its bar); dimmed "Budget $7,000" annotation (2.9:1 vs 2.2:1 Light, inactive state); Gauge / Donut remaining-track rings (2.5:1 / 1.5:1 vs 1.19 / 1.1 Light, decorative); credit-card limit ticks (1.9:1 vs 1.67 Light, decorative); Checkbox / On border = its own fill (1:1 in both modes, the fill is ~14:1 on overlay).

**Visual pass (Rev 2):** all 265 preview components re-exported and reviewed in contact sheets of ≤6 (16 composite pages) + full-size close-ups of Dashboard / Cards templates, credit-card widget and Issue-card modal after the last fixes. Neutral throughout; cards read by fill step + hairline; overlays one step lighter; brand colour only on buttons, links, charts, badges, icons and status tints.

**Light re-confirmed after Revision 2:** full paint inventory of Foundry Library vs the pre-binding inventory: 0 differences (solids, gradient stops, effects) except the one deliberate invisible AWS tile fill noted above; paint opacity = variable alpha everywhere (0 mismatches); 0 unbound solid paints. Variables: 465.

**Script bug found and fixed:** a few node re-bindings (sidebars → `bg/shell`, Visa/Mastercard → `logo/plate`) had silently not applied because the script compared paint objects by identity (`node.fills` returns fresh objects on every read). They were re-applied by index and verified in the file (`36:20713`, `8:734`, `36:22065`, `36:21464` → bg/shell; `66:30276`, `67:31260`, `67:32042`, `68:30449` → logo/plate).


## Appendix — all variables (token → Light → Dark, current)

| Token | Light | Dark | Note |
|---|---|---|---|
| `bg/card` | #ffffff | #161616 | 164 uses · role: bg |
| `bg/page` | #fcfcfc | #101010 | 25 uses · role: bg |
| `bg/shell` | #ffffff | #0b0b0b | sidebar / app shell panel · role: bg-shell |
| `bg/subtle` | #fafafa | #0d0d0d | 53 uses · role: bg |
| `bg/subtle-2` | #f8f8f8 | #0d0d0d | 20 uses · role: bg |
| `bg/subtle-3` | #f4f4f5 | #0d0d0d | 8 uses · role: bg |
| `bg/subtle-4` | #ccd7d9 | #3a3a3a | 1 uses · role: bg |
| `border/amber` | #bf7b09 | #ec9b13 | 2 uses · role: border |
| `border/amber-2` | #a8863f | #b99446 | 1 uses · role: border |
| `border/amber-2-a45` | #a8863f@45 | #b99446@45 | alpha variant of border/amber-2 · role: border |
| `border/amber-a38` | #bf7b09@38 | #ec9b13@38 | alpha variant of border/amber · role: border |
| `border/blue-soft` | #e0e9fc | #2f5196 | 3 uses · role: border |
| `border/blue-soft-2` | #bed0f9 | #223c77 | 2 uses · role: border |
| `border/brand` | #2563eb | #3b82f6 | 19 uses · role: border |
| `border/brand-2` | #1d4db7 | #2c63de | 3 uses · role: border |
| `border/brand-2-a38` | #1d4db7@38 | #2c63de@38 | alpha variant of border/brand-2 · role: border |
| `border/control` | #dfe1e6 | #6b6b6b | 230 uses · role: control |
| `border/control-2` | #d6d6d6 | #6b6b6b | 16 uses · role: control |
| `border/control-3` | #e8e8eb | #6b6b6b | 6 uses · role: control |
| `border/control-3-overlay` | #e8e8eb | #707070 | 6 uses · role: control-overlay |
| `border/control-4` | #e2e8f0 | #6b6b6b | 2 uses · role: control |
| `border/control-5` | #ededed | #6b6b6b | 1 uses · role: control |
| `border/control-5-overlay` | #ededed | #707070 | 1 uses · role: control-overlay |
| `border/control-on` | #242424 | #ededed | 32 uses · role: control |
| `border/control-overlay` | #dfe1e6 | #707070 | 230 uses · role: control-overlay |
| `border/default` | #dfe1e6 | #333333 | 274 uses · role: border |
| `border/default-2` | #e4e4e4 | #333333 | 64 uses · role: border |
| `border/faint` | #ffffff | #222222 | 28 uses · role: border |
| `border/faint-2` | #f3f3f3 | #333333 | 25 uses · role: border |
| `border/faint-3` | #f5f5f5 | #222222 | 3 uses · role: border |
| `border/faint-a60` | #ffffff@60 | #ffffff@60 | alpha variant of border/faint · role: border |
| `border/green` | #0c9065 | #34d399 | 3 uses · role: border |
| `border/green-a38` | #0c9065@38 | #34d399@38 | alpha variant of border/green · role: border |
| `border/green-soft` | #c5e8d2 | #2b6e44 | 2 uses · role: border |
| `border/green-soft-2` | #b7ead9 | #23765a | 1 uses · role: border |
| `border/heavy` | #d6d6d6 | #444444 | 79 uses · role: border |
| `border/heavy-2` | #d4d4d8 | #6b6b6b | 21 uses · role: border |
| `border/heavy-3` | #c9c9cd | #444444 | 1 uses · role: border |
| `border/heavy-3-a22` | #c9c9cd@22 | #444444@22 | alpha variant of border/heavy-3 · role: border |
| `border/inverse` | #000000 | #b4b4b4 | 32 uses · role: border |
| `border/inverse-2` | #242424 | #b4b4b4 | 5 uses · role: border |
| `border/inverse-3` | #0f172a | #b4b4b4 | 1 uses · role: border |
| `border/red-soft` | #f7c9ca | #772224 | 1 uses · role: border |
| `border/ring` | #ffffff | #161616 | 175 uses · role: ring |
| `border/sky` | #0b81b6 | #13a9ec | 2 uses · role: border |
| `border/sky-a38` | #0b81b6@38 | #13a9ec@38 | alpha variant of border/sky · role: border |
| `border/strong` | #64748b | #666666 | 5 uses · role: border |
| `border/strong-2` | #a1a1aa | #666666 | 3 uses · role: border |
| `border/strong-3` | #99999e | #666666 | 3 uses · role: border |
| `border/strong-3-a22` | #99999e@22 | #666666@22 | alpha variant of border/strong-3 · role: border |
| `border/strong-4` | #646871 | #666666 | 1 uses · role: border |
| `border/strong-5` | #3f3f46 | #666666 | 1 uses · role: border |
| `border/subtle` | #e2e8f0 | #2e2e2e | 420 uses · role: border |
| `border/subtle-10` | #f2eeee | #2e2e2e | 4 uses · role: border |
| `border/subtle-11` | #f1f1f3 | #333333 | 4 uses · role: border |
| `border/subtle-12` | #e6e6e8 | #2e2e2e | 2 uses · role: border |
| `border/subtle-2` | #ededed | #2e2e2e | 392 uses · role: border |
| `border/subtle-3` | #e7e7e7 | #2e2e2e | 325 uses · role: border |
| `border/subtle-4` | #e9e9ec | #2e2e2e | 69 uses · role: border |
| `border/subtle-4-a80` | #e9e9ec@80 | #2e2e2e@80 | alpha variant of border/subtle-4 · role: border |
| `border/subtle-5` | #e8e8eb | #2e2e2e | 48 uses · role: border |
| `border/subtle-6` | #e8e8e8 | #2e2e2e | 41 uses · role: border |
| `border/subtle-7` | #e9e9e9 | #2e2e2e | 37 uses · role: border |
| `border/subtle-8` | #ececec | #2e2e2e | 12 uses · role: border |
| `border/subtle-9` | #f0f0f0 | #2e2e2e | 6 uses · role: border |
| `border/swatch` | #d6d6d6 | #161616 | legend swatch outline · role: border |
| `border/violet` | #6148c5 | #6e57ca | 2 uses · role: border |
| `border/violet-a38` | #6148c5@38 | #6e57ca@38 | alpha variant of border/violet · role: border |
| `brand/amber` | #f59e0b | #d97706 | 18 uses · role: brand |
| `brand/amber-2` | #ffb002 | #ffb002 | 2 uses · role: brand |
| `brand/amber-3` | #efc251 | #efc251 | 1 uses · role: brand |
| `brand/default` | #0474f3 | #0474f3 | 16 uses · role: brand |
| `brand/default-2` | #2563eb | #2563eb | 10 uses · role: brand |
| `brand/default-3` | #2663eb | #2663eb | 1 uses · role: brand |
| `brand/green` | #2bc48b | #16a34a | 14 uses · role: brand |
| `brand/green-2` | #10b981 | #10b981 | 2 uses · role: brand |
| `brand/green-3` | #31aa84 | #31aa84 | 1 uses · role: brand |
| `brand/knob` | #2563eb | #3b82f6 | 4 uses · role: knob |
| `brand/red` | #e5484d | #dc2626 | 15 uses · role: brand |
| `brand/soft` | #2563eb | #3b82f6 | 175 uses · role: tint |
| `brand/soft-2` | #e0e9fc | #1b2741 | 29 uses · role: tint |
| `brand/soft-3` | #e0e7ff | #1a2341 | 20 uses · role: tint |
| `brand/soft-4` | #d3e0fb | #2f4a80 | 3 uses · role: tint |
| `brand/soft-5` | #bed0f9 | #3f5f9e | 3 uses · role: tint |
| `brand/soft-a10` | #2563eb@10 | #3b82f6@10 | alpha variant of brand/soft · role: tint |
| `brand/soft-a12` | #2563eb@12 | #3b82f6@12 | alpha variant of brand/soft · role: tint |
| `brand/soft-a16` | #2563eb@16 | #3b82f6@16 | alpha variant of brand/soft · role: tint |
| `brand/soft-a40` | #2563eb@40 | #3b82f6@40 | alpha variant of brand/soft · role: tint |
| `brand/soft-a5` | #2563eb@5 | #3b82f6@5 | alpha variant of brand/soft · role: tint |
| `brand/soft-a6` | #2563eb@6 | #3b82f6@6 | alpha variant of brand/soft · role: tint |
| `brand/soft-a8` | #2563eb@8 | #3b82f6@8 | alpha variant of brand/soft · role: tint |
| `brand/violet` | #7c5cfc | #7c5cfc | 10 uses · role: brand |
| `chart/amber` | #f59e0b | #fbbf24 | 62 uses · role: chart |
| `chart/amber-2` | #ffb002 | #fcc22b | 13 uses · role: chart |
| `chart/amber-3` | #d2a134 | #fbbf24 | 6 uses · role: chart |
| `chart/amber-4` | #efc251 | #f1c964 | 1 uses · role: chart |
| `chart/amber-a85` | #f59e0b@85 | #fbbf24@85 | alpha variant of chart/amber · role: chart |
| `chart/blue` | #2563eb | #3b82f6 | 87 uses · role: chart |
| `chart/blue-2` | #6b95f1 | #3d66c8 | 3 uses · role: chart |
| `chart/blue-3` | #336cec | #4679ee | 1 uses · role: chart |
| `chart/blue-4` | #4a8cff | #6a9cf3 | 1 uses · role: chart |
| `chart/blue-5` | #3a76f0 | #4e83f1 | 1 uses · role: chart |
| `chart/blue-soft` | #acc4f7 | #24427a | 3 uses · role: chart |
| `chart/blue-soft-2` | #87a9f4 | #3b63b8 | 3 uses · role: chart |
| `chart/blue-soft-3` | #a8c1f7 | #2954b1 | 2 uses · role: chart |
| `chart/edge-amber` | #bf7b09 | #bf7b09 | 99 uses · role: chart-edge |
| `chart/edge-amber-a38` | #bf7b09@38 | #bf7b09@38 | alpha variant of chart/edge-amber · role: chart-edge |
| `chart/edge-blue` | #1d4db7 | #1d4db7 | 120 uses · role: chart-edge |
| `chart/edge-blue-2` | #235edf | #235edf | 40 uses · role: chart-edge |
| `chart/edge-blue-2-a22` | #235edf@22 | #235edf@22 | alpha variant of chart/edge-blue-2 · role: chart-edge |
| `chart/edge-blue-3` | #1e4fbc | #1e4fbc | 18 uses · role: chart-edge |
| `chart/edge-blue-3-a14` | #1e4fbc@14 | #1e4fbc@14 | alpha variant of chart/edge-blue-3 · role: chart-edge |
| `chart/edge-blue-3-a19` | #1e4fbc@19 | #1e4fbc@19 | alpha variant of chart/edge-blue-3 · role: chart-edge |
| `chart/edge-blue-3-a29` | #1e4fbc@29 | #1e4fbc@29 | alpha variant of chart/edge-blue-3 · role: chart-edge |
| `chart/edge-blue-4` | #2563eb | #2563eb | 1 uses · role: chart-edge |
| `chart/edge-blue-4-a35` | #2563eb@35 | #60a5fa@35 | alpha variant of chart/edge-blue-4 · role: chart-edge |
| `chart/edge-blue-a38` | #1d4db7@38 | #1d4db7@38 | alpha variant of chart/edge-blue · role: chart-edge |
| `chart/edge-green` | #0c9065 | #0c9065 | 71 uses · role: chart-edge |
| `chart/edge-green-2` | #0fb07b | #0fb07b | 20 uses · role: chart-edge |
| `chart/edge-green-2-a22` | #0fb07b@22 | #0fb07b@22 | alpha variant of chart/edge-green-2 · role: chart-edge |
| `chart/edge-green-a38` | #0c9065@38 | #0c9065@38 | alpha variant of chart/edge-green · role: chart-edge |
| `chart/edge-red` | #da4449 | #da4449 | 5 uses · role: chart-edge |
| `chart/edge-red-2` | #b3383c | #b3383c | 1 uses · role: chart-edge |
| `chart/edge-red-2-a38` | #b3383c@38 | #b3383c@38 | alpha variant of chart/edge-red-2 · role: chart-edge |
| `chart/edge-red-a22` | #da4449@22 | #da4449@22 | alpha variant of chart/edge-red · role: chart-edge |
| `chart/edge-violet` | #6148c5 | #6148c5 | 21 uses · role: chart-edge |
| `chart/edge-violet-a38` | #6148c5@38 | #6148c5@38 | alpha variant of chart/edge-violet · role: chart-edge |
| `chart/grad-amber` | #f59e0b | #f6aa28 | 153 uses · role: grad |
| `chart/grad-amber-2` | #f6ab2b | #f7b748 | 98 uses · role: grad |
| `chart/grad-amber-3` | #f7ad30 | #f8b94d | 30 uses · role: grad |
| `chart/grad-amber-4` | #f6aa28 | #f7b645 | 21 uses · role: grad |
| `chart/grad-amber-5` | #f9c060 | #fac875 | 3 uses · role: grad |
| `chart/grad-amber-6` | #f59e0b@16 | #f6aa28@16 | 3 uses · role: grad |
| `chart/grad-amber-7` | #f59e0b@0 | #f6aa28@0 | 3 uses · role: grad |
| `chart/grad-amber-8` | #f59e0b@75 | #f6aa28@75 | 1 uses · role: grad |
| `chart/grad-blue` | #2563eb | #4177ee | 219 uses · role: grad |
| `chart/grad-blue-10` | #2563eb@44 | #4177ee@44 | 9 uses · role: grad |
| `chart/grad-blue-11` | #719af2 | #7ca2f3 | 8 uses · role: grad |
| `chart/grad-blue-12` | #2563eb@22 | #4177ee@22 | 6 uses · role: grad |
| `chart/grad-blue-13` | #2563eb@26 | #4177ee@26 | 6 uses · role: grad |
| `chart/grad-blue-14` | #2563eb@65 | #4177ee@65 | 3 uses · role: grad |
| `chart/grad-blue-15` | #2563eb@80 | #4177ee@80 | 3 uses · role: grad |
| `chart/grad-blue-16` | #2563eb@16 | #4177ee@16 | 3 uses · role: grad |
| `chart/grad-blue-17` | #2563eb@0 | #4177ee@0 | 3 uses · role: grad |
| `chart/grad-blue-18` | #64748b@16 | #8d8d8d@16 | 3 uses · role: grad |
| `chart/grad-blue-19` | #64748b@0 | #8d8d8d@0 | 3 uses · role: grad |
| `chart/grad-blue-2` | #4177ee | #5d8bf1 | 115 uses · role: grad |
| `chart/grad-blue-20` | #2563eb@10 | #4177ee@10 | 1 uses · role: grad |
| `chart/grad-blue-21` | #7ca1f3 | #7ca1f3 | 1 uses · role: grad |
| `chart/grad-blue-22` | #2563eb@75 | #4177ee@75 | 1 uses · role: grad |
| `chart/grad-blue-3` | #467aee | #628ef1 | 52 uses · role: grad |
| `chart/grad-blue-4` | #3f76ed | #5b8af0 | 41 uses · role: grad |
| `chart/grad-blue-5` | #c6d6fa | #15367f | 40 uses · role: grad |
| `chart/grad-blue-6` | #b5caf8 | #7da2f3 | 40 uses · role: grad |
| `chart/grad-blue-7` | #778599 | #6f6f6f | 27 uses · role: grad |
| `chart/grad-blue-8` | #64748b | #8d8d8d | 27 uses · role: grad |
| `chart/grad-blue-9` | #2563eb@36 | #4177ee@36 | 9 uses · role: grad |
| `chart/grad-green` | #10b981 | #12d595 | 193 uses · role: grad |
| `chart/grad-green-10` | #10b981@16 | #12d595@16 | 3 uses · role: grad |
| `chart/grad-green-11` | #10b981@0 | #12d595@0 | 3 uses · role: grad |
| `chart/grad-green-12` | #39b165 | #45c374 | 2 uses · role: grad |
| `chart/grad-green-13` | #10b981@75 | #12d595@75 | 1 uses · role: grad |
| `chart/grad-green-2` | #2dc190 | #3bd1a0 | 93 uses · role: grad |
| `chart/grad-green-3` | #2fc291 | #3fd1a0 | 70 uses · role: grad |
| `chart/grad-green-4` | #34c394 | #48cea2 | 25 uses · role: grad |
| `chart/grad-green-5` | #c1edde | #215d56 | 20 uses · role: grad |
| `chart/grad-green-6` | #aee7d4 | #1e504f | 20 uses · role: grad |
| `chart/grad-green-7` | #16a34a | #1abe56 | 6 uses · role: grad |
| `chart/grad-green-8` | #64d2ad | #7cd9ba | 4 uses · role: grad |
| `chart/grad-green-9` | #16a34a@75 | #1abe56@75 | 4 uses · role: grad |
| `chart/grad-neutral` | #acacb1 | #474747 | 32 uses · role: grad |
| `chart/grad-neutral-2` | #a1a1a6 | #515151 | 32 uses · role: grad |
| `chart/grad-neutral-3` | #e7e7e8 | #2c2c2c | 3 uses · role: grad |
| `chart/grad-neutral-4` | #dfdfe1 | #353535 | 3 uses · role: grad |
| `chart/grad-neutral-5` | #f4f4f5 | #1d1d1d | 1 uses · role: grad |
| `chart/grad-neutral-6` | #f0f0f2 | #212121 | 1 uses · role: grad |
| `chart/grad-neutral-7` | #e7e7ea | #2a2a2a | 1 uses · role: grad |
| `chart/grad-neutral-8` | #e4e4e7 | #2e2e2e | 1 uses · role: grad |
| `chart/grad-on-inverse` | #ffffff | #262626 | 11 uses · role: grad-on-inverse (meter ticks on the selected/inverse month tile) |
| `chart/grad-red` | #ec6a5e | #ef8379 | 29 uses · role: grad |
| `chart/grad-red-10` | #ec6a5e@0 | #ef8379@0 | 3 uses · role: grad |
| `chart/grad-red-11` | #e86064 | #ec7b7e | 1 uses · role: grad |
| `chart/grad-red-2` | #ee7c71 | #f0897f | 24 uses · role: grad |
| `chart/grad-red-3` | #e5484d | #e96367 | 10 uses · role: grad |
| `chart/grad-red-4` | #e96368 | #ed7e82 | 6 uses · role: grad |
| `chart/grad-red-5` | #ef8076 | #f0887f | 5 uses · role: grad |
| `chart/grad-red-6` | #f8cfd1 | #701d2c | 5 uses · role: grad |
| `chart/grad-red-7` | #f6c1c2 | #671d2a | 5 uses · role: grad |
| `chart/grad-red-8` | #e85e62 | #ec797c | 3 uses · role: grad |
| `chart/grad-red-9` | #ec6a5e@16 | #ef8379@16 | 3 uses · role: grad |
| `chart/grad-sky` | #0ea5e9 | #24b2f2 | 44 uses · role: grad |
| `chart/grad-sky-2` | #2bb0ec | #47baef | 39 uses · role: grad |
| `chart/grad-sky-3` | #32b3ec | #4ebdef | 3 uses · role: grad |
| `chart/grad-sky-4` | #0ea5e9@16 | #24b2f2@16 | 3 uses · role: grad |
| `chart/grad-sky-5` | #0ea5e9@0 | #24b2f2@0 | 3 uses · role: grad |
| `chart/grad-sky-6` | #2db1ec | #49bbef | 2 uses · role: grad |
| `chart/grad-violet` | #7c5cfc | #8e73fc | 48 uses · role: grad |
| `chart/grad-violet-2` | #8c70fc | #8f73fc | 22 uses · role: grad |
| `chart/grad-violet-3` | #8d71fc | #8f73fc | 20 uses · role: grad |
| `chart/grad-violet-4` | #aa95fd | #8f73fc | 3 uses · role: grad |
| `chart/grad-violet-5` | #9074fc | #8f73fc | 3 uses · role: grad |
| `chart/grad-violet-6` | #7c5cfc@16 | #8e73fc@16 | 3 uses · role: grad |
| `chart/grad-violet-7` | #7c5cfc@0 | #8e73fc@0 | 3 uses · role: grad |
| `chart/green` | #18b170 | #34d399 | 120 uses · role: chart |
| `chart/green-2` | #10b981 | #34d399 | 41 uses · role: chart |
| `chart/green-3` | #16a34a | #22c55e | 9 uses · role: chart |
| `chart/green-4` | #3caf41 | #50c355 | 1 uses · role: chart |
| `chart/green-5` | #31aa84 | #49cba2 | 1 uses · role: chart |
| `chart/green-soft` | #9fe3c9 | #3c8f6f | 3 uses · role: chart |
| `chart/neutral` | #a1a1a6 | #b8b8b8 | 102 uses · role: chart |
| `chart/neutral-10` | #e2e8f0 | #2a2a2a | 2 uses · role: chart |
| `chart/neutral-11` | #e9ecef | #262626 | 1 uses · role: chart |
| `chart/neutral-2` | #ccd7d9 | #444444 | 74 uses · role: chart |
| `chart/neutral-3` | #e4e4e7 | #2e2e2e | 50 uses · role: chart |
| `chart/neutral-4` | #dfe1e6 | #323232 | 32 uses · role: chart |
| `chart/neutral-5` | #e2e2e5 | #313131 | 17 uses · role: chart |
| `chart/neutral-6` | #ededed | #252525 | 13 uses · role: chart |
| `chart/neutral-7` | #c9c9cd | #4c4c4c | 6 uses · role: chart |
| `chart/neutral-8` | #dddfe1 | #363636 | 4 uses · role: chart |
| `chart/neutral-9` | #a1a1aa | #b2b2b2 | 3 uses · role: chart |
| `chart/neutral-a16` | #a1a1a6@16 | #b8b8b8@16 | alpha variant of chart/neutral · role: chart |
| `chart/red` | #e5484d | #f87171 | 24 uses · role: chart |
| `chart/red-2` | #ec6a5e | #f4877c | 14 uses · role: chart |
| `chart/red-3` | #e73d76 | #e94f83 | 1 uses · role: chart |
| `chart/red-4` | #d0272c | #da393e | 1 uses · role: chart |
| `chart/red-5` | #e01e5a | #e33068 | 1 uses · role: chart |
| `chart/sky` | #0ea5e9 | #38bdf8 | 9 uses · role: chart |
| `chart/sky-2` | #178cc8 | #2da8e7 | 1 uses · role: chart |
| `chart/sky-3` | #10658f | #2ca9e7 | 1 uses · role: chart |
| `chart/sky-4` | #23b7ec | #36bdee | 1 uses · role: chart |
| `chart/violet` | #7c5cfc | #a78bfa | 13 uses · role: chart |
| `chart/violet-2` | #5a3e85 | #815fb4 | 1 uses · role: chart |
| `effect/emboss` | #ffffff | #ffffff@3 | 4 uses · role: effect |
| `effect/sheen-29` | #ffffff@29 | #ffffff@4 | 1 uses · role: effect |
| `effect/sheen-35` | #ffffff@35 | #ffffff@5 | 70 uses · role: effect |
| `effect/sheen-55` | #ffffff@55 | #ffffff@8 | 69 uses · role: effect |
| `icon/amber` | #d2a134 | #fbbf24 | 272 uses · role: icon |
| `icon/amber-2` | #f59e0b | #fbbf24 | 24 uses · role: icon |
| `icon/brand` | #2563eb | #60a5fa | 300 uses · role: icon |
| `icon/disabled` | #c4c4c4 | #6b6b6b | 200 uses · role: icon |
| `icon/disabled-2` | #dce2e0 | #6b6b6b | 7 uses · role: icon |
| `icon/faint` | #a6a6a6 | #8f8f8f | 43 uses · role: icon |
| `icon/faint-2` | #a1a1aa | #444444 | 2 uses · role: icon |
| `icon/faint-3` | #a1a1a6 | #8f8f8f | 1 uses · role: icon |
| `icon/green` | #16a34a | #4ade80 | 727 uses · role: icon |
| `icon/green-2` | #10b981 | #34d399 | 14 uses · role: icon |
| `icon/green-3` | #2bc48b | #34d399 | 7 uses · role: icon |
| `icon/green-4` | #179558 | #4ade80 | 3 uses · role: icon |
| `icon/green-5` | #18b170 | #34d399 | 1 uses · role: icon |
| `icon/green-6` | #34d399 | #047857 | 1 uses · role: icon |
| `icon/mask-000000` | #000000 | #000000 | luminance-mask shape, same in both modes · role: mask |
| `icon/mask-2563eb` | #2563eb | #2563eb | luminance-mask shape, same in both modes · role: mask |
| `icon/mask-e5484d` | #e5484d | #e5484d | luminance-mask shape, same in both modes · role: mask |
| `icon/mask-ffffff` | #ffffff | #ffffff | luminance-mask shape, same in both modes · role: mask |
| `icon/primary` | #000000 | #ededed | 687 uses · role: icon |
| `icon/primary-2` | #0f172a | #ededed | 268 uses · role: icon |
| `icon/primary-3` | #040404 | #ededed | 97 uses · role: icon |
| `icon/primary-4` | #0d0d12 | #ededed | 4 uses · role: icon |
| `icon/primary-5` | #1f1f21 | #ededed | 4 uses · role: icon |
| `icon/primary-6` | #1e1b1e | #ededed | 1 uses · role: icon |
| `icon/red` | #c42b2b | #f87171 | 116 uses · role: icon |
| `icon/red-2` | #e5484d | #f87171 | 80 uses · role: icon |
| `icon/secondary` | #646871 | #b4b4b4 | 689 uses · role: icon |
| `icon/secondary-2` | #64748b | #b4b4b4 | 128 uses · role: icon |
| `icon/secondary-3` | #686765 | #b4b4b4 | 80 uses · role: icon |
| `icon/secondary-4` | #71717a | #444444 | 2 uses · role: icon |
| `icon/strong` | #344054 | #c8c8c8 | 56 uses · role: icon |
| `icon/tertiary` | #7d818c | #8f8f8f | 822 uses · role: icon |
| `icon/tertiary-2` | #808897 | #8f8f8f | 20 uses · role: icon |
| `icon/violet` | #7c5cfc | #a78bfa | 35 uses · role: icon |
| `icon/white` | #ffffff | #ffffff | 8 uses · role: icon |
| `icon/white-a60` | #ffffff@60 | #ffffff@60 | alpha variant of icon/white · role: icon |
| `logo/amber` | #f6c200 | #f6c200 | 7 uses · role: logo |
| `logo/amber-2` | #f79e1b | #f79e1b | 2 uses · role: logo |
| `logo/amber-2-a90` | #f79e1b@90 | #f79e1b@90 | alpha variant of logo/amber-2 · role: logo |
| `logo/blue` | #4a8cff | #4a8cff | 30 uses · role: logo |
| `logo/blue-2` | #3a76f0 | #3a76f0 | 30 uses · role: logo |
| `logo/blue-3` | #0a3b78 | #0a3b78 | 12 uses · role: logo |
| `logo/blue-4` | #5e6ad2 | #5e6ad2 | 10 uses · role: logo |
| `logo/blue-5` | #006bff | #006bff | 3 uses · role: logo |
| `logo/blue-6` | #4687ff | #4687ff | 1 uses · role: logo |
| `logo/blue-7` | #1b2b4b | #1b2b4b | 1 uses · role: logo |
| `logo/blue-8` | #1b3a5c | #1b3a5c | 1 uses · role: logo |
| `logo/blue-9` | #2e77bc | #2e77bc | 1 uses · role: logo |
| `logo/dark` | #000000 | #000000 | 17 uses · role: logo |
| `logo/dark-2` | #111111 | #111111 | 8 uses · role: logo |
| `logo/dark-3` | #0f172a | #ededed | 5 uses · role: logo |
| `logo/dark-4` | #1f1f21 | #1f1f21 | 4 uses · role: logo |
| `logo/glyph` | #1f1f21 | #ededed | 85 uses · role: logo-glyph |
| `logo/glyph-2` | #000000 | #ededed | 42 uses · role: logo-glyph |
| `logo/glyph-3` | #1e1b1e | #ededed | 30 uses · role: logo-glyph |
| `logo/glyph-4` | #646871 | #b4b4b4 | 7 uses · role: logo-glyph |
| `logo/green` | #3caf41 | #3caf41 | 30 uses · role: logo |
| `logo/green-2` | #2ca01c | #2ca01c | 3 uses · role: logo |
| `logo/light` | #ffffff | #ffffff | 117 uses · role: logo |
| `logo/light-2` | #e7e7e7 | #e7e7e7 | 4 uses · role: logo |
| `logo/light-a40` | #ffffff@40 | #ffffff@40 | alpha variant of logo/light · role: logo |
| `logo/plate` | #ffffff | #ededed | 26 uses · role: logo-plate (tiles holding dark image logos, e.g. AWS) |
| `logo/red` | #e73d76 | #e73d76 | 30 uses · role: logo |
| `logo/red-2` | #d0272c | #d0272c | 30 uses · role: logo |
| `logo/red-3` | #e01e5a | #e01e5a | 30 uses · role: logo |
| `logo/red-4` | #ff7a59 | #ff7a59 | 23 uses · role: logo |
| `logo/red-5` | #a3112f | #a3112f | 10 uses · role: logo |
| `logo/red-6` | #e8382a | #e8382a | 3 uses · role: logo |
| `logo/red-7` | #e5484d | #e5484d | 3 uses · role: logo |
| `logo/red-8` | #eb001b | #eb001b | 2 uses · role: logo |
| `logo/sky` | #178cc8 | #178cc8 | 30 uses · role: logo |
| `logo/sky-2` | #10658f | #10658f | 30 uses · role: logo |
| `logo/sky-3` | #23b7ec | #23b7ec | 30 uses · role: logo |
| `logo/sky-4` | #13b5ea | #13b5ea | 1 uses · role: logo |
| `logo/sky-5` | #007dc1 | #007dc1 | 1 uses · role: logo |
| `logo/tile` | #ffffff | #1f1f1f | 34 uses · role: logo-bg |
| `logo/violet` | #5a3e85 | #5a3e85 | 30 uses · role: logo |
| `logo/violet-2` | #625df5 | #625df5 | 12 uses · role: logo |
| `logo/violet-3` | #1a1f71 | #1a1f71 | 2 uses · role: logo |
| `on-brand/default` | #ffffff | #ffffff | 241 uses · role: on-brand |
| `on-brand/inverse` | #ffffff | #101010 | 358 uses · role: on-inverse |
| `on-brand/inverse-a16` | #ffffff@16 | #101010@16 | alpha variant of on-brand/inverse · role: on-inverse |
| `on-brand/inverse-a8` | #ffffff@8 | #101010@8 | alpha variant of on-brand/inverse · role: on-inverse |
| `on-brand/inverse-faint` | #a1a1aa | #444444 | 2 uses · role: on-inverse-faint |
| `on-brand/inverse-muted` | #d4d4d8 | #444444 | 3 uses · role: on-inverse |
| `on-brand/inverse-muted-2` | #e4e4e7 | #444444 | 1 uses · role: on-inverse |
| `status/amber-soft` | #f59e0b | #fbbf24 | 94 uses · role: tint |
| `status/amber-soft-2` | #ffb002 | #fbbf24 | 46 uses · role: tint |
| `status/amber-soft-2-a10` | #ffb002@10 | #fbbf24@10 | alpha variant of status/amber-soft-2 · role: tint |
| `status/amber-soft-2-a14` | #ffb002@14 | #fbbf24@14 | alpha variant of status/amber-soft-2 · role: tint |
| `status/amber-soft-3` | #fef1dd | #41321a | 20 uses · role: tint |
| `status/amber-soft-4` | #a8863f | #bf9c54 | 4 uses · role: tint |
| `status/amber-soft-4-a50` | #a8863f@50 | #bf9c54@50 | alpha variant of status/amber-soft-4 · role: tint |
| `status/amber-soft-5` | #d2a134 | #d6a945 | 3 uses · role: tint |
| `status/amber-soft-5-a12` | #d2a134@12 | #d6a945@12 | alpha variant of status/amber-soft-5 · role: tint |
| `status/amber-soft-a12` | #f59e0b@12 | #fbbf24@12 | alpha variant of status/amber-soft · role: tint |
| `status/amber-soft-a16` | #f59e0b@16 | #fbbf24@16 | alpha variant of status/amber-soft · role: tint |
| `status/amber-soft-a6` | #f59e0b@6 | #fbbf24@6 | alpha variant of status/amber-soft · role: tint |
| `status/green-soft` | #10b981 | #34d399 | 157 uses · role: tint |
| `status/green-soft-2` | #e7fff0 | #1a4129 | 94 uses · role: tint |
| `status/green-soft-3` | #18b170 | #34d399 | 81 uses · role: tint |
| `status/green-soft-3-a10` | #18b170@10 | #34d399@10 | alpha variant of status/green-soft-3 · role: tint |
| `status/green-soft-3-a18` | #18b170@18 | #34d399@18 | alpha variant of status/green-soft-3 · role: tint |
| `status/green-soft-3-a50` | #18b170@50 | #34d399@50 | alpha variant of status/green-soft-3 · role: tint |
| `status/green-soft-4` | #def5ed | #213a31 | 43 uses · role: tint |
| `status/green-soft-5` | #16a34a | #22c55e | 20 uses · role: tint |
| `status/green-soft-5-a12` | #16a34a@12 | #22c55e@12 | alpha variant of status/green-soft-5 · role: tint |
| `status/green-soft-5-a6` | #16a34a@6 | #22c55e@6 | alpha variant of status/green-soft-5 · role: tint |
| `status/green-soft-6` | #2bc48b | #34d399 | 7 uses · role: tint |
| `status/green-soft-6-a12` | #2bc48b@12 | #34d399@12 | alpha variant of status/green-soft-6 · role: tint |
| `status/green-soft-a12` | #10b981@12 | #34d399@12 | alpha variant of status/green-soft · role: tint |
| `status/green-soft-a16` | #10b981@16 | #34d399@16 | alpha variant of status/green-soft · role: tint |
| `status/green-soft-a40` | #10b981@40 | #34d399@40 | alpha variant of status/green-soft · role: tint |
| `status/neutral-soft` | #64748b | #7a7a7a | 35 uses · role: tint |
| `status/neutral-soft-2` | #0f172a | #d7d7d7 | 1 uses · role: tint |
| `status/neutral-soft-2-a35` | #0f172a@35 | #d7d7d7@35 | alpha variant of status/neutral-soft-2 · role: tint |
| `status/neutral-soft-a12` | #64748b@12 | #7a7a7a@12 | alpha variant of status/neutral-soft · role: tint |
| `status/neutral-soft-a16` | #64748b@16 | #7a7a7a@16 | alpha variant of status/neutral-soft · role: tint |
| `status/red-soft` | #ec6a5e | #f4877c | 41 uses · role: tint |
| `status/red-soft-2` | #e5484d | #f87171 | 18 uses · role: tint |
| `status/red-soft-2-a10` | #e5484d@10 | #f87171@10 | alpha variant of status/red-soft-2 · role: tint |
| `status/red-soft-2-a12` | #e5484d@12 | #f87171@12 | alpha variant of status/red-soft-2 · role: tint |
| `status/red-soft-3` | #fde4e4 | #411a1a | 16 uses · role: tint |
| `status/red-soft-4` | #fceae8 | #3f201c | 7 uses · role: tint |
| `status/red-soft-a12` | #ec6a5e@12 | #f4877c@12 | alpha variant of status/red-soft · role: tint |
| `status/red-soft-a16` | #ec6a5e@16 | #f4877c@16 | alpha variant of status/red-soft · role: tint |
| `status/sky-soft` | #0ea5e9 | #38bdf8 | 90 uses · role: tint |
| `status/sky-soft-2` | #e0f6ff | #1a3641 | 28 uses · role: tint |
| `status/sky-soft-3` | #ddf2fc | #1a3441 | 11 uses · role: tint |
| `status/sky-soft-a12` | #0ea5e9@12 | #38bdf8@12 | alpha variant of status/sky-soft · role: tint |
| `status/sky-soft-a16` | #0ea5e9@16 | #38bdf8@16 | alpha variant of status/sky-soft · role: tint |
| `status/violet-soft` | #7c5cfc | #8b5cf6 | 49 uses · role: tint |
| `status/violet-soft-2` | #ede8ff | #231a41 | 23 uses · role: tint |
| `status/violet-soft-3` | #efebff | #221a41 | 3 uses · role: tint |
| `status/violet-soft-a12` | #7c5cfc@12 | #8b5cf6@12 | alpha variant of status/violet-soft · role: tint |
| `status/violet-soft-a16` | #7c5cfc@16 | #8b5cf6@16 | alpha variant of status/violet-soft · role: tint |
| `surface/card-face` | #f9f6ff | #3f3650 | 11 uses · role: face |
| `surface/card-face-10` | #eef4ff | #343e4e | 2 uses · role: face |
| `surface/card-face-11` | #dbe5f7 | #2f3746 | 2 uses · role: face |
| `surface/card-face-2` | #e8e8e8 | #2a2a2a | 7 uses · role: face |
| `surface/card-face-3` | #f5f7ff | #363b50 | 6 uses · role: face |
| `surface/card-face-4` | #e3e8f5 | #333845 | 6 uses · role: face |
| `surface/card-face-5` | #e4e4ea | #37373c | 4 uses · role: face |
| `surface/card-face-6` | #f3fbf7 | #384b42 | 3 uses · role: face |
| `surface/card-face-7` | #e1ebe5 | #353d38 | 3 uses · role: face |
| `surface/card-face-8` | #fffaf0 | #4f4635 | 3 uses · role: face |
| `surface/card-face-9` | #efe8dc | #403b32 | 3 uses · role: face |
| `surface/default` | #ffffff | #161616 | 726 uses · role: surface |
| `surface/default-a8` | #ffffff@8 | #161616@8 | alpha variant of surface/default · role: surface |
| `surface/inverse` | #242424 | #ededed | 131 uses · role: inverse |
| `surface/inverse-2` | #1f1f22 | #ededed | 42 uses · role: inverse |
| `surface/inverse-3` | #000000 | #ededed | 23 uses · role: inverse |
| `surface/inverse-4` | #0f172a | #ededed | 3 uses · role: inverse |
| `surface/inverse-5` | #1f1f21 | #ededed | 1 uses · role: inverse |
| `surface/inverse-muted` | #64748b | #8f8f8f | 5 uses · role: inverse |
| `surface/inverse-muted-2` | #434343 | #8f8f8f | 1 uses · role: inverse |
| `surface/inverse-muted-2-a20` | #434343@20 | #8f8f8f@20 | alpha variant of surface/inverse-muted-2 · role: inverse |
| `surface/knob` | #ffffff | #ededed | 15 uses · role: knob |
| `surface/knob-2` | #e2e8f0 | #444444 | 2 uses · role: knob |
| `surface/muted` | #f4f4f5 | #1f1f1f | 140 uses · role: surface |
| `surface/muted-2` | #f1f5f9 | #1f1f1f | 97 uses · role: surface |
| `surface/muted-3` | #f8f8f8 | #1f1f1f | 80 uses · role: surface |
| `surface/muted-4` | #fafafa | #1f1f1f | 19 uses · role: surface |
| `surface/muted-5` | #f4f4f4 | #1f1f1f | 14 uses · role: surface |
| `surface/muted-6` | #ededed | #1f1f1f | 7 uses · role: surface |
| `surface/muted-7` | #f4f4f7 | #1f1f1f | 3 uses · role: surface |
| `surface/muted-8` | #e9ecef | #1f1f1f | 3 uses · role: surface |
| `surface/muted-9` | #f9f9f9 | #1f1f1f | 1 uses · role: surface |
| `surface/overlay` | #ffffff | #1c1c1c | 315 uses · role: overlay |
| `surface/overlay-muted` | #fafafa | #161616 | 77 uses · role: overlay |
| `surface/overlay-muted-10` | #f2f6fe | #222222 | 2 uses · role: overlay |
| `surface/overlay-muted-11` | #dddfe1 | #3e3e3e | 1 uses · role: overlay |
| `surface/overlay-muted-12` | #fff8f8 | #1e1e1e | 1 uses · role: overlay |
| `surface/overlay-muted-13` | #f0f2f5 | #272727 | 1 uses · role: overlay |
| `surface/overlay-muted-14` | #e9ecef | #303030 | 1 uses · role: overlay |
| `surface/overlay-muted-2` | #f4f4f5 | #232323 | 34 uses · role: overlay |
| `surface/overlay-muted-3` | #f1f5f9 | #232323 | 22 uses · role: overlay |
| `surface/overlay-muted-4` | #f6f6f4 | #252525 | 12 uses · role: overlay |
| `surface/overlay-muted-5` | #ededed | #2e2e2e | 10 uses · role: overlay |
| `surface/overlay-muted-6` | #dfe1e6 | #3b3b3b | 9 uses · role: overlay |
| `surface/overlay-muted-7` | #f8f8f8 | #222222 | 8 uses · role: overlay |
| `surface/overlay-muted-8` | #efeff1 | #2a2a2a | 3 uses · role: overlay |
| `surface/overlay-muted-9` | #e4e4e7 | #383838 | 3 uses · role: overlay |
| `surface/strong` | #dddfe1 | #363636 | 8 uses · role: surface |
| `surface/strong-2` | #e4e4e7 | #2e2e2e | 6 uses · role: surface |
| `surface/strong-3` | #ccd7d9 | #444444 | 3 uses · role: surface |
| `surface/strong-4` | #a1a1a6 | #b8b8b8 | 1 uses · role: surface |
| `surface/strong-5` | #cbcbcd | #4a4a4a | 1 uses · role: surface |
| `surface/strong-6` | #c2c2c4 | #595959 | 1 uses · role: surface |
| `surface/strong-7` | #dfe1e6 | #323232 | 1 uses · role: surface |
| `text/amber` | #d2a134 | #fcd34d | 69 uses · role: text |
| `text/amber-2` | #9f6707 | #fcd34d | 22 uses · role: text |
| `text/amber-3` | #f59e0b | #fbbf24 | 15 uses · role: text |
| `text/brand` | #2563eb | #93c5fd | 63 uses · role: text |
| `text/brand-2` | #184099 | #93c5fd | 31 uses · role: text |
| `text/disabled` | #c4c4c4 | #6b6b6b | 15 uses · role: text |
| `text/faint` | #a6a6a6 | #8f8f8f | 91 uses · role: text |
| `text/faint-2` | #94a3b8 | #8f8f8f | 50 uses · role: text |
| `text/faint-3` | #a1a1aa | #8f8f8f | 7 uses · role: text |
| `text/green` | #16a34a | #4ade80 | 132 uses · role: text |
| `text/green-2` | #0a7854 | #6ee7b7 | 54 uses · role: text |
| `text/green-3` | #18b170 | #4ade80 | 14 uses · role: text |
| `text/green-4` | #10b981 | #6ee7b7 | 1 uses · role: text |
| `text/green-5` | #179558 | #4ade80 | 1 uses · role: text |
| `text/on-dark-bar` | #ffffff | #101010 | 1 uses · role: text |
| `text/primary` | #0f172a | #ededed | 1879 uses · role: text |
| `text/primary-2` | #000000 | #ededed | 135 uses · role: text |
| `text/primary-3` | #040404 | #ededed | 100 uses · role: text |
| `text/primary-4` | #1f1f22 | #ededed | 35 uses · role: text |
| `text/primary-5` | #0a0f1b | #ededed | 13 uses · role: text |
| `text/primary-6` | #1f1f21 | #ededed | 8 uses · role: text |
| `text/red` | #c42b2b | #fca5a5 | 23 uses · role: text |
| `text/red-2` | #e5484d | #f87171 | 23 uses · role: text |
| `text/red-3` | #99453d | #fca5a5 | 9 uses · role: text |
| `text/secondary` | #64748b | #b4b4b4 | 1071 uses · role: text |
| `text/secondary-2` | #666d80 | #b4b4b4 | 498 uses · role: text |
| `text/secondary-3` | #646871 | #b4b4b4 | 231 uses · role: text |
| `text/secondary-4` | #737373 | #b4b4b4 | 8 uses · role: text |
| `text/secondary-5` | #606a78 | #b4b4b4 | 1 uses · role: text |
| `text/sky` | #096b97 | #7dd3fc | 11 uses · role: text |
| `text/strong` | #344054 | #c8c8c8 | 84 uses · role: text |
| `text/strong-2` | #3f3f46 | #c8c8c8 | 44 uses · role: text |
| `text/strong-3` | #414b5a | #c8c8c8 | 5 uses · role: text |
| `text/strong-4` | #333333 | #c8c8c8 | 1 uses · role: text |
| `text/strong-4-a50` | #333333@50 | #c8c8c8@75 | alpha variant of text/strong-4 · role: text |
| `text/tertiary` | #7d818c | #999999 | 412 uses · role: text |
| `text/tertiary-2` | #818892 | #999999 | 201 uses · role: text |
| `text/violet` | #513ca4 | #c4b5fd | 23 uses · role: text |
| `text/violet-2` | #7c5cfc | #c4b5fd | 3 uses · role: text |
