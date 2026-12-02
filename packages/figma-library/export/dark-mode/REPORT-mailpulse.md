# MailPulse dark mode: report (Figma phase)

File: MailPulse `HO8FIKAQjZlHdfM65hYYis`. Completed 2026-12-01. No git commits, no deploys.

**Preview page:** `Foundry Library · Dark` (page `221:51089`). Link: https://www.figma.com/design/HO8FIKAQjZlHdfM65hYYis/?node-id=221-51089
- Hero light/dark pair at the top: Light `230:134909` and Dark `230:135580`. It shows KPI Strip, Audience growth, Heatmap and Command palette.
- One frame per Foundry Library section follows. Each frame's fill is bound to `bg/page` and has an explicit `Dark` mode. Section frames:
  - Templates `230:124498`
  - Navigation `225:81682`
  - Headers `225:82286`
  - KPI and stats `225:81340`
  - Charts `228:82891`
  - Tables and lists `230:107339`
  - Cards and panels `230:114749`
  - Forms `225:47238`
  - Editors `228:86095`
  - Modals `230:119661`
  - Drawers `230:136255`
  - Menus `230:122724`
  - Popovers `230:121678`
  - Feedback `228:82828`
  - Auth and payments `229:86813`
- The page has 310 labelled instances: 310 unique main components, which matches all 310 Foundry Library components (the library has no variant sets).
- Checked by script: no empty frames, no overlapping frames, and every cell holds an instance.
- The Showcase section holds 2 plain frames and no components, so it has no preview frame. Its paints are still bound.

## What changed

- **Collection:** one local collection `Color` (`VariableCollectionId:219:36314`) with modes `Light` (`219:0`) and `Dark` (`219:1`). It holds **275 variables**:
  - 178 base tokens: 149 solid (hex, role) tokens, 18 gradient-stop tokens, 5 effect tokens, and 6 split tokens (`surface/segment`, `bg/canvas` and four `*-tile`).
  - 97 alpha tokens `<token>-aNN` in 44 families. Each one carries a translucent paint's opacity inside the variable.
- **Variable setup:** every variable has explicit scopes. Each description reads `Light #xxxxxx · N uses`. `--fu-*` WEB code syntax is set where a token name matches, for example `bg/page` → `var(--fu-page)`, `text/primary` → `var(--fu-ink)` and `brand/accent` → `var(--fu-accent)`.
- **Bound on Foundry Library: 24,609 of 24,609 solid paints, 160 of 160 gradients (every stop), and 179 white effects.** Unbound left on the page: 0 solid and 0 gradient.
  - The 974 black or dark drop shadows are left unbound on purpose. They work in both modes, and dark mode relies on surface steps rather than shadows.
  - The 38 image fills (avatars and photos) are left as they are.
  - The 16 section frame fills (`#f4f4f2` canvas behind sections) are not part of any component and are not bound.
