# Dark live previews — pilot: Abotix (2026-12-02)

Figma file `Wbmq8H1cYhZN0uX1YdppR2` ("Abotix 2"), 179 components (170 library + 9 templates; matches the 179 light previews).

## Result
- **171 / 179 dark previews pass pixel QA ≥ 99**: min 99.2, mean 99.94, 140 at 100. They are written as
  `apps/web/public/library-preview/abotix/<slug>.dark.html`.
- **Manifest** `apps/web/lib/dark-previews.json`: merged into the existing `{}`, so it now holds 171 Abotix slugs set to `true`.
- **Dark TSX**: `packages/figma-library/export/out-dark/abotix/<slug>.dark.tsx`, 179 files. The 171 that passed are copy-ready: icons are inlined, the brand text is updated and the dark card surface is added, the same steps the light `.txt` files get.
- **Dark data**: `packages/figma-library/export/data-dark/abotix/` holds `<id>.json` (tree), `<id>.png` (dark Figma 1x), `.render.png`, `.diff.png`, `qa.json`, `pairs.json` (main → dark instance) and `vars.json` (colour variables per mode).
- **Light data was not touched.** Nothing in `data/`, `out/`, `public/library`, `public/library-code`, the light `*.html`, `figma-items.json` or `figma-code.json` is newer than the brief. The Figma file is unchanged: clip flags were turned off for each export and turned back on, and all 13 `Grid` frames were verified clipped afterwards.

Each dark page has the same shape as its light page: `<style>` in the head, the component inside `#c`, the same padding and the same card-surface padding. Two additions, as the coordinator asked:
- `<meta name="color-scheme" content="dark">`
- `:root{color-scheme:dark}`

The body background stays transparent.

## Method
1. **Pairs and variables (`dark-pairs.js`, run in the Bridge).** It maps every Foundry Library main component to its instance on the `Foundry Library · Dark` page. It only searches top-level frames that set a variable mode explicitly, which skips the mixed "Hero · Light vs Dark" frame. It also dumps the colour variables per mode name. Abotix: 179 pairs, no duplicates, no size differences.
2. **Paint resolution check.** On the dark instances, `paint.color` and `opacity` already hold the Dark values, so no `resolveForConsumer` rewrite is needed.
   - Exploratory checks: 7,900 bound fills, strokes, gradient stops and effect colours gave 0 mismatches against `resolveForConsumer(node)`. Across 20,678 bound solid paints, including text segments, the variable alpha equals the paint opacity in every case.
   - `dark-pairs.js` now repeats this check on every run: 6,037 paints, 0 mismatches.
3. **Serialize (`serialize.js` with `args.dark`).** It serializes the dark instance and saves it under the main component's id, with the root type set to COMPONENT so trees match the light export. It posts to its own receiver, `receive-dark.mjs`, on 127.0.0.1:9227 only. That receiver was stopped at the end.
   - **Dark-specific fix:** the `Grid` frames on the dark page clip their children. For 13 components (drawers, modals, popovers, menus) this cut the shadow out of the render bounds and out of the PNG. The serializer now turns off clipping on the instance's ancestors for that one export, then restores it in a `finally`. This raised those 13 from scores of 90.9–98.8 to 99.7–100.
