# Axon — Dark mode report (Figma phase)

File: Axon `s8dzTyDpYzwDoDkqPekxXk` · date 2026-12-01
Preview page: **Foundry Library · Dark** (node `832:58599`) — https://www.figma.com/design/s8dzTyDpYzwDoDkqPekxXk/?node-id=832-58599

## Summary

- Local collection **`Color`** (`VariableCollectionId:832:56788`), modes **Light** (`832:0`) / **Dark** (`832:1`), **139 variables**, all with explicit scopes, `Light #hex · N uses` descriptions and `var(--fu-…)` WEB code syntax where a token matches.
- **31,020 bound paints/stops/effects** on the Foundry Library page (17,142 on main nodes, the rest inherited or overridden on instance sublayers), plus the 37 source component sets on "Dashboard screen" and all 103 Foundry Icons mains (icons bound to `icon/black`).
- All 138 paints bound to the remote **FlowPilot** library variables (`color/text/secondary`, `color/text/primary`, `color/accent/primary`) were rebound to local variables.
- **Light is unchanged**. All 27,752 paints were checked by hex, role and opacity against the inventory taken before binding: 0 differences. The 12 gradient signatures and 23 effect signatures (colour, alpha, offset, blur, spread) also match. The 5 before/after component exports match to anti-aliasing level (≤ 65 px of up to 414k differ, max Δ16/255).
- Unbound paints left on Foundry Library: **105 non-logo, all intentional** (see below) + third-party logo art inside `Brand/*` instances.

## Dark world

The library's real accent is **blue `#1b8ce8`** on cool slate greys. The catalog's teal `#0f766e` is not used anywhere in the file. The brand-book pages (Brand · Colors / Brand · System) hold a coral "Ember" exploration that the library does not use, and they define no product dark palette. So the dark mode keeps the library's blue. The neutrals are the brief's **deep teal graphite**, tuned cool so they sit with the blue:

| Level | Light | Dark |
|---|---|---|
| page (sidebar, page) | #f5f5f5 | #0c1315 |
| sunken (table headers, footers, canvas, inputs) | #f9f9f9 / #ffffff | #0f1719 |
| surface (main area, cards) | #ffffff | #121b1d |
| raised (menus, modals, drawers, popovers) | #ffffff | #182225 |
| control / selected / hover | #ffffff / #ffffff / #f5f5f5 | #1a2528 / #1f2b2e / #1f2b2e |
| accent chart / text / icon | #1b8ce8 | #2b95ec / #5aaef5 / #4fa8f3 |
| primary button gradient (white label ≥ 4.5:1) | #1b8ce8 → #4eb0ff | #1867b6 → #1d74c6 |

Chrome stays quiet: card borders about 1.4:1, row dividers about 1.27:1, chart grid 1.14:1. Input, checkbox and radio borders are 3.3–3.7:1. Charts keep each series' hue, lifted slightly, with tracks at about 1.45:1.

## Full palette (token → light → dark → uses)

