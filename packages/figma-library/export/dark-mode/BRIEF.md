# Ingot UI — Dark mode, Figma phase (brief for every system agent)

Owner promise: dark mode is the first update after launch. Phase 1 = the Figma files only. The site comes later, after the owner reviews.

## What exists today (checked 2026-12-01)

- 9 system files, each with a **"Foundry Library"** page (sections `<System> / <Category>`, components named `<System>/<Category>/<Name>`) and a **"Foundry Icons"** page (local icon components `Foundry/<name>/<style>`).
- **No local variable collections in any file.** Nearly every colour is a hard-coded hex. Axon (48 paints) and Vantage (553 paints) have paints bound to *remote/library* variables — rebind those to the new local collection too.
- The site export (`export-rest.mjs`) reads only the page named exactly `Foundry Library`. Never rename it, never move components off it, never change component names, ids or geometry.

| System | File key | Comps | Character (light) |
|---|---|---|---|
| loopo | lBBGdEStjKRYnwrTdJs1T3 | 348 | warm analytics, orange #fd4b23, soft hairline cards, pill buttons |
| auton | Q7K7Ix4KwJryX5XvLhaCZg | 287 | automation control room, blue #2563eb |
| mailpulse | HO8FIKAQjZlHdfM65hYYis | 310 | violet #7c53f9 newsletter growth, square heat cells, dual-tone icons |
| axon | s8dzTyDpYzwDoDkqPekxXk | 300 | dense data, calm chrome, teal #0f766e, full brand book in file |
| veriq | PB3XpCt9pnD9EiJfqXAiN3 | 263 | trust and verification, indigo #4f46e5 |
| vantage | nG9LOj0Kw0l4iD7sSXFmc9 | 397 | admin at a glance, rose #e11d48 (some parts already dark — keep them working in both modes) |
| montra | toYI6MQsdYYU5sQvHPWTdY | 350 | business finance, neutral greys, blue series #4996fe |
| spendix | LIk6T8Wj1vA1m7P3xSNCl5 | 265 | spend control, slate type, blue #2563eb, Manrope |
| abotix | Wbmq8H1cYhZN0uX1YdppR2 | 179 | AI security ops, blue #1666f4 |

## Each system keeps its own dark character (never one dark recipe recoloured)

| System | Dark world | Page / surface / raised (starting point, tune by eye + contrast) | Accent in dark |
|---|---|---|---|
| loopo | warm charcoal, ember warmth in neutrals | #141210 / #1c1a18 / #252220 | orange lifted, e.g. #ff6a45; soft = deep ember tint |
| mailpulse | violet ink, plum-tinted neutrals | #100e17 / #18151f / #211d2b | violet lifted, e.g. #9575ff |
| auton | control room: blue-black navy, crisp signal lines | #0a0f1c / #111829 / #182136 | #3b82f6 / text #7fb0ff |
| axon | deep teal graphite, very calm, low contrast chrome | #0c1413 / #121c1b / #182524 | teal lifted #14b8a6 / text #5eead4 |
| veriq | indigo night, trustworthy and cool | #0d0e1a / #141626 / #1c1f33 | #6366f1 / text #a5b4fc |
| vantage | neutral zinc with rose signal | #0f0f11 / #18181b / #212125 | #f43f5e / text #fb7185 |
| montra | true neutral grey, calm finance, quiet | #111213 / #191a1c / #222326 | blue series lifted #5aa2ff |
| spendix | slate (blue-grey) like slate-950/900/800 | #0b1120 / #111a2e / #1a2540 | #3b82f6 / text #93c5fd |
| abotix | SOC console: near-black blue, sharp alert colours | #07090e / #0d1118 / #141a24 | #3d84ff / text #8db8ff |

These are starting points. Decide final values from the system's own light palette (its greys' temperature, its accent family) and the contrast numbers.

## Method (per file — your file only)