- **Also bound:**
  - Foundry Icons: 520 of 520 paints. The icon mains are `#000000`; the two-tone (bulk) second tone uses `icon/strong-a40`.
  - The 10 main components on Page 1 that the library uses (Button/*, Badge/Status, Trend, KPI/Strip, Shell/Sidebar, Shell/Top bar): 340 paints. This includes overrides on their remote icon instances.
- **Binding order:** main components on other pages and the icons first, then Foundry Library main layers, then instance sublayers that still had their own (overridden) paint. The run never added an override to a sublayer that already inherited a binding.
- **Fonts:** there were 0 missing-font text nodes. Mixed-fill text was bound segment by segment (22 segments).

## Light stays identical (checked)

- **Per-paint check:** for all 24,556 visible paints on Foundry Library, the resolved Light value of the bound variable equals the paint's own hex. There were 0 mismatches.
- **Paint opacity:** paint opacity equals the variable alpha in every case (4,489 translucent paints checked).
- **Totals per hex:** Light totals per hex match the pre-binding inventory. The only difference is +22, which is the mixed-text segments that inventory did not count.
- **Opacity distributions per hex** also match the inventory, for example `#7c53f9`: 70%×1873, 100%×1807, 40%×263, 25%×263, 20%×164.
- **Before/after screenshots** of 5 components (Audience page, Heatmap, Wallet card, Command palette, KPI Strip): pixel-identical after binding, max difference 0, or 3 on Wallet from antialiasing.
- **Effects:** white effects re-checked after binding. Spread 0 and showShadowBehindNode false match the unbound copies on the other pages, so nothing was lost.

## Dark world

Violet ink with plum-tinted neutrals. Elevation runs from the page through cards and controls up to overlays:
- page `#100e17`
- card `#18151f`
- sunken panel `#1d1926`
- control `#241f2f`
- popover, modal and menu `#221e2c`
- selected segment `#363142`
- editor canvas `#13111b`, which sits below the paper card (`#18151f`)

Other key choices:
- **Text:** primary text is `#ece9f2`. Muted and faint text stay at 4.5:1 or better on every surface.
- **Accent fills and violet text:** accent fills are `#7350f0`, which gives white labels 5.1:1. Violet text is `#ad97ff`; the violet chart series is `#8d6bff`.
- **Primary (charcoal) button:** it inverts to a light plum gradient (`#f4f2f8` to `#d4cee0`) with a `#17131f` label. In dark it is the highest-contrast element, as it is in light.
- **Status colours:** soft backgrounds become deep tints (`#0f2a22`, `#2e2210`, `#33171c`, `#1e1d3f`, `#2a2142`). Status text becomes a lighter tint, at 6.2–8.5:1 on its tint.
- **Square heat cells and bar cells:** in dark the alpha is remapped as dark = 0.2 + 0.8 × light (20% → 36%, 40% → 52%, 70% → 76%). Empty cells are `#231e2c`. This keeps the heatmap, Best time to send, cohort retention and the period comparison readable as a scale.
- **Icon tints and two-tone icons:**
  - Tint backgrounds at 18% or less are 1.5× stronger in dark.
  - The second tone of two-tone icons goes from 40% to 50%, so both tones stay visible.
  - Solid tiles behind white glyphs use deeper `*-tile` tokens so the glyph reaches at least 3:1 (in light they were 2.0–2.9:1).
- **Borders:**
  - Dividers and card borders are `#322c3e` / `#342e40` (1.3–1.5:1).
  - Inputs, buttons, checkboxes and triggers are `#7a7390`, at least 3.3:1 on every surface they sit on.
- **Brand marks:** Slack's aubergine is lifted to `#e8d9e9`, and WordPress, Stripe, Webflow and Discord are lifted slightly. Card brand colours (Mastercard, Amex, Visa) are unchanged. The violet credit card face and gold chip keep their light colours.
- **White effects:** the emboss shadow under the sidebar divider becomes `#0b0a10`. White inner highlights drop to 5–12%.

## QA rounds

All 16 dark preview frames were checked by script. For every text node, icon and border in every instance, the script resolves the Dark value and composites it on the real backdrop: the lower sibling under the node's centre, otherwise the ancestor fill. Icons are measured from the icon instance root. Thresholds:
- text: 4.5:1, or 3:1 for large text
- icons: 3:1
- second tone of two-tone icons: 1.5:1
- control borders: 3:1
- dividers: 1.2:1
- disabled and placeholder text: 2.5:1

| Round | Text checked | Icons checked | Borders checked | Numeric fails |
|---|---|---|---|---|
| 1 | 6,136 | 5,177 | 1,218 | **887** found |
| 2 | 6,136 | 5,177 | 1,218 | **0** |
| 3 (incl. hero) | 6,209 | 5,253 | 1,232 | **0** |

**Round 1 → 2 fixes.** Most flags were a QA artefact: the icon stroke was being measured against the icon's own second-tone fill. Measuring from the icon instance root fixed that. Real fixes:
- White glyphs on lifted colour tiles: added the `*-tile` tokens.
- Chat count bubbles and canvas "+" buttons had picked up the light toggle-knob token. They were rebound to `surface/control`.
- The dark ink chat bubble had turned light in dark. It was rebound to `surface/ink-dot-tile`.
- Control borders measured 2.6–2.9:1. Raised to `#7a7390`.
- Credit-card small labels measured 4.1:1. Dark alpha raised to 0.80/0.82.
- Faint text on the selected segment measured 3.8:1. Changed the segment to `#363142` and `text/faint` to `#9e99ac`.
- Heat steps and tints were too faint in dark. Applied the alpha remap.

**Round 2 → 3 fixes, from looking at every component:**
- Period-comparison and heat cells are now clearly separate from empty cells (alpha remap plus empty `#231e2c`).
- 70% bars (acquisition, devices, tiers, stack) were muddy. They are now 76%.
- On the editor canvas the paper looked darker than the canvas. Fixed with `bg/canvas` `#13111b`.
- Wallet card bars were too dark and olive. Lifted to `#33482a` → `#3d5a2c`.

**Visual pass:** all 310 components were exported from the dark page and reviewed, 56 contact sheets of up to 6 plus every template (14 templates and 2 auth pages) at full size. Close-ups covered all charts, gradients, image cells, state variants, the editor canvases and the credit card.
- Hover, focus, selected, disabled and error states are clearly distinct. Disabled states covered include locked lessons, Draft and Paused.
- Alignment is unchanged.

**Other checks:**
- No `#000000` anywhere in Dark.
- `#ffffff` in Dark appears only as on-accent labels (`on-brand/default`) and translucent white overlays.
- Elevation of preview roots: all 41 full overlays (11 modals, 10 popovers, 16 menus, 4 drawers) resolve to `bg/overlay`; the header and footer parts resolve to sunken or transparent. Cards resolve to `bg/card`.
- The 45 "child darker than parent" cases are intentional insets that are also darker in light: email and post preview wells, modal option panels, and the support-chat agent bubble.

## Open items: owner decisions

1. **108 dimmed mock elements on the Sign in, Sign up and Forgot password pages.** The decorative background cards behind the auth form sit at 60% layer opacity, so their text and icons are under 4.5:1. That is the same in light, by design. QA lists them as "dimmed" rather than as fails.
2. **38 knockout rings measure about 1.0:1 on purpose.** These are avatar rings (`border/ring`) and line-chart marker rings (`chart/marker`). Each takes the colour of the surface it cuts out of, in both modes.
3. **Accent-colour swatch in Settings → Brand.** The ink option's swatch (`chart/ink`, light `#222222`) shows as light ink in dark, so it reads as the theme's ink colour rather than the literal `#222222`. Keep it, or pin it to `#222222` with a border?
4. **Base tokens with 0 direct uses.** These are bases whose uses all moved to their alpha variants, kept for code syntax and future use: `brand/tint`, `overlay/white`, `overlay/hover`, `status/success-2`, `chart/bar-stroke`, `chart/bar-stroke-2`, `brand/mc-amber`. Also unused: `chart/grid-3` and `chart/neutral`; their light hexes are now covered by other roles. Two stray tokens, `surface/logomark-a40` and `overlay/white-a10`, are unused and safe to delete. Nothing was deleted because Page 1 and other pages were not re-audited for references.
5. **Shadows.** 974 dark shadows are not bound, by choice; they are near-invisible on dark surfaces, and elevation comes from surface steps.
6. **Use counts** in variable descriptions cover Foundry Library and Foundry Icons. The 340 Page 1 main-component paints are bound but not counted.

## Method notes (for the other systems)

- Bound translucent paints lose their opacity in instances; this cost the most time here. Figma takes a bound paint's opacity from the variable's alpha. Re-applying the paint opacity after binding only holds on the main component, and instances render the paint solid. The fix is to put the alpha inside the variable (`<token>-a40`, with Light = same hex at 40%) and bind with paint opacity 1. Preview instances created before that fix had to be rebuilt.
- The bridge timer yield (`setTimeout(0)`) costs 5–10 s per yield when 9 files share Desktop, so the scripts used Date.now() budgets and no yields.

## Dark palette: base tokens (token → Light → Dark)

| Token | Light | Dark | Uses | WEB code syntax |
|---|---|---|---|---|
| `bg/canvas` | #fafafa | #13111b | 4 |  |
| `bg/card` | #ffffff | #18151f | 285 | `var(--fu-surface)` |
| `bg/card-alt` | #fefefe | #18151f | 1 |  |
| `bg/media` | #202020 | #0c0a11 | 1 |  |
| `bg/overlay` | #ffffff | #221e2c | 58 | `var(--fu-raised)` |
| `bg/page` | #f5f5f5 | #100e17 | 105 | `var(--fu-page)` |
| `bg/sunken` | #fafafa | #1d1926 | 166 | `var(--fu-sunken)` |
| `bg/sunken-overlay` | #fafafa | #1b1824 | 9 |  |
| `border/branch-yes` | #c9f2e6 | #1f5a48 | 1 |  |
| `border/button` | #dfe1e6 | #7a7390 | 138 |  |
| `border/button-soft` | #dfe1e6 | #3a3446 | 13 |  |
| `border/card` | #e3e3e3 | #342e40 | 38 | `var(--fu-line-strong)` |
| `border/control` | #e8e8e8 | #7a7390 | 483 |  |
| `border/default` | #e8e8e8 | #322c3e | 88 | `var(--fu-line)` |
| `border/divider` | #eeeeee | #322c3e | 138 |  |
| `border/ink` | #000000 | #ece9f2 | 13 |  |
| `border/input` | #d0d3d9 | #7a7390 | 126 |  |
| `border/nav` | #e8e8eb | #7a7390 | 33 |  |
| `border/ring` | #ffffff | #18151f | 36 |  |
| `border/subtle` | #ededed | #322c3e | 596 |  |
| `brand/accent` | #7c53f9 | #7350f0 | 147 | `var(--fu-accent)` |
| `brand/amex` | #2e77bc | #2e77bc | 1 |  |
| `brand/border` | #7c53f9 | #9575ff | 40 |  |
| `brand/card-1` | #9573ff | #9573ff | 2 |  |
| `brand/card-2` | #7c53f9 | #7c53f9 | 2 |  |
| `brand/card-3` | #5b31e0 | #5b31e0 | 2 |  |
| `brand/card-chip-1` | #fbe3b0 | #fbe3b0 | 2 |  |
| `brand/card-chip-2` | #e2b768 | #e2b768 | 2 |  |
| `brand/discord` | #5865f2 | #7983f5 | 4 |  |
| `brand/figma` | #f24e1e | #f4643a | 4 |  |
| `brand/google` | #4285f4 | #5b97f6 | 4 |  |
| `brand/icon` | #7c53f9 | #9d82ff | 412 |  |
| `brand/mastercard-chip` | #16181d | #2b2e36 | 1 |  |
| `brand/mc-amber` | #f79e1b | #f79e1b | 0 |  |
| `brand/mc-red` | #eb001b | #eb001b | 2 |  |
| `brand/primary-bottom` | #222222 | #d4cee0 | 66 |  |
| `brand/primary-top` | #686868 | #f4f2f8 | 66 |  |
| `brand/sheets` | #0f9d58 | #22b56b | 5 |  |
| `brand/shopify` | #95bf47 | #95bf47 | 4 |  |
| `brand/slack` | #4a154b | #e8d9e9 | 6 |  |
| `brand/soft` | #f4f0ff | #2a2142 | 25 | `var(--fu-accent-soft)` |
| `brand/stripe` | #635bff | #7d76ff | 6 |  |
| `brand/text` | #7c53f9 | #ad97ff | 96 | `var(--fu-accent-text)` |
| `brand/tint` | #7c53f9 | #9575ff | 0 |  |
| `brand/visa` | #1a1f71 | #2a3190 | 2 |  |
| `brand/webflow` | #4353ff | #6e7aff | 4 |  |
| `brand/wordpress` | #21759b | #3f9fcc | 4 |  |
| `brand/youtube` | #ff0000 | #ff3b3b | 4 |  |
| `chart/bar-stroke` | #88cb3c | #8fd448 | 0 |  |
| `chart/bar-stroke-2` | #70a731 | #7cb83a | 0 |  |
| `chart/contact-blue` | #4a96fe | #5ea4ff | 2 |  |
| `chart/contact-cyan` | #1db9e2 | #3cc8ec | 2 |  |
| `chart/contact-gold` | #ecb615 | #f0c234 | 2 |  |
| `chart/empty` | #f5f5f5 | #231e2c | 1807 |  |
| `chart/empty-2` | #f4f4f5 | #231e2c | 128 |  |
| `chart/empty-3` | #f4f4f4 | #231e2c | 1 |  |
| `chart/grid` | #e8e8e8 | #322c3e | 20 |  |
| `chart/grid-2` | #eeeeee | #322c3e | 39 |  |
| `chart/grid-3` | #dfe1e6 | #3a3446 | 0 |  |
| `chart/guide` | #c4c4c4 | #736d86 | 8 |  |
| `chart/ink` | #222222 | #e3e0ea | 3 |  |
| `chart/marker` | #ffffff | #18151f | 2 |  |
| `chart/neutral` | #6c6c6c | #8f8a9d | 0 |  |
| `chart/neutral-2` | #a6a6a6 | #8a8597 | 3 |  |
| `chart/neutral-3` | #cfcfd4 | #6a647a | 5 |  |
| `chart/neutral-4` | #d6d6d6 | #5e586c | 12 |  |
| `chart/neutral-5` | #e6e6e6 | #4a4458 | 2 |  |
| `chart/revenue-bar-1` | #a3e357 | #9ee052 | 36 |  |
| `chart/revenue-bar-2` | #b0e770 | #86c449 | 36 |  |
| `chart/revenue-bar-3` | #d6ffa6 | #3c5a25 | 36 |  |
| `chart/series-1` | #7c53f9 | #8d6bff | 1116 |  |
| `chart/series-blue` | #4d98fe | #5ea4ff | 29 | `var(--fu-series-2)` |
| `chart/series-blue-text` | #4d98fe | #84b8ff | 186 |  |
| `chart/series-blue-tile` | #4d98fe | #2f7fe6 | 5 |  |
| `chart/series-gold` | #efc251 | #f2ca5e | 1 |  |
| `chart/series-lime` | #a4e35a | #a8e866 | 10 |  |
| `chart/series-orange` | #ff9b22 | #ffa53a | 27 | `var(--fu-series-4)` |
| `chart/series-orange-text` | #ff9b22 | #ffb760 | 178 |  |
| `chart/series-orange-tile` | #ff9b22 | #c9700a | 5 |  |
| `chart/series-sand` | #f6ba64 | #f7c174 | 40 |  |
| `chart/series-sky` | #529bfe | #64a8ff | 13 |  |
| `chart/series-teal` | #31aa84 | #3cc497 | 1 |  |
| `chart/wallet-bar-active-bottom` | #8fd63f | #8fd63f | 1 |  |
| `chart/wallet-bar-active-top` | #9edb58 | #9edb58 | 1 |  |
| `chart/wallet-bar-bottom` | #d2efb2 | #3d5a2c | 5 |  |
| `chart/wallet-bar-top` | #e2f4cd | #33482a | 5 |  |
| `icon/decorative` | #dfdfdf | #6a6479 | 84 |  |
| `icon/default` | #141b34 | #d8d3e2 | 1204 |  |
| `icon/faint` | #c4c4c4 | #736d86 | 612 |  |
| `icon/ink` | #222222 | #e3e0ea | 50 |  |
| `icon/ink-2` | #202020 | #e3e0ea | 1 |  |
| `icon/ink-3` | #0d0d12 | #e3e0ea | 1 |  |
| `icon/muted` | #989898 | #908b9e | 517 |  |
| `icon/muted-2` | #a6a6a6 | #8c8799 | 36 |  |
| `icon/muted-3` | #b3b3b3 | #858096 | 68 |  |
| `icon/nav` | #130f26 | #cfc9db | 324 |  |
| `icon/secondary` | #6c6c6c | #aaa4b6 | 617 |  |
| `icon/secondary-2` | #686765 | #aba6b4 | 102 |  |
| `icon/secondary-3` | #747474 | #a39eaf | 1 |  |
| `icon/secondary-4` | #808897 | #9e99ab | 5 |  |
| `icon/strong` | #000000 | #ece9f2 | 501 |  |
| `on-brand/default` | #ffffff | #ffffff | 137 | `var(--fu-accent-ink)` |
| `on-brand/media` | #ffffff | #f4f2f8 | 44 |  |
| `on-brand/primary` | #ffffff | #17131f | 229 |  |
| `overlay/emboss` | #ffffff | #0b0a10 | 54 |  |
| `overlay/gloss-0` | #ffffff @0% | #ffffff @0% | 23 |  |
| `overlay/gloss-12` | #ffffff @12% | #ffffff @12% | 23 |  |
| `overlay/gloss-50` | #ffffff @50% | #ffffff @50% | 23 |  |
| `overlay/gloss-80` | #ffffff @80% | #ffffff @80% | 23 |  |
| `overlay/hover` | #0d0d12 | #ffffff | 0 |  |
| `overlay/inner-25` | #ffffff @25% | #ffffff @5% | 8 |  |
| `overlay/inner-29` | #ffffff @29% | #ffffff @8% | 111 |  |
| `overlay/inner-55` | #ffffff @55% | #ffffff @12% | 1 |  |
| `overlay/inner-70` | #ffffff @70% | #ffffff @10% | 5 |  |
| `overlay/sheen-0` | #ffffff @0% | #ffffff @0% | 2 |  |
| `overlay/sheen-20` | #ffffff @20% | #ffffff @20% | 2 |  |
| `overlay/white` | #ffffff | #ffffff | 0 |  |
| `status/branch-green` | #2dd411 | #3fd626 | 9 |  |
| `status/branch-green-text` | #2dd411 | #6de456 | 20 |  |
| `status/branch-green-tile` | #2dd411 | #24a611 | 5 |  |
| `status/info` | #4e57ed | #7f86ff | 15 |  |
| `status/info-icon` | #4e57ed | #9095ff | 10 |  |
| `status/info-soft` | #f6f6ff | #1e1d3f | 19 |  |
| `status/info-text` | #4e57ed | #a3a8ff | 19 |  |
| `status/negative` | #e5484d | #f45a5f | 13 | `var(--fu-negative)` |
| `status/negative-icon` | #e5484d | #ff6b70 | 88 |  |
| `status/negative-soft` | #fff1f1 | #33171c | 11 | `var(--fu-negative-soft)` |
| `status/negative-text` | #e5484d | #ff8589 | 51 | `var(--fu-negative-text)` |
| `status/neutral-soft` | #f2f2f3 | #2a2633 | 26 |  |
| `status/positive` | #00a77d | #2cc493 | 158 | `var(--fu-positive)` |
| `status/positive-soft` | #e7fff9 | #0f2a22 | 157 | `var(--fu-positive-soft)` |
| `status/positive-soft-2` | #eefffb | #0f2a23 | 53 |  |
| `status/positive-text` | #00a77d | #3fd6a8 | 177 | `var(--fu-positive-text)` |
| `status/success` | #15b392 | #2bc6a0 | 39 |  |
| `status/success-2` | #18b170 | #2cc580 | 0 |  |
| `status/success-2-text` | #18b170 | #3fd08f | 14 |  |
| `status/success-text` | #15b392 | #40d4af | 290 |  |
| `status/warning` | #c27c0e | #e2a23c | 40 | `var(--fu-warning)` |
| `status/warning-soft` | #fff8eb | #2e2210 | 39 | `var(--fu-warning-soft)` |
| `status/warning-text` | #c27c0e | #f0b54d | 50 | `var(--fu-warning-text)` |
| `surface/canvas-dots` | #e3e3e3 | #2f2a3b | 1 |  |
| `surface/connector` | #e8e8e8 | #3a3446 | 74 |  |
| `surface/connector-2` | #dfe1e6 | #3a3446 | 6 |  |
| `surface/control` | #ffffff | #241f2f | 1003 |  |
| `surface/divider` | #eeeeee | #322c3e | 187 |  |
| `surface/hover` | #f4f4f5 | #2a2535 | 41 | `var(--fu-hover)` |
| `surface/ink-dot` | #222222 | #e3e0ea | 56 |  |
| `surface/ink-dot-tile` | #222222 | #3a3447 | 11 |  |
| `surface/knob` | #ffffff | #f4f2f8 | 77 |  |
| `surface/logomark` | #000000 | #2b2539 | 38 |  |
| `surface/neutral-dot` | #6c6c6c | #8f8a9d | 28 |  |
| `surface/placeholder` | #989898 | #908b9e | 2 |  |
| `surface/segment` | #ffffff | #363142 | 35 |  |
| `surface/selected` | #ececed | #221e2c | 18 |  |
| `surface/skeleton` | #ececec | #2f2a3b | 118 |  |
| `surface/skeleton-2` | #dedede | #3a3447 | 78 |  |
| `surface/skeleton-3` | #e6e6e6 | #34303f | 43 |  |
| `surface/skeleton-4` | #e2e2e2 | #322d3d | 13 |  |
| `surface/toggle-off` | #e2e4e9 | #433d51 | 20 |  |
| `surface/track` | #f5f5f5 | #2c2738 | 352 |  |
| `surface/wait` | #c4c4c4 | #736d86 | 20 |  |
| `surface/well-overlay` | #f5f5f5 | #2a2535 | 6 |  |
| `text/body` | #24322e | #e3e0ea | 198 | `var(--fu-body)` |
| `text/disabled` | #c4c4c4 | #6a6478 | 74 |  |
| `text/faint` | #989898 | #9e99ac | 1337 | `var(--fu-faint)` |
| `text/faint-2` | #a6a6a6 | #8c8799 | 137 |  |
| `text/faint-3` | #b3b3b3 | #878194 | 34 |  |
| `text/muted` | #747474 | #a39eaf | 525 | `var(--fu-muted)` |
| `text/muted-2` | #818892 | #9e99ab | 197 |  |
| `text/placeholder` | #bdbdbd | #6f6980 | 2 |  |
| `text/primary` | #222222 | #ece9f2 | 1353 | `var(--fu-ink)` |
| `text/secondary` | #585858 | #bdb8c8 | 19 |  |
| `text/secondary-2` | #646871 | #aaa5b8 | 279 |  |
| `text/secondary-3` | #666d80 | #a7a1b6 | 808 |  |
| `text/secondary-4` | #686765 | #aba6b4 | 17 |  |
| `text/secondary-5` | #6c6c6c | #ada8b9 | 340 |  |
| `text/strong` | #000000 | #efecf4 | 328 |  |
| `text/title` | #202020 | #f2eff7 | 95 |  |

## Alpha token families (opacity kept inside the variable)

| Base token | Light alpha → Dark alpha (uses) |
|---|---|
| `brand/accent` | 60%→68% (20), 68%→74% (1), 70%→76% (63), 80%→84% (4) |
| `brand/icon` | 40%→50% (163) |
| `brand/mc-amber` | 90%→90% (2) |
| `brand/tint` | 8%→12% (1), 10%→15% (48), 12%→18% (72), 14%→21% (48), 18%→27% (10), 20%→20% (1), 25%→25% (3), 30%→30% (12), 40%→40% (1), 45%→45% (24) |
| `chart/bar-stroke` | 22%→22% (5) |
| `chart/bar-stroke-2` | 38%→38% (1) |
| `chart/series-1` | 18%→34% (4), 20%→36% (163), 25%→40% (260), 30%→44% (4), 35%→48% (2), 40%→52% (99), 45%→56% (4), 55%→64% (2), 60%→68% (4), 68%→74% (34), 70%→76% (1810), 80%→84% (4), 85%→88% (20) |
| `chart/series-blue` | 10%→15% (6), 12%→18% (19), 14%→21% (24), 18%→27% (7), 70%→76% (12) |
| `chart/series-blue-text` | 40%→50% (38) |
| `chart/series-gold` | 70%→76% (3) |
| `chart/series-lime` | 70%→76% (33) |
| `chart/series-orange` | 10%→15% (16), 12%→18% (22), 14%→21% (29), 18%→27% (12), 22%→22% (1), 70%→76% (21) |
| `chart/series-orange-text` | 40%→50% (92) |
| `chart/series-sand` | 70%→76% (27) |
| `chart/series-sky` | 70%→76% (54) |
| `icon/default` | 40%→50% (293) |
| `icon/ink` | 40%→50% (5) |
| `icon/muted` | 40%→50% (170) |
| `icon/nav` | 40%→50% (252) |
| `icon/secondary` | 40%→50% (91) |
| `icon/strong` | 40%→50% (85) |
| `on-brand/default` | 40%→50% (2), 68%→80% (4), 72%→82% (2) |
| `on-brand/media` | 40%→50% (7), 50%→50% (2) |
| `on-brand/primary` | 40%→50% (3) |
| `overlay/hover` | 4%→4% (2) |
| `overlay/white` | 8%→8% (46), 10%→10% (0), 16%→16% (1), 18%→18% (2), 20%→20% (2), 25%→25% (2) |
| `status/branch-green` | 10%→15% (3), 12%→18% (3), 14%→21% (2), 18%→27% (5) |
| `status/branch-green-text` | 40%→50% (8) |
| `status/info` | 14%→21% (4), 30%→44% (4) |
| `status/info-icon` | 40%→50% (6) |
| `status/negative` | 10%→15% (3), 12%→18% (1), 70%→76% (23) |
| `status/negative-icon` | 40%→50% (9) |
| `status/positive` | 14%→21% (4) |
| `status/positive-text` | 40%→50% (7) |
| `status/success` | 10%→15% (3), 12%→18% (19), 14%→21% (9), 30%→44% (1), 70%→76% (107) |
| `status/success-2` | 14%→21% (4) |
| `status/success-2-text` | 40%→50% (5) |
| `status/success-text` | 40%→50% (45) |
| `status/warning` | 14%→21% (4) |
| `status/warning-text` | 40%→50% (3) |
| `surface/ink-dot` | 10%→10% (3) |
| `surface/logomark` | 40%→40% (0) |
| `surface/neutral-dot` | 12%→12% (5) |
| `surface/placeholder` | 18%→18% (3), 30%→30% (2), 60%→60% (2) |
---

## Revision 1 + Revision 2 (owner review, 2026-12-02): neutral dark, final ladder

**Superseded:** this section replaces the plum-ink dark values listed above. The "Dark world" and palette tables earlier in this report show the first pass. In Dark, every background, surface, border and neutral text/icon token is now pure grey (R=G=B). Violet stays only on accents: buttons, links, charts, heat cells, badges, selected indicators and accent-soft chips. Status soft tints are still allowed. Light was not touched.

**What changed (Dark values only; 280 variables now)**

| Role | Token(s) | Dark |
|---|---|---|
| App shell / sidebar / top bar / preview page | `bg/page` | `#0b0b0b` |
| Main content panel (template "Content card"; new token, 16 nodes rebound, Light `#ffffff`) | `bg/panel` | `#101010` |
| Editor canvas | `bg/canvas` | `#101010` |
| Card / panel / component surface (every white card, `#fefefe`, small white controls) | `bg/card`, `bg/card-alt`, `surface/control` | `#161616` + border `#262626` |
| Sunken / inset / table header band / footers | `bg/sunken`, `bg/sunken-overlay` | `#0d0d0d` |
| Hover | `surface/hover`, `surface/track` | `#1f1f1f` |
| Selected (neutral) and selected segment | `surface/selected`, `surface/segment`, `surface/well-overlay` | `#232323` |
| Overlays (modal, popover, menu, drawer, tooltip) | `bg/overlay` | `#1c1c1c` |
| Card borders | `border/default`, `border/subtle`, `border/card` | `#262626` |
| Dividers | `border/divider`, `surface/divider`, `chart/grid*` | `#222222` |
| Strong border | `border/button-soft`, connectors | `#333333` |
| Control borders (inputs, buttons, checkboxes, triggers) | `border/control`, `button`, `nav`, `input` | `#6b6b6b` |
| Control borders inside overlay components (4 new tokens, 162 strokes rebound) | `border/*-overlay` | `#707070` |
| Text | primary / secondary / muted / faint | `#ededed` / `#b4b4b4` / `#999999` / `#8f8f8f` |
| Text, other | disabled / placeholder | `#5e5e5e` / `#666666` |
| Icons | default / secondary / muted / faint | `#b4b4b4` / `#8f8f8f` / `#858585` / `#6e6e6e` |
| Chart neutrals | empty heat/bar cells; grid | `#262626` (heat cells' neutral step is grey); grid `#1f1f1f`–`#2e2e2e` |
| Primary (charcoal) button | gradient; label | `#f5f5f5` → `#d4d4d4`; label `#0b0b0b` |

- **Unchanged:** grey badge `#232323`. Brand fills, chart series, status tints and alpha families keep their hue. Neutral alpha families (two-tone icon tones, overlays) follow their new grey base with the same alpha.
- **Consistency:** every component that is a card in light is `#161616` with a `#262626` border in dark. All 310 preview cells sit on `bg/page`. In templates, the grey shell is `#0b0b0b` and the white content panel is `#101010`; the cards inside the panel are `#161616`.
- **Brand-hue check:** a script lists any variable whose Light value is neutral but whose Dark value has chroma. The only results are the allowed soft tints: `brand/soft`, `status/*-soft` and `status/info-soft`.

**QA after the revision.** All 16 dark frames were checked: 6,209 text nodes, 5,253 icons and 1,232 borders.

| Pass | Numeric fails |
|---|---|
| Rev 1 values (`#1a1a1a`/`#232323`) | 349 found |
| Rev 1 fixed | 0 |
| Rev 2 ladder | 0 |
| Rev 2 + Veriq corrections + `#6b6b6b`/`#707070` control borders | **0** |

- **Rev 1 fixes:** 104 control borders were at 2.97 on overlays, plus subtle dividers at 1.11–1.16 and faint text on track/segment at 3.5–3.9. Fixed with neutral greys only.
- **Rev 2 adjustments:**
  - Text faint was briefly set to `#8a8a8a` so it would clear 4.5:1 on the selected surface `#232323`. The final `#8f8f8f` (4.86) passes as well.
  - Control borders `#6b6b6b` measure 3.09 on hover and 3.2 on overlays; `#707070` is 3.4 on overlays.
  - Hairline dividers (`#1f1f1f`–`#222222` on `#161616`) are checked at a 1.08 floor, per the owner's ladder (Linear/Cursor-style hairlines).
- **Still listed, unchanged:** the 108 dimmed elements on the Sign in/up/Forgot pages (60% layer opacity) and the 17 knockout avatar rings, as before.
- **Visual pass:** all 310 cells were re-exported on the final ladder. I reviewed 28 paired contact sheets plus all 16 templates and auth pages at full size, and the Modals frame again after the overlay-border split. Findings:
  - Every card sits on one tone with its hairline border.
  - Overlays are one step lighter than cards.
  - The heatmap, cohort retention and Best time to send still read as a violet scale over grey empties.
  - Selected and hover states are distinct, and no brand tint remains in any background.

**Light re-confirmed after the revisions:**
- 24,524 visible paints on Foundry Library: Light value = paint hex for all of them (0 mismatches).
- Paint opacity = variable alpha for all of them (0 mismatches). 0 unbound.
- The 5 before/after cloud screenshots are still pixel-identical (max difference 0, 3 on Wallet).
- Totals per hex match the pre-binding inventory. The only differences are the section frames (not counted now) and the 22 mixed-text segments.

**Ladder deviations to note**
- Control borders inside overlays use `#707070`, as the coordinator specified.
- The editor canvas uses `#101010` (the page / main content step), so the email paper (`#161616`) sits on top of it.
- `bg/panel` is reported with WEB code syntax `var(--fu-surface)`, like `bg/card`. It is a separate Figma token so the template content panel can be `#101010` while cards stay `#161616`.

Preview page (unchanged ids): https://www.figma.com/design/HO8FIKAQjZlHdfM65hYYis/?node-id=221-51089