4. **QA (`qa.mjs --dark`).** Same scoring as light, with one dark-equivalent change:
   - Transparent pixels are flattened onto `--bg` (default `#161616`, the site's dark tile colour) instead of white.
   - "Ink" means "more than 15 levels away from that colour", the same tolerance as the light rule `sum < 750`.

   Without this, every dark pixel would count as ink and inflate scores.
5. **Regen (`regen.mjs --dark`).** Rewrites `out-dark/<sys>/<slug>.dark.tsx` with hosted image URLs, as regen does for light. The 9 template pages use the one picture, which is already hosted in `public/library-img`.
6. **Finalize (`library-finalize.mjs --dark --systems=abotix`).**
   - Renders `<slug>.dark.html` only for slugs that scored ≥ 99 and have a light preview, and deletes stale dark files.
   - Merges the manifest: a system's slugs are removed first, then the passing ones are added back.
   - Writes the copy-ready dark TSX.
   - Dark card surface: each light card colour is looked up in `vars.json`, using the first mode as the light value. Fill priority is `bg/surface` first; hairline priority is `border/default` first. For Abotix the card becomes `#161616` with a `#262626` hairline, replacing `#ffffff` / `#ececec`.
   - It does not run the light steps and does not touch `_rt.js` or `component-specs.generated.json`.

## QA table
Pass: 171 (all ≥ 99.2). Fail: 8.

| slug | dark score | strict | layout | light score |
|---|---|---|---|---|
| abotix-most-affected-agents-card-815035 | 94.1 | 93.7 | 94.3 | 99.6 |
| abotix-gauge-820644 | 95.2 | 95.7 | 97.0 | 93.4 (approved-extra) |
| abotix-40-chart-815301 | 95.7 | 85.0 | 95.2 | 94.1 (approved-extra) |
| abotix-agent-bars-815343 | 97.4 | 91.9 | 92.5 | 96.3 (approved-extra) |
| abotix-path-table-827415 | 97.4 | 93.6 | 98.1 | 97.7 (approved-extra) |
| abotix-top-paths-card-826871 | 97.6 | 91.7 | 97.9 | 98.4 (approved-extra) |
| abotix-paths-table-card-827070 | 98.0 | 92.5 | 98.4 | 99.0 |
| abotix-top-paths-list-827223 | 98.0 | 86.1 | 98.6 | 98.1 (approved-extra) |

Reasons:
- **6 of 8 also score below 99 in light.** Light only publishes them through the eye-approved list `data/approved-extra.json`. Dark has no approval list: the threshold is applied strictly.
- **Most affected agents card and Paths table card have the same converter cause, and it is not dark-specific.**
  - Hug-height text with a percentage line height (14px × 120% = 16.8px) is laid out at 16.8px in CSS, but Figma snaps the node to 17px.
  - Rows lower in the stack drift 1px up. Measured on the Most affected agents card: the bar starts at y=176 in Figma and y=175 in code. A fresh Figma export of the light main component shows the same 1px drift.
  - In light the drift costs only 0.4 points. On dark, the high-contrast bar and text edges count more.
  - Fixing it would change the light output, which this phase forbids. Candidate fix for a later phase: set an explicit height on hug text whose Figma height is rounded up.
- The other 6 show the same family of drift, plus chart arcs and graph geometry that already fail in light.

Visual spot checks of the rendered dark pages (Policy builder, 24 Oct chart, Open findings KPI) match the dark Figma frames.

## Light outputs unchanged — proof
Three slugs: `abotix-open-findings-kpi-814802`, `abotix-24-oct-chart-822590` (carded) and `abotix-overview-page-834888` (picture). All runs used sandbox copies in the scratchpad, so real light files were not written.
- **convert / qa / regen, light mode.**
  - The modified `qa.mjs` + `regen.mjs` and the `git HEAD` versions produce byte-identical `out/abotix/<slug>.tsx` and `qa.json` (score, strict, layout, offset).
  - `render.png` and `diff.png` are byte-identical for the KPI and the chart.
  - The Overview page `render.png` differed between the two sandbox folders. The modified `qa.mjs` run inside the HEAD sandbox gave a byte-identical file, so the difference comes from the folder, not the code.
  - The `out/abotix/*.tsx` files currently on disk are dated 21 Nov and predate the current converter, which adds no interaction roles. Today's unmodified converter output already differs from them. That drift is not caused by this work.
- **finalize, light mode, `--force`.** Modified and HEAD scripts both produce `.html` files byte-identical to the live `public/library-preview/abotix/<slug>.html`. The `.txt` files are untouched. `_rt.js` and `component-specs.generated.json` are identical between the two.
- `convert.mjs` was not changed.

## Converter and pipeline changes
All additive; the default (light) path behaves exactly as before.
- `packages/figma-library/export/serialize.js`:
  - New args: `args.dark` + `args.pairs` + `args.url`.
  - Loads pages without switching the owner's view.
  - Saves under the main id and forces root `t: COMPONENT`.
  - Turns ancestor clipping off and back on around each export.
- `packages/figma-library/export/qa.mjs`:
  - New flags: `--dark` (reads `data-dark`, writes `out-dark/…dark.tsx`) and `--bg=#hex`.
  - Background-aware flattening and ink counting; positional args are unchanged.
- `packages/figma-library/export/regen.mjs`: new `--dark` flag (reads `data-dark`, writes `out-dark/<sys>/<slug>.dark.tsx`).
- `apps/web/scripts/library-finalize.mjs`:
  - `--dark [--systems=a,b] [--threshold=99]` runs a separate `finalizeDark()` and exits before the light loop.
  - `page()` takes an optional `dark` flag.
  - `addSurface()` takes an optional card.
  - The `_rt.js` build is skipped in dark mode.
- New files:
  - `packages/figma-library/export/receive-dark.mjs`: loopback receiver, 127.0.0.1 only, port argument, writes `data-dark/` only.
  - `packages/figma-library/export/dark-pairs.js`: pairs, variable dump and resolution check.

Nothing committed, nothing deployed. Recommendation: add `packages/figma-library/export/data-dark/` to `.gitignore`, as `data/` already is. It is 35 MB of PNGs and is currently untracked, not ignored.

## Run it for the other 8 systems
Port: the Desktop Bridge can only `fetch` `localhost:9223–9232`. Use any free port in that range. 9227 was free; 9223, 9224 and 9231 were in use.

```sh
cd ~/Documents/FoundryUI/packages/figma-library/export
node receive-dark.mjs 9227 &        # 127.0.0.1 only; stop with: pkill -f "receive-dark.mjs 9227"
```

Then, per system, run these via `mcp__figma-console__figma_execute` with that file's `fileKey`. `file` must equal `figma.root.name`.

```js
// 1) pairs + variables + resolution check. Expect pairs == item count, dup [], size [], mismatch 0
const U = "http://localhost:9227"; const r = await (await fetch(U + "/tool/dark-pairs.js")).json();
return await new Function("args", "return (async () => {" + r.code + "})()")({ sys: "<sys>", file: "<file name>", url: U });
```
```js
// 2) serialize in batches (templates first; ~9 templates per call, then ~85 per call; keep calls < 40 s)
const U = "http://localhost:9227";
const all = await (await fetch(U + "/pairs?system=<sys>")).json();
const r = await (await fetch(U + "/tool/serialize.js")).json();
return await new Function("args", "return (async () => {" + r.code + "})()")({ sys: "<sys>", file: "<file name>", url: U, dark: true, pairs: all.slice(OFF, OFF + LIM), images: true, budget: 35000, maxNodes: 6000 });
// repeat with the next OFF until done == pairs; check err is []
```
```sh
# 3) QA, code, previews + manifest (bg = the site's dark tile colour)
node qa.mjs <sys> --dark --bg=#161616
node regen.mjs <sys> --dark
cd ../../../apps/web && node scripts/library-finalize.mjs --dark --systems=<sys>
# always regen before finalize: finalize writes the copy-ready code back into out-dark
```

| sys | fileKey | file name (figma.root.name) |
|---|---|---|
| loopo | lBBGdEStjKRYnwrTdJs1T3 | Loopo |
| auton | Q7K7Ix4KwJryX5XvLhaCZg | Auton |
| mailpulse | HO8FIKAQjZlHdfM65hYYis | Mailpulse |
| axon | s8dzTyDpYzwDoDkqPekxXk | Axon |
| veriq | PB3XpCt9pnD9EiJfqXAiN3 | Veriq |
| vantage | nG9LOj0Kw0l4iD7sSXFmc9 | Vantage |
| montra | toYI6MQsdYYU5sQvHPWTdY | montra |
| spendix | LIk6T8Wj1vA1m7P3xSNCl5 | spendix |

Notes for the other systems:
- If `dark-pairs` reports `mismatch > 0` for a file, stop: that file's dark frames do not resolve paints on read, and the serializer would need a `resolveForConsumer` pass.
- If pairs are fewer than the item count, some components have no instance on the dark page.
- **Vantage:** its light previews are the "Original (dark)" mode. `vars.json` takes the first mode as the light reference and the mode named "Dark" as the dark one. Check that this is the intended dark target before publishing.
- If `library-finalize --dark` logs `no dark card surface for <sys>`, add the dark card by hand: no variable matched the light card colour. The carded slugs are then reported as failed, not published wrong.
- Mailpulse was on its `Foundry Library` page and Vantage on `Foundry Library · Light`. `dark-pairs` throws if a file has no `Foundry Library · Dark` page.
