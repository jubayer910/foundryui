# Vantage — Dark + Light mode report (Figma phase) · Dark = final neutral ladder (Rev 2)

File `nG9LOj0Kw0l4iD7sSXFmc9` · preview page **Foundry Library · Dark** `337:52258` →
https://www.figma.com/design/nG9LOj0Kw0l4iD7sSXFmc9/?node-id=337-52258

## Read this first: Vantage is already a dark UI

The brief lists Vantage as "rose #e11d48, some parts already dark". The file says otherwise. **The whole library is dark in its original ("Light") look**: page `#1a1a1a`, cards `#232323`, text `#ededed`, and the accent is **violet `#7b5bff`**. There is no rose anywhere. So:

- Mode **Original (dark)** (first/default mode, formerly "Light") is the original look, and it is pixel-identical to before. Export and Copy to Figma are unaffected.
- Mode **Dark** is Vantage's "zinc night" version: a deeper zinc ladder (page `#0f0f11`, cards `#1b1b1d`, overlays `#1c1c20`). The violet brand stays, and every contrast failure in the original is fixed (see QA).
- The real missing mode for Vantage is a **true light theme**. Every paint is now bound, so it can be added as a third mode (or by changing the Light values) without any rebinding. **Owner decision.**

## Collection

- Local collection **`Color`** (`VariableCollectionId:334:977`), modes **Original (dark)** `334:0` (default) / **Dark** `334:1` / **Light** `348:2` (see the Light theme section).
- **589 variables**: 283 base (hex + role) and 306 alpha variants (`<name>-aNN`). Groups: `bg/ surface/ border/ text/ icon/ brand/ on-brand/ status/ chart/ overlay/ legacy/`. Every variable has explicit scopes and a description `Light #hex [@ alpha] · N uses`. WEB code syntax `var(--fu-…)` is set on 26 matching tokens (page, surface, raised, sunken, hover, line, line-strong, ink, body, muted, faint, accent, accent-ink, accent-soft, accent-text, positive/negative/warning (+soft, +text), series-2..4).
- **Alpha lives in the variable.** The original paint opacity is stored as the variable's alpha (Light = original hex @ original opacity), and the paint opacity equals that alpha. An audit of 32,986 bound paints found 0 mismatches. (Forcing `opacity:1` on alpha-bound paints rendered tints solid, so it was rewritten with explicit opacity = alpha.)
- **Bound**: 32,601 solid paints on Foundry Library, 155 on the 6 main components it uses from "all screen" (Shell/Sidebar, Shell/Top bar, Button/Primary, Button/Secondary, Button/Icon, KPI/Card), and 385 on Foundry Icons. On top of that come 235 gradient paints whose stops are bound (8 neutral: card face, sheen, chip, swatch, sidebar fade; 227 violet step/bar gradients `#8c70ff→#7b5bff`), and 16 section strokes plus the section canvas fills.
- **Remote library variables**: all 3,696 paints that were bound to the remote AlignUI "01-Tokens"/"06-Foundations" variables are rebound to local `legacy/*` variables with their exact light values. **0 remote bindings left.** Most of them are inside hidden remote table-cell instances (Home page template and Showcase).
- **Unbound left (solid): 0** on Foundry Library, the preview page, Foundry Icons and the 6 mains.
- **Intentionally unbound**:
  - 3,245 brand-hue gradient paints: violet, blue, green, red, amber and pink alpha fades and bar gradients. They were designed for dark and render the same in Dark.
  - 364 hidden white fades inside hidden remote AlignUI instances.
  - All effects: dark drop shadows and the 1px white inner highlights, which were already designed for a dark surface. No effect was rebound, so no spread was lost.
- No missing fonts. No main component, name, id or geometry was changed. The `Foundry/brand-*` helper components in Auth and payments are kept.

## Dark world: how the values were set

- **Surfaces** (bg/surface/chart neutrals): the Light→Dark map keeps each colour's contrast against the page while moving the page from `#1a1a1a` to `#0f0f11`, with a zinc tint (+2–3 blue). This keeps the original relationships: sunken < page < card < hover.
- **Elevation**: black tooltip/popover cards (`#000`) become raised `#1c1c20` in Dark, so overlays sit above the page. Modal and drawer footers (`#191919`, recessed) get their own `surface/footer` `#141416`, so they never go darker than the page.
- **Text**: keeps the original greys (zinc-tinted), lifted where needed so every step passes 4.5:1 on cards, popovers and hover rows (`#232325`). The hierarchy order is kept: faint `#8e8e91` < label `#919194` < muted `#959598` < … < primary `#ecedef`. Strong white text becomes `#f3f4f6`; on-brand text stays `#ffffff`.
- **Borders**: hairlines keep the original greys (`border/default` `#303033`, subtle `#232326`, strong `#3a3a3d`). The black groove dividers become `#222226`, which keeps the same 1.2:1 against the page. **Input/checkbox/radio/stepper/search borders get `border/control` `#6a6a6e` / `#737377` = 3:1** (they were 1.28:1 in the original).
- **Brand**: violet keeps its hue. Fills with white labels are deepened just enough for 4.5:1 (`brand/accent` `#7857ff`, `chart/brand` `#7655ff`, step gradient `#7454f5→#6a49ee`). Violet text (`#9c84ff`…) already passes.
- **Status/chart**: keep their hue. Red text `#e5484d` is lifted to `#e86064` (4.6:1 on its soft chip), and pink `#af6e8d` to `#b87d99`. Soft chip backgrounds keep their deep tints.
- **Dimmed states**: rows and icons drawn at 50–60% layer opacity (disabled tiers, breadcrumb home icon) bind to `*-dim` variables. Light is unchanged; Dark is lifted so the composited colour passes 4.5:1 (text) or 3:1 (icons).

## QA (3 rounds, every component)

The script checks every visible text and icon vector in all 397 preview instances. For each one it composites the Dark colour (variable alpha × layer opacity) over its real backdrop (ancestor fills plus lower siblings that cover it) and computes the WCAG ratio. It also checks borders, controls ≥ 3:1, pure #000/#fff, elevation, and unbound paints.

| Round | Checked (text / icon / border) | Fails | Fixed between rounds |
|---|---|---|---|
| 1 | 8,945 / 4,331 / 5,193 | 218 (100 text, 82 icon, 36 elevation) | Text ramp lifts, icon/faint, negative-2, pink-3, tertiary-3, chart/brand; `*-dim` vars (132 rebinds); `surface/footer`; logo false positives excluded |
| 2 | 8,945 / 4,302 / 5,193 | 68 text | Boardplan step gradient bound and deepened (227 paints) |
| 3 | 8,945 / 4,302 / 5,193 | **67 text, all open items below**; 0 icon, 0 border, 0 control, 0 #000/#fff, 0 elevation, 0 unbound | — |