1. **Inventory** (read-only). On Foundry Library + Foundry Icons + any page that holds a main component used inside a Foundry Library component (instances' mainComponent on other pages — e.g. Button/Primary on a screens page). Count every visible SOLID paint by (hex, role) where role ∈ `bg` (frame/rect fill, the big containers), `surface` fills of small shapes, `text` (TEXT fills), `icon` (fills/strokes of vectors inside icon instances or vector glyphs), `border` (strokes of frames/rects/lines), `chart` (bars, lines, areas, heat cells, legend swatches), `on-brand` (white/light content sitting on an accent fill). Also gradients (stop colours) and effects. Set `figma.skipInvisibleInstanceChildren = false` for audits.
2. **Collection.** Create ONE local collection named **`Color`** with modes **`Light`** (rename the default mode) and **`Dark`**. One variable per (light hex, role) — or split further when the same hex+role needs two different dark values (e.g. white card vs white toggle knob). Semantic names in groups: `bg/*`, `surface/*`, `border/*`, `text/*`, `icon/*`, `brand/*`, `on-brand/*`, `status/*`, `chart/*`, `overlay/*`. Same-role different hexes get distinct names (`text/secondary`, `text/secondary-2`, …). Scopes always explicit (text → `TEXT_FILL`; bg/surface → `FRAME_FILL`,`SHAPE_FILL`; border → `STROKE_COLOR`; icon → `SHAPE_FILL`,`STROKE_COLOR`; chart → `SHAPE_FILL`,`FRAME_FILL`,`STROKE_COLOR`). Description: `Light #xxxxxx · <count> uses`. Where it matches a `--fu-*` token name, set WEB code syntax `var(--fu-…)`.
3. **Light stays pixel-identical.** Every Light value = the exact original hex. Paint opacity, visibility and blend mode must be kept: assign the bound paint, then reassign with the original `opacity` in a second pass (Figma resets bound-paint opacity to 1). Gradient stops: bind via `boundVariables:{color: figma.variables.createVariableAlias(v)}` on each stop, alpha inside the variable value — do this for neutral/white/grey fades and any gradient that would look wrong on dark; brand-hue gradients may stay as is only if they pass in dark.
4. **Bind everything.** Order: main components on other pages and Foundry Icons first, then Foundry Library components, then instance sublayers that still have an unbound (overridden) paint. Don't add overrides to instance sublayers that already inherit a binding. TEXT nodes: load fonts first (`getStyledTextSegments(['fontName','fills'])`, `loadFontAsync` each); mixed fills → `setRangeFills` per segment. If a font is missing (`hasMissingFont`) note the node and skip, don't substitute fonts. Re-bind remote-library-bound paints to the local variables.
5. **Dark values.** Elevation: page darkest, cards one step lighter, popovers/modals/menus lighter still; never #000000 page and never #ffffff body text (use ~#ececec-ish tuned to the system). Borders/dividers stay visible (subtle ≈ 1.3–1.6:1 vs its surface, inputs/controls ≥ 3:1). Text on its real background ≥ 4.5:1 (≥ 3:1 for ≥ 24px or ≥ 18.66px bold), icons and UI boundaries ≥ 3:1, disabled can be lower but still legible. Accent keeps the brand hue; lift lightness for text/links; buttons with white labels should reach 4.5:1 in dark where the brand allows (note it if not). Status soft backgrounds become deep tints, status text lighter tints. Chart series keep hue identity, lifted for dark, still distinguishable from each other; gridlines quiet but visible. Shadows: dark mode leans on surface steps, not shadows.
6. **Dark preview page.** Create page **`Foundry Library · Dark`** (only once; reuse if it exists). For each Foundry Library section, a frame named like the section, fill bound to `bg/page`, explicit mode `Dark` (`frame.setExplicitVariableModeForCollection(collection, darkModeId)`), holding an instance of every component (every variant of component sets, in a wrapped grid with labels) — this is what the owner reviews. Put a small light/dark pair of 2–3 hero components at the top of the page for comparison.
7. **QA — 3 rounds, component by component.** Each round:
   - **Numbers for every component** (script): for every visible TEXT and icon vector in each preview instance, resolve its dark colour and the nearest ancestor solid fill in dark (walk up; include the section frame) and compute the WCAG ratio against the thresholds above; list borders below threshold; list any paint still unbound (hard-coded) anywhere on Foundry Library; list pure #000 / #fff where it shouldn't be; elevation order of nested surfaces.
   - **Eyes for every component**: screenshot every component in dark (contact sheets of ≤ 6 per screenshot at a readable scale, or one each for big ones/templates) and look for: wrong brand feel, invisible dividers, unreadable charts, light-only leftovers (white chips, light gradients, white image frames), state variants (hover, focus, pressed, disabled, error, selected) clearly distinct, alignment unchanged.
   - Fix, then next round. Round 3 must be clean or list exactly what's open and why.
   - Also confirm Light did not change: compare 5 random components' light screenshots before/after binding (take the "before" shots at the start).
8. **Report** to `packages/figma-library/export/dark-mode/REPORT-<system>.md`: collection stats (vars, bound paints, unbound left), the dark palette table (token → light → dark), per-round QA numbers (fails found/fixed), every open item, preview page node id + link `https://www.figma.com/design/<key>/?node-id=<id>`.

## Rules

- Touch only your own file. Don't create new files. Don't change the light look, names, layout or ids.
- Icons: Hugeicons style already in file; stroke stays 1.5. No decorative dots.
- Keep each `use_figma` call bounded (process a section at a time; large sections in slices) and retry-safe; return ids/counts.
- Shared learnings: append any Figma API gotcha you hit (short) to `/Users/muhammadjubayer/Library/Application Support/Claude/side-session-notes/local_4911a120-5fd1-4bbd-8278-909a9a05eae5/dark-mode-learnings.md` and read it before each phase — 8 other agents are doing the same thing in other files.
- No git commits, no deploys, no site code.

## QA bar (owner, 2026-12-01: "QA ekdom bhalo kore korte hobe, na hole jhamela")

- Round 3 ends with **zero** numeric fails, or every remaining one is listed with a reason the owner can decide on. "Mostly fine" is not done.
- Every component is looked at in dark, not only sampled: contact sheets of ≤ 6, then a full-size close-up of every component that has any numeric flag, any chart, any gradient, any image, any state variant set, and every template/page.
- Light must be unchanged everywhere: after binding, resolve every bound paint's Light value and compare with the pre-binding inventory (hex + opacity per node); 0 differences allowed. Plus the 5 before/after screenshots.
- Check the Dark preview page itself: no empty frames, no overlapping instances, labels readable, every component present (count = Foundry Library count incl. variants).
- Keep `STATE.md` in your scratchpad folder updated after every phase (done / next / ids), so a fresh agent can resume after a session limit without redoing work.

## REVISION 1 (owner, 2026-12-02) — neutral dark backgrounds, consistent component backgrounds

Owner feedback after reviewing: "backgrounds made from brand-colour shades are an old style — nobody designs like that now". Every system's Dark mode used brand-tinted neutrals (teal graphite, navy, plum ink, warm charcoal, slate). That is WRONG.

**Rule: in Dark, every background/surface/border/neutral-text colour is pure neutral grey (R=G=B), taken from Vantage's original dark look.** Brand colour stays ONLY on accents (buttons, links, charts, badges, icons, status tints, selected indicators). No brand hue in shell, page, sidebar, top bar, cards, panels, modals, drawers, popovers, menus, tooltips, table rows, inputs, dividers.

Reference ladder (Vantage original, use for ALL systems — same values everywhere):

| Role | Dark |
|---|---|
| sunken / inset / footer / code block | `#191919` (deepest inset `#171717`) |
| page / app shell / sidebar / top bar | `#1a1a1a` |
| card / panel / component surface | `#232323` |
| hover row / hover item | `#2a2a2a` |
| selected (neutral) | `#2e2e2e` |
| overlay (popover, menu, dropdown, modal, drawer, toast, tooltip) | `#262626` with border `#333333` |
| border subtle / divider | `#2a2a2a` |
| border default | `#2e2e2e` |
| border strong | `#3a3a3a` |
| control border (input, checkbox, radio, select) | `#6b6b6b` (≥3:1 on card) |
| text primary | `#ededed` |
| text secondary | `#c4c4c4` |
| text muted | `#a1a1a1` |
| text faint (must still pass 4.5 on card) | `#8f8f8f` |
| icon default / muted | `#c4c4c4` / `#a1a1a1` |
| neutral chart track / grid / empty cell | greys between `#2a2a2a` and `#3a3a3a` |

**Consistency rule:** every component in Dark sits on the same surfaces as in the dashboard. All light near-white card surfaces (#ffffff, #fefefe, #fdfdfd, card-like #fafafa…) map to the ONE card value `#232323`; all light page/canvas greys map to the ONE page value `#1a1a1a`. No two components that are cards in light may end up different tones in dark. Every preview cell sits on `bg/page`. Components that have a card background in light keep it in dark; components without one show on page — no mixed/half backgrounds.

Brand-coloured soft tints (status pills, accent-soft chips, selected-tab underline) are allowed. Brand-filled buttons stay brand. Light mode stays pixel-identical (only Dark values change).

After the change: rerun the full numeric QA (text/icon/border on every component) and a visual pass of every section; fix fails with neutral greys, never by re-tinting backgrounds.

## REVISION 2 — LADDER FINAL (2026-12-02, from Linear / Notion / Cursor / Mintlify dark modes)

Owner felt the flat #1a1a1a/#232323 grey was "odd". Measured references (Mobbin, pixel-sampled):
- Linear: shell/sidebar #060606, inset content panel #0e0e0e, cards/hover rows #161616–#181818. Near-black, tiny steps, separation by 1px borders.
- Notion: page #191919, sidebar #202020, callouts ~#2a2a2a.
- Cursor: page #141414, cards #181818 + border. Mintlify: #0a0a0a page, bordered cards.
Pattern: darker base, small lightness steps, cards defined by a hairline border + a small lift (not by a big grey fill), overlays a step lighter with border + shadow. All pure neutral (R=G=B).

**Final dark ladder (all 9 systems, Dark mode values):**

| Role | Dark |
|---|---|
| app shell / sidebar / top bar (outermost) | `#0b0b0b` |
| page / main content area | `#101010` |
| sunken / inset / code block / table header band | `#0d0d0d` |
| card / panel / component surface | `#161616` + border `#262626` |
| hover row / item | `#1f1f1f` |
| selected (neutral) | `#232323` |
| overlay: popover, menu, dropdown, modal, drawer, toast, tooltip | `#1c1c1c` + border `#2e2e2e` (+ dark shadow) |
| border subtle / divider | `#1f1f1f` |
| border default (cards, inputs-at-rest decorative) | `#262626` |
| border strong | `#333333` |
| control border (input, select, checkbox, radio) | `#666666` (≥3:1 on card) |
| text primary | `#ededed` |
| text secondary | `#b4b4b4` |
| text muted | `#8f8f8f` |
| text faint (≥4.5 on card and overlay) | `#858585` |
| icon default / muted | `#b4b4b4` / `#8f8f8f` |
| chart grid / track / empty cell | `#1f1f1f` – `#2e2e2e` |
| skeleton / neutral chip fill | `#1f1f1f` / `#262626` |

Rules: shell darker than content; if a light design has a grey shell with a white content panel (Linear-style), dark keeps that: shell #0b0b0b, panel #101010 with border #1f1f1f. Cards always #161616 with border #262626 — same for every component. Brand colours only on accents. Text on brand fills keeps its passing values.

Ladder corrections after Veriq QA (apply everywhere): text muted `#999999`, text faint `#8f8f8f`, divider/border subtle `#222222`.
