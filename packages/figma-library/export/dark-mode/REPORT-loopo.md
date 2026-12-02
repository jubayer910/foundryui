# Loopo — Dark mode report (Figma phase)

File: `lBBGdEStjKRYnwrTdJs1T3` (Loopo) · date 2026-12-01
**Preview page:** `Foundry Library · Dark` (node `280:90713`):
https://www.figma.com/design/lBBGdEStjKRYnwrTdJs1T3/?node-id=280-90713
Light vs Dark comparison (hero) at the top of that page: `280:90714` (Light `280:90715`, Dark `280:92041`).

Writes went through the Desktop Bridge (`figma_execute`). Cloud `use_figma` is read-only for this account (View seat), so it was used only for reads, audits and screenshots. No renames, no id or geometry changes. The `Foundry Library` page was not moved or renamed.

## Dark world

Warm charcoal with ember warmth in the neutrals. Neutrals carry a slight red→blue tilt (r +2…7, b −2…7).

- Elevation: page `#141210` → card `#1d1a17` → raised / overlay `#262320`. Menus, popovers, modals and drawers now sit on `bg/overlay` (Light `#ffffff`, Dark `#262320`), one step above cards.
- Hover and neutral chips: `#2d2a27` / `#35322f`.
- Text: ink `#efe8e1` (14.3:1 on card), body `#e7e0d9`, muted `#bcb6b0` (8.6:1), faint `#9d9893` (6.1:1 on card, 5.5:1 on raised). No pure white body text.
- Brand fill `#d63f1c`. It is a deeper ember than the light `#fd4b23`, so white labels reach **4.58:1** (light is 3.38:1). It is 3.78:1 against the card. Chart brand series stay lifted (`#f96240`). Brand text is `#f99b86` (≥ 4.6:1 even on brand-tinted avatars and chips).
- Primary button (light: grey gradient `#838383→#2d2d2d` with a white label) is inverted to a light warm gradient `#f6efe8→#cec8c2` with a dark label `#181614` (13.8:1).
- Status: soft backgrounds become deep tints (e.g. success-soft `#26372c`, danger-soft `#411c19`, warning-soft `#413319`, info-soft `#1e263c`). Status text and icons are lifted to ≥ 4.6:1 against those tints.
- Charts:
  - Series keep their hue (orange, pink `#fc75ac`, blue `#69a7fb`, yellow `#f1cd58`, green `#1ec47e`).
  - Pale tint stops and pale series become deep tints of the same hue, so "low" still reads as low on dark (heatmaps, cohort grid, stacked bars, hatched "rest" bars).
  - Gridlines `#3c3936`–`#4b4743`.
- Effects:
  - The white highlight effects (1px white drop shadow under dividers, white inner glows on the chart bars) are bound to `effect/highlight-aNN`. Light = original white@a; Dark = white@a/2, and the 100% divider highlight drops to 3%.
  - Spread and showShadowBehindNode were restored after binding.
  - Black drop shadows stay unbound on purpose: dark mode leans on surface steps.
- Literal content colours stay literal: the brand-colour picker swatches use `content/swatch-*` (Dark = Light). The one exception is the black preset, shown `#45413d` so it doesn't disappear on the dark field.

## Collection stats

- Collection **`Color`**, modes **Light / Dark**, **505 variables**:

  | Group | Count |
  |---|---|
  | bg | 10 |
  | surface | 49 |
  | border | 59 |
  | text | 40 |
  | icon | 69 |
  | brand | 10 |
  | on-brand | 6 |
  | status | 32 |
  | chart | 77 |
  | gradient | 139 |
  | content | 6 |
  | overlay | 2 |
  | effect | 6 |

- Of the 505: 214 base solid tokens, 152 alpha variants (`<token>-aNN`) and 139 gradient-stop tokens.
- Every variable has explicit scopes and a description `Light #hex[@alpha] · role <role> · <n> uses`.
- 20 base tokens carry WEB code syntax `var(--fu-…)` (page, surface, raised, sunken, hover, ink, body, muted, faint, accent, accent-ink, accent-soft, positive, negative, series-2/3/4).
- 39 base tokens whose uses all moved to alpha variants were removed (0 uses).
- **Bound paints:**
  - Foundry Library: 29,496 solid fills/strokes, 324 mixed-text segment paints and 7,122 gradient stops, all bound.
  - Page 1 main components used inside the library (Shell, Button/\*, Badge/Status set, KPI/Strip, Overview/Card and 2 icon wrappers): 1,081, all bound.
  - Foundry Icons: 691, all bound.
  - White effects: about 1,830 nodes bound.
- **Unbound left:** 34 paints. All are the 17 SECTION frames' own fill and stroke on the Foundry Library page; they are canvas chrome, not part of any component. Black/dark shadow effects are left unbound on purpose.
- **Alpha handling:** variable-bound paints render with the variable's alpha. Paint-level opacity is not kept on instances, and the cloud renderer draws such paints opaque. So every paint with opacity < 1 (≈ 6,000) was rebound to an alpha variant with paint opacity 1. Cloud audit: **0** bound paints where paint opacity ≠ variable Light alpha, or paint colour ≠ variable Light value.

## Light unchanged

- The Light value of every variable is the exact original hex, plus the original paint opacity as alpha.
- Audit of the whole library: 0 colour or opacity mismatches (above).
- 5 before/after cloud screenshots, all pixel-identical (0 px > 3/255): Segments page `189:47377`, Channels `189:44744`, Signup forms popover `188:46831`, Articles `189:63832`, Step stats `188:52767`.
- Caveat: the brief's per-node pre-binding inventory (hex + opacity per node) was not captured before binding. Light parity is shown instead by the 0-mismatch audit plus these 5 pixel-identical shots, not by a full node-by-node before/after diff.

## QA rounds

The script checks every visible TEXT and icon vector in all 353 preview instances against its real composited background (sibling and ancestor fills, alpha and layer opacity). It also checks borders and lists unbound paints.

| Round | Text fails | Icon fails | Border < 1.2 | Unbound | Fixed after the round |
|---|---|---|---|---|---|
| 1 (6,663 texts / 5,243 icons) | 199 | 547\* | 1,164\* | 0 | Brand fill deepened (white labels 3.1 → 4.6). Brand-tint gradients → ember. Chromatic text lifted. `text/inverse` → white. Neutral chip bg (`#f4f4f5`) no longer equals the page. Overlay elevation. Literal swatches. |
| 2 | 24 | 93 | 116 | 0 | Chromatic text ≥ 4.6:1 vs tinted chips. Chromatic icons ≥ 3.1:1. Credit-card labels white@0.92. Chip borders lifted. White highlight effects bound. |
| 3 | 10 | 7 | 87 | 0 | Pale chromatic gradient stops → deep tints. Hatch overlay `on-brand/default-a60` → white@0.16. Black swatch visible. |

\*Round 1 icon and border counts include method noise: duotone icons were measured against their own 40% layer, and the decorative 38% inner strokes on gradient bars were counted as borders. The script was fixed for round 2.

**Round 3 remaining numeric flags, each with its reason:**

1. Growth chart, 20K: 8 texts (Q1–Q4 pills, 2.2–2.4:1). The whole pill frame is at 35% layer opacity by design; light has the same dimming.
2. Disabled states (layer opacity 0.5), same as light, allowed:
   - Segment builder disabled "Operator" select (text 2.55, chevron 2.9).
   - Pagination disabled "previous" chevron in All campaigns and the Campaigns page (2.9).
   - Reschedule popover's disabled primary button (label and icons 2.2).