For comparison, the original look checked the same way (Charts section only) has 445 text, 12 icon and 17 border fails.

**Eyes**: every component was exported from the Dark preview and reviewed in contact sheets of ≤ 6, and each of the 16 templates was reviewed one by one. No light leftovers, no white chips, no invisible dividers. State variants (hover rows, selected/focus inputs with violet ring, disabled tiers, checked/unchecked, toggles on/off, error/past-due) are clearly distinct, and charts stay readable. Sheets are kept in the scratchpad (`sheets/*.png`).

**Light unchanged**:
1. The 5 before/after screenshots (Sidebar, Revenue by leg, Set a revenue target modal, Wallet card, KPI Card) are pixel-identical (diff bbox = none) after every phase.
2. Every variable's Light value equals the hex it was keyed from (0 mismatches).
3. Bound-paint counts per variable reconcile with the pre-binding inventory. The only differences are the canvas/section paints that inventory did not include, and the duplicated hidden remote table in the Home page template.

**Preview page**: 397 instances = 397 Foundry Library components (16 sections, no variant sets in this file). Frames are stacked with no overlaps, each with a label, and all frames have fill `bg/page` and explicit mode Dark. A Light/Dark comparison pair sits at the top: `337:52259` / `337:52557` (KPI Card, Wallet card, Set a revenue target modal, Weekly trend).

## Open items (owner to decide)

1. ~~Vantage needs a light theme~~: done, see the Light theme section below.
2. **Retention grid, M0 variant** (`Charts/Retention grid, M0`): 66 cell values sit at 40% layer opacity to de-emphasise the non-selected columns. They measure 2.36–3.28:1 in Dark and 2.33–3.36:1 in the original. This can't reach 4.5:1 without raising the node opacity, which would change Light. Suggested fix: raise the dimmed opacity to ~0.65 in both modes.
3. **Home page template, "June 22" chart label** at 30% layer opacity measures 2.58:1. Same cause.
4. White labels on the violet gradient chart bars `#8b6fff→#7b5bff` and the other brand gradients are left unbound. No text failed on them in round 3.
5. The violet `#7b5bff` accent used as text (`text/brand-10`) is lifted to `#896dff` in Dark. Brand fills stay `#7857ff`, which is 4.55:1 with white.
6. The brief says "rose #e11d48" for Vantage, but the file's accent is violet. The violet was kept. Please confirm.


## Light theme (owner decision, phase 2)

Mode **Light** (`348:2`) was added to the same collection. **Original (dark)** stays the first/default mode with untouched values. The 5 Original screenshots are still pixel-identical (diff bbox = none), and the Dark QA re-run is unchanged.

Preview page **Foundry Library · Light** `348:110475`, laid out the same as the Dark page, with all 397 components in mode Light:
https://www.figma.com/design/nG9LOj0Kw0l4iD7sSXFmc9/?node-id=348-110475
It opens with a compare pair: `348:110476` (Light) and `348:110491` (Dark). On the Dark page the first compare frame is now named "Compare · Original (dark)".

**Light world (Vantage in daylight)**
- Zinc whites: page `#f7f7f8`, cards and popovers `#ffffff`, sunken `#fafafa`, hover `#f4f4f5`, selected `#efeff1`, hairlines `#e5e5e8` / `#dcdce0`, control borders `#8b8b93` (3:1).
- Ink is zinc-900 `#18181b`, stepping down through `#27272a` / `#52525b` to faint `#6e6e75`. Every step reaches 4.5:1 on white and on hover rows.
- **Violet is kept but deepened**:
  - buttons `brand/accent` `#6a48f5` give 5.0:1 with white;
  - violet text and icons are darkened until they pass on their own violet chips (`text/brand` `#4112ff`);
  - step/bar gradients become `#7454f5→#6a49ee`, and the stepped violet blocks behind labels are tinted so white labels pass.
- **Status**: soft tints with AA text (positive text `#276449` on `#edf8f1`, negative `#a7181d`, warning `#715511`, pink `#a3185b`, blue `#0d4bd0`).
- **Charts**: series keep violet/pink/blue/green/amber. "Previous period" bars were dark shades for black, so they were rebound to 18 `chart/shade-*` variables and become soft tints in Light. Gridlines are `#ececef`.
- **Effects** (3,833 bound via 15 `shadow/*` EFFECT_COLOR variables, spread preserved): black drop and inner shadows become soft zinc shadows at 6–12% in Light (Original/Dark keep the exact original values), and the 1px `#232323` card ring becomes `#e4e4e7`.
  - White inner highlights (6–22% white) were left as they are: they are invisible on white, so they vanish naturally.
  - Violet glows and the remote AlignUI light shadows were left too: they suit both modes.
- Brand gradients: the 3,245 violet/blue/green alpha fades and bar gradients were checked on white. They read correctly as tints. The only dark-only ones were the 284 + 74 shaded "previous" bar gradients, and those are now bound (above).
- Dark leftovers in Light that were fixed: the black tooltip cards, now white with a soft shadow; the black groove dividers, now `#dcdce0`; the metallic card face, now a light-zinc card with dark text; and the Visa wordmark on its navy chip, rebound to on-brand white.