| Token | Light | Dark | Uses on Foundry Library | Code syntax |
|---|---|---|---|---|
| `bg/page` | #f5f5f5 | #0c1315 | 74 | `var(--fu-page)` |
| `bg/surface` | #ffffff | #121b1d | 967 | `var(--fu-surface)` |
| `bg/raised` | #ffffff | #182225 | 94 | `var(--fu-raised)` |
| `bg/selected` | #ffffff | #1f2b2e | 406 |  |
| `bg/control` | #ffffff | #1a2528 | 304 |  |
| `bg/input` | #ffffff | #0f1719 | 194 |  |
| `bg/sunken` | #f9f9f9 | #0f1719 | 150 | `var(--fu-sunken)` |
| `bg/hover` | #f5f5f5 | #1f2b2e | 43 | `var(--fu-hover)` |
| `bg/neutral-soft` | #f7f8fa | #1d282b | 211 |  |
| `bg/brand-soft` | #eff8ff | #0f2638 | 249 | `var(--fu-accent-soft)` |
| `bg/success-soft` | #f6fffb | #0d2820 | 124 | `var(--fu-positive-soft)` |
| `bg/success-soft-2` | #f4fcf7 | #10291f | 107 |  |
| `bg/warning-soft` | #fffbf0 | #2a2210 | 91 | `var(--fu-warning-soft)` |
| `bg/orange-soft` | #fef5f0 | #2d1b10 | 61 |  |
| `bg/danger-soft` | #fff1f1 | #2e1517 | 52 | `var(--fu-negative-soft)` |
| `bg/danger-faint` | #fffbfb | #1a1517 | 2 |  |
| `bg/pink-soft` | #fdf0f7 | #2c1222 | 37 |  |
| `bg/purple-soft` | #f4f1ff | #1e1a38 | 9 |  |
| `bg/brand-solid` | #1b8ce8 | #1a6fc0 | 9 |  |
| `bg/orange-solid` | #ff5601 | #c94306 | 10 |  |
| `bg/pink-solid` | #ef0c78 | #c80d63 | 8 |  |
| `bg/danger-solid` | #e5484d | #c7343a | 6 |  |
| `bg/warning-solid` | #d99a00 | #8f6400 | 4 |  |
| `bg/inverse` | #15171c | #2a383c | 1 |  |
| `bg/toggle-off` | #dfe0e5 | #55686d | 16 |  |
| `bg/surface-clear` | #ffffff α0% | #121b1d α0% | 2 |  |
| `bg/selected-a60` | #ffffff α60% | #1f2b2e α60% | 0 |  |
| `surface/track` | #f5f5f5 | #1f2b2e | 154 |  |
| `border/default` | #ededed | #2a3639 | 744 | `var(--fu-line)` |
| `border/divider` | #e9e9e9 | #232f32 | 538 |  |
| `border/control` | #e8e8e8 | #36464a | 533 | `var(--fu-line-strong)` |
| `border/input` | #e8e8e8 | #62747a | 100 |  |
| `border/control-strong` | #dfe0e5 | #62747a | 88 |  |
| `border/faint` | #f5f5f5 | #283437 | 4 |  |
| `border/default-2` | #eaeaea | #2a3639 | 0 |  |
| `border/ring` | #ffffff | #121b1d | 125 |  |
| `border/connector` | #cdd0d6 | #3d4d52 | 18 |  |
| `border/brand` | #1b8ce8 | #3b9df0 | 61 |  |
| `border/brand-soft` | #b7dfff | #1f4a70 | 1 |  |
| `border/success` | #17a673 | #2fbf8a | 2 |  |
| `border/warning` | #d99a00 | #e0aa2a | 7 |  |
| `border/warning-soft` | #f5e1a8 | #4a3c14 | 2 |  |
| `border/danger-soft` | #f5c2c4 | #5a2a2d | 3 |  |
| `border/divider-fill` | #e8e8e8 | #2a3639 | 23 |  |
| `border/divider-fill-2` | #e9e9e9 | #232f32 | 16 |  |
| `border/divider-fill-3` | #ededed | #2a3639 | 23 |  |
| `border/strong-fill` | #15171c | #3d4d52 | 1 |  |
| `border/line` | #e8e8e8 | #253134 | 76 |  |
| `border/ghost-a6` | #1f1f21 α6% | #e6f0f2 α9% | 11 |  |
| `border/warning-a80` | #d99a00 α80% | #e0aa2a α80% | 1 |  |
| `text/primary` | #15171c | #e3eaeb | 1577 | `var(--fu-ink)` |
| `text/strong` | #000000 | #eef3f3 | 364 |  |
| `text/body` | #384152 | #c0cacc | 1543 | `var(--fu-body)` |
| `text/secondary` | #697386 | #93a1a5 | 354 |  |
| `text/muted` | #747474 | #8e9a9d | 1581 | `var(--fu-muted)` |
| `text/faint` | #a6a6a6 | #87959a | 236 | `var(--fu-faint)` |
| `text/nav` | #929292 | #a3aeb1 | 424 |  |
| `text/subtle` | #b3b3b3 | #8b999e | 333 |  |
| `text/control` | #686765 | #b4bfc2 | 209 |  |
| `text/placeholder` | #979797 | #82909a | 46 |  |
| `text/breadcrumb` | #666d80 | #8f9ca1 | 18 |  |
| `text/ghost` | #222222 | #d5dcdd | 14 |  |
| `text/disabled` | #dfe0e5 | #4d5a5e | 68 |  |
| `text/brand` | #1b8ce8 | #5aaef5 | 140 | `var(--fu-accent-text)` |
| `text/link` | #4996fe | #78b4ff | 64 |  |
| `text/success` | #17a673 | #3fcf98 | 296 | `var(--fu-positive-text)` |
| `text/warning` | #d99a00 | #f0bc3d | 116 | `var(--fu-warning-text)` |
| `text/danger` | #e5484d | #ff7a7e | 69 | `var(--fu-negative-text)` |
| `text/orange` | #ff5601 | #ff8a4c | 30 |  |
| `text/pink` | #ef0c78 | #ff5aa5 | 13 |  |
| `text/purple` | #7c5cfc | #a990ff | 4 |  |
| `text/primary-a80` | #15171c α80% | #e3eaeb α80% | 1 |  |
| `text/primary-a70` | #15171c α70% | #e3eaeb α80% | 2 |  |
| `on-brand/text` | #ffffff | #f7fbff | 135 | `var(--fu-accent-ink)` |
| `on-brand/icon` | #ffffff | #f7fbff | 285 |  |
| `on-brand/shape` | #ffffff | #eef4f5 | 139 |  |
| `on-brand/text-a80` | #ffffff α80% | #f7fbff | 1 |  |
| `on-brand/text-a70` | #ffffff α70% | #f7fbff | 2 |  |
| `icon/default` | #6c6c6c | #93a0a4 | 1714 |  |
| `icon/nav` | #929292 | #7f8c90 | 2057 |  |
| `icon/secondary` | #697386 | #8b989d | 417 |  |
| `icon/faint` | #b3b3b3 | #66757a | 161 |  |
| `icon/placeholder` | #979797 | #6f7d82 | 168 |  |
| `icon/control` | #686765 | #8d999d | 18 |  |
| `icon/subtle` | #c4c4c4 | #5f6e73 | 57 |  |
| `icon/disabled` | #dfe0e5 | #44535a | 226 |  |
| `icon/strong` | #15171c | #e3eaeb | 112 |  |
| `icon/muted` | #747474 | #8e9a9d | 5 |  |
| `icon/black` | #000000 | #c9d2d4 | 0 |  |
| `icon/ink` | #130f26 | #c9d2d4 | 0 |  |
| `icon/brand` | #1b8ce8 | #4fa8f3 | 589 |  |
| `icon/link` | #4996fe | #78b4ff | 12 |  |
| `icon/success` | #17a673 | #34c690 | 532 |  |
| `icon/warning` | #d99a00 | #ebb12f | 155 |  |
| `icon/danger` | #e5484d | #f8696e | 180 |  |
| `icon/orange` | #ff5601 | #ff7b39 | 160 |  |
| `icon/orange-2` | #ff6b00 | #ff8a33 | 1 |  |
| `icon/pink` | #ef0c78 | #fa4a9a | 118 |  |
| `icon/purple` | #7c5cfc | #9f84ff | 12 |  |
| `brand/grad-from` | #1b8ce8 | #1867b6 | 251 |  |
| `brand/grad-to` | #4eb0ff | #1d74c6 | 251 |  |
| `brand/grad-deep` | #1683dc | #145aa3 | 2 |  |
| `brand/grad-deep-2` | #1676d0 | #13569c | 1 |  |
| `status/online` | #1a9f53 | #27b866 | 17 |  |
| `status/pending` | #ffad00 | #f2a516 | 6 |  |
| `status/danger-grad-from` | #e5484d | #c3323a | 4 |  |
| `status/danger-grad-to` | #f47a7e | #cc4048 | 4 |  |
| `chart/brand` | #1b8ce8 | #2b95ec | 1830 | `var(--fu-accent)` |
| `chart/brand-2` | #228fe9 | #3399ee | 105 |  |
| `chart/brand-3` | #2b93ea | #3c9fef | 70 |  |
| `chart/orange` | #ff5601 | #ff6a1f | 780 |  |
| `chart/pink` | #ef0c78 | #f5348c | 771 |  |
| `chart/pink-2` | #f01d82 | #f54795 | 72 |  |
| `chart/magenta` | #f96cd8 | #f27fd9 | 90 |  |
| `chart/green` | #17a673 | #22b981 | 494 | `var(--fu-positive)` |
| `chart/red` | #e5484d | #ee5a5f | 324 | `var(--fu-negative)` |
| `chart/amber` | #d99a00 | #e5a91a | 19 | `var(--fu-warning)` |
| `chart/peach` | #ffc89e | #e9a77a | 249 |  |
| `chart/neutral` | #697386 | #7b878c | 20 |  |
| `chart/grey` | #929292 | #7c878a | 2 |  |
| `chart/track` | #dfe0e5 | #2a393c | 2844 |  |
| `chart/track-2` | #f1f1f3 | #222f32 | 21 |  |
| `chart/track-3` | #e1e2e6 | #2b3a3d | 60 |  |
| `chart/track-4` | #e0e1e6 | #2a393c | 28 |  |
| `chart/grid` | #f5f5f5 | #1c272a | 53 |  |
| `chart/brand-soft` | #b7dfff | #1f4a70 | 1 |  |
| `chart/brand-a16` | #1b8ce8 α16% | #2b95ec α16% | 43 |  |
| `chart/green-a70` | #17a673 α70% | #22b981 α70% | 4 |  |
| `chart/brand-a8` | #1b8ce8 α8% | #2b95ec α8% | 12 |  |
| `chart/amber-a8` | #d99a00 α8% | #e5a91a α8% | 4 |  |
| `chart/brand-a6` | #1b8ce8 α6% | #2b95ec α6% | 2 |  |
| `logo/anthropic` | #191919 | #e6ecee | 2 |  |
| `logo/slack` | #4a154b | #e6ecee | 54 |  |
| `logo/zendesk` | #03363d | #e6ecee | 26 |  |
| `logo/notion` | #000000 | #e6ecee | 4 |  |
| `overlay/emboss` | #ffffff | #ffffff α4% | 76 |  |
| `overlay/logo-ring` | #ffffff | #121b1d | 86 |  |
| `overlay/focus-ring` | #b7dfff | #1d4d77 | 24 |  |
| `overlay/sheen` | #ffffff α25% | #ffffff α7% | 1794 |  |
(Uses are counted on the Foundry Library page only. `icon/black`, `icon/ink`, `border/default-2` and `bg/selected-a60` are used on the Foundry Icons mains and the Dashboard-screen source components.)

