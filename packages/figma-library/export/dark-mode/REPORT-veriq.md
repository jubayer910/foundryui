# Veriq — Dark mode report (Figma phase)

File: `PB3XpCt9pnD9EiJfqXAiN3` (Veriq). Work done 2026-12-01. No git commits, no deploys, no site code.

**Preview page:** `Foundry Library · Dark` — node `167:27912` → https://www.figma.com/design/PB3XpCt9pnD9EiJfqXAiN3/?node-id=167-27912
Hero (light vs dark, 4 components): `169:65463` → https://www.figma.com/design/PB3XpCt9pnD9EiJfqXAiN3/?node-id=169-65463

## Revisions 1 and 2 (2026-12-02): neutral dark, final ladder — CURRENT

The owner asked that Dark backgrounds not use brand-tinted neutrals. Revision 1 (flat #1a1a1a/#232323) was applied and QA'd, then replaced by **Revision 2, the final ladder**. Only Dark values changed: 159 variables (incl. alpha variants) were rewritten. No bindings, names, ids or geometry changed. **The "Dark world" table above and the Dark column of the palette below are superseded by this section.**

Every background, surface, border and neutral text/icon in Dark is now pure grey (R=G=B). Orange stays only on accents (buttons, links, active tabs, checkboxes, toggles, charts). Status soft tints were re-mixed on the neutral card colour.

| Role | Token(s) | Dark |
|---|---|---|
| App shell (outer template background) | `bg/page`, `bg/section`, `bg/showcase` | #0b0b0b |
| Content panel (shell canvas) | `bg/canvas` | #101010 |
| Card / panel (every card-like surface) | `bg/card` | #161616 |
| Card hover state | `bg/card-muted`, `surface/muted-4` | #1f1f1f |
| Selected / raised control, active segment, button | `surface/raised`, `surface/muted-2`, `overlay/muted` | #232323 |
| Neutral chip fill, tracks | `surface/muted`, `surface/track*` | #262626 |
| Sunken: code blocks, inset fields, segmented-control track | `bg/code`, `surface/code`, `surface/inset*`, `surface/muted-3` | #0d0d0d |
| Overlay: popover, menu, modal, drawer | `overlay/surface` | #1c1c1c |
| Overlay footer band | `overlay/footer` | #161616 |
| Divider | `border/subtle`, `border/subtle-4` | #222222 |
| Card / default border | `border/default*` | #262626 |
| Strong border, button outline | `border/default-2/3/5/6`, `border/strong-2`, `border/subtle-3` | #333333 / #2e2e2e |
| Control border (checkbox, radio, input) | `border/strong*` | #666666 |
| Text: primary / secondary / muted / faint | `text/primary*` / `text/secondary*` / `text/muted*` / `text/faint*`, `text/subtle*`, `text/ghost` | #ededed / #b4b4b4 / #999999 / #8f8f8f |
| Icons: strong / default / muted / faint | `icon/primary*` / `icon/secondary*` / `icon/muted*` / `icon/faint*`, `icon/subtle*` | #ededed / #b4b4b4 / #8f8f8f / #858585 |
| Chart grid, ticks, empty bars | `chart/grid*`, `chart/series-grey*` | #1f1f1f – #333333 |
| Chart grey series | `chart/series-grey-6…9` | #666666 – #8f8f8f |
| Brand-tile backgrounds (GitHub, Google…) | `brand/tile` | #1f1f1f |
| Toggle knob | `surface/knob` | #ededed |
| Ink labels on accent / status fills | `on-brand/*` | #171717 / #141414 / #0a0a0a |

Ladder deviations, for owner decision. They were needed to pass QA, and each uses neutrals only:
- **Muted text** is #999999 instead of #8f8f8f.
- **Faint text** is #8f8f8f instead of #858585. #858585 measured only 4.26:1 on selected and raised surfaces (#232323).
- **Dividers** are #222222 instead of #1f1f1f, so table rows stay visible on cards.

### QA after the final ladder
- **Numbers**, on all 263 preview components: 5,630 texts and 4,645 icons checked, 0 unbound.
  - Round A (ladder as given): 80 text fails, all faint text on hover/selected surfaces. Fixed with the neutral text lifts above.
  - Round B (final): 7 text and 18 icon flags. They are the same intentional ones as before:
    - credit-card face art: white text on the orange card;
    - the AWS logo on its brand tile;
    - unfilled ring and meter tracks;
    - chart gap separators.
  - Heat-map ink on the green cells was raised to #0a0a0a (5.1:1).
- **Borders:** the ladder's hairlines are intentionally low-contrast: card/default border #262626 is 1.13:1 on the card. 291 + 314 border measurements sit under my 1.2 flag; nearly all of these are the ladder dividers, avatar rings and chart gaps. Controls use #666666, which is ≥ 3:1.
- **Visual pass** of every section after the change: 47 contact sheets plus 13 template close-ups. I viewed templates, modals, cards, popovers and the hero in close-up. Findings:
  - shell #0b0b0b is darker than the #101010 content panel; cards are #161616;
  - segmented controls read as a #0d0d0d track with a #232323 active segment;
  - no navy or other tint remains in any surface.
- **Light re-confirmed:** the 5-component pixel diff is still 0. Only Dark mode values were written.
- **Open:** integration tiles and some panels are cards without their own stroke in Light, so they have no stroke in Dark either. Adding a Dark-only card border would need a new stroke on those components (transparent in Light). I did not do this, to keep the components' geometry and Light rendering untouched. Say if you want it.

## Dark world (original pass — superseded by Revision 2)
Veriq's real accent in the library is **orange** (`#fc7306` / `#fd7116`, Button/Primary), not the indigo in the catalog table. Dark keeps the orange and puts it on an **indigo-night** neutral ramp (cool, trustworthy):

| Layer | Light | Dark |
|---|---|---|
| Page / app canvas (`bg/page`) | #f2f2f2 | #0c0d18 |
| Shell canvas (`bg/canvas`) | #fafafa | #11131f |
| Cards (`bg/card`) | #ffffff | #161828 |
| Popovers, menus, modals, drawers (`overlay/surface`) | #ffffff | #1c1f33 |
| Raised controls, buttons, chips (`surface/raised`) | #ffffff | #242740 |
| Primary text | #222222 | #eaebee (14.7:1 on card) |
| Accent fill (`brand/accent`) | #fc7306 | #ff7b1c |
| Label on accent (`on-brand/accent`) | #ffffff | #1c0e04 (7.3:1) |

Decision to flag: in dark, labels/icons on orange, red, blue, indigo and green fills use a near-black ink instead of white. White on the Veriq orange is 2.8:1 (already below AA in light); ink reaches 5.4–9:1 and keeps the orange vivid. Danger buttons (red) therefore read dark-on-red in dark mode. If the owner prefers white labels, the alternative is a burnt orange #c9500b (4.5:1) — say so and it is one variable change per family.

## Collection stats
- Local collection **`Color`** (`VariableCollectionId:164:19144`), modes **Light** / **Dark**. **461 variables**: 337 base (one per light hex + role), 1 split (`brand/tile`), 18 gradient-stop vars, 4 heat-cell stop vars, 9 effect-colour vars, 124 alpha vars (`<token>-aNN`). Scopes set per role; WEB code syntax on the 21 tokens that match a `--fu-*` name.
- **Bound on Foundry Library: 17,872 / 17,872 solid paints (0 unbound)** — fills, strokes, text (incl. 108 mixed-fill text nodes via range fills), icon vectors, instance overrides. Plus 403 paints on Foundry Icons mains, 105 on the `All screens` mains used inside the library (`Shell/Frame` 11:863, `Shell/Rail tile` 11:800), 446 pastel/neutral gradient stops, ~2,000 white highlight effects.
- Left unbound on purpose: brand-hue gradients (chart bars, pills, swatches, white logo sheens, the credit-card face) — they pass on dark as-is; 4 grey swatch gradients `#adadb5>#a1a1aa` (mid grey, readable on both); dark drop shadows (invisible-to-subtle on dark, as the brief asks).
- Remote-library paints: none in this file. Fonts: no missing fonts.

## Light is unchanged (verified)
- Every visible bound paint resolved to its **Light** value and compared with the pre-binding inventory: 17,617 visible solids, per-hex totals **0 differences**; 1,880 translucent paints by hex@opacity **0 differences** (baseline from the inventory run before binding).
- 5 components pixel-diffed before vs after (cloud renders): `65:23124`, `65:23213`, `65:19204`, `66:19630`, `65:20113` → **max pixel difference 0** (checked after binding and again at the end).
- Effect spread: `setBoundVariableForEffect` resets `spread`. Original spreads were recovered from the untouched `Cortex · Veriq version` page; only one signature had a non-zero spread (inner shadow 20% r0, spread 0.4375) → restored on `65:19320` (Overview template logomark) and `Shell/Rail tile`. All other bound effects had spread 0 originally.

## Fixes found on the way (all applied)
1. **Opacity in instances** — the "bind then re-apply paint opacity" pass only holds on the main; fresh instances rendered tints solid (e.g. 5% orange radio card turned solid orange). Fixed by moving alpha into variables (124 `-aNN` vars, paint opacity 1). Light identical, instances correct.
2. Toggle knobs were classed as raised surfaces (dark knob) → 73 knobs rebound to `surface/knob`.
3. White integration-logo tiles (GitHub, GitLab, Google, VISA/Mastercard chips, lock tile) stayed white → new `brand/tile` (dark #242740); logos lifted where needed (GitHub black → light, Slack aubergine → #e2b6e3, Teams indigo → #7b83e6, VISA navy → #b4b9ff, lock icon).
4. Active rail tile in templates was white (`Shell/Rail tile` logomark) → `surface/raised`.
5. GitHub glyphs inside orange buttons → `on-brand/accent` ink.
6. Avatar initials, method chips, status text lifted to ≥ 4.5:1 on their deep-tint backgrounds; diff-line backgrounds deepened; attack-graph edges and chart outline strokes given more alpha in dark; heat-map cells re-balanced (light text on deep cells, ink on strong cells).

## QA rounds (numbers per component, all 263 preview instances)
Round 1 ran per section while fixes were landing (Editors counted twice), so its totals are approximate. Script: every visible TEXT and icon vector, dark colour resolved from the variable, backdrop composited from ancestors + lower siblings in the Dark frame; text ≥ 4.5 (≥ 3 large), icons ≥ 3, borders listed below 1.2.

| Round | Text checked / fails | Icons checked / fails | Unbound | Notes |
|---|---|---|---|---|
| 1 | ~5,700 / 128 | ~4,700 / 46 | 0 | avatar initials, method chips, white-on-fill labels, brand tiles, knobs, tree lines → fixed |
| 2 | 5,630 / 24 | 4,645 / 21 | 0 | `—` empty-value text, tree connectors, heat-cell text → fixed |
| 3 | 5,630 / **7** | 4,645 / **18** | **0** | all remaining are intentional (below) |

Round 3 remaining flags (owner can decide; none are UI text on app surfaces):
- **Credit card widget** card face: 7 white texts on the orange card artwork, 2.45–2.79:1 — same ratio as Light; it is the card illustration (and sits under the lock blur in that state).
- **AWS** logo: white glyph on #ff9900 brand tile, 2.14:1 — brand asset, same as Light.
- **Ring/meter tracks** (`Health ring` in 4 app cards + Applications page, `Ticked meter` / Vulnerabilities SLA track): the unfilled track is 1.9–2.3:1 on the page; the filled part passes. Tracks were 1.1–1.5:1 in Light.
- **chart/gap** (white separators between stacked bar segments / ring end caps) intentionally equal the card colour (1.0–1.18).
- **Avatar rings** (`border/subtle-2`, 157): ring = card colour by design (separates stacked avatars).
- One chip outline on the credit-card chip artwork (brand).
- 10 pure-white texts: all on the credit-card face (brand art). No `#000` text and no `#fff` body text anywhere else.

Borders: subtle dividers sit at 1.5–1.8:1 on cards, inputs/checkbox outlines (`border/strong`) 3.0:1. Elevation order checked: page #0c0d18 < canvas #11131f < card #161828 < overlay #1c1f33 < raised control #242740.

## Eyes (every component)
- Round 1: section sheets of Charts, Tables, Cards, Modals, Drawers, Auth, Templates (found items 1–6 above).
- Round 2 (after fixes): **all 263 components** in 47 contact sheets of ≤ 6 + 13 full-size template close-ups + close-ups of the PR diff, heat map, attack graph, credit card, toggles. State variants checked: hover/selected rows (`Repositories table, Repository`, `Secrets table, Secret`, `Card PR open 1`), selected radio cards, checked/unchecked/indeterminate checkboxes, toggles on/off, disabled rule row, focused inputs (orange ring), tabs active/inactive, danger buttons, error/failed states.
- Round 3: hero light/dark pair, template close-ups (rail fix) and the 5 light diffs.
- Preview page integrity: 263 / 263 components present (count = library), 14 section frames + hero, 0 overlapping frames or cells, 0 empty cells, every section frame has explicit mode Dark, fill `bg/page`.

## Open items
1. **Owner decision:** ink labels on accent/danger fills in dark (see "Dark world"). 
2. Report preview sheet (`Editors/Preview area`) renders as a dark document in dark mode; if the owner wants "paper stays white", bind the sheet to a fixed-light token.
3. `bg/code` (#0a0b14) is close to the page colour (#0c0d18); code blocks are clearly separated inside cards/drawers, but a code block placed straight on the page has little edge.
4. Workspace avatar in `WORKSPACES menu` follows the inverse rule (light chip, dark letter) like chart annotations.
5. 50 opaque base variables have 0 direct uses on the library (their uses moved to `-aNN` alpha variants); kept as the base tokens, described as such.
6. Effect colour variables are white-only; coloured inner glows (#ff8d1d button highlight, pastel inner shadows) were left as designed.

## Palette (token → Light → Dark, original pass)

Note: neutral Dark values in this table are from the original pass. The Revision 2 table above is the source of truth for all neutral tokens. Accent, status, chart and brand colours are unchanged, except that soft tints were re-mixed on #161616.
Alpha variants `<token>-aNN` use the same Light/Dark colours with alpha NN% (some chart alphas raised in Dark: 22→33, 38→57, `chart/negative-a12` 12→32).

| Token | Light | Dark | Uses | Code syntax |
|---|---|---|---|---|
| `text/muted` | #737373 | #a9acbe | 1111 | var(--fu-muted) |
| `icon/secondary` | #545359 | #b2b5c5 | 1102 |  |
| `text/primary` | #222222 | #eaebee | 1065 | var(--fu-ink) |
| `icon/muted` | #6c6c6c | #9ca0b6 | 998 |  |
| `surface/raised` | #ffffff | #242740 | 856 |  |
| `icon/muted-2` | #737373 | #979bb2 | 851 |  |
| `text/faint` | #a6a6a6 | #898ea9 | 673 |  |
| `border/subtle` | #ebebeb | #383b4d | 600 | var(--fu-line) |
| `text/subtle` | #989898 | #9195ae | 475 | var(--fu-faint) |
| `icon/primary` | #000000 | #e5e6ea | 444 |  |
| `status/positive` | #00be4e | #09cf5a | 337 | var(--fu-positive) |
| `text/muted-2` | #747474 | #a8abbd | 319 |  |
| `border/default` | #e8e8e8 | #3c4054 | 311 | var(--fu-line-strong) |
| `icon/faint` | #a6a6a6 | #747a9c | 287 |  |
| `on-brand/accent` | #ffffff | #1c0e04 | 260 | var(--fu-accent-ink) |
| `text/muted-3` | #6c6c6c | #aeb0c1 | 251 |  |
| `status/negative` | #fb3034 | #f45053 | 223 | var(--fu-negative) |
| `text/secondary` | #545359 | #c1c3cf | 219 | var(--fu-body) |
| `text/primary-2` | #1c1b20 | #ecedf0 | 203 |  |
| `text/positive` | #00be4e | #0ab751 | 194 | var(--fu-positive-text) |
| `border/subtle-2` | #ffffff | #161828 | 189 |  |
| `icon/negative` | #fb3034 | #f4373a | 187 |  |
| `brand/accent` | #fc7306 | #ff7b1c | 184 | var(--fu-accent) |
| `icon/subtle` | #989898 | #7d82a1 | 180 |  |
| `text/negative` | #fb3034 | #f37d7f | 173 | var(--fu-negative-text) |
| `border/default-2` | #e5e5e5 | #42455a | 166 |  |
| `text/primary-3` | #000000 | #ecedf0 | 161 |  |
| `chart/accent` | #c06c24 | #d07b32 | 144 |  |
| `icon/accent` | #fd7116 | #ff8a45 | 138 |  |
| `surface/track` | #ebebeb | #292c42 | 122 |  |
| `status/accent` | #f68b2e | #f0994e | 118 |  |
| `icon/positive` | #00be4e | #09b450 | 109 |  |
| `chart/info` | #1b8ce8 | #3e99e4 | 108 |  |
| `chart/series-grey` | #dfe0e5 | #353950 | 104 |  |
| `chart/grid` | #f6f6f4 | #23263c | 104 |  |
| `text/secondary-2` | #52525b | #c2c3d0 | 99 |  |
| `chart/gap` | #ffffff | #161828 | 96 |  |
| `status/info` | #1b8ce8 | #3a97e3 | 95 |  |
| `icon/faint-2` | #b3b3b3 | #6d7397 | 94 |  |
| `surface/muted` | #f3f3f3 | #1f2236 | 93 | var(--fu-hover) |
| `icon/subtle-2` | #979797 | #7e82a2 | 92 |  |
| `chart/indigo` | #6345bf | #7860c3 | 92 |  |
| `chart/accent-2` | #fd7116 | #f5853c | 90 |  |
| `brand/logo` | #ffffff | #ffffff | 86 |  |
| `chart/accent-3` | #f68b2e | #f09c52 | 79 |  |
| `status/indigo` | #7f58f5 | #9475f1 | 78 |  |
| `chart/negative` | #fb3034 | #f55558 | 74 |  |
| `text/secondary-3` | #3f3f46 | #d2d3db | 69 |  |
| `brand/logo-2` | #000000 | #e5e6ea | 69 |  |
| `brand/accent-ring` | #ca7126 | #e0640f | 67 |  |
| `text/accent` | #f68b2e | #f48b30 | 65 | var(--fu-accent-text) |
| `chart/info-2` | #156db5 | #207dc9 | 64 |  |
| `chart/grid-2` | #ececee | #292d45 | 63 |  |
| `chart/positive` | #00be4e | #09d45c | 62 |  |
| `surface/neutral-tint` | #737373 | #9a9db4 | 60 |  |
| `chart/accent-4` | #ea842c | #e6954e | 60 |  |
| `text/accent-2` | #fd7116 | #ff8a45 | 57 |  |
| `brand/logo-3` | #222222 | #e2e3e8 | 57 |  |
| `overlay/surface` | #ffffff | #1c1f33 | 57 | var(--fu-raised) |
| `on-brand/code` | #e4e4e7 | #e4e4e7 | 56 |  |
| `text/positive-2` | #187c47 | #26c772 | 55 |  |
| `overlay/footer` | #fafafa | #191b2e | 55 |  |
| `border/strong` | #d4d4d8 | #5e6381 | 53 |  |
| `border/subtle-3` | #ededed | #353849 | 52 |  |
| `chart/info-soft` | #52a9e2 | #71b5e2 | 52 |  |
| `chart/positive-2` | #1d9555 | #28a964 | 52 |  |
| `text/info` | #1b8ce8 | #4fa6ec | 51 |  |
| `chart/annotation` | #1f1f22 | #e3e5f0 | 50 |  |
| `text/subtle-2` | #979797 | #9296af | 48 |  |
| `status/info-2` | #56b2ee | #72bbeb | 48 |  |
| `status/indigo-soft` | #ede8fe | #231c50 | 48 |  |
| `text/violet` | #53399f | #b5a7dc | 48 |  |
| `status/warning` | #e3a044 | #e1aa60 | 48 | var(--fu-warning) |
| `icon/primary-2` | #222222 | #e2e3e8 | 48 |  |
| `chart/negative-2` | #c42529 | #d1363a | 47 |  |
| `text/secondary-4` | #4f4f51 | #c4c6d2 | 47 |  |
| `brand/accent-2` | #fd7116 | #ff8a3d | 47 |  |
| `border/accent` | #ca7126 | #ff8a3d | 47 |  |
| `icon/muted-3` | #686765 | #a0a4b8 | 45 |  |
| `surface/track-2` | #e8e8e8 | #2a2d43 | 44 |  |
| `status/positive-soft` | #e0f6eb | #213c3c | 44 |  |
| `text/accent-3` | #a05a1e | #e19f67 | 44 |  |
| `text/indigo` | #7f58f5 | #a890f3 | 41 |  |
| `icon/secondary-2` | #4f4f51 | #b6b9c8 | 40 |  |
| `icon/warning` | #e3a044 | #e3a044 | 40 |  |
| `chart/negative-3` | #ee2e31 | #ea5153 | 39 |  |
| `surface/track-3` | #ececee | #292c42 | 39 |  |
| `bg/canvas` | #fafafa | #11131f | 38 | var(--fu-sunken) |
| `surface/muted-2` | #f4f4f5 | #1f2236 | 38 |  |
| `surface/muted-3` | #f2f2f2 | #1f2236 | 37 |  |
| `status/info-soft` | #dfeffc | #1b314f | 37 |  |
| `text/info-2` | #125b97 | #71b4eb | 37 |  |
| `border/accent-2` | #fd7116 | #f5853c | 36 |  |
| `border/default-3` | #dddddd | #4f536c | 35 |  |
| `text/warning` | #e3a044 | #e3a044 | 33 | var(--fu-warning-text) |
| `status/accent-soft` | #feefe2 | #412e29 | 33 |  |
| `border/default-4` | #e8e8eb | #3c4053 | 32 |  |
| `chart/warning` | #e3a044 | #e2ad64 | 32 |  |
| `brand/logo-4` | #737373 | #979bb2 | 32 |  |
| `border/accent-3` | #c06c24 | #d07b32 | 31 |  |
| `border/indigo` | #6345bf | #7860c3 | 31 |  |
| `surface/inset` | #fafafa | #1a1c2e | 30 |  |
| `chart/positive-3` | #25bf6d | #33cf7c | 30 |  |
| `on-brand/dark-tile` | #ffffff | #ffffff | 30 |  |
| `text/primary-4` | #1f1f22 | #ecedf0 | 29 |  |
| `text/primary-5` | #202020 | #ececf0 | 28 |  |
| `chart/accent-5` | #f06b15 | #ea7f39 | 28 |  |
| `chart/series-grey-2` | #d4d4d8 | #3d415a | 27 |  |
| `text/accent-4` | #fe9c5c | #f79e63 | 26 |  |
| `icon/info` | #1b8ce8 | #1b8ce8 | 26 |  |
| `on-brand/inverse` | #ffffff | #14162a | 26 |  |
| `border/info` | #438bba | #5d98bf | 25 |  |
| `border/positive` | #1e9957 | #29ad66 | 24 |  |
| `icon/indigo` | #7f58f5 | #8c6af2 | 24 |  |
| `text/ghost` | #d4d4d8 | #878db0 | 24 |  |
| `brand/accent-hot` | #ff4d00 | #ff6a2b | 23 |  |
| `chart/accent-6` | #c55811 | #d9661c | 23 |  |
| `surface/track-4` | #e4e4e7 | #30344b | 22 |  |
| `surface/dot` | #b4b4b8 | #62667f | 22 |  |
| `chart/positive-4` | #23b568 | #2fc877 | 22 |  |
| `brand/logo-5` | #6c6c6c | #9ca0b6 | 20 |  |
| `brand/logo-6` | #545359 | #b2b5c5 | 20 |  |
| `surface/track-5` | #ececef | #292c42 | 20 |  |
| `on-brand/positive` | #ffffff | #0e1022 | 20 |  |
| `bg/page` | #f2f2f2 | #0c0d18 | 19 | var(--fu-page) |
| `text/negative-2` | #dd2a2e | #e78386 | 19 |  |
| `chart/info-3` | #438bba | #5d98bf | 18 |  |
| `surface/knob` | #ffffff | #eef0f8 | 18 |  |
| `chart/info-soft-2` | #56b2ee | #77beec | 17 |  |
| `surface/strong` | #dfe0e5 | #30344b | 17 |  |
| `chart/indigo-soft` | #7f58f5 | #987af2 | 17 |  |
| `icon/accent-2` | #f68b2e | #f48b30 | 17 |  |
| `chart/series-grey-3` | #e2e2e5 | #363a52 | 16 |  |
| `brand/logo-negative` | #e2432a | #e2432a | 16 |  |
| `text/faint-2` | #b3b3b3 | #8388a5 | 15 |  |
| `text/muted-4` | #666d80 | #adb0c1 | 15 |  |
| `icon/secondary-3` | #555555 | #b1b4c4 | 15 |  |
| `text/secondary-5` | #555555 | #c0c2ce | 15 |  |
| `icon/primary-3` | #1a1a1a | #e5e6ea | 15 |  |
| `text/accent-5` | #ff4d00 | #f47e4b | 15 |  |
| `border/negative` | #c42529 | #d1363a | 15 |  |
| `bg/section` | #f4f4f2 | #0c0d18 | 14 |  |
| `text/info-3` | #56b2ee | #56b2ee | 14 |  |
| `chart/series-grey-4` | #e5e5e5 | #30344c | 14 |  |
| `bg/card` | #ffffff | #161828 | 14 | var(--fu-surface) |
| `text/positive-3` | #14693c | #9fe8c0 | 13 |  |
| `brand/logo-info` | #00a4ef | #00a4ef | 12 |  |
| `bg/code` | #1f1f26 | #0a0b14 | 12 |  |
| `status/accent-soft-2` | #fffaf6 | #2c2228 | 12 |  |
| `status/positive-2` | #25bf6d | #30ce7a | 10 |  |
| `icon/ghost` | #efeff1 | #3d4159 | 10 |  |
| `text/accent-6` | #d87a28 | #dd8d46 | 9 |  |
| `border/positive-2` | #1d9555 | #28a964 | 9 |  |
| `bg/accent-tint` | #fd7116 | #f58238 | 9 |  |
| `icon/secondary-4` | #545459 | #b1b4c4 | 8 |  |
| `brand/logo-7` | #181717 | #e5e6ea | 8 |  |
| `brand/logo-indigo` | #5059c9 | #7b83e6 | 8 |  |
| `icon/accent-3` | #ff4d00 | #f2520d | 8 |  |
| `chart/negative-soft` | #fda2a4 | #b03739 | 8 |  |
| `chart/accent-soft` | #fde5d1 | #7c4f29 | 8 |  |
| `brand/logo-info-2` | #1b8ce8 | #1b8ce8 | 8 |  |
| `text/violet-2` | #704dd8 | #a893e3 | 7 |  |
| `icon/ghost-2` | #dfdfdf | #3a3d50 | 7 |  |
| `border/strong-2` | #d6d6d6 | #5b5f7e | 7 |  |
| `surface/inset-2` | #f9f9f9 | #1b1d30 | 7 |  |
| `border/accent-4` | #c56f25 | #d17f37 | 7 |  |
| `status/negative-soft` | #fee2e3 | #411c2a | 7 |  |
| `text/negative-3` | #a31f22 | #e7989a | 7 |  |
| `on-brand/negative` | #ffffff | #0e1022 | 7 |  |
| `status/positive-soft-2` | #eaf8f0 | #1b302d | 7 |  |
| `status/positive-soft-3` | #d9f2e3 | #1b302d | 7 |  |
| `text/positive-4` | #108a3e | #17c85a | 7 |  |
| `text/positive-5` | #0f5f2e | #1fc760 | 7 |  |
| `chart/grid-3` | #e8e8e8 | #2b2f45 | 6 |  |
| `chart/violet-soft` | #e3dafd | #3a2772 | 6 |  |
| `status/negative-2` | #c9282c | #d03a3e | 6 |  |
| `icon/ghost-3` | #d4d4d8 | #6e7394 | 6 |  |
| `text/accent-7` | #874c19 | #ffcf9f | 5 |  |
| `text/warning-2` | #94682c | #d2a569 | 5 |  |
| `text/info-4` | #38749b | #85b3d1 | 5 |  |
| `surface/dot-2` | #a1a1aa | #70748e | 5 |  |
| `border/accent-5` | #fc7306 | #ff7b1c | 5 |  |
| `text/faint-3` | #a1a1aa | #8c90aa | 5 |  |
| `brand/logo-warning` | #b8873f | #b8873f | 5 |  |
| `text/info-5` | #4c9dd1 | #5ea7d6 | 4 |  |
| `border/subtle-4` | #e9e9ec | #3b3e51 | 4 |  |
| `chart/info-soft-3` | #daeefb | #2b5570 | 4 |  |
| `surface/dot-3` | #c4c4c8 | #545874 | 4 |  |
| `surface/strong-2` | #d4d4d8 | #3a3e56 | 4 |  |
| `text/negative-4` | #c4262a | #e38486 | 4 |  |
| `brand/logo-accent` | #fd7116 | #fd7116 | 4 |  |
| `brand/logo-8` | #1c1b20 | #e5e6ea | 4 |  |
| `status/accent-2` | #fcd09b | #b87f3a | 3 |  |
| `status/indigo-2` | #a390e6 | #b6a8e8 | 3 |  |
| `status/violet-soft` | #eabcf9 | #371c4f | 3 |  |
| `status/violet` | #efb1fa | #8f379f | 3 |  |
| `status/violet-2` | #d6bbf2 | #694291 | 3 |  |
| `status/positive-3` | #30956a | #3ba477 | 3 |  |
| `status/positive-4` | #61b390 | #75b89c | 3 |  |
| `status/positive-5` | #6fc099 | #84c5a5 | 3 |  |
| `icon/faint-3` | #c4c4c4 | #767ca0 | 3 |  |
| `text/accent-8` | #e04400 | #f47e4a | 3 |  |
| `chart/accent-7` | #c73c00 | #dc4909 | 3 |  |
| `bg/card-muted` | #f4f4f5 | #1b1d30 | 3 |  |
| `brand/logo-violet` | #4a154b | #e2b6e3 | 3 |  |
| `chart/positive-soft` | #e0f6eb | #36644d | 3 |  |
| `chart/positive-soft-2` | #87dcaf | #a1e0bf | 3 |  |
| `status/warning-soft` | #fbf2e5 | #3e322b | 3 |  |
| `status/info-soft-2` | #e7f4fd | #1a334f | 3 |  |
| `bg/negative-tint` | #fb3034 | #f45053 | 3 |  |
| `border/negative-2` | #fb3034 | #f55558 | 3 |  |
| `status/accent-soft-3` | #fff9f6 | #2c2028 | 3 |  |
| `border/accent-6` | #fec6a2 | #774329 | 3 |  |
| `brand/logo-9` | #e8e8e8 | #e8e8e8 | 3 |  |
| `icon/ghost-4` | #ffffff | #f5f6fa | 3 |  |
| `surface/code` | #1f1f26 | #0a0b14 | 2 |  |
| `status/accent-3` | #ffc177 | #fbcc95 | 2 |  |
| `status/violet-3` | #a183e8 | #b39ce9 | 2 |  |
| `status/violet-4` | #bea2f0 | #6f4bae | 2 |  |
| `status/positive-6` | #6cc7a0 | #82cbab | 2 |  |
| `brand/logo-info-3` | #2684ff | #2684ff | 2 |  |
| `brand/logo-positive` | #06ac38 | #06ac38 | 2 |  |
| `brand/logo-violet-2` | #632ca6 | #632ca6 | 2 |  |
| `brand/logo-warning-2` | #ff9900 | #ff9900 | 2 |  |
| `brand/logo-indigo-2` | #4285f4 | #4285f4 | 2 |  |
| `brand/logo-info-4` | #007dc1 | #007dc1 | 2 |  |
| `brand/logo-violet-3` | #5e2bd9 | #5e2bd9 | 2 |  |
| `icon/warning-2` | #f9ecda | #5e4a36 | 2 |  |
| `chart/series-grey-5` | #d9d9de | #383c55 | 2 |  |
| `chart/series-grey-6` | #a5a5a8 | #6e7290 | 2 |  |
| `chart/positive-5` | #00943d | #07ab4b | 2 |  |
| `chart/series-grey-7` | #9b9ca1 | #757996 | 2 |  |
| `border/info-2` | #156db5 | #207dc9 | 2 |  |
| `border/warning` | #b17d35 | #c08c44 | 2 |  |
| `border/strong-3` | #7e7e85 | #616585 | 2 |  |
| `chart/warning-2` | #b17d35 | #c08c44 | 2 |  |
| `chart/series-grey-8` | #7e7e85 | #8a8eaa | 2 |  |
| `chart/negative-soft-2` | #fed1d2 | #7d2729 | 2 |  |
| `chart/accent-soft-2` | #ffebde | #704020 | 2 |  |
| `chart/accent-soft-3` | #feb17f | #fac4a1 | 2 |  |
| `border/strong-4` | #a5a5a8 | #616585 | 2 |  |
| `bg/positive-tint` | #00be4e | #09cf5a | 2 |  |
| `border/positive-3` | #00be4e | #09d45c | 2 |  |
| `bg/warning-tint` | #e3a044 | #e1aa60 | 2 |  |
| `on-brand/code-accent` | #f8b26a | #f8b26a | 2 |  |
| `on-brand/code-positive` | #6ee7a0 | #6ee7a0 | 2 |  |
| `surface/track-6` | #e9e9ec | #2a2d43 | 2 |  |
| `status/negative-soft-2` | #fdeeee | #2e1b26 | 2 |  |
| `status/negative-soft-3` | #f9dede | #351d29 | 2 |  |
| `text/negative-5` | #8f1d20 | #e69a9c | 2 |  |
| `icon/info-2` | #2684ff | #3185f4 | 2 |  |
| `text/accent-9` | #c46a2a | #db8d56 | 2 |  |
| `icon/accent-4` | #c46a2a | #c46a2a | 2 |  |
| `brand/logo-indigo-3` | #1a1f71 | #b4b9ff | 2 |  |
| `on-brand/code-bright` | #ffffff | #f0f1f6 | 2 |  |
| `icon/secondary-5` | #3a3a3a | #cbcdd7 | 1 |  |
| `status/accent-4` | #ec832b | #e79149 | 1 |  |
| `status/accent-5` | #f88d2f | #f29b4f | 1 |  |
| `status/info-3` | #45a8e8 | #61b1e5 | 1 |  |
| `status/info-4` | #5ab4ef | #76beec | 1 |  |
| `status/positive-7` | #3eb777 | #51be84 | 1 |  |
| `status/positive-8` | #1fc16b | #2ad078 | 1 |  |
| `status/indigo-3` | #724de4 | #8668e2 | 1 |  |
| `status/indigo-4` | #825bf9 | #9779f5 | 1 |  |
| `status/accent-6` | #ff8d04 | #f69827 | 1 |  |
| `status/warning-soft-2` | #ffe3c0 | #413129 | 1 |  |
| `status/accent-7` | #fbc88c | #f8d4a8 | 1 |  |
| `status/indigo-5` | #6e64d9 | #857dda | 1 |  |
| `status/violet-5` | #977ae6 | #a993e6 | 1 |  |
| `status/info-5` | #a4d3f1 | #4985ac | 1 |  |
| `status/positive-9` | #46b284 | #59b890 | 1 |  |
| `status/positive-10` | #3e9f75 | #49ad82 | 1 |  |
| `status/positive-11` | #37a677 | #42b484 | 1 |  |
| `border/default-5` | #dfdfdf | #4c4f68 | 1 |  |
| `icon/accent-5` | #ff864e | #f68957 | 1 |  |
| `text/primary-6` | #0f172a | #ecedf0 | 1 |  |
| `text/primary-7` | #333333 | #dddee4 | 1 |  |
| `bg/accent-tint-2` | #f68b2e | #f0994e | 1 |  |
| `bg/positive-tint-2` | #25bf6d | #30ce7a | 1 |  |
| `bg/info-tint` | #56b2ee | #72bbeb | 1 |  |
| `bg/indigo-tint` | #7f58f5 | #9475f1 | 1 |  |
| `text/positive-6` | #62bf90 | #62bf90 | 1 |  |
| `border/default-6` | #dcdce0 | #50546e | 1 |  |
| `chart/series-grey-9` | #b2b2b4 | #666a86 | 1 |  |
| `border/accent-7` | #ea842c | #e6954e | 1 |  |
| `border/negative-3` | #ee2e31 | #ea5153 | 1 |  |
| `border/negative-4` | #c9282c | #d13f42 | 1 |  |
| `status/info-6` | #2684ff | #4793f7 | 1 |  |
| `surface/inverse` | #181717 | #c9cbe0 | 1 |  |
| `surface/inverse-2` | #222222 | #c9cbe0 | 1 |  |
| `surface/inverse-3` | #202020 | #d9dbe8 | 1 |  |
| `on-brand/indigo` | #ffffff | #0e1022 | 1 |  |
| `overlay/muted` | #f4f4f5 | #23263b | 1 |  |
| `border/default-7` | #e6e6e8 | #404358 | 1 |  |
| `surface/muted-4` | #efeff1 | #23263a | 1 |  |
| `bg/showcase` | #444444 | #08090f | 1 |  |
| `border/strong-5` | #000000 | #000000 | 1 |  |
| `brand/logo-negative-2` | #eb001b | #eb001b | 1 |  |
| `brand/logo-warning-3` | #f79e1b | #f79e1b | 1 |  |
| `brand/logo-info-5` | #2e77bc | #2e77bc | 1 |  |
| `on-brand/info` | #ffffff | #0e1022 | 1 |  |
| `icon/subtle-3` | #808897 | #888ca8 | 85 |  |
| `icon/primary-4` | #131313 | #e5e6ea | 72 |  |
| `icon/primary-5` | #0d0d12 | #e5e6ea | 17 |  |
| `border/strong-6` | #545359 | #8388a5 | 1 |  |
| `brand/tile` | #ffffff | #242740 | 23 |  |
| `chart/grad-info-1 … grad-info-2` | #d3ebfb / #c6e5f9 | #2d5a78 / #346686 | 52 |  |
| `chart/grad-negative-1 … -2` | #fec9ca / #feb9ba | #86292b / #972e2f | 40 |  |
| `chart/grad-positive-1 … -2` | #c6eed9 / #b5e9cd | #478363 / #529771 | 22 |  |
| `chart/grad-accent-1 … -4` | #fde1c9 #fcd8b8 #fedac2 #fecfb0 | #85552b #986232 #8e532b #a15d31 | 89 |  |
| `chart/grad-violet-1 … -2` | #dfaaf7 / #be94f2 | #863ea6 / #7f50b9 | 3 |  |
| `chart/grad-grey-1 … -6` | #e8e8ea #e4e4e7 #dadadd #d4d4d8 #cecfd4 #c7c8ce | #33374e #30344b #3d4159 #3a3e56 #464a63 #434760 |  |  |
| `chart/grad-heat-accent-a38/a47/a55/a67` | #f68b2e @38/47/55/67% | #f0994e @26/32/86/96% | 7 |  |
| `effect/highlight-10…55 (8 vars)` | #ffffff @10–55% | #ffffff @2–7% | 2,000+ effects |  |
| `effect/emboss-100` | #ffffff @100% | #ffffff @4% | 34 |  |