| Token | Original (dark) | Dark | Light |
|---|---|---|---|
| `bg/page` | #1a1a1a | #0f0f11 | #f7f7f8 |
| `bg/card` | #232323 | #1b1b1d | #ffffff |
| `surface/raised` | #232323 | #1b1b1d | #ffffff |
| `bg/sunken` | #191919 | #0e0e10 | #fafafa |
| `surface/hover` | #2a2a2a | #232325 | #f4f4f5 |
| `bg/selected` | #262626 | #1e1e20 | #efeff1 |
| `bg/tooltip` | #000000 | #1c1c20 | #ffffff |
| `surface/footer` | #191919 | #141416 | #fafafa |
| `border/default` | #2e2e2e | #303033 | #dcdce0 |
| `border/subtle` | #222222 | #232326 | #e5e5e8 |
| `border/strong` | #3a3a3a | #3a3a3d | #d4d4d8 |
| `border/control` | #2e2e2e | #6a6a6e | #8b8b93 |
| `border/control-2` | #3a3a3a | #737377 | #7c7c85 |
| `text/strong` | #ffffff | #f3f4f6 | #09090b |
| `text/primary` | #ededed | #ecedef | #18181b |
| `text/secondary` | #dadada | #dbdcde | #27272a |
| `text/tertiary` | #b4b4b4 | #b4b4b7 | #52525b |
| `text/muted` | #8a8a8a | #959598 | #5e5e65 |
| `text/label` | #7c7c7c | #919194 | #6b6b72 |
| `text/faint` | #5f5f5f | #8e8e91 | #6a6a71 |
| `icon/primary` | #ededed | #ecedef | #27272a |
| `icon/default` | #8a8a8a | #8a8a8d | #71717a |
| `icon/faint` | #5f5f5f | #727276 | #85858e |
| `brand/accent` | #7b5bff | #7857ff | #6a48f5 |
| `brand/gradient-top` | #8c70ff | #7454f5 | #8c70ff |
| `brand/gradient-bottom` | #7b5bff | #6a49ee | #7b5bff |
| `brand/soft` | #211b33 | #211b33 | #efedf8 |
| `text/brand` | #9c84ff | #9c84ff | #4112ff |
| `icon/brand` | #8f74ff | #8f74ff | #7654ff |
| `on-brand/text` | #ffffff | #ffffff | #ffffff |
| `chart/brand` | #7b5bff | #7655ff | #6a48f5 |
| `chart/blue-2` | #7aa2f7 | #7aa2f7 | #6392f6 |
| `chart/pink-2` | #e5559b | #e5559b | #e5559b |
| `chart/warning` | #e3b341 | #e3b341 | #bc8c1c |
| `chart/positive-6` | #5bc98b | #5bc98b | #37a868 |
| `chart/grid` | #2c2c2c | #252527 | #ececef |
| `status/positive` | #3fb37f | #3fb37f | #3fb37f |
| `status/positive-soft` | #16251c | #16251c | #edf8f1 |
| `text/positive` | #3fb37f | #3fb37f | #236447 |
| `status/negative` | #e5484d | #e5484d | #e5484d |
| `status/negative-soft` | #2d1a1c | #2d1a1c | #f8edee |
| `text/negative` | #f07178 | #f07178 | #a9121a |
| `text/negative-2` | #e5484d | #e86064 | #a7181d |
| `status/warning` | #e3b341 | #e3b341 | #e3b341 |
| `status/warning-soft` | #2a2316 | #2a2316 | #f8f4ed |
| `text/warning` | #e3b341 | #e3b341 | #715511 |
| `text/pink` | #ec80b4 | #ec80b4 | #a3185b |
| `text/blue` | #7aa2f7 | #7aa2f7 | #0d4bcf |
| `chart/shade-5642a8` | #5642a8 | #5642a8 | #7868b9 |
| `chart/shade-4c3c91` | #4c3c91 | #4c3c91 | #7063a7 |
| `surface/card-face-1` | #3a3a3a | #3a3a3d | #f4f4f5 |

| Shadow variable | Original / Dark | Light |
|---|---|---|
| `shadow/inner-a25` | #000000 @25% | #18181b @6% |
| `shadow/overlay-a45` | #000000 @45% | #18181b @12% |
| `shadow/overlay-a50` | #000000 @50% | #18181b @12% |
| `shadow/overlay-a55` | #000000 @55% | #18181b @12% |
| `shadow/ring` | #232323 @100% | #e4e4e7 @100% |
| `shadow/soft-a18` | #000000 @18% | #18181b @10% |
| `shadow/soft-a4` | #000000 @4% | #18181b @10% |
| `shadow/soft-a40` | #000000 @40% | #18181b @10% |
| `shadow/soft-a45` | #000000 @45% | #18181b @10% |
| `shadow/soft-a5` | #000000 @5% | #18181b @10% |
| `shadow/soft-a50` | #000000 @50% | #18181b @10% |
| `shadow/tight-a25` | #000000 @25% | #18181b @8% |
| `shadow/tight-a30` | #000000 @30% | #18181b @8% |
| `shadow/tight-a35` | #000000 @35% | #18181b @8% |
| `shadow/tight-a40` | #000000 @40% | #18181b @8% |

**Light QA (3 rounds, 397 components, every text/icon/border composited in mode Light)**

| Round | Checked (text / icon / border) | Fails | Fixed |
|---|---|---|---|
| 1 | 8,945 / 4,302 / 5,193 | 591 text, 334 icon, 452 border | Chromatic text/icon darkened to pass on their own-hue chips; hairlines `#e5e5e8`; alpha text alphas raised to 78% in Light; shade gradients tinted; card face; Visa |
| 2 | same | 109 text | Pink-4 on rose chips, faint text, credit-card face, chart violet |
| 3 | same | **84 text, all open items below**; 0 icon / border / control / elevation / unbound | — |

**Eyes**: every Light component was exported from the Light page and reviewed in contact sheets of ≤ 6 (`sheetsL/` in the scratchpad), and each of the 16 templates was reviewed in close-up. Nothing reads as a generic light kit: violet accents, zinc ink, violet heat cells and the gold/green/pink series all carry over. No black blocks or dark-only glows are left, and states (hover, selected, focus ring, checked, disabled, past-due/error) stay distinct.

**Light open items**
1. The same 66 Retention-grid cells at 40% layer opacity and the Home "June 22" label at 30% fail in every mode, because the layer opacity is set by design.
2. The breadcrumb root ("Dashboard"/"Home"/"Team"…) in the top bar and in all 16 templates is drawn at 50% layer opacity. On a light page it cannot reach 4.5:1 at any colour (the best possible is about 4.2:1 with pure black). It measures 3.3:1. Suggested fix: set the layer opacity to 1 and use `text/faint` instead (this changes Original, so it is an owner decision).
3. White labels on the violet Boardplan step bars are white on purpose; the composited contrast passes.

## Revision 1 + 2: neutral Dark, final ladder (owner, 2026-12-02)

The owner's ruling: Dark must be pure neutral grey (R=G=B). REVISION 2 then set the final ladder, measured from Linear, Notion, Cursor and Mintlify, and Veriq's QA added three corrections: muted #999999, faint #8f8f8f, dividers #222222, plus control borders #6b6b6b (#707070 inside overlays). **Only the Dark mode changed.** "Original (dark)" and "Light" keep their values. The 5 Original screenshots are still pixel-identical after the revision (diff bbox = none).

