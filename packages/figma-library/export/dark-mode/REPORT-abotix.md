# Abotix — Dark mode report (Figma phase)

File `Wbmq8H1cYhZN0uX1YdppR2` · preview page **Foundry Library · Dark** `58:23363`
https://www.figma.com/design/Wbmq8H1cYhZN0uX1YdppR2/?node-id=58-23363
Hero (light vs dark pair, top of the page): `78:44491` — https://www.figma.com/design/Wbmq8H1cYhZN0uX1YdppR2/?node-id=78-44491

## Collection
- One local collection **`Color`** (`VariableCollectionId:58:16438`), modes **Light** `58:0` / **Dark** `58:1`, **352 colour variables** after cleanup (43 superseded ones deleted). Groups: `bg/ surface/ border/ text/ icon/ brand/ on-brand/ status/ chart/ overlay/ effect/`.
  - One variable per light hex × role (role found per paint: text, icon/vector, border, line, fill, raised overlay fill, fill on a brand/dark backdrop, white segment on a grey track, tint).
  - 74 `…-aNN` variants hold paint opacity inside the variable (Figma instances ignore paint opacity on bound paints — see learnings).
  - Form-field borders (`border/field*`), button / card gradient stops, canvas.
- Scopes set on every variable (text → TEXT_FILL, fills → FRAME/SHAPE_FILL, borders → STROKE_COLOR, icons → SHAPE_FILL+STROKE_COLOR, charts → all three, effects → EFFECT_COLOR). Description = `Light #hex [@a%] · N uses`. WEB syntax `var(--fu-…)` on page, surface, raised, sunken, hover, line, line-strong, ink, body, muted, faint, accent, accent-soft, accent-ink, accent-text, positive(-text), negative(-soft/-text), warning(-text), series-2.

## Binding
- Foundry Library: **15,585 / 15,585 visible solid paints bound (0 unbound)**, incl. section fills/strokes and all text ranges; 2,608 effect colours; every neutral / light-tint gradient stop; Button/Primary and the card-face gradients.
- Foundry Icons: 324 paints. Page 1 mains used in the library (Shell/Frame 1:5927, Shell/Rail tile 1:6191): 154 paints, 11 effects.
- Left as-is by design: ~1,090 brand-hue chart gradients (indigo/orange/red/green/violet/cyan bars, pills) — identical in both modes, read well on dark.
- No missing fonts.

## Light unchanged — checks
1. **Per-node check** of every binding on Foundry Library + Icons (19,051 paints, gradient stops and effects): for each, the variable's Light value equals its documented light hex/alpha (352/352) and equals the node's paint colour and opacity. Only exception: 14 section-frame strokes keep a local 10% paint opacity on a 100% variable — sections are never instanced, so they render as before.
2. **Inventory diff** pre vs post binding (every visible solid paint grouped by hex × node kind): 131 hexes, **0 differences**.
3. **5 before/after screenshots** (Open findings KPI, Create API key modal, Findings per run card, Credit card widget, Overview page): pixel-identical (≤ 3 levels on ≤ 5 px).
4. **10 more** vs the published thumbnails in `apps/web/public/library/abotix/` (New vs fixed, ID table, Filters popover, Notifications popover, Members table, Policy hits, Agents card, Attack graph, VUL-2291 drawer, Wallet card): mean abs diff 0.9–2.6 (webp compression). Two show ~10 only because the screenshot includes the grey section behind a transparent component; content matches.