3. Borders (87):
   - 51 white "cutout" rings and separators (`chart/track`, `border/cutout`). They are meant to match the surface they cut out of.
   - 32 are `border/default` on a fill of the same tone (active sidebar nav item, Visa logo tile, Growth chart pills). Light has the same ≈ 1.0:1, so these strokes are decorative.

**Eyes:** all 353 components were looked at in dark, in contact sheets of 6 (59 sheets). Full-size close-ups were done for all 15 templates, the 3 auth pages, every chart card, all gradients, the credit-card widgets and the state sets (Badge Status ×6, buttons, toggles, focus and error inputs, selected and hover rows).

Visual fixes made from these reviews:
- Sidebar divider highlight showing as a white line.
- Neutral badge chip invisible.
- Menus at card level, so no elevation.
- Mint hatch over-bright.
- Pink bars turning maroon (reverted).
- Black brand swatch inverted to white.

## Preview page checks

- 16 section frames, each with an explicit **Dark** mode on `bg/page`, holding **353 instances = 353 unique main components**. That is every component and every variant in Foundry Library; the Showcase section has no components.
- No empty cells (the only empty "Cell ·" frames are layers inside the heatmap and cohort components themselves), no zero-size instances, no overlapping top-level frames. Labels use `text/muted-4` (8.6:1).
- Hero Light/Dark pair at the top: Segments page, Channels chart, Step stats, Signup forms popover.

## Open items (owner decisions)

1. ~~**Input borders below 3:1:**~~ **closed**: see "Control borders" under Revision 1 + Revision 2.
   - Input, select and control borders share `border/default`-family tokens with card borders. In dark they are 1.5–2.3:1 against the card (light is ≈ 1.2:1).
   - Reaching 3:1 would need input strokes split into their own token. That changes the token map, not the light look. Not done without your go-ahead.
2. **Brand orange in dark:** button and chip fills use a deeper ember `#d63f1c` so white labels pass 4.5:1. If you prefer the brighter `#fd4b23`/`#ff6a45` for fills, white labels drop to 3.1–3.4:1 (same as light).
3. **Email/canvas previews** (Editors, Content tiles) follow dark mode. If email "paper" previews should stay light, give those frames an explicit Light mode.
4. Section chrome (17 SECTION fills and strokes) is left unbound.


## Revision 1 + Revision 2 — neutral ladder (owner review, 2026-12-02)