## How roles were assigned

- **Text:** one variable per light hex.
- **Icons:** paints inside `Foundry/*`, `Icon/*`, `Iconly/*` or `dots-*` instances, plus small vectors.
- **Borders:** `#e8e8e8` is split three ways: inputs and selects (`border/input`, ≥ 3:1), other controls (`border/control`) and divider lines (`border/line`).
- **White backgrounds:** split into surface, raised (the full-width panels of overlay components), selected (nav item, segment, count), control (buttons, kbd) and input (inputs, selects, checkboxes, radios).
- **`#f5f5f5`:** split into page, hover/highlighted rows (≤ 56 px rows), progress tracks (`surface/track`) and chart grid lines.
- **Translucent paints:** the alpha lives in the variable (`*-aNN`, for example `chart/brand-a8`), bound at paint opacity 1, so fresh instances render correctly.
- **White effects:** the divider emboss, logo ring (spread 2), focus ring (spread 3) and progress-segment sheen are bound to `overlay/*` variables. The spreads were restored after binding.

## QA

Numbers are the WCAG contrast of every visible text and icon vector, plus every border and chart stroke, in each preview instance. Each colour was resolved in Dark against its real composited backdrop. Thresholds: text 4.5:1 (3:1 for large text), icons and inputs 3:1, other borders ≥ 1.15:1. Disabled and dimmed states are allowed 2:1.