**What changed**
- **All Dark neutrals are now pure grey.** Every zinc/blue tint is gone; 148 variables were neutralised in Revision 1 and 107 were reset to the final ladder in Revision 2. The only tinted Dark backgrounds left are the accent chips (status/brand soft tints, blue/pink pills), which are allowed.
- **Shell:** new `bg/shell` is the sidebar fill: #0b0b0b in Dark. In Original and Light it is transparent (alpha 0), so those looks are unchanged. It is applied to Shell/Sidebar (all-screen main), Navigation/Sidebar, the 2 Vantage Admin widgets and the 2 template "Widget" sidebars.
- **Page and cards:** page #101010, sunken #0d0d0d. Every card uses `bg/card`/`surface/raised` = #161616 with border #262626. All 47 big cards were already bordered; small raised controls use the same fill.
- **Overlays get their own layer:**
  - New `bg/overlay` (Original = card #232323) and `bg/overlay-page` (Original = page #1a1a1a), both #1c1c1c in Dark, plus `border/overlay` #2e2e2e. They are bound on 43 overlay roots: menus, popovers, switchers, pickers, the notifications popover, all modals and drawers, and the row menu.
  - Dividers and controls inside overlays use `border/overlay-subtle*` #2a2a2a, `border/overlay-default` #2e2e2e and `border/overlay-control*` #707070, which keeps them visible on #1c1c1c (267 paints). Original and Light values are identical to their source tokens.
- **Text:** primary #ededed, secondary #b4b4b4, then tertiary #a3/#a1/#9e, muted #999999, label #939393, faint #8f8f8f (all ≥ 4.5 on card, overlay and hover). Two exceptions keep their old values:
  - Heat-cell values (`text/secondary-2-a80`) stay #d6d6d6 so they pass on violet cells.
  - `text/pink-3` is lifted to #c28aa4.
- **Icons:** default #b4b4b4, muted #9a9a9a, faint #8f8f8f.
- **Unchanged:** the AA fixes from rounds 1–3, all accent, chart and status colours, the `*-dim` variables and the shadow variables.

| Token | Original (dark) | Dark (final) | Light |
|---|---|---|---|
| `bg/shell` | #1a1a1a @0% | #0b0b0b | #f7f7f8 @0% |
| `bg/page` | #1a1a1a | #101010 | #f7f7f8 |
| `bg/sunken` | #191919 | #0d0d0d | #fafafa |
| `bg/sunken-2` | #171717 | #0b0b0b | #f4f4f5 |
| `bg/card` | #232323 | #161616 | #ffffff |
| `surface/raised` | #232323 | #161616 | #ffffff |
| `bg/hover` | #2a2a2a | #1f1f1f | #f4f4f5 |
| `bg/selected` | #262626 | #232323 | #efeff1 |
| `bg/overlay` | #232323 | #1c1c1c | #ffffff |
| `bg/overlay-page` | #1a1a1a | #1c1c1c | #f7f7f8 |
| `bg/tooltip` | #000000 | #1c1c1c | #ffffff |
| `surface/footer` | #191919 | #0d0d0d | #fafafa |
| `border/subtle` | #222222 | #222222 | #e5e5e8 |
| `border/default` | #2e2e2e | #262626 | #dcdce0 |
| `border/strong` | #3a3a3a | #333333 | #d4d4d8 |
| `border/overlay` | #2e2e2e | #2e2e2e | #dcdce0 |
| `border/overlay-subtle` | #222222 | #2a2a2a | #e5e5e8 |
| `border/overlay-default` | #2e2e2e | #2e2e2e | #dcdce0 |
| `border/control` | #2e2e2e | #6b6b6b | #8b8b93 |
| `border/overlay-control` | #2e2e2e | #707070 | #8b8b93 |
| `border/ink` | #000000 | #222222 | #dcdce0 |
| `text/strong` | #ffffff | #f5f5f5 | #09090b |
| `text/primary` | #ededed | #ededed | #18181b |
| `text/secondary` | #dadada | #b4b4b4 | #27272a |
| `text/tertiary` | #b4b4b4 | #a3a3a3 | #52525b |
| `text/muted` | #8a8a8a | #999999 | #5e5e65 |
| `text/label` | #7c7c7c | #939393 | #6b6b72 |
| `text/faint` | #5f5f5f | #8f8f8f | #6a6a71 |
| `icon/primary` | #ededed | #ededed | #27272a |
| `icon/default` | #8a8a8a | #b4b4b4 | #71717a |
| `icon/muted` | #a3a3a3 | #9a9a9a | #5a5a62 |
| `icon/faint` | #5f5f5f | #8f8f8f | #85858e |
| `text/pink-3` | #af6e8d | #c28aa4 | #814763 |
| `text/secondary-2-a80` | #d6d6d6 | #d6d6d6 | #2f2f33 |

**Dark QA after the revision** (all 397 components, numbers):
- 8,945 text / 4,302 icon / 5,193 borders checked.
- **0 icon, 0 control-border, 0 unbound, 0 pure #000/#fff, 0 elevation fails.**
- 67 text fails, all the known open items: the 66 Retention-grid cells at 40% layer opacity, and Home "June 22" at 30%.
- 3 hairlines measure exactly 1.15:1 (disabled tier cards at 60% opacity in "Body modal, Full name") and pass at the threshold.
- 1 range-picker divider measured 1.13:1 before the in-overlay divider fix.

**Visual pass (Dark):** every section was re-exported and reviewed: contact sheets of ≤ 6 for all 381 non-template components, plus all 16 templates in close-up. The shell is darker than the content, cards are #161616 with hairline borders, overlays sit a step lighter with borders, and modal footers are inset #0d0d0d. Violet, status and chart colours are unchanged. Nothing tinted or flat-grey is left. Sheets are in the scratchpad (`sheetsV/`).

## Palette: base tokens (original → dark, uses)

| Token | Original (dark) | Dark | Uses | WEB |
|---|---|---|---|---|
| `bg/canvas` | #f4f4f2 | #0b0b0d | 14 |  |
| `bg/canvas-showcase` | #444444 | #1f1f23 | 1 |  |
| `bg/canvas-white` | #ffffff | #0b0b0d | 1 |  |
| `bg/card` | #232323 | #1b1b1d | 65 | `var(--fu-surface)` |
| `bg/hover` | #2a2a2a | #232325 | 1 |  |
| `bg/page` | #1a1a1a | #0f0f11 | 86 | `var(--fu-page)` |
| `bg/selected` | #262626 | #1e1e20 | 8 |  |
| `bg/sunken` | #191919 | #0e0e10 | 75 | `var(--fu-sunken)` |
| `bg/sunken-2` | #171717 | #0b0b0d | 1 |  |
| `bg/tooltip` | #000000 | #1c1c20 | 43 |  |
| `border/blue` | #24304a | #24304a | 69 |  |
| `border/blue-2` | #7aa2f7 | #7aa2f7 | 2 |  |
| `border/blue-5` | #d0d5dd | #3a3a40 | 2 |  |
| `border/brand-2` | #7b5bff | #7b5bff | 95 |  |
| `border/brand-3` | #2d2547 | #2d2547 | 77 |  |
| `border/brand-4` | #8f74ff | #8f74ff | 72 |  |
| `border/brand-6` | #2e2650 | #2e2650 | 12 |  |
| `border/brand-7` | #4e3c97 | #4e3c97 | 8 |  |
| `border/brand-9` | #7f56d9 | #7f56d9 | 2 |  |
| `border/button-light` | #f9f5ff | #3a3a40 | 2 |  |
| `border/canvas` | #ffffff | #2a2a2e | 15 |  |
| `border/canvas-2` | #000000 | #2a2a2e | 1 |  |
| `border/control` | #2e2e2e | #6a6a6e | 86 |  |
| `border/control-2` | #3a3a3a | #737377 | 89 |  |
| `border/default` | #2e2e2e | #303033 | 809 | `var(--fu-line)` |
| `border/emphasis` | #4a4a4a | #4a4a4d | 14 |  |
| `border/emphasis-2` | #5f5f5f | #5f5f62 | 5 |  |
| `border/emphasis-4` | #909090 | #909093 | 2 |  |
| `border/ink` | #000000 | #222226 | 447 |  |
| `border/knockout` | #1a1a1a | #0f0f11 | 26 |  |
| `border/knockout-card` | #232323 | #1b1b1d | 67 |  |
| `border/knockout-sunken` | #191919 | #0e0e10 | 25 |  |
| `border/light` | #e4e4e4 | #d4d4d8 | 8 |  |
| `border/negative` | #3d2326 | #3d2326 | 62 |  |
| `border/pink` | #e5559b | #e5559b | 2 |  |
| `border/pink-2` | #3b2331 | #3b2331 | 25 |  |
| `border/positive-2` | #1f3326 | #1f3326 | 132 |  |
| `border/positive-6` | #6bcb8b | #6bcb8b | 2 |  |
| `border/strong` | #3a3a3a | #3a3a3d | 47 | `var(--fu-line-strong)` |
| `border/strong-2` | #343434 | #343437 | 25 |  |
| `border/strong-3` | #333333 | #333336 | 39 |  |
| `border/strong-4` | #323232 | #323235 | 7 |  |
| `border/strong-5` | #363636 | #363639 | 1 |  |
| `border/strong-6` | #383838 | #38383b | 12 |  |
| `border/strong-7` | #3f3f3f | #3f3f42 | 1 |  |
| `border/subtle` | #222222 | #232326 | 567 |  |
| `border/subtle-2` | #262626 | #262628 | 13 |  |
| `border/subtle-3` | #2a2a2a | #2a2a2d | 19 |  |
| `border/warning-2` | #3a301c | #3a301c | 36 |  |
| `border/white` | #ffffff | #f4f4f5 | 10 |  |
| `brand/accent` | #7b5bff | #7857ff | 488 | `var(--fu-accent)` |
| `brand/accent-10` | #4b3b8d | #4b3b8d | 1 |  |
| `brand/accent-2` | #6a4bf0 | #6a4bf0 | 2 |  |
| `brand/accent-4` | #a58bff | #a58bff | 7 |  |
| `brand/accent-5` | #332e43 | #332e43 | 6 |  |
| `brand/accent-6` | #9e7bff | #9e7bff | 4 |  |
| `brand/accent-7` | #7f56d9 | #7f56d9 | 2 |  |
| `brand/accent-8` | #5a3bd6 | #5a3bd6 | 2 |  |
| `brand/accent-9` | #4b3d8c | #4b3d8c | 1 |  |
| `brand/gradient-bottom` | #7b5bff | #6a49ee | 227 |  |
| `brand/gradient-top` | #8c70ff | #7454f5 | 227 |  |
| `brand/soft` | #211b33 | #211b33 | 77 | `var(--fu-accent-soft)` |
| `brand/soft-2` | #211b36 | #211b36 | 12 |  |
| `brand/soft-3` | #28233a | #28233a | 4 |  |
| `brand/soft-4` | #2a2440 | #2a2440 | 1 |  |
| `chart/axis` | #3a3a3a | #343437 | 126 |  |
| `chart/axis-2` | #333333 | #2c2c2f | 2 |  |
| `chart/base` | #1a1a1a | #0f0f11 | 112 |  |
| `chart/base-2` | #191919 | #0e0e10 | 11 |  |
| `chart/blue-2` | #7aa2f7 | #7aa2f7 | 39 | `var(--fu-series-2)` |
| `chart/blue-5` | #546c9f | #546c9f | 4 |  |
| `chart/blue-6` | #45577d | #45577d | 3 |  |
| `chart/brand` | #7b5bff | #7655ff | 362 |  |
| `chart/brand-11` | #4b3b8d | #4b3b8d | 6 |  |
| `chart/brand-12` | #2a243f | #2a243f | 5 |  |
| `chart/brand-13` | #b6a5ff | #b6a5ff | 5 |  |
| `chart/brand-14` | #211b33 | #211b33 | 2 |  |
| `chart/brand-15` | #2d2547 | #2d2547 | 2 |  |
| `chart/brand-18` | #a58bff | #a58bff | 1 |  |
| `chart/brand-5` | #6a5bb0 | #6a5bb0 | 22 |  |
| `chart/brand-6` | #4b3d8c | #4b3d8c | 1 |  |
| `chart/brand-8` | #242131 | #242131 | 32 |  |
| `chart/brand-9` | #9e7bff | #9e7bff | 16 |  |
| `chart/cell` | #202020 | #171719 | 52 |  |
| `chart/cell-2` | #232323 | #1b1b1d | 18 |  |
| `chart/cell-3` | #262626 | #1e1e20 | 4 |  |
| `chart/grid` | #2c2c2c | #252527 | 193 |  |
| `chart/grid-2` | #222222 | #19191b | 35 |  |
| `chart/grid-3` | #2e2e2e | #272729 | 62 |  |
| `chart/highlight` | #ffffff | #f3f4f6 | 71 |  |
| `chart/ink` | #000000 | #09090b | 1 |  |
| `chart/negative` | #e5484d | #e5484d | 6 |  |
| `chart/negative-3` | #f07178 | #f07178 | 19 |  |
| `chart/negative-6` | #854649 | #854649 | 6 |  |
| `chart/neutral` | #4a4a4a | #444447 | 2 |  |
| `chart/neutral-2` | #555555 | #4f4f52 | 10 |  |
| `chart/neutral-3` | #5f5f5f | #59595c | 1 |  |
| `chart/neutral-5` | #8a8a8a | #838386 | 61 |  |
| `chart/pace` | #ededed | #ecedef | 44 |  |
| `chart/pink-2` | #e5559b | #e5559b | 47 | `var(--fu-series-3)` |
| `chart/pink-5` | #943d67 | #943d67 | 4 |  |
| `chart/pink-6` | #753554 | #753554 | 3 |  |
| `chart/positive-2` | #3fb37f | #3fb37f | 8 |  |
| `chart/positive-6` | #5bc98b | #5bc98b | 1 |  |
| `chart/positive-7` | #6bcb8b | #6bcb8b | 1 |  |
| `chart/warning` | #e3b341 | #e3b341 | 22 | `var(--fu-series-4)` |
| `chart/warning-4` | #745f2c | #745f2c | 3 |  |
| `chart/warning-5` | #2a2316 | #2a2316 | 2 |  |
| `chart/warning-6` | #3a301c | #3a301c | 2 |  |
| `icon/base` | #000000 | #8a8a8d | 385 |  |
| `icon/blue` | #8eb0f8 | #8eb0f8 | 54 |  |
| `icon/blue-2` | #475467 | #a1a1a8 | 12 |  |
| `icon/blue-3` | #344054 | #a1a1a8 | 12 |  |
| `icon/blue-4` | #7aa2f7 | #7aa2f7 | 6 |  |
| `icon/brand` | #8f74ff | #8f74ff | 198 |  |
| `icon/brand-2` | #9e7bff | #9e7bff | 153 |  |
| `icon/brand-3` | #7b5bff | #7b5bff | 74 |  |
| `icon/brand-4` | #6941c6 | #a58bff | 12 |  |
| `icon/brand-5` | #ad8fff | #ad8fff | 5 |  |
| `icon/brand-6` | #a58bff | #a58bff | 3 |  |
| `icon/dark` | #232323 | #1b1b1d | 3 |  |
| `icon/dark-2` | #2e2e2e | #272729 | 3 |  |
| `icon/default` | #8a8a8a | #8a8a8d | 2984 |  |
| `icon/default-dim` | #8a8a8a | #b3b3b5 | 59 |  |
| `icon/faint` | #5f5f5f | #727276 | 223 |  |
| `icon/faint-2` | #5c5c5c | #6a6a6d | 364 |  |
| `icon/faint-dim` | #5f5f5f | #98989b | 18 |  |
| `icon/logo-00ca72` | #00ca72 | #00ca72 | 182 |  |
| `icon/logo-1976d2` | #1976d2 | #1976d2 | 3 |  |
| `icon/logo-1a1f70` | #1a1f70 | #1a1f70 | 3 |  |
| `icon/logo-2e78bd` | #2e78bd | #2e78bd | 2 |  |
| `icon/logo-4caf50` | #4caf50 | #4caf50 | 3 |  |
| `icon/logo-e80b26` | #e80b26 | #e80b26 | 182 |  |
| `icon/logo-eb001b` | #eb001b | #eb001b | 3 |  |
| `icon/logo-f62b54` | #f62b54 | #f62b54 | 182 |  |
| `icon/logo-f79e1b` | #f79e1b | #f79e1b | 3 |  |
| `icon/logo-ff3d00` | #ff3d00 | #ff3d00 | 3 |  |
| `icon/logo-ff5f00` | #ff5f00 | #ff5f00 | 3 |  |
| `icon/logo-ffc107` | #ffc107 | #ffc107 | 3 |  |
| `icon/logo-ffcc00` | #ffcc00 | #ffcc00 | 182 |  |
| `icon/muted` | #a3a3a3 | #a3a3a6 | 28 |  |
| `icon/negative` | #e96368 | #e96368 | 36 |  |
| `icon/negative-2` | #f2868c | #f2868c | 30 |  |
| `icon/negative-3` | #e5484d | #e5484d | 29 |  |
| `icon/negative-4` | #f07178 | #f07178 | 13 |  |
| `icon/positive` | #3fb37f | #3fb37f | 91 |  |
| `icon/positive-2` | #74d19c | #74d19c | 30 |  |
| `icon/positive-3` | #6bcb8b | #6bcb8b | 12 |  |
| `icon/positive-4` | #5bc98b | #5bc98b | 6 |  |
| `icon/positive-5` | #5cbe92 | #5cbe92 | 2 |  |
| `icon/primary` | #ededed | #ecedef | 328 |  |
| `icon/secondary` | #dadada | #d9dadc | 228 |  |
| `icon/strong` | #ffffff | #f3f4f6 | 19 |  |
| `icon/tertiary` | #b4b4b4 | #b4b4b7 | 2 |  |
| `icon/warning` | #e7be5e | #e7be5e | 66 |  |
| `icon/warning-2` | #e3b341 | #e3b341 | 41 |  |
| `legacy/bg/soft-200` | #ebebeb | #26262a | 378 |  |
| `legacy/bg/white-0` | #ffffff | #1b1b1d | 1288 |  |
| `legacy/blue/500` | #335cff | #335cff | 182 |  |
| `legacy/icon/soft-400` | #a3a3a3 | #77777f | 14 |  |
| `legacy/icon/white-0` | #ffffff | #ffffff | 182 |  |
| `legacy/neutral/slate/200` | #e1e4ea | #2a2a30 | 182 |  |
| `legacy/state/error/base` | #fb3748 | #fb3748 | 182 |  |
| `legacy/state/success/base` | #1fc16b | #1fc16b | 182 |  |
| `legacy/state/verified/base` | #47c2ff | #47c2ff | 182 |  |
| `legacy/static/static-white` | #ffffff | #ffffff | 182 |  |
| `legacy/stroke/soft-200` | #ebebeb | #2e2e33 | 364 |  |
| `legacy/stroke/sub-300` | #d1d1d1 | #3a3a40 | 364 |  |
| `legacy/text/sub-600` | #5c5c5c | #a1a1a8 | 7 |  |
| `legacy/text/sub-600-2` | #7c7c7c | #a1a1a8 | 7 |  |
| `on-brand/icon` | #ffffff | #ffffff | 247 |  |
| `on-brand/text` | #ffffff | #ffffff | 77 | `var(--fu-accent-ink)` |
| `overlay/gradient-grey` | #666666 | #666669 | 4 |  |
| `overlay/gradient-ink` | #000000 | #09090b | 4 |  |
| `overlay/sheen-0` | #ffffff | #ffffff | 2 |  |
| `overlay/sheen-7` | #ffffff | #ffffff | 1 |  |
| `status/negative` | #e5484d | #e5484d | 8 | `var(--fu-negative)` |
| `status/negative-2` | #f07178 | #f07178 | 53 |  |
| `status/negative-soft` | #2d1a1c | #2d1a1c | 62 | `var(--fu-negative-soft)` |
| `status/positive` | #3fb37f | #3fb37f | 7 | `var(--fu-positive)` |
| `status/positive-2` | #6bcb8b | #6bcb8b | 56 |  |
| `status/positive-3` | #5bc98b | #5bc98b | 1 |  |
| `status/positive-4` | #293a2e | #293a2e | 3 |  |
| `status/positive-soft` | #16251c | #16251c | 132 | `var(--fu-positive-soft)` |
| `status/warning` | #e3b341 | #e3b341 | 46 | `var(--fu-warning)` |
| `status/warning-soft` | #2a2316 | #2a2316 | 36 | `var(--fu-warning-soft)` |
| `status/warning-soft-2` | #362f1f | #362f1f | 2 |  |
| `surface/base` | #1a1a1a | #0f0f11 | 1514 |  |
| `surface/blue` | #7aa2f7 | #7aa2f7 | 34 |  |
| `surface/blue-2` | #546c9f | #546c9f | 12 |  |
| `surface/blue-3` | #2b3242 | #2b3242 | 3 |  |
| `surface/blue-soft` | #1b2233 | #1b2233 | 69 |  |
| `surface/blue-soft-2` | #272d39 | #272d39 | 4 |  |
| `surface/button-light` | #f9f5ff | #1b1b1d | 2 |  |
| `surface/card-face-1` | #3a3a3a | #3a3a3d | 1 |  |
| `surface/card-face-2` | #232323 | #232326 | 1 |  |
| `surface/card-face-3` | #2e2e2e | #2e2e31 | 1 |  |
| `surface/card-face-4` | #191919 | #19191b | 1 |  |
| `surface/cell` | #202020 | #171719 | 29 |  |
| `surface/chip-from` | #dadada | #d9dadc | 1 |  |
| `surface/chip-to` | #7c7c7c | #7c7c7f | 1 |  |
| `surface/count` | #1f1f1f | #161618 | 63 |  |
| `surface/dot` | #5f5f5f | #59595c | 81 |  |
| `surface/footer` | #191919 | #141416 | 43 |  |
| `surface/hover` | #2a2a2a | #232325 | 26 | `var(--fu-hover)` |
| `surface/knob` | #ffffff | #f3f4f6 | 37 |  |
| `surface/mark` | #8a8a8a | #838386 | 13 |  |
| `surface/neutral` | #333333 | #2c2c2f | 21 |  |
| `surface/neutral-2` | #4a4a4a | #444447 | 30 |  |
| `surface/neutral-3` | #5a5a5a | #545457 | 2 |  |
| `surface/neutral-4` | #6b6b6b | #656568 | 24 |  |
| `surface/pink` | #e5559b | #e5559b | 27 |  |
| `surface/pink-2` | #943d67 | #943d67 | 10 |  |
| `surface/pink-soft` | #2b1a24 | #2b1a24 | 25 |  |
| `surface/pink-soft-2` | #36222c | #36222c | 4 |  |
| `surface/raised` | #232323 | #1b1b1d | 755 | `var(--fu-raised)` |
| `surface/selected` | #262626 | #1e1e20 | 4 |  |
| `surface/sunken` | #191919 | #0e0e10 | 294 |  |
| `surface/sunken-2` | #171717 | #0b0b0d | 17 |  |
| `surface/swatch-from` | #999999 | #99999c | 1 |  |
| `surface/swatch-to` | #8a8a8a | #8a8a8d | 1 |  |
| `surface/toggle-off` | #2e2e2e | #272729 | 3 |  |
| `surface/tooltip` | #000000 | #1c1c20 | 44 |  |
| `surface/track` | #212121 | #18181a | 152 |  |
| `text/blue` | #7aa2f7 | #7aa2f7 | 67 |  |
| `text/blue-2` | #9bb9f9 | #9bb9f9 | 62 |  |
| `text/blue-3` | #7f91b7 | #7f91b7 | 4 |  |
| `text/blue-4` | #a2bef9 | #a2bef9 | 2 |  |
| `text/blue-5` | #475467 | #b4b4ba | 2 |  |
| `text/blue-6` | #344054 | #b4b4ba | 2 |  |
| `text/blue-dim` | #7aa2f7 | #b4cafa | 2 |  |
| `text/brand` | #9c84ff | #9c84ff | 116 | `var(--fu-accent-text)` |
| `text/brand-10` | #7b5bff | #896dff | 3 |  |
| `text/brand-11` | #a99bd6 | #a99bd6 | 2 |  |
| `text/brand-12` | #6941c6 | #a58bff | 2 |  |
| `text/brand-2` | #a58bff | #a58bff | 79 |  |
| `text/brand-3` | #c9b8ff | #c9b8ff | 49 |  |
| `text/brand-4` | #9e7bff | #9e7bff | 35 |  |
| `text/brand-5` | #d6ccff | #d6ccff | 26 |  |
| `text/brand-6` | #8f78f4 | #8f78f4 | 12 |  |
| `text/brand-7` | #8f74ff | #8f74ff | 9 |  |
| `text/brand-8` | #a38cff | #a38cff | 7 |  |
| `text/brand-9` | #bca8ff | #bca8ff | 6 |  |
| `text/faint` | #5f5f5f | #8e8e91 | 584 | `var(--fu-faint)` |
| `text/faint-dim` | #5f5f5f | #c5c5c6 | 6 |  |
| `text/label` | #7c7c7c | #919194 | 1057 |  |
| `text/muted` | #8a8a8a | #959598 | 1139 | `var(--fu-muted)` |
| `text/muted-2` | #909090 | #99999c | 548 |  |
| `text/muted-3` | #8f8f8f | #969699 | 105 |  |
| `text/muted-4` | #9a9a9a | #9e9ea1 | 34 |  |
| `text/negative` | #f07178 | #f07178 | 192 | `var(--fu-negative-text)` |
| `text/negative-2` | #e5484d | #e86064 | 75 |  |
| `text/negative-3` | #f4949a | #f4949a | 9 |  |
| `text/negative-4` | #ec767a | #ec767a | 2 |  |
| `text/pink` | #ec80b4 | #ec80b4 | 105 |  |
| `text/pink-2` | #ec79b1 | #ec79b1 | 27 |  |
| `text/pink-3` | #af6e8d | #b87d99 | 16 |  |
| `text/pink-4` | #ffd6e8 | #ffd6e8 | 12 |  |
| `text/pink-5` | #e5559b | #e5559b | 7 |  |
| `text/pink-6` | #ed88b9 | #ed88b9 | 2 |  |
| `text/positive` | #3fb37f | #3fb37f | 177 | `var(--fu-positive-text)` |
| `text/positive-2` | #6bcb8b | #6bcb8b | 130 |  |
| `text/positive-2-dim` | #6bcb8b | #93d9aa | 2 |  |
| `text/positive-3` | #5bc98b | #5bc98b | 25 |  |
| `text/positive-4` | #6fc69f | #6fc69f | 25 |  |
| `text/positive-5` | #84d7a8 | #84d7a8 | 7 |  |
| `text/positive-6` | #90d8a8 | #90d8a8 | 6 |  |
| `text/primary` | #ededed | #ecedef | 2126 | `var(--fu-ink)` |
| `text/secondary` | #dadada | #dbdcde | 1117 | `var(--fu-body)` |
| `text/secondary-3` | #cfcfcf | #cecfd1 | 139 |  |
| `text/strong` | #ffffff | #f3f4f6 | 129 |  |
| `text/strong-2` | #f5f5f5 | #f3f4f6 | 17 |  |
| `text/tertiary` | #b4b4b4 | #b4b4b7 | 352 |  |
| `text/tertiary-2` | #a7a7a7 | #aaaaad | 2 |  |
| `text/tertiary-3` | #a0a0a0 | #a6a6a9 | 474 |  |
| `text/warning` | #e3b341 | #e3b341 | 64 | `var(--fu-warning-text)` |
| `text/warning-2` | #eac671 | #eac671 | 36 |  |
| `text/warning-3` | #ebca7a | #ebca7a | 7 |  |
| `text/warning-4` | #f0cd78 | #f0cd78 | 3 |  |
| `text/warning-5` | #e9cf8a | #e9cf8a | 2 |  |
| `text/warning-6` | #e8c56b | #e8c56b | 2 |  |
| `text/warning-7` | #d9c48f | #d9c48f | 2 |  |
| `text/warning-dim` | #e3b341 | #eac772 | 2 |  |
## Alpha variants (same Light/Dark colour as the base, alpha = original paint opacity)

| Base | Alphas |
|---|---|
| `bg/white` | 3.5% |
| `border/blue-2` | 22%, 28%, 3% |
| `border/blue-3` | 22% |
| `border/blue-4` | 28% |
| `border/blue-6` | 38% |
| `border/blue-7` | 38% |
| `border/brand` | 11.1%, 11.2%, 11.4%, 11.5%, 12%, 12.1%, 12.2%, 12.4%, 12.5%, 12.7%, 13.4%, 13.5%, 13.9%, 14%, 14.1%, 14.2%, 14.4%, 14.6%, 14.8%, 14.9%, 15.1%, 15.2%, 15.3%, 15.4%, 15.7%, 15.8%, 16.1%, 16.8%, 17%, 17.1%, 17.2%, 17.3%, 17.6%, 17.8%, 17.9%, 18%, 18.2%, 18.6%, 18.7%, 18.8%, 19.1%, 19.2%, 19.6%, 19.7%, 20.4%, 20.5%, 20.8%, 21.1%, 21.5%, 22.1%, 22.2%, 22.3%, 22.5%, 22.8%, 22.9%, 23%, 23.3%, 23.5%, 24.1%, 25.2%, 25.5%, 25.6%, 26.1%, 26.2%, 26.8%, 26.9%, 27.3%, 27.4%, 27.5%, 27.9%, 28.6%, 29%, 3%, 32% |
| `border/brand-10` | 22% |
| `border/brand-2` | 22%, 25%, 28%, 3%, 4%, 55%, 7% |
| `border/brand-4` | 22% |
| `border/brand-5` | 38% |
| `border/brand-8` | 22% |
| `border/emphasis-3` | 22%, 28% |
| `border/negative-2` | 22% |
| `border/negative-3` | 22%, 45% |
| `border/negative-4` | 28.7% |
| `border/negative-5` | 38% |
| `border/negative-6` | 22% |
| `border/pink` | 28%, 3% |
| `border/pink-3` | 28% |
| `border/pink-4` | 22% |
| `border/pink-5` | 38% |
| `border/pink-6` | 38% |
| `border/positive` | 21% |
| `border/positive-3` | 22% |
| `border/positive-4` | 22%, 28% |
| `border/positive-5` | 22%, 28% |
| `border/positive-6` | 28% |
| `border/positive-7` | 38% |
| `border/subtle-3` | 9% |
| `border/warning` | 22%, 25%, 28%, 3% |
| `border/warning-3` | 26.5% |
| `border/warning-4` | 38% |
| `border/white` | 7%, 14%, 9% |
| `brand/accent` | 5%, 8%, 1%, 12%, 14%, 16%, 18%, 35%, 7% |
| `brand/accent-11` | 12% |
| `brand/accent-2` | 12% |
| `brand/accent-3` | 7%, 8%, 1% |
| `brand/accent-4` | 5% |
| `brand/accent-6` | 12% |
| `chart/blue` | 12.2%, 13.3%, 14.4%, 15.5%, 16.6%, 17.7%, 18.8%, 19.9%, 21%, 22.1%, 28.7%, 29.8%, 30.9%, 32% |
| `chart/blue-2` | 1%, 14%, 16%, 28%, 7% |
| `chart/blue-3` | 22% |
| `chart/blue-4` | 38% |
| `chart/brand` | 6%, 7%, 8%, 1%, 12%, 14%, 16%, 22%, 28%, 3%, 32%, 4%, 42%, 45%, 5%, 7% |
| `chart/brand-10` | 38% |
| `chart/brand-17` | 38% |
| `chart/brand-19` | 22% |
| `chart/brand-2` | 11.3%, 11.8%, 13.3%, 13.5%, 13.7%, 14%, 14.4%, 14.8%, 15.5%, 15.7%, 16.6%, 17.3%, 17.5%, 17.9%, 18.4%, 18.8%, 19.2%, 19.7%, 20.1%, 21%, 22.1%, 22.8%, 23.2%, 23.6%, 24.3%, 24.5%, 24.7%, 25.8%, 26.5%, 26.7%, 27.6%, 28%, 28.3%, 29.4%, 29.8%, 30.2%, 30.9%, 32% |
| `chart/brand-3` | 38% |
| `chart/brand-4` | 22% |
| `chart/brand-5` | 1% |
| `chart/brand-6` | 5%, 35% |
| `chart/brand-7` | 38% |
| `chart/brand-9` | 7% |
| `chart/cell-4` | 9% |
| `chart/highlight` | 5%, 7%, 14%, 16%, 9% |
| `chart/negative` | 1%, 12%, 16%, 3% |
| `chart/negative-2` | 22% |
| `chart/negative-3` | 7% |
| `chart/negative-4` | 38% |
| `chart/negative-5` | 38% |
| `chart/negative-7` | 22% |
| `chart/neutral-4` | 38% |
| `chart/pink` | 22% |
| `chart/pink-2` | 7%, 1%, 14%, 28%, 7% |
| `chart/pink-3` | 38% |
| `chart/pink-4` | 22.1% |
| `chart/positive` | 38% |
| `chart/positive-2` | 1%, 7% |
| `chart/positive-3` | 22% |
| `chart/positive-4` | 38% |
| `chart/positive-5` | 22% |
| `chart/positive-6` | 1% |
| `chart/warning` | 1%, 12%, 14%, 16%, 35%, 4% |
| `chart/warning-2` | 22% |
| `chart/warning-3` | 38% |
| `status/negative` | 1%, 12%, 14%, 16% |
| `status/negative-2` | 12%, 18% |
| `status/positive` | 1%, 12%, 14%, 18% |
| `status/positive-2` | 14% |
| `status/positive-3` | 12%, 14% |
| `status/warning` | 8%, 1%, 12%, 14%, 16%, 18% |
| `status/warning-2` | 7% |
| `surface/blue` | 1%, 12%, 14%, 18% |
| `surface/blue-2` | 14% |
| `surface/knob` | 3.5%, 4%, 4.5%, 5%, 7% |
| `surface/mark` | 12%, 14% |
| `surface/pink` | 1%, 12%, 14%, 18% |
| `surface/pink-2` | 14% |
| `text/primary` | 5% |
| `text/secondary-2` | 8% |
| `text/strong` | 85%, 95% |
## Notes for the site phase

- Token names map to `--fu-*` through the WEB code syntax above. Alpha variants map to `color-mix()` or rgba of the base token.
- Scratch tools (bind, alpha, QA, export scripts) are kept in the agent scratchpad, not in the repo.
