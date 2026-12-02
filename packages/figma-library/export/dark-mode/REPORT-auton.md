# Auton: Dark mode report (Figma phase)

File: Auton `Q7K7Ix4KwJryX5XvLhaCZg` · done 2026-12-01
Preview page **Foundry Library · Dark** (`283:43625`): https://www.figma.com/design/Q7K7Ix4KwJryX5XvLhaCZg/?node-id=283-43625

## What changed

- **Collection `Color`** (`VariableCollectionId:277:33291`) has 2 modes: **Light** (`277:0`) and **Dark** (`277:1`).
  - **150 variables.** That count includes 22 alpha variables (`*-aNN`) for translucent paints. 13 unused base variables were removed.
  - **Scopes:** every variable has an explicit scope.
  - **Descriptions:** each reads `Light #hex · N uses`.
  - **Code syntax:** WEB `var(--fu-…)` is set where a `--fu-*` token exists:
    - page, surface, raised, sunken, hover
    - line, line-strong
    - ink, body, muted, faint
    - accent, accent-soft, accent-ink, accent-text
    - positive, positive-text, positive-soft
    - negative, negative-text, negative-soft
    - warning, warning-text, warning-soft
- **Paints bound.** Order: Foundry Icons (113 icon components), then the 37 Page 1 main components that Foundry Library depends on, then all 15 Foundry Library sections, then instance-sublayer overrides.
  - **Foundry Library:** 17,438 visible solid paints are bound, with **0 unbound left**.
  - **Promo gradient:** 112 gradient stops in the sidebar "Upgrade to Pro" card are bound.
  - **Inner highlight:** 778 white `INNER_SHADOW` effects are bound to `effect/inner-highlight`. Light is white at 50%; Dark is white at 6%, otherwise it would glow on dark. Spread was kept (all spreads were 0).
  - **Left unbound on purpose:** brand-hue gradients (wallet ring, card face, gold chip, pastel credential-health bar; they read fine on dark), shadows (dark mode relies on surface steps), and raster images.
- **Translucent paints.** A bound paint renders with `paint.opacity`. Binding to a variable sets that opacity from the variable's alpha. If you force opacity to 1 after binding, the paint renders solid (I checked this by exporting pixels).
  - So every translucent paint is bound to an alpha variable with `paint.opacity = alpha`. Examples: status borders at 20/40/50/60%, `brand/soft-a14`, `chart/blue-a85/a90`, `brand/gold-a55/a60`.
  - Audit: 0 paints where paint opacity and variable alpha disagree.
- **Light stays the same.**
  - The pre-binding inventory (hex + opacity per node) for Drawers, Modals, Templates and Auth (6,675 paints) has **0 differences** after binding.
  - All other sections: stored paint colour equals the variable's Light value, **0 differences**.
  - 5 before/after light screenshots (KPI, Toast, Agents table, Wallet card, Register agent modal): max 3/255 on 5 px or fewer (anti-aliasing).