| Round | Checks | Fails found | Fixed | Notes |
|---|---|---|---|---|
| 1 | 14,880 (12 frames; Popovers, Feedback, Auth and Showcase were built after this pass and are covered from round 2) + all 300 components viewed in 63 contact sheets (≤ 6 per sheet) | numeric: 4 real (`text/faint` on hovered rows ×2, `border/faint` on a green tint ×2); 6 false positives from text inside donut rings (script fixed); avatar ring cutouts exempt by design. Visual: monochrome logos (Slack, Zendesk, Notion, Anthropic) invisible on dark tiles; highlighted rows in menus and palettes darker than their menu; progress tracks invisible; translucent tints and effect spreads at risk (team learnings) | all | `text/faint` → #87959a, `border/faint` → #283437. Logo variables invert those marks to #e6ecee. Rows → `bg/hover`, tracks → `surface/track`. 12 alpha variables. Spreads restored. Segment sheen → `overlay/sheen` (7% in dark). |
| 2 | 15,895 | 19 (auth brand-rail copy on a light-blue gradient ×2, physical card-face labels ×10, `text/subtle` on a hovered count, ghost-button border 1.15, slider thumb ×3) | 16 | Auth rail and card-face gradients bound to deepened brand stops (`brand/grad-*`). Card-face label alphas raised in dark. `text/subtle` → #8b999e. `border/ghost-a6` dark alpha 9%. |
| 3 | 15,895 | **3** | — | Remaining: slider thumb ring (`chart/brand` stroke on the blue filled track, 1.65:1). Same in light: the thumb is a white disc that stands out from the track. By design, owner to decide. |