The warm-charcoal dark world is **replaced**. Every Dark background, surface, border, neutral text and neutral icon value is now pure grey (R=G=B), on the final Linear/Notion/Cursor-style ladder from BRIEF "REVISION 2 — LADDER FINAL". Revision 1 (Vantage ladder #1a1a1a/#232323) was applied first and then superseded by Revision 2. Only Dark values changed, plus one component re-binding listed below; Light is unchanged.

| Role | Dark |
|---|---|
| Shell, sidebar, top bar (`bg/page`, light #f5f5f5) | `#0b0b0b` |
| Template content panel (`bg/panel`, new, light #ffffff) | `#101010` |
| Sunken (`bg/sunken`, #fafafa) | `#0d0d0d` |
| Card / component surface (`bg/card`, `bg/raised`, `surface/white`, `chart/track`) | `#161616` |
| Card border (`border/default` #e8e8e8, `border/default-2/-3`) | `#262626` |
| Hover / neutral chip (`bg/page-2` #f4f4f5, `surface/subtle-*`) | `#1f1f1f` |
| Selected neutral / muted surfaces | `#232323`–`#2e2e2e` |
| Overlay: menus, popovers, modals, drawers (`bg/overlay`) | `#1c1c1c` |
| Overlay border (`border/overlay`, new) | `#2e2e2e` |
| Borders: subtle / default / strong | `#1f1f1f` / `#262626` / `#333333` |
| Control borders (`border/control*`) | `#666666` |
| Text: primary / secondary / muted / faint | `#ededed` / `#b4b4b4` / `#8f8f8f` / `#858585` (`text/faint-3` `#888888`, so it passes on hover chips) |
| Icons: strong / default / muted | `#ededed` / `#b4b4b4` / `#8f8f8f` |
| Chart grid and empty cells | `#1f1f1f`–`#2e2e2e` |
| Primary button (inverted) | `#f5f5f5→#d4d4d4`, label `#101010` |

- **Brand colour now only on accents:** brand buttons (#d63f1c, white label 4.58:1), links and brand text #f99b86, charts, badges, status pills and selected indicators.
- **Status and accent soft tints** are recomputed over the #161616 card, so muted #8f8f8f text on them is at least 4.6:1. Examples: success-soft #162a22, brand-soft #3d1f18.

**Consistency changes**
- All 39 card-type components (fill `bg/card`) are #161616 in dark. 38 have a stroke on `border/default`, `border/default-3` or `border/strong` (#262626/#333333). The exception is Atoms/Tooltip Data, an overlay-type tooltip with no stroke in light.
- The 44 menu, popover, modal and drawer roots use `bg/overlay` #1c1c1c with the new `border/overlay` #2e2e2e. In Light that is the same #e8e8e8 hairline as before.
- Templates keep the dashboard structure: shell #0b0b0b, content panel #101010 (Linear style), cards #161616 inside it.
  - The 14 template "Content card" frames and the Page 1 `Overview/Card` main component (the Overview page panel) were re-bound from `bg/card` to the new `bg/panel` (Light #ffffff, so Light is unchanged).

**QA after the revision (all 353 preview instances)**
- **First pass on the new ladder:** 69 text fails and 4 icon fails.
  - 63 of the text fails were `text/faint-3` on #1f1f1f hover chips (4.47:1); fixed with `#888888`.
  - 1 was a tinted chip, fixed by lowering its alpha.
  - The other 5 text fails and all 4 icon fails are the round-3 dimmed/disabled items below.
- **Remaining, same reasons as round 3:**
  - Growth-chart quarter pills (35% layer opacity, 8 texts).
  - Disabled select (50%, 1 text).
  - Disabled Reschedule button (50%, label and 4 icons).
- **Borders:** card borders #262626 on #161616 measure 1.20:1, the hairline ratio the brief asks for. Items under 1.2:1 are cutout rings, same-tone pill strokes, and chip borders on hover fills (1.07–1.09). Light has the same ≈1:1 relationships.
- **Visual pass:** every preview section frame (17) and the Light/Dark hero were exported and reviewed. Shell, panel and cards are all neutral, cards look the same everywhere, overlays sit a step lighter with a border, and charts and brand accents are unchanged.
- **Light check:** the 5 cloud screenshots are again pixel-identical to the originals (0 px > 3/255).
- **Unbound:** still only the 17 section-frame fills and strokes.


**Ladder corrections (cross-file, from Veriq QA):** text muted `#8f8f8f→#999999` (9 vars), text faint `#858585/#888888→#8f8f8f` (5 vars), border subtle/divider `#1f1f1f→#222222` (2 vars). Final text ladder: `#ededed` / `#b4b4b4` / `#999999` / `#8f8f8f`.
QA re-run on all 353 instances after the corrections:
- 10 text and 4 icon fails remain. All are the dimmed and disabled items listed above: 8 Growth-chart pill texts at 35% opacity; the disabled select; the disabled Reschedule button label and icons.
- 0 unbound.
- Light screenshots: 5/5 pixel-identical. They were re-checked after Revision 2; the 3 corrections only changed Dark values.

**Control borders (open item 1 closed, 2026-12-02):** inputs, selects, search fields, checkboxes and radios now have their own control-border tokens, `border/input` … `border/input-4`.
- Light keeps the exact old hexes: #e8e8e8, #eeeeee, #e8e8eb, #e0e0e3.
- Dark is #707070, with WEB `var(--fu-line-strong)`.
- The existing `border/control`, `border/control-2` and `border/control-3` (checkbox/radio "off") also moved to Dark #707070.
- Rebound strokes: 2 Page 1 mains (Button/Select, top-bar Search), 143 Foundry Library control nodes and 25 instance overrides. Card and panel borders are untouched.
- Check over all 265 visible, non-disabled control strokes in the Dark preview: 0 below 3:1 against their real card or overlay background. Brand-focus and warning outlines were skipped as accents.
- Numeric QA re-run on Forms, Modals, Drawers, Menus and Popovers (103 components):
  - 2 text and 4 icon fails remain: the disabled select at 50% and the disabled Reschedule button, both known.
  - 0 unbound.
- Templates (15 components): 0 text, 0 icon and 0 unbound fails.
- Light: the 5 cloud screenshots are still pixel-identical.

## Palette — base tokens (token → Light → Dark) — values as of the first pass; Revision 1/2 neutral values in the table above supersede the warm neutrals listed here

| Token | Light | Dark | Uses | Web |
|---|---|---|---|---|
| `bg/card` | #ffffff | #1d1a17 | 609 | `var(--fu-surface)` |
| `bg/overlay` | #ffffff | #262320 | 45 | `var(--fu-raised)` |
| `bg/page` | #f5f5f5 | #141210 | 92 | `var(--fu-page)` |
| `bg/page-2` | #f4f4f5 | #2d2a27 | 38 | `var(--fu-hover)` |
| `bg/raised` | #fefefe | #262320 | 111 | `var(--fu-raised)` |
| `bg/sunken` | #fafafa | #181614 | 93 | `var(--fu-sunken)` |
| `bg/sunken-2` | #f9f9f9 | #181614 | 3 |  |
| `surface/ink` | #c6c6c6 | #686460 | 29 |  |
| `surface/ink-2` | #6c6c6c | #ada7a1 | 26 |  |
| `surface/ink-4` | #202020 | #e7e0d9 | 49 |  |
| `surface/ink-5` | #222222 | #e6dfd8 | 3 |  |
| `surface/ink-6` | #7d818c | #9c9792 | 2 |  |
| `surface/ink-7` | #1f1f22 | #e8e1da | 6 |  |
| `surface/ink-8` | #1f1f1f | #e8e1da | 1 |  |
| `surface/muted` | #ececed | #3e3b38 | 22 |  |
| `surface/muted-2` | #eeeeee | #3c3936 | 283 |  |
| `surface/muted-3` | #e1e1e1 | #4b4743 | 91 |  |
| `surface/muted-4` | #f1f1f3 | #383532 | 21 |  |
| `surface/muted-5` | #e2e2e5 | #4a4642 | 9 |  |
| `surface/muted-6` | #efeff1 | #3b3835 | 2 |  |
| `surface/muted-7` | #e2e4e9 | #484440 | 7 |  |
| `surface/muted-8` | #e8e8e8 | #423f3c | 4 |  |
| `surface/muted-9` | #e8e8eb | #423f3c | 4 |  |
| `surface/pink` | #ff72ab | #fc75ac | 5 |  |
| `surface/pink-soft` | #fff1f7 | #411c28 | 3 |  |
| `surface/strong` | #d9d9de | #54504c | 3 |  |
| `surface/subtle-2` | #f4f4f4 | #35322f | 5 |  |
| `surface/subtle-3` | #fbfbfb | #2d2a27 | 15 |  |
| `surface/subtle-4` | #fafafa | #2f2c29 | 29 |  |
| `surface/subtle-5` | #f5f5f5 | #34312e | 179 |  |
| `surface/subtle-6` | #f4f4f5 | #35322f | 125 | `var(--fu-hover)` |
| `surface/subtle-7` | #f6f6f4 | #33302d | 34 |  |
| `surface/white` | #ffffff | #262320 | 973 |  |
| `surface/yellow` | #f3c83d | #f1cd58 | 3 |  |
| `surface/yellow-soft` | #fefaec | #413719 | 3 |  |
| `border/brand` | #fd4b23 | #f96240 | 73 |  |
| `border/brand-5` | #feae9c | #fb957e | 3 |  |
| `border/brand-6` | #fe8a70 | #fb8c73 | 3 |  |
| `border/brand-7` | #fea591 | #fb957e | 1 |  |
| `border/control` | #d6d6d6 | #57534f | 5 |  |
| `border/control-2` | #d0d3d9 | #5b5753 | 57 |  |
| `border/control-3` | #c6c6c6 | #78736e | 1 |  |
| `border/cutout` | #ffffff | #1d1a17 | 48 |  |
| `border/default` | #e8e8e8 | #413e3b | 1002 |  |
| `border/default-2` | #eaeaea | #3e3b38 | 113 |  |
| `border/default-3` | #eeeeee | #46423e | 197 |  |
| `border/default-5` | #e8e8eb | #4a4642 | 42 |  |
| `border/default-6` | #ececee | #46423e | 36 |  |
| `border/default-7` | #e6e6e8 | #43403d | 3 |  |
| `border/info` | #4d98fe | #69a7fb | 5 |  |
| `border/ink` | #000000 | #e3dcd5 | 2 |  |
| `border/ink-2` | #202020 | #e3dcd5 | 1 |  |
| `border/ink-3` | #222222 | #e3dcd5 | 2 |  |
| `border/strong` | #e0e0e3 | #4a4642 | 94 |  |
| `border/strong-2` | #e4e4e7 | #45423f | 5 |  |
| `border/subtle` | #f5f5f5 | #312e2b | 738 |  |
| `border/subtle-2` | #f6f6f6 | #302d2a | 95 |  |
| `border/success` | #18b170 | #1ec47e | 4 |  |
| `border/violet` | #7c5cff | #7e5ffc | 1 |  |
| `border/violet-soft` | #f0e4f9 | #48285a | 5 |  |
| `border/yellow-2` | #f3c83d | #f1cd58 | 1 |  |
| `text/brand` | #fd4b23 | #f99b86 | 94 | `var(--fu-accent)` |
| `text/brand-2` | #ca3c1c | #efa18f | 6 |  |
| `text/brand-3` | #b13519 | #efa18f | 4 |  |
| `text/danger` | #e5484d | #f19d9f | 25 |  |
| `text/disabled` | #c6c6c6 | #9b9691 | 95 |  |
| `text/faint` | #a6a6a6 | #9d9893 | 125 | `var(--fu-faint)` |
| `text/faint-2` | #b3b3b3 | #9b9691 | 38 |  |
| `text/faint-3` | #999999 | #a59f99 | 1198 |  |
| `text/faint-4` | #8b8b91 | #aea8a2 | 324 |  |
| `text/faint-5` | #a1a1aa | #9f9a95 | 19 |  |
| `text/info` | #2f66ff | #99b3fa | 23 |  |
| `text/info-2` | #0044ff | #99b3fa | 26 |  |
| `text/info-3` | #4d98fe | #85b6f9 | 20 |  |
| `text/inverse` | #ffffff | #ffffff | 8 |  |
| `text/muted` | #646871 | #c3bdb7 | 280 |  |
| `text/muted-10` | #52525b | #cfc9c3 | 66 |  |
| `text/muted-11` | #71717a | #bdb7b1 | 25 |  |
| `text/muted-2` | #666d80 | #c0bab4 | 19 |  |
| `text/muted-3` | #686765 | #c3bdb7 | 19 |  |
| `text/muted-4` | #747474 | #bcb6b0 | 401 | `var(--fu-muted)` |
| `text/muted-5` | #7d818c | #b4aea8 | 496 |  |
| `text/muted-6` | #6c6c6c | #c0bab4 | 468 |  |
| `text/muted-7` | #6b6b70 | #c1bbb5 | 212 |  |
| `text/muted-8` | #525257 | #d0cac4 | 10 |  |
| `text/muted-9` | #4d4d52 | #d4cdc6 | 94 |  |
| `text/pink` | #ff72ab | #f996be | 18 |  |
| `text/pink-2` | #d6457f | #ea9fbd | 9 |  |
| `text/primary` | #000000 | #efe8e1 | 166 |  |
| `text/primary-2` | #202020 | #efe8e1 | 51 | `var(--fu-ink)` |
| `text/primary-3` | #222222 | #eee7e0 | 1510 |  |
| `text/primary-4` | #141417 | #efe8e1 | 129 |  |
| `text/primary-5` | #1f1f22 | #efe8e1 | 24 |  |
| `text/primary-6` | #2a1a14 | #efe8e1 | 60 |  |
| `text/secondary` | #24322e | #e6dfd8 | 104 |  |
| `text/secondary-2` | #2d2d2d | #e7e0d9 | 650 | `var(--fu-body)` |
| `text/secondary-3` | #3f3f46 | #dcd5ce | 7 |  |
| `text/success` | #18b170 | #4be7a5 | 301 |  |
| `text/violet` | #7c5cff | #bcadfb | 9 |  |
| `text/warning` | #c27c0e | #f1ad41 | 31 |  |
| `text/yellow` | #f3c83d | #f3c93f | 3 |  |
| `icon/brand` | #fd4b23 | #f96240 | 272 |  |
| `icon/brand-2` | #fea591 | #fb957e | 4 |  |
| `icon/brand-soft` | #ffe2dc | #fc937d | 1 |  |
| `icon/danger` | #e5484d | #e86e72 | 67 |  |
| `icon/danger-2` | #e4405f | #e76b82 | 2 |  |
| `icon/default` | #6b6b70 | #b6b0aa | 94 |  |
| `icon/default-2` | #686765 | #b9b3ad | 162 |  |
| `icon/default-3` | #7d818c | #a8a29c | 781 |  |
| `icon/default-4` | #6c6c6c | #b6b0aa | 1034 |  |
| `icon/default-5` | #747474 | #b1aba5 | 6 |  |
| `icon/default-6` | #4a154b | #e0d9d2 | 3 |  |
| `icon/info` | #4d98fe | #69a7fb | 117 |  |
| `icon/info-2` | #0044ff | #6990fc | 127 |  |
| `icon/info-3` | #635bff | #8c86fd | 3 |  |
| `icon/info-4` | #4285f4 | #5d95f2 | 2 |  |
| `icon/info-5` | #003087 | #5792fc | 4 |  |
| `icon/info-6` | #0866ff | #5393fb | 4 |  |
| `icon/info-7` | #146ef5 | #5293f4 | 2 |  |
| `icon/info-8` | #2e90fa | #4a9df7 | 8 |  |
| `icon/inverse` | #f5f5f5 | #312e2b | 61 |  |
| `icon/inverse-2` | #ffffff | #ede6df | 7 |  |
| `icon/inverse-3` | #ececee | #3c3936 | 55 |  |
| `icon/inverse-4` | #e4e4e7 | #45423f | 9 |  |
| `icon/inverse-5` | #e8e8e8 | #413e3b | 1 |  |
| `icon/muted` | #a6a6a6 | #908b86 | 152 |  |
| `icon/muted-2` | #b3b3b3 | #87827d | 22 |  |
| `icon/muted-3` | #8b8b8b | #a19c97 | 284 |  |
| `icon/muted-4` | #808897 | #a49e98 | 32 |  |
| `icon/muted-5` | #a1a1aa | #928d88 | 3 |  |
| `icon/muted-6` | #999999 | #98938e | 163 |  |
| `icon/muted-7` | #a3a3a3 | #918c87 | 4 |  |
| `icon/pink` | #ff72ab | #fc75ac | 37 |  |
| `icon/strong` | #000000 | #efe8e1 | 1312 |  |
| `icon/strong-2` | #141b34 | #eae3dc | 271 |  |
| `icon/strong-3` | #130f26 | #efe8e1 | 549 |  |
| `icon/strong-4` | #0d0d12 | #efe8e1 | 8 |  |
| `icon/strong-5` | #1f1f22 | #e8e1da | 6 |  |
| `icon/strong-6` | #1a1a1a | #ebe4dd | 8 |  |
| `icon/strong-7` | #222222 | #e6dfd8 | 1 |  |
| `icon/subtle` | #c6c6c6 | #85807b | 21 |  |
| `icon/subtle-2` | #d3d3d3 | #85807b | 4 |  |
| `icon/subtle-3` | #c4c4c4 | #85807b | 399 |  |
| `icon/subtle-4` | #d4d4d8 | #85807b | 6 |  |
| `icon/success` | #18b170 | #1ec47e | 367 |  |
| `icon/success-2` | #5e8e3e | #6ca149 | 4 |  |
| `icon/success-3` | #0f9d58 | #14b165 | 4 |  |
| `icon/teal` | #21759b | #309dce | 2 |  |
| `icon/violet` | #7c5cff | #9a82fc | 3 |  |
| `icon/violet-2` | #7a5af8 | #9b84f7 | 2 |  |
| `icon/warning` | #c27c0e | #d68a14 | 10 |  |
| `icon/yellow` | #f3c83d | #f1cd58 | 46 |  |
| `brand/default` | #fd4b23 | #d63f1c | 157 | `var(--fu-accent)` |
| `brand/default-2` | #fe5933 | #d63f1c | 5 |  |
| `brand/soft` | #fff0eb | #412519 | 6 |  |
| `brand/soft-2` | #ffede9 | #412219 | 5 |  |
| `on-brand/default` | #ffffff | #ffffff | 145 | `var(--fu-accent-ink)` |
| `on-brand/primary` | #ffffff | #181614 | 287 |  |
| `status/danger` | #e5484d | #e56165 | 8 | `var(--fu-negative)` |
| `status/danger-2` | #eb001b | #fa0a26 | 1 |  |
| `status/danger-soft` | #fff1f1 | #411c19 | 8 |  |
| `status/info` | #4d98fe | #69a7fb | 15 |  |
| `status/info-2` | #2f66ff | #4c7afb | 23 |  |
| `status/info-5` | #1a1f71 | #212784 | 2 |  |
| `status/info-6` | #2e77bc | #2e77bc | 1 |  |
| `status/info-soft` | #edf2ff | #1e263c | 23 |  |
| `status/info-soft-2` | #edf5ff | #1e2b3c | 5 |  |
| `status/success` | #18b170 | #1ec47e | 169 | `var(--fu-positive)` |
| `status/success-soft` | #e8f7f0 | #26372c | 138 |  |
| `status/success-soft-2` | #e8f7f1 | #26372d | 3 |  |
| `status/warning` | #c27c0e | #d68a14 | 19 |  |
| `status/warning-soft` | #fff8eb | #413319 | 22 |  |
| `chart/brand` | #f24e2c | #f06448 | 4 |  |
| `chart/brand-2` | #f24f2d | #f06549 | 4 |  |
| `chart/brand-3` | #fd4b23 | #f96240 | 769 | `var(--fu-accent)` |
| `chart/brand-6` | #feae9c | #fb957e | 2 |  |
| `chart/brand-7` | #fea591 | #fb957e | 9 |  |
| `chart/brand-8` | #fe8a70 | #fb8c73 | 2 |  |
| `chart/danger` | #e5484d | #e56165 | 6 |  |
| `chart/grid` | #e9e9e9 | #413e3b | 4 |  |
| `chart/grid-10` | #eaeaea | #403d3a | 1 |  |
| `chart/grid-2` | #d6d6d6 | #57534f | 8 |  |
| `chart/grid-3` | #e1e1e1 | #4b4743 | 1942 |  |
| `chart/grid-4` | #ececee | #3e3b38 | 154 |  |
| `chart/grid-5` | #e2e2e5 | #4a4642 | 16 |  |
| `chart/grid-6` | #d4d4d8 | #595551 | 10 |  |
| `chart/grid-7` | #e4e4e7 | #484440 | 10 |  |
| `chart/grid-8` | #e8e8e8 | #423f3c | 17 |  |
| `chart/grid-9` | #eeeeee | #3c3936 | 2 |  |
| `chart/info` | #4f86f7 | #6a98f5 | 4 |  |
| `chart/info-2` | #70a0f5 | #73a1f2 | 4 |  |
| `chart/info-3` | #2f66ff | #4c7afb | 4 |  |
| `chart/info-4` | #0044ff | #1e59fa | 426 |  |
| `chart/info-5` | #4d98fe | #69a7fb | 24 | `var(--fu-series-2)` |
| `chart/neutral` | #a1a1aa | #847f7a | 11 |  |
| `chart/neutral-2` | #1f1f22 | #e8e1da | 24 |  |
| `chart/neutral-3` | #000000 | #fff8f0 | 2 |  |
| `chart/neutral-5` | #222222 | #e6dfd8 | 1 |  |
| `chart/pink` | #ff72ab | #fc75ac | 19 | `var(--fu-series-3)` |
| `chart/success` | #18b170 | #1ec47e | 321 |  |
| `chart/track` | #ffffff | #262320 | 351 |  |
| `chart/track-2` | #fafafa | #2f2c29 | 8 |  |
| `chart/track-3` | #fbfbfb | #2d2a27 | 48 |  |
| `chart/track-4` | #f5f5f5 | #34312e | 1839 |  |
| `chart/track-5` | #f4f4f5 | #35322f | 3 |  |
| `chart/track-6` | #fefefe | #2a2724 | 1 |  |
| `chart/track-7` | #f6f6f4 | #33302d | 26 |  |
| `chart/yellow` | #f3c83d | #f1cd58 | 282 | `var(--fu-series-4)` |
| `content/swatch-0044ff` | #0044ff | #0044ff | 3 |  |
| `content/swatch-18b170` | #18b170 | #18b170 | 3 |  |
| `content/swatch-202020` | #202020 | #45413d | 3 |  |
| `content/swatch-f3c83d` | #f3c83d | #f3c83d | 3 |  |
| `content/swatch-fd4b23` | #fd4b23 | #fd4b23 | 6 |  |
| `content/swatch-ff72ab` | #ff72ab | #ff72ab | 3 |  |

## Alpha variants (alpha baked into the variable)

| Token | Light | Dark | Uses |
|---|---|---|---|
| `bg/card-a8` | #ffffff@0.08 | #1d1a17@0.08 | 4 |
| `bg/card-a91` | #ffffff@0.91 | #1d1a17@0.91 | 82 |
| `bg/muted-a6` | #71717a@0.06 | #a19c97@0.06 | 2 |
| `border/brand-2-a11` | #ca3c1c@0.11 | #dc4523@0.11 | 2 |
| `border/brand-2-a12` | #ca3c1c@0.12 | #dc4523@0.12 | 8 |
| `border/brand-2-a13` | #ca3c1c@0.13 | #dc4523@0.13 | 13 |
| `border/brand-2-a14` | #ca3c1c@0.14 | #dc4523@0.14 | 10 |
| `border/brand-2-a15` | #ca3c1c@0.15 | #dc4523@0.15 | 8 |
| `border/brand-2-a16` | #ca3c1c@0.16 | #dc4523@0.16 | 30 |
| `border/brand-2-a17` | #ca3c1c@0.17 | #dc4523@0.17 | 25 |
| `border/brand-2-a18` | #ca3c1c@0.18 | #dc4523@0.18 | 14 |
| `border/brand-2-a19` | #ca3c1c@0.19 | #dc4523@0.19 | 4 |
| `border/brand-2-a20` | #ca3c1c@0.20 | #dc4523@0.20 | 12 |
| `border/brand-2-a21` | #ca3c1c@0.21 | #dc4523@0.21 | 15 |
| `border/brand-2-a22` | #ca3c1c@0.22 | #dc4523@0.22 | 10 |
| `border/brand-2-a23` | #ca3c1c@0.23 | #dc4523@0.23 | 6 |
| `border/brand-2-a25` | #ca3c1c@0.25 | #dc4523@0.25 | 2 |
| `border/brand-2-a26` | #ca3c1c@0.26 | #dc4523@0.26 | 15 |
| `border/brand-2-a27` | #ca3c1c@0.27 | #dc4523@0.27 | 4 |
| `border/brand-2-a30` | #ca3c1c@0.30 | #dc4523@0.30 | 7 |
| `border/brand-2-a32` | #ca3c1c@0.32 | #dc4523@0.32 | 26 |
| `border/brand-3-a22` | #f04721@0.22 | #ee5d3d@0.22 | 168 |
| `border/brand-4-a38` | #c53b1b@0.38 | #d84422@0.38 | 183 |
| `border/brand-8-a38` | #c67a69@0.38 | #cb8b7d@0.38 | 4 |
| `border/danger-a18` | #e5484d@0.18 | #e56165@0.18 | 1 |
| `border/danger-a30` | #e5484d@0.30 | #e56165@0.30 | 1 |
| `border/danger-a45` | #e5484d@0.45 | #e56165@0.45 | 3 |
| `border/default-4-a80` | #e9e9ec@0.80 | #4a4642@0.80 | 60 |
| `border/info-2-a38` | #3c77c6@0.38 | #5285c9@0.38 | 4 |
| `border/info-3-a22` | #4990f1@0.22 | #649ff0@0.22 | 18 |
| `border/ink-4-a22` | #9999a2@0.22 | #95908b@0.22 | 4 |
| `border/pink-a38` | #c75985@0.38 | #cb6e93@0.38 | 1 |
| `border/success-2-a38` | #138a57@0.38 | #199e65@0.38 | 359 |
| `border/success-3-a22` | #17a86a@0.22 | #1dbb78@0.22 | 2 |
| `border/warning-a55` | #c27c0e@0.55 | #d68a14@0.55 | 1 |
| `border/yellow-a38` | #be9c30@0.38 | #caa93d@0.38 | 3 |
| `brand/default-a12` | #fd4b23@0.12 | #d63f1c@0.12 | 105 |
| `brand/default-a14` | #fd4b23@0.14 | #d63f1c@0.14 | 28 |
| `brand/default-a16` | #fd4b23@0.16 | #d63f1c@0.16 | 1218 |
| `brand/default-a18` | #fd4b23@0.18 | #d63f1c@0.18 | 21 |
| `brand/default-a4` | #fd4b23@0.04 | #d63f1c@0.04 | 10 |
| `brand/default-a8` | #fd4b23@0.08 | #d63f1c@0.08 | 4 |
| `chart/brand-10-a38` | #c55137@0.38 | #ca634c@0.38 | 2 |
| `chart/brand-11-a38` | #c66852@0.38 | #ca7a67@0.38 | 2 |
| `chart/brand-12-a38` | #c67e6e@0.38 | #cc8f82@0.38 | 2 |
| `chart/brand-3-a14` | #fd4b23@0.14 | #f96240@0.14 | 17 |
| `chart/brand-3-a42` | #fd4b23@0.42 | #f96240@0.42 | 10 |
| `chart/brand-4-a38` | #c53b1b@0.38 | #d84422@0.38 | 273 |
| `chart/brand-5-a22` | #f04721@0.22 | #ee5d3d@0.22 | 216 |
| `chart/brand-9-a11` | #ca3c1c@0.11 | #dc4523@0.11 | 2 |
| `chart/brand-9-a12` | #ca3c1c@0.12 | #dc4523@0.12 | 8 |
| `chart/brand-9-a13` | #ca3c1c@0.13 | #dc4523@0.13 | 6 |
| `chart/brand-9-a14` | #ca3c1c@0.14 | #dc4523@0.14 | 2 |
| `chart/brand-9-a16` | #ca3c1c@0.16 | #dc4523@0.16 | 22 |
| `chart/brand-9-a17` | #ca3c1c@0.17 | #dc4523@0.17 | 14 |
| `chart/brand-9-a18` | #ca3c1c@0.18 | #dc4523@0.18 | 10 |
| `chart/brand-9-a20` | #ca3c1c@0.20 | #dc4523@0.20 | 4 |
| `chart/brand-9-a21` | #ca3c1c@0.21 | #dc4523@0.21 | 4 |
| `chart/brand-9-a22` | #ca3c1c@0.22 | #dc4523@0.22 | 10 |
| `chart/brand-9-a23` | #ca3c1c@0.23 | #dc4523@0.23 | 6 |
| `chart/brand-9-a25` | #ca3c1c@0.25 | #dc4523@0.25 | 2 |
| `chart/brand-9-a26` | #ca3c1c@0.26 | #dc4523@0.26 | 12 |
| `chart/brand-9-a27` | #ca3c1c@0.27 | #dc4523@0.27 | 4 |
| `chart/brand-9-a30` | #ca3c1c@0.30 | #dc4523@0.30 | 4 |
| `chart/brand-9-a32` | #ca3c1c@0.32 | #dc4523@0.32 | 2 |
| `chart/info-4-a14` | #0044ff@0.14 | #1e59fa@0.14 | 9 |
| `chart/info-5-a12` | #4d98fe@0.12 | #69a7fb@0.12 | 3 |
| `chart/info-5-a14` | #4d98fe@0.14 | #69a7fb@0.14 | 3 |
| `chart/info-6-a22` | #4990f1@0.22 | #649ff0@0.22 | 43 |
| `chart/info-7-a38` | #3c77c6@0.38 | #5285c9@0.38 | 50 |
| `chart/info-8-a38` | #0035c7@0.38 | #1955fa@0.38 | 2 |
| `chart/neutral-4-a6` | #71717a@0.06 | #a9a39d@0.06 | 2 |
| `chart/pink-2-a38` | #c75985@0.38 | #cb6e93@0.38 | 89 |
| `chart/pink-3-a22` | #f26ca2@0.22 | #ef6fa3@0.22 | 37 |
| `chart/pink-a14` | #ff72ab@0.14 | #fc75ac@0.14 | 9 |
| `chart/success-2-a38` | #138a57@0.38 | #199e65@0.38 | 6 |
| `chart/success-3-a38` | #57a181@0.38 | #67ab8d@0.38 | 4 |
| `chart/success-4-a22` | #17a86a@0.22 | #1dbb78@0.22 | 4 |
| `chart/success-a14` | #18b170@0.14 | #1ec47e@0.14 | 11 |
| `chart/track-a60` | #ffffff@0.60 | #262320@0.60 | 14 |
| `chart/track-a9` | #ffffff@0.09 | #262320@0.09 | 100 |
| `chart/yellow-2-a38` | #be9c30@0.38 | #caa93d@0.38 | 22 |
| `chart/yellow-a22` | #f3c83d@0.22 | #f1cd58@0.22 | 6 |
| `effect/highlight-a100` | #ffffff | #ffffff@0.03 | 57 |
| `effect/highlight-a18` | #ffffff@0.18 | #ffffff@0.09 | 1123 |
| `effect/highlight-a29` | #ffffff@0.29 | #ffffff@0.14 | 29 |
| `effect/highlight-a32` | #ffffff@0.32 | #ffffff@0.16 | 1125 |
| `effect/highlight-a35` | #ffffff@0.35 | #ffffff@0.18 | 696 |
| `effect/highlight-a55` | #ffffff@0.55 | #ffffff@0.28 | 696 |
| `icon/brand-a40` | #fd4b23@0.40 | #f96240@0.40 | 95 |
| `icon/brand-a42` | #fd4b23@0.42 | #f96240@0.42 | 6 |
| `icon/danger-a40` | #e5484d@0.40 | #e86e72@0.40 | 2 |
| `icon/default-2-a40` | #686765@0.40 | #b9b3ad@0.40 | 18 |
| `icon/default-3-a40` | #7d818c@0.40 | #a8a29c@0.40 | 147 |
| `icon/default-4-a40` | #6c6c6c@0.40 | #b6b0aa@0.40 | 74 |
| `icon/info-2-a40` | #0044ff@0.40 | #6990fc@0.40 | 24 |
| `icon/info-6-a40` | #0866ff@0.40 | #5393fb@0.40 | 2 |
| `icon/info-a40` | #4d98fe@0.40 | #69a7fb@0.40 | 35 |
| `icon/muted-6-a40` | #999999@0.40 | #98938e@0.40 | 19 |
| `icon/muted-7-a40` | #a3a3a3@0.40 | #918c87@0.40 | 3 |
| `icon/pink-a40` | #ff72ab@0.40 | #fc75ac@0.40 | 18 |
| `icon/strong-2-a40` | #141b34@0.40 | #eae3dc@0.40 | 79 |
| `icon/strong-3-a40` | #130f26@0.40 | #efe8e1@0.40 | 224 |
| `icon/strong-a40` | #000000@0.40 | #efe8e1@0.40 | 94 |
| `icon/success-a40` | #18b170@0.40 | #1ec47e@0.40 | 41 |
| `icon/warning-a40` | #c27c0e@0.40 | #d68a14@0.40 | 5 |
| `icon/yellow-a40` | #f3c83d@0.40 | #f1cd58@0.40 | 14 |
| `on-brand/default-a60` | #ffffff@0.60 | #ffffff@0.16 | 4 |
| `on-brand/default-a72` | #ffffff@0.72 | #ffffff@0.92 | 6 |
| `on-brand/default-a9` | #ffffff@0.09 | #ffffff@0.09 | 15 |
| `on-brand/primary-a40` | #ffffff@0.40 | #181614@0.40 | 1 |
| `overlay/scrim-a10` | #0d0d12@0.10 | #080604@0.10 | 3 |
| `overlay/scrim-a32` | #0d0d12@0.32 | #080604@0.32 | 2 |
| `status/danger-a12` | #e5484d@0.12 | #e56165@0.12 | 2 |
| `status/danger-soft-a60` | #fff1f1@0.60 | #411c19@0.60 | 1 |
| `status/info-3-a12` | #0044ff@0.12 | #1e59fa@0.12 | 32 |
| `status/info-3-a14` | #0044ff@0.14 | #1e59fa@0.14 | 14 |
| `status/info-4-a12` | #2e90fa@0.12 | #4a9df7@0.12 | 1 |
| `status/info-a12` | #4d98fe@0.12 | #69a7fb@0.12 | 27 |
| `status/info-a14` | #4d98fe@0.14 | #69a7fb@0.14 | 19 |
| `status/info-a16` | #4d98fe@0.16 | #69a7fb@0.16 | 102 |
| `status/info-a8` | #4d98fe@0.08 | #69a7fb@0.08 | 2 |
| `status/success-a10` | #18b170@0.10 | #1ec47e@0.10 | 3 |
| `status/success-a12` | #18b170@0.12 | #1ec47e@0.12 | 38 |
| `status/success-a14` | #18b170@0.14 | #1ec47e@0.14 | 22 |
| `status/success-a16` | #18b170@0.16 | #1ec47e@0.16 | 34 |
| `status/success-a18` | #18b170@0.18 | #1ec47e@0.18 | 1 |
| `status/success-a50` | #18b170@0.50 | #1ec47e@0.50 | 2 |
| `status/warning-2-a95` | #f79e1b@0.95 | #f4a838@0.95 | 1 |
| `status/warning-a12` | #c27c0e@0.12 | #d68a14@0.12 | 2 |
| `status/warning-a14` | #c27c0e@0.14 | #d68a14@0.14 | 2 |
| `surface/ink-3-a16` | #a1a1aa@0.16 | #847f7a@0.16 | 60 |
| `surface/ink-5-a14` | #222222@0.14 | #e6dfd8@0.14 | 2 |
| `surface/ink-6-a12` | #7d818c@0.12 | #9c9792@0.12 | 18 |
| `surface/ink-6-a35` | #7d818c@0.35 | #9c9792@0.35 | 2 |
| `surface/ink-6-a60` | #7d818c@0.60 | #9c9792@0.60 | 2 |
| `surface/ink-a14` | #c6c6c6@0.14 | #686460@0.14 | 2 |
| `surface/pink-a12` | #ff72ab@0.12 | #fc75ac@0.12 | 16 |
| `surface/pink-a14` | #ff72ab@0.14 | #fc75ac@0.14 | 20 |
| `surface/pink-a16` | #ff72ab@0.16 | #fc75ac@0.16 | 31 |
| `surface/pink-a40` | #ff72ab@0.40 | #fc75ac@0.40 | 1 |
| `surface/pink-a80` | #ff72ab@0.80 | #fc75ac@0.80 | 1 |
| `surface/subtle-a5` | #f7f7f7@0.05 | #322f2c@0.05 | 19 |
| `surface/violet-2-a12` | #7a5af8@0.12 | #7c5df5@0.12 | 1 |
| `surface/violet-a12` | #7c5cff@0.12 | #7e5ffc@0.12 | 3 |
| `surface/violet-a14` | #7c5cff@0.14 | #7e5ffc@0.14 | 9 |
| `surface/white-a55` | #ffffff@0.55 | #262320@0.55 | 2 |
| `surface/white-a90` | #ffffff@0.90 | #262320@0.90 | 2 |
| `surface/yellow-a12` | #f3c83d@0.12 | #f1cd58@0.12 | 13 |
| `surface/yellow-a14` | #f3c83d@0.14 | #f1cd58@0.14 | 5 |
| `surface/yellow-a16` | #f3c83d@0.16 | #f1cd58@0.16 | 1 |
| `surface/yellow-a20` | #f3c83d@0.20 | #f1cd58@0.20 | 3 |

## Gradient-stop tokens

| Token | Light | Dark | Uses |
|---|---|---|---|
| `gradient/brand` | #fd4b23 | #d63f1c | 1529 |
| `gradient/brand-10` | #fec2b4 | #502418 | 384 |
| `gradient/brand-11` | #fd4b23@0.12 | #d63f1c@0.12 | 9 |
| `gradient/brand-12` | #fd7353 | #aa361b | 16 |
| `gradient/brand-13` | #fea591 | #702b19 | 16 |
| `gradient/brand-14` | #fd613d | #be3a1b | 1034 |
| `gradient/brand-15` | #fd4b23@0.16 | #d63f1c@0.16 | 30 |
| `gradient/brand-16` | #fd4b23@0.13 | #d63f1c@0.13 | 10 |
| `gradient/brand-17` | #fd4b23@0.75 | #d63f1c@0.75 | 28 |
| `gradient/brand-18` | #fd4b23@0.92 | #d63f1c@0.92 | 28 |
| `gradient/brand-19` | #fd4b23@0.41 | #d63f1c@0.41 | 8 |
| `gradient/brand-2` | #ff8e74 | #8a301a | 22 |
| `gradient/brand-20` | #fd4b23@0.50 | #d63f1c@0.50 | 8 |
| `gradient/brand-21` | #fd4b23@0.29 | #d63f1c@0.29 | 19 |
| `gradient/brand-22` | #fd4b23@0.36 | #d63f1c@0.36 | 8 |
| `gradient/brand-23` | #fd4b23@0.25 | #d63f1c@0.25 | 8 |
| `gradient/brand-24` | #fd4b23@0.30 | #d63f1c@0.30 | 4 |
| `gradient/brand-25` | #fd4b23@0.22 | #d63f1c@0.22 | 8 |
| `gradient/brand-26` | #fd4b23@0.26 | #d63f1c@0.26 | 16 |
| `gradient/brand-27` | #fd4b23@0.19 | #d63f1c@0.19 | 16 |
| `gradient/brand-28` | #fd4b23@0.23 | #d63f1c@0.23 | 8 |
| `gradient/brand-29` | #fd4b23@0.38 | #d63f1c@0.38 | 20 |
| `gradient/brand-3` | #fd4b23@0.06 | #d63f1c@0.06 | 21 |
| `gradient/brand-30` | #fd4b23@0.46 | #d63f1c@0.46 | 20 |
| `gradient/brand-31` | #fd4b23@0.27 | #d63f1c@0.27 | 24 |
| `gradient/brand-32` | #fd4b23@0.33 | #d63f1c@0.33 | 36 |
| `gradient/brand-33` | #fd4b23@0.28 | #d63f1c@0.28 | 24 |
| `gradient/brand-34` | #fd4b23@0.20 | #d63f1c@0.20 | 15 |
| `gradient/brand-35` | #fd4b23@0.24 | #d63f1c@0.24 | 8 |
| `gradient/brand-36` | #fd4b23@0.43 | #d63f1c@0.43 | 8 |
| `gradient/brand-37` | #fd4b23@0.52 | #d63f1c@0.52 | 7 |
| `gradient/brand-38` | #fd4b23@0.31 | #d63f1c@0.31 | 28 |
| `gradient/brand-39` | #fd4b23@0.40 | #d63f1c@0.40 | 20 |
| `gradient/brand-4` | #fd4b23@0.00 | #d63f1c@0.00 | 52 |
| `gradient/brand-40` | #fd4b23@0.49 | #d63f1c@0.49 | 8 |
| `gradient/brand-41` | #fd4b23@0.35 | #d63f1c@0.35 | 19 |
| `gradient/brand-42` | #fd4b23@0.05 | #d63f1c@0.05 | 3 |
| `gradient/brand-43` | #fd4b23@0.42 | #d63f1c@0.42 | 7 |
| `gradient/brand-44` | #fd4b23@0.57 | #d63f1c@0.57 | 27 |
| `gradient/brand-45` | #fd4b23@0.69 | #d63f1c@0.69 | 23 |
| `gradient/brand-46` | #fd4b23@0.71 | #d63f1c@0.71 | 7 |
| `gradient/brand-47` | #fd4b23@0.86 | #d63f1c@0.86 | 3 |
| `gradient/brand-48` | #fd4b23@0.15 | #d63f1c@0.15 | 16 |
| `gradient/brand-49` | #fd4b23@0.58 | #d63f1c@0.58 | 8 |
| `gradient/brand-5` | #ff7353 | #a8361b | 5 |
| `gradient/brand-50` | #fd4b23@0.70 | #d63f1c@0.70 | 4 |
| `gradient/brand-51` | #fd4b23@0.51 | #d63f1c@0.51 | 4 |
| `gradient/brand-52` | #fd4b23@0.34 | #d63f1c@0.34 | 16 |
| `gradient/brand-53` | #fd4b23@0.39 | #d63f1c@0.39 | 8 |
| `gradient/brand-54` | #fd4b23@0.48 | #d63f1c@0.48 | 4 |
| `gradient/brand-55` | #fd4b23@0.32 | #d63f1c@0.32 | 12 |
| `gradient/brand-56` | #fd4b23@0.54 | #d63f1c@0.54 | 8 |
| `gradient/brand-57` | #fd4b23@0.66 | #d63f1c@0.66 | 4 |
| `gradient/brand-58` | #fd4b23@0.84 | #d63f1c@0.84 | 8 |
| `gradient/brand-59` | #fd4b23@0.56 | #d63f1c@0.56 | 12 |
| `gradient/brand-6` | #ffaa97 | #6a2919 | 5 |
| `gradient/brand-60` | #fd4b23@0.68 | #d63f1c@0.68 | 4 |
| `gradient/brand-61` | #fd4b23@0.47 | #d63f1c@0.47 | 4 |
| `gradient/brand-62` | #fd4b23@0.18 | #d63f1c@0.18 | 12 |
| `gradient/brand-63` | #fd4b23@0.59 | #d63f1c@0.59 | 4 |
| `gradient/brand-64` | #fd4b23@0.72 | #d63f1c@0.72 | 4 |
| `gradient/brand-65` | #fd4b23@0.17 | #d63f1c@0.17 | 4 |
| `gradient/brand-66` | #fd4b23@0.45 | #d63f1c@0.45 | 8 |
| `gradient/brand-67` | #fd4b23@0.55 | #d63f1c@0.55 | 8 |
| `gradient/brand-68` | #fd4b23@0.37 | #d63f1c@0.37 | 4 |
| `gradient/brand-69` | #fd4b23@0.61 | #d63f1c@0.61 | 4 |
| `gradient/brand-7` | #fc4b23 | #d63f1c | 192 |
| `gradient/brand-70` | #fd4b23@0.74 | #d63f1c@0.74 | 4 |
| `gradient/brand-71` | #fd4b23@0.44 | #d63f1c@0.44 | 4 |
| `gradient/brand-72` | #fd7a5c | #a2351b | 2 |
| `gradient/brand-73` | #fd6846 | #b6391b | 2 |
| `gradient/brand-74` | #fe947b | #842f1a | 2 |
| `gradient/brand-75` | #fe8569 | #95321a | 2 |
| `gradient/brand-76` | #feac9b | #672919 | 2 |
| `gradient/brand-77` | #fea18d | #742b19 | 2 |
| `gradient/brand-78` | #fe8a70 | #8f311a | 2 |
| `gradient/brand-79` | #fd4b23@0.10 | #d63f1c@0.10 | 1 |
| `gradient/brand-8` | #ffae9c | #652819 | 192 |
| `gradient/brand-80` | #fd4b23@0.03 | #d63f1c@0.03 | 1 |
| `gradient/brand-81` | #fd4b23@0.14 | #d63f1c@0.14 | 2 |
| `gradient/brand-82` | #ff8e74@0.06 | #8a301a@0.06 | 2 |
| `gradient/brand-83` | #fea996 | #6c2a19 | 4 |
| `gradient/brand-84` | #fe9c86 | #7a2d1a | 4 |
| `gradient/brand-85` | #e8401b | #d63f1c | 2 |
| `gradient/brand-9` | #fd6240 | #bc3a1b | 452 |
| `gradient/brand-soft` | #fed0c6 | #5d281b | 384 |
| `gradient/danger` | #e5484d@0.16 | #e56165@0.16 | 3 |
| `gradient/danger-2` | #e5484d@0.00 | #e56165@0.00 | 3 |
| `gradient/info` | #4d98fe | #69a7fb | 146 |
| `gradient/info-10` | #62a4fe | #65a4fb | 66 |
| `gradient/info-11` | #0044ff@0.16 | #1e59fa@0.16 | 2 |
| `gradient/info-12` | #0044ff@0.00 | #1e59fa@0.00 | 2 |
| `gradient/info-13` | #5985ff | #5c87fc | 2 |
| `gradient/info-2` | #7eb5ff | #7db3fc | 5 |
| `gradient/info-3` | #a3bbff | #172a62 | 188 |
| `gradient/info-4` | #0044ff | #1e59fa | 190 |
| `gradient/info-5` | #74affe | #77affb | 16 |
| `gradient/info-6` | #a6ccff | #18365f | 16 |
| `gradient/info-7` | #64a5fe | #67a5fb | 54 |
| `gradient/info-8` | #4d98fe@0.16 | #69a7fb@0.16 | 3 |
| `gradient/info-9` | #4d98fe@0.00 | #69a7fb@0.00 | 3 |
| `gradient/info-soft` | #d1e4ff | #1f3759 | 61 |
| `gradient/info-soft-2` | #c2dcff | #1f3859 | 61 |
| `gradient/neutral` | #838383 | #f6efe8 | 68 |
| `gradient/neutral-2` | #2d2d2d | #cec8c2 | 68 |
| `gradient/neutral-3` | #acacb4 | #7b7671 | 54 |
| `gradient/neutral-4` | #a1a1aa | #847f7a | 54 |
| `gradient/neutral-5` | #a1a1aa@0.16 | #847f7a@0.16 | 3 |
| `gradient/neutral-6` | #a1a1aa@0.00 | #847f7a@0.00 | 3 |
| `gradient/neutral-7` | #dfdfe2 | #4d4945 | 4 |
| `gradient/pink` | #ff6fa9 | #fc72aa | 5 |
| `gradient/pink-2` | #ff8cba | #fc7db0 | 5 |
| `gradient/pink-3` | #ffacce | #a8466f | 5 |
| `gradient/pink-4` | #ff72ab | #fc75ac | 112 |
| `gradient/pink-5` | #ff91bd | #fc7db0 | 16 |
| `gradient/pink-6` | #ff84b6 | #fc7db1 | 90 |
| `gradient/pink-7` | #ff72ab@0.16 | #fc75ac@0.16 | 3 |
| `gradient/pink-8` | #ff72ab@0.00 | #fc75ac@0.00 | 3 |
| `gradient/pink-9` | #ff83b5 | #fc7db0 | 6 |
| `gradient/pink-soft` | #ffb9d5 | #5d1d34 | 16 |
| `gradient/pink-soft-2` | #ffdae9 | #5d1d34 | 37 |
| `gradient/pink-soft-3` | #ffcfe2 | #5d1d34 | 37 |
| `gradient/success` | #18b170@0.16 | #1ec47e@0.16 | 24 |
| `gradient/success-10` | #69cca2 | #7ed1ae | 2 |
| `gradient/success-2` | #18b170@0.00 | #1ec47e@0.00 | 24 |
| `gradient/success-3` | #34ba81 | #41c68e | 3 |
| `gradient/success-4` | #18b170 | #1ec47e | 368 |
| `gradient/success-5` | #36bb83 | #45c68f | 363 |
| `gradient/success-6` | #83d5b2 | #85d3b2 | 4 |
| `gradient/success-7` | #70cfa6 | #85d4b2 | 4 |
| `gradient/success-8` | #c3ebda | #294737 | 6 |
| `gradient/success-9` | #b0e4ce | #2e5a45 | 6 |
| `gradient/warning` | #f0cc99 | #725020 | 2 |
| `gradient/warning-soft` | #ffedd1 | #5d431b | 2 |
| `gradient/white` | #ffffff@0.00 | #f7f0e9@0.00 | 22 |
| `gradient/white-2` | #ffffff@0.12 | #f7f0e9@0.06 | 22 |
| `gradient/white-3` | #e7e7e9 | #43403d | 4 |
| `gradient/yellow` | #f5cf56 | #f4d471 | 25 |
| `gradient/yellow-2` | #f3c83d | #f1cd58 | 25 |