## Dark palette (main tokens)
| Token | Light | Dark |
|---|---|---|
| bg/page | #fafafa | #07090e |
| bg/surface (cards) | #ffffff | #0d1118 |
| bg/raised (modals, drawers, menus, popovers) | #ffffff | #141a24 |
| bg/raised-footer | #fafafa | #10151e |
| surface/sunken · hover · track | #f3f3f3 · #f4f4f5 · #f2f2f2 | #151b26 · #171e29 · #141a24 |
| surface/selected (active tab / segment) | #ffffff | #2a3342 |
| surface/inverse (chart annotations) · code | #1f1f22 · #1f1f26 | #2a3444 · #05070b |
| border/default · subtle (cards) | #ececec · #ededed | #232c39 (1.34:1) · raised #2d3747 |
| border/control (secondary buttons) | #ebebeb | #343e4f |
| border/field* (inputs, selects, radio cards) · control-off | #e8e8e8 · #dddddd@40 · #d4d4d8 | #6b7790 (4.2:1) · raised #707c95 |
| chart/grid | #ececee | #1c2430 |
| text/primary · title · body | #202020 · #1c1b20 · #2d2d2d | #eef1f6 · #e9edf4 · #d6dce6 |
| text/secondary · muted-strong · muted · faint · disabled | #353537 · #555555 · #747474 · #8a8a8a · #b3b3b3 | #c2c9d5 · #a9b2c1 · #929cad · #838ea0 · #78839a |
| text/brand | #2563eb | #8db8ff |
| brand/accent · primary · button | #1666f4 · #2563eb · #347bf9 | #3d84ff · #2d6cf2 · #2d6cf2 |
| brand/button-grad a → b | #0f61f3 → #5895ff | #1a5ae0 → #2f6ff0 |
| brand/soft · nav-active | #e3ecff · #eaf1fe | #14264a · #122139 |
| status/critical · text | #e5484d | #cf333a · text #ff7a7e |
| status/high (orange) · text | #fe710c | #ff8a3d · #ffa266 |
| status/medium (violet) · text | #744af7 | #9474ff · #b39dff |
| status/low (cyan) | #56b2ee | #5cc0f5 |
| status/success · text | #2db475 | #2fc07f · #4fd99b |
| status tints (pills/badges) | hue @6–16% | lifted hue @10–26% |
| chart/indigo series | #484ff5 · #7a7fff · #9ea3ff | #6a70ff · #8f94ff · #a9adff |
| on-brand/text · icon · knob | #ffffff | #f6f8fc · #f6f8fc · #f2f5fa |
| effect shadows | #0d0d12 / #000 @1–40% | #000 @15–55% |
| effect highlights (inner white) | #fff @10–55% | #fff @5–24% |

## QA rounds
**Round 1** — numbers on all 179 component instances + 40 contact sheets (≤ 6 each, templates full-size). Found and fixed:
- every primary-button label 3.70:1 (light gradient) → gradient bound, now 4.5–5.9:1
- danger button 3.68:1
- inputs / search / select / radio-card borders 1.34–1.48:1 → field borders
- active tab invisible on its track
- soft status pills rendering solid in instances → alpha in variables
- overlay shadows heavier in Light (spread reset by `setBoundVariableForEffect`) → spreads restored, Light pixel-identical again

**Round 2** — numbers (4,717 text runs, 3,355 icon paints, 134 control borders) + eyes on changed components. 16 text fails + 3 control borders:
- breadcrumb "Workspace" ×9 (3.99)
- "Stop run" ×2 (4.50)
- credit card face ×4
- AMEX ×1
- Payment-methods fields ×3

Fixed with: text/disabled #78839a, critical #cf333a, field borders #6b7790, card face gradient darkened in Dark, Amex chip #2869a8.

**Round 3** — numbers on all 179 components:
- Text below threshold **0**: 4,717 runs; the credit card number dots 4.31 → ~4.8 and AMEX 4.41 → 5.37 after the last two values, verified in Desktop; cloud sync of those two values was still pending at report time.
- Icons < 3:1 **0** (3,355).
- Form-control borders < 3:1 **0** (133).
- Pure #000/#fff fills **0**.

Eyes: close-ups of all templates, cards, modals, auth and payments, forms, the hero pair — no light-only leftovers, dividers visible, charts readable, severities distinct.

Preview page: 179 instances = 179 Foundry Library components (the file has no variant sets), 0 empty cells, 0 overlaps, every section frame explicitly in Dark, hero pair at top.