Visual round 2/3: every changed component was viewed again (connector grid, add-connector modal, command palette, menus, date picker, usage bars, auth pages, credit card). Light vs dark compare at the top of the preview page.

Preview page check: 300 component instances (Foundry Library has 300 components, 0 component sets) in 14 section frames, plus a Showcase clone and the light/dark compare pair. No overlaps (all frames 200 px apart, verified by bounds). Every frame is bound to `bg/page` with explicit mode Dark. Labels use `text/muted` (≥ 6:1).

## Intentional exceptions (not bound)

- Third-party logo art inside `Brand/*` instances (Gmail, HubSpot, Salesforce, Google, Stripe, Jira, Dropbox and others) and the NetSuite navy tile (`#1a3d6e`, 67). Their colours must not change. Only the four monochrome near-black marks got `logo/*` variables, because they disappeared on dark.
- Payment marks and physical-card art: Visa `#1a1f71`, Mastercard, Amex `#2e77bc`, the card chip gradient and gold strokes, the white card sheens, the Google "G" on the auth pages.
- Brand-hue alpha gradients that already pass on dark: the chart area `#1b8ce8 20→60%` and the wallet area `#1b8ce8 16→0%`.
- Page-level helper nodes (not components): `ingot-copy-marker` and `ingotui-web` text, `Line 1040`, section fills.
- Shadows `#0d0d12` / `#4f4f4f` / black stay as is. Dark leans on surface steps, and they are near-invisible there, as intended.

## Open items for the owner

1. **Slider thumb** (Inspector, Workflow Builder page): the blue ring on the blue track is 1.65:1, the same as in light. The thumb's white fill carries it. Leave, or give the ring a surface colour?
2. **Invoice PDF preview** (Review Queue Document): it renders as a dark page in dark mode. Some products keep document previews white. Currently dark, for consistency.
3. **Auth hero rail** is deepened blue in dark so its white copy reaches about 4.6:1. Light still uses the brighter rail (white text there is about 2.3–3:1, unchanged per "don't change light").
4. **Catalog accent mismatch:** the catalog/brief says teal `#0f766e`, but the Figma library is blue `#1b8ce8`. Dark keeps blue. The site tokens should follow the file.
5. The modal and popover footers (e.g. Alert popover, Date range picker) have square bottom corners in light as well. This was not changed.

## Method notes

Writes went through the Desktop Bridge (`figma_execute`), with scripts served from a loopback server (port 9228). Cloud `use_figma` was read-only (View seat). Scripts: `vars.js`, `bind.js` (role classifier and binder), `fix1.js` / `fix2.js`, `qa.js` (contrast), `audit2.js` (unbound paints), `lightinv.js` (light-inventory diff), `build.js` (preview), `shots.js` (contact sheets). They are kept in the agent scratchpad, not in the repo.

---

## Revision 1 + 2 — neutral dark (owner review 2026-12-02)