- **New layers (the only structural change).** I added 3 rectangles named `Dark dim (darken)`:
  - `286:88459` inside Page 1 `Shell/Sidebar`.
  - `286:88460` and `286:88461` inside the local sidebar copies on Foundry Library.
  - Each uses blend **DARKEN** with `overlay/image-darken` (Light #ffffff, which changes nothing; Dark #161f33). This hides the light raster "ghost cards" image behind the sidebar deploy-agent card in Dark.
  - No existing ids, names or geometry changed.
- **Other fixes made during QA:**
  - The three "Dot" step indicators (`169:32635`, `169:32740`, `258:42251`) were wrongly on `chart/blue`. They now use `brand/primary`.
  - Dark border values were raised.
  - Negative soft and text were retuned so the dimmed "Revoked" badge is not worse than in Light.

## Dark palette (Auton control room: blue-black navy, crisp signal lines, blue #328ff9 family)

| Token | Light | Dark |
|---|---|---|
| bg/canvas (section) | #f4f4f2 | #070b15 |
| bg/page | #fafafa | #0a0f1c |
| surface/card | #ffffff | #111829 |
| surface/raised (modals, drawers, menus, popovers, tooltips) | #ffffff | #182136 |
| surface/control (bordered buttons, inputs, chips ≤48 px) | #ffffff | #1b2439 |
| surface/subtle · subtle-raised | #fafafa | #161f33 · #1c253b |
| surface/tile · tile-raised | #f4f6f8 | #1a2338 · #222c44 |
| surface/pill · muted · hover-raised | #fbfbfb · #f5f5f5 · #f5f5f5 | #1b2439 · #1b2438 · #232d46 |
| surface/selected | #f5f9ff | #132443 |
| surface/inverse (selected dark chip, logo tile) | #222222 | #e6ebf4 |
| brand/primary (white label 4.57:1) | #328ff9 | #2a74d9 |
| brand/soft-a14 | #328ff9 @14% | #4d9cff @14% |
| brand/logo-mark | #212121 | #e6ebf4 |
| text strong / primary / primary-2 | #111 / #222 / #333 | #eef1f7 / #e4e8f0 / #d3d9e4 |
| text secondary / secondary-2 / tertiary | #444 / #555 / #666 | #bcc4d2 / #adb6c6 / #9ea8ba |
| text muted / muted-2 / disabled | #777 / #888 / #ced0d1 | #949eb1 / #8b96aa / #566179 |
| text/accent · negative · positive | #328ff9 · #f14c43 · #2db475 | #7fb0ff · #ff8a82 · #4fd18f |
| icon default ramp | #000…#888 | #dce1ea…#8792a7 |
| icon/accent · negative · positive | #328ff9 · #f14c43 · #07bc6d | #5aa7fb · #ff6b63 · #34d58a |
| border subtle / default / chip / control | #eff1f2 / #e2e4e5 / #f1f1f1 / #e7e9eb | #2f3a57 / #323e5b / #35415f / #384562 |
| border input / strong (≥3:1) | #e7e9eb / #d7d9db | #6a7792 |
| border/focus | #328ff9 | #4d9cff |
| status info soft / text | #ebf6ff / #0a2447 | #122c55 / #8cc2ff |
| status warning soft / text | #fffaeb / #472c09 | #33260c / #f6c662 |
| status positive soft / text | #edfbf3 / #073b22 | #0e3223 / #6fdca5 |
| status negative soft / text / fill | #fff5f5 / #470909 / #f14c43 | #2b1114 / #ffb4ae / #d63a32 (white 4.66:1) |
| status violet soft / text | #f4f1fe / #24165e | #261e47 / #c3b5ff |
| chart blue / red / green / amber / violet / cyan | #328ff9 / #f14c43 / #07bc6d / #ffce7d / #8267e9 / #3fd6f1 | #4a9dff / #ff5f57 / #22c97f / #ffc864 / #9a84ff / #4fdcf5 |
| chart/track | #fafafa | #1f2940 |
| logos: GitHub / Slack / AWS ink / Stripe / Dropbox | #181717 / #4a154b / #2a353d / #635bff / #0061ff | #f0f3f8 / #c58bc7 / #e6e9ee / #7a73ff / #3d86ff (other brand logos unchanged) |
| promo gradient (sidebar Upgrade card) | #8fe8e0 / #d6f5fa / #87b2fa + teal and blue glows | #0f3b40 / #102a3f / #1c3c7a + deep teal and blue glows |
| effect/inner-highlight | #fff @50% | #fff @6% |

The full list of 150 variables is in the file.

## Preview page

- **Page:** `Foundry Library · Dark` (`283:43625`).
- **Top of page:** "Compare · Light vs Dark" (`283:43626`). Left column forced to Light, right column to Dark: KPI, Toast, Register agent modal, Agents table.
- **Section frames:** 14, one per Foundry Library section in library order. Each has fill `bg/page`, explicit mode Dark, and a wrapped grid with a label above each instance.
- **Coverage:** **287 instances = 287 Foundry Library components.** There are no component sets, so 287 is also the total including variants.
- **Checks:** no empty items, no overlapping frames (stacked 240 px apart), labels use `text/muted`.
- **Not on the page:** the `Auton / Showcase` section, because it contains no components.

## QA rounds

Numbers come from a script that checks every visible text and icon vector in every preview instance:
- The text or icon colour and its backdrop are resolved in Dark. The backdrop includes ancestor fills plus lower-z siblings under the node's centre.
- Thresholds: text 4.5:1 (3:1 for large text), icons 3:1, input and strong borders 3:1, other borders at least 1.2:1.
- Rows dimmed by layer opacity in the source design, and disabled tokens, are counted as disabled (they need at least 2.0:1 and must not be worse than Light).
- Every check also reports the Light ratio.

| Round | Nodes checked | Text / icon fails | Border fails | Unbound in preview | Pure #fff text | Fixed before next round |
|---|---|---|---|---|---|---|
| 1 | 22,105 | 46 | 27 | 0 | 0 | 1 real colour bug (Dot steps); dimmed Revoked badge 3.73 vs light 4.51; 40 opacity-dimmed rows moved to the disabled class (dark ratio ≥ light in all of them); 1 measurement artifact (icon glyph overlap); 26 borders below target |
| 2 | 22,105 | 0 | 2 (subtle 1.14 and 1.19) | 0 | 0 | subtle border lifted again |
| 3 | 22,105 | **0** | **0** | **0** | **0** | none |

- **Round 3 counts:** 5,735 text nodes, 4,035 icon vectors and 2,288 borders. 84 dimmed nodes are all at least 2.3:1.
- **Dimmed nodes darker than Light:** 3 "Denied" labels sit at 5.69:1 against 6.24:1 in Light. They are still above 4.5:1.

**Eyes:** I looked at every section in dark.
- **Templates:** all 8, at full size.
- **Contact sheets:** Navigation, Headers, KPI, Forms, Menus, Popovers, Feedback, Cards, Tables, Charts, Drawers, Modals, Auth.
- **Close-ups:** Sidebar, Add card modal and the Compare frame.
- **States I checked:** hover, focus input, disabled and dimmed rows, error and danger rows, selected chip and row, on/off toggles and checkboxes, the charts (stacked event bars, legends, credential-health gradient, progress bars), the wallet ring and the card face.
- **Found and fixed:** the light raster ghost-card image in the sidebar, the Dot steps, and borders too faint on tab tracks and tiles.

## Open items (owner to decide)

1. **Rows dimmed by layer opacity** (layer opacity 0.5–0.7 in the source, e.g. "approved" approver, "not evaluated" policy steps, Owner role row, "gmail.modify" blocked permission).
   - They are below 4.5:1 in both modes, by design.
   - In Dark they are 2.3–4.3:1, and every one is better than in Light (1.7–3.2:1).
   - I did not change node opacity because that would change Light.
2. **Pre-existing code layer** `202:42080` ("Code 1", a CODE_INSTANCE) inside `Forms/Settings nav, Notifications` (`169:48642`).
   - The cloud renderer draws it as a 1634×982 white box in both modes.
   - It was there before this work and I did not touch it. Remove it if it is a leftover.
3. **Raster logos** in the sidebar deploy-agent card (GitHub image 21×21, AWS image 26×16) keep their own light background in Dark. They are images, so they can't take variables.
4. **Primary button:**
   - In Dark it is #2a74d9 with a white label at 4.57:1.
   - Light #328ff9 is only 3.26:1. I left Light unchanged, as the brief requires.
5. **Sidebar shade:** the sidebar root (#fafafa at 243 px wide) maps to `surface/subtle` #161f33. In Dark it is a touch lighter than the main content (#111829), the reverse of Light, where the sidebar is the darker grey.
6. **Per-mode alpha does not work.** Figma renders a bound paint with its paint opacity, so a translucent paint keeps the same alpha in both modes.
7. **New layers:** the 3 `Dark dim (darken)` rectangles are the only nodes I added to library components.

## Scripts and state

The Bridge scripts are kept in plugin clientStorage under these keys: `auton-lib`, `auton-bind2`, `auton-audit`, `auton-fixop`, `auton-qa`, `auton-preview`. Resume notes are in the scratchpad `STATE.md`. No git commits, no deploys.

## Revisions 1 and 2: neutral dark ladder (owner review, 2026-12-02)

The navy palette in the table above has been **replaced**. Every background, surface, border and neutral text or icon variable is now pure neutral grey (R=G=B) on the final Linear-style ladder:
- REVISION 2 in BRIEF.md.
- Plus the 3 ladder corrections from Veriq's QA: text muted #999999, faint #8f8f8f, subtle border #222222.

Brand colour stays only on accents: primary buttons, links, focus, charts, status tints, checkboxes and toggles. Only Dark values changed.

### Final Dark values for neutral tokens

| Token (Light) | Dark |
|---|---|
| bg/canvas, bg/page: shell, sidebar, preview cells (#f4f4f2, #fafafa) | #0b0b0b |
| surface/panel (new): main content panel of the 9 templates (#ffffff) | #101010 |
| surface/card, surface/control, subtle-2/3 (#ffffff, #fcfeff, #fcfcfc) | #161616 |
| surface/raised: modals, drawers, menus, popovers, tooltips (#ffffff) | #1c1c1c |
| surface/subtle, subtle-4, muted: sunken, header bands, tab track (#fafafa, #f8fafc, #f5f5f5) | #0d0d0d |
| surface/subtle-raised: sunken inside an overlay (#fafafa) | #171717 |
| surface/tile · tile-raised: neutral chip and avatar tiles (#f4f6f8) | #262626 · #2e2e2e |
| surface/pill, count, hover-raised (#fbfbfb, #eef0f2, #f5f5f5) | #262626 |
| surface/selected · selected-2 (#f5f9ff, #f8fbff) | #232323 · #1f1f1f |
| surface/inverse, brand/logo-mark (#222222, #212121) | #ededed |
| border/subtle family: subtle, subtle-2/3/4, white | #222222 |
| border/default, divider, divider-2 | #2a2a2a |
| border/chip, pill, control, dashed | #333333 |
| border/input, border/strong: inputs, checkbox, radio (≥3:1 on card and overlay) | #707070 |
| text strong/primary · primary-2 · secondary · secondary-2 · tertiary | #ededed · #d4d4d4 · #b4b4b4 · #a6a6a6 · #9a9a9a |
| text/muted · muted-2 (faint) · axis · disabled | #999999 · #8f8f8f · #8f8f8f · #575757 |
| icon strong · primary · default/base · secondary · tertiary · muted · muted-2 · disabled | #ededed · #c4c4c4 · #b4b4b4 · #a6a6a6 · #8f8f8f · #8a8a8a · #858585 · #575757 |
| chart/track · control/track-off | #262626 · #333333 |
| promo card gradient stops and glows (sidebar "Upgrade to Pro") | neutral #161616–#2e2e2e, so no tint is left |
| overlay/image-darken: hides the light ghost-card image in Dark | #0b0b0b, the sidebar shell value |

### Changes beyond the values

- **Bindings changed (Light values identical, #fafafa and #ffffff):**
  - 3 sidebar root frames now bind to `bg/page` instead of `surface/subtle`: `19:447` Shell/Sidebar and the local copies `169:32267` and `169:50064`. In Dark the sidebar is now the shell value #0b0b0b.
  - 9 template "Content" panels (1173×966) moved from `surface/card` to the new `surface/panel`. That gives shell #0b0b0b, then panel #101010, then cards #161616.
- **Consistent surfaces:** every card-like white surface resolves to #161616 and every page or canvas grey resolves to #0b0b0b. Every preview cell sits on `bg/page`.
- **Small deviations from the ladder, each needed to pass a check:**
  - `border/default` is #2a2a2a instead of #262626, so it stays visible inside overlays (#1c1c1c).
  - Control borders are #707070 instead of #666666, to keep ≥3:1 on overlay and tile surfaces.
  - Neutral tiles are #262626 so icon tiles still show on selected rows.
  - `status/positive-soft` is now #0b2a1d instead of #0e3223, so faint line numbers on green diff rows reach 4.5:1. That is a status tint, not a background.
- **Dark dim sidebar layers:** checked against the new shell. DARKEN with #0b0b0b hides the light ghost-card image completely, and the card in front reads as a bordered #161616 card. Checked with a local export.

### QA after the revision (full numeric run on all 287 components, run until clean)

| Pass | Fails found | Fixed with |
|---|---|---|
| Rev 1, pass 1 | 10 text (faint text on hover or green tint), 12 disabled icons, ~120 borders (#6b6b6b control border at 2.84, hairlines below 1.2) | lighter control border, faint text, disabled, hairlines |
| Rev 1, pass 2–3 | 1 tile hairline on a selected row | border lift. Rev 1 ended at 0. |
| Rev 2, pass 1 | 5 `border/default` inside overlays at 1.13; 14 disabled "—" at 1.86; 3 tile borders on selected rows | border/default #2a2a2a, disabled #575757, tiles #262626 |
| Ladder corrections | 6 faint line numbers on the green diff rows at 4.33 | positive-soft #0b2a1d |
| **Final** | **0 text/icon fails, 0 border fails, 0 disabled below 2.0, 0 unbound, 0 pure-white text** across 22,105 nodes | none |

- **Border thresholds in this revision:** 1.05 for the ladder's subtle hairlines and 1.15 for default borders. The owner's ladder defines cards by a 1px hairline, so subtle borders on cards are intentionally about 1.1–1.2:1.
- **Visual pass (local Desktop exports, final values):**
  - Templates: all 8.
  - Section sheets: Navigation, Auth and payments, Cards and panels, Popovers.
  - Close-up: the sidebar.
  - Result: neutral Linear-style shell, panel, card and overlay steps; no brand-tinted backgrounds left; status pills, charts and primary buttons keep their colour.
- **Light re-confirmed:** 0 differences on the 6,675 pre-inventoried paints, 0 colour-vs-Light differences on all 17,436 bound paints, 0 unbound paints on Foundry Library.

### Variables

151 in total: 150 from before plus `surface/panel`.