## Open items (owner decision)
1. Secondary-button borders are ~2:1 in Dark (Light is 1.2:1); inputs/controls are ≥ 3:1.
2. Chart bars' inner edge strokes stay barely visible, as in Light.
3. Inset areas (modal footers, test panel, code blocks) are darker than their card, mirroring Light's grey-on-white insets.
4. The cloud copy of the last two Dark values (card face, Amex) was still syncing when this was written; Desktop has them.

---

## Revision 1 → Revision 2 (owner: neutral dark, ladder final) — DONE

Revision 1 (flat #1a1a1a / #232323) was applied and then superseded by the Revision 2 ladder plus the coordinator's three corrections. Only Dark values changed; Light is unchanged.

### Final Dark ladder in Abotix
| Role | Variable(s) | Dark |
|---|---|---|
| app shell / sidebar / page roots | `bg/shell` (new; Light #fafafa) | #0b0b0b |
| page / main content | `bg/page` | #101010 |
| sunken / inset / code / tab track | `surface/sunken`, `surface/code`, `surface/track` | #0d0d0d (#141414 inside overlays) |
| card | `bg/card` (new; Light #fafafa), `bg/surface` | #161616 |
| card border | `border/default*` | #262626 |
| hover · selected | `surface/hover` · `surface/selected` | #1f1f1f · #232323 (overlay hover #232323) |
| overlay (modal, drawer, menu, popover, tooltip) | `bg/raised` · border | #1c1c1c · #2e2e2e |
| divider / border subtle | `border/divider*`, `border/subtle`, `border/line*` | #222222 (#2a2a2a inside overlays) |
| border strong / secondary-button border | `border/control`, `border/node` | #333333 |
| control border (input, select, checkbox, radio, radio card) | `border/field*`, `border/input*`, `border/control-off*` | #6b6b6b, overlays #707070 (deviation, agreed: #666666 is 2.97:1 on #1c1c1c) |
| text primary · secondary · muted · faint | `text/*` | #ededed · #b4b4b4 · #999999 · #8f8f8f |
| icons default · muted · faint | `icon/*` | #b4b4b4 (strong #ededed) · #8f8f8f · #8f8f8f |
| chart grid / track / tick | `chart/*` | #1f1f1f – #333333 |

Brand colour remains only on accents:
- buttons
- links
- chart series
- status and avatar tints
- the selected radio-card and role-card brand tint (#11203a / #15243f)

### Component background consistency
In Light, Abotix draws its cards as #fafafa on a #fafafa page, separated only by their border. They are now bound to `bg/card`, so every card is #161616 in Dark — 81 card nodes in total:
- every Card / * and KPI / *
- card-type component roots
- Settings nav and Team card
- the sidebar upgrade card
- the 7 Overview cards

The app frame and sidebar are bound to `bg/shell` (#0b0b0b). The content area is `bg/page` (#101010).

### QA after Revision 2 (final values)
Numbers cover all 179 components, with Dark colours resolved from the Desktop's variable values:
- Text below threshold: **0** of 4,717 runs.
- Icons below 3:1: **0** of 3,355.
- Control borders below 3:1: **0** of 133.
- Large tinted backgrounds: only the intentional brand selection tints (15 nodes).

Visual pass:
- Every section frame and the hero pair were exported from Desktop.
- All shells, pages, cards, overlays, inputs and dividers are pure neutral grey, and every card sits on the same #161616.
- Tinted dark pixels are only brand chips, status pills and icon tiles.

Gotcha found in this pass: Figma Desktop kept rendering instances with the old Dark values after the variable values changed, even though the API resolved the new ones. Re-setting the explicit Dark mode on each preview frame forced a correct re-render.

Light re-check:
- Per-node: 19,051 bound paints, stops and effects match their variable's documented Light hex/alpha, with 0 differences.
- Before/after screenshots: Overview pixel-identical (≤3 levels on 5 px, shadow anti-aliasing); Open findings KPI 0 px.

### Open items
- None blocking.
- AMEX logo and the virtual-card art stay brand-coloured; both pass after the earlier Dark darkening.