The owner rejected brand-tinted dark backgrounds. The teal-graphite Workflows page was the example. Revision 1 (flat #1a1a1a / #232323) was applied, then replaced by **Revision 2, LADDER FINAL**, which adds the Veriq corrections: muted #999999, faint #8f8f8f, divider #222222.

The Dark values below are now **pure neutral (R = G = B)** for every background, surface, border and neutral text or icon variable. Blue stays only on accents: buttons, links, charts, badges, status tints and selected outlines. Light was not touched.

| Role | Variables | Dark (final) |
|---|---|---|
| shell / sidebar / top bar | `bg/page` (sidebar, preview page) | #0b0b0b |
| page / main content | `bg/shell` (new; app main area, auth form side, template pages) | #101010 |
| sunken / table header / footer / code / canvas | `bg/sunken` | #0d0d0d |
| card / panel / control / input | `bg/surface`, `bg/control`, `bg/input` | #161616 |
| card border | `border/default` | #262626 |
| overlay (menu, popover, modal, drawer, toast, tooltip) | `bg/raised` | #1c1c1c |
| hover row | `bg/hover` | #1f1f1f |
| selected (neutral) | `bg/selected` | #232323 |
| neutral chip / track | `bg/neutral-soft`, `surface/track`, `chart/track-*` | #262626–#333333 |
| divider / subtle line / chart grid | `border/divider`, `border/line`, `border/faint`, `border/divider-fill(-2)`, `chart/grid` | #222222 |
| strong border | `border/control`, `border/strong-fill`, `border/connector` | #333333 |
| control border (input, select, checkbox, radio) | `border/input`, `border/control-strong` | #6b6b6b |
| text primary | `text/primary`, `text/strong`, `text/ghost` | #ededed |
| text secondary | `text/body`, `text/control` | #b4b4b4 |
| text muted | `text/secondary`, `text/muted`, `text/nav`, `text/breadcrumb` | #999999 |
| text faint | `text/faint`, `text/subtle`, `text/placeholder` | #8f8f8f |
| icon default / muted | `icon/default`, `icon/strong` / `icon/nav`, `icon/secondary`, `icon/control`, `icon/muted` | #b4b4b4 / #8f8f8f |
| icon faint / subtle / disabled | `icon/faint`, `icon/placeholder` / `icon/subtle` / `icon/disabled` | #777777 / #6e6e6e / #4a4a4a |
| monochrome logos | `logo/*` | #ededed |

### Deviations from the ladder, and why

- **Control border is #6b6b6b, not #666666.** #666666 is 2.97:1 on the #1c1c1c overlay. #6b6b6b passes 3:1 on card, overlay and hover.
- **Ladder overlay border #2e2e2e is not used.** Overlays here already carry their own outer stroke (`border/control`, #333333), which gives 1.36:1 on the page. That is stronger than #2e2e2e, so the overlay border variable was not needed.

### Consistency

- **Shell and content:** the light design is a grey sidebar plus a white main area. In dark that becomes a #0b0b0b sidebar and a #101010 main area, with cards on #161616.
- **Template pages:** their white roots were rebound to `bg/shell`. That covers 16 template pages, the shell and top bar, the auth form sides and the Showcase. This is why the main area is #101010 and not card grey.
- **Cards:** every card in light is `bg/surface`, so it is #161616 with a #262626 border in dark.
- **Overlays:** every overlay is #1c1c1c.

### QA (Revision 2)

**Numeric:** all 15 preview frames, 15,895 checks, 22 flags.
- **12 flags are by design** and were not fixed:
  - Logo tiles have their own #161616 fill, so they stay visible on blue- or amber-tinted rows, but their #262626 outline reads at 1.02–1.04:1 (12 tiles).
- **10 flags are internal dividers** of the "Live" deployment row, drawn on its green tint (1.03:1). The row's green outline carries the separation.
- **Slider-thumb ring:** unchanged from earlier rounds. It no longer flags: it is at or above the 2:1 chart threshold on the new backdrop.
- **Everything else passes:**
  - text ≥ 4.5:1 (faint #8f8f8f is 4.86:1 on selected, 5.27:1 on overlay);
  - icons ≥ 3:1;
  - control borders ≥ 3:1;
  - dividers ≥ 1.06:1 (hairline by design).

**Visual:** every section was re-exported, 64 contact sheets. The look is neutral near-black throughout, with no teal left. Shell darker than content, cards bordered, overlays a step lighter, blue only on accents and charts.

**Light:** re-confirmed. The aggregate inventory diff against the pre-binding inventory is 0 (hex, role, opacity, gradients, effects).

### Note

The cloud copy of the file lagged behind Desktop during this revision: cloud still showed Revision 1 values when I checked. So the numeric QA was run in two ways:
- in Desktop through the Bridge, for part of the run;
- in cloud with the live Dark values substituted.

Figma Desktop has to finish autosaving for the owner to see the final values in the browser.
