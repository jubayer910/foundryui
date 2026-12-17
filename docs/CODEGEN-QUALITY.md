# Code quality: making Ingot code read like shadcn/ui

Status: **for owner review.** Branch `codegen/shadcn-structure`, not on main, not deployed. The shipped library code is unchanged.
Origin: paying-user ticket T-E49V6M (Emre): "the generated code looks like a direct Figma-to-React export".

Two different code paths ship on ingotui.com, so the fix has two parts:

| | What ships | Where it comes from | Count |
|---|---|---|---|
| **A. Core registry** | `npx shadcn add https://ingotui.com/r/<name>.json` | hand-written `apps/web/registry/components/*.tsx` | 29 |
| **B. Generated library** | copy button / MCP `get_component_code` / `public/c/<token>.txt` | Figma tree → `convert.mjs` → `public/library-code/<sys>/<slug>.txt` | ~1,850 components (4,088 `.txt` with variants) |

Emre's complaint is about **B** (inline `style={{…}}`, hex colours, fixed px everywhere, `<div>` soup, text baked in). A only needed structural alignment.

---

## A. Core registry components: all 28 done

The catalog's 29 entries are 28 components plus `utils`. All 28 now ship from `apps/web/registry/ui/*.tsx`. The work landed in three commits:

- `04cb7fe5`: button, badge, input, tabs, dialog
- `aa54a044`: icons, chart-kit, icon-button, delta-chip, search-field, avatar-group, segmented-control, empty-state
- `559456d2`: select, switch, checkbox, tooltip, dropdown-menu (on Radix); capsule-bars, stacked-blocks, line-highlight, donut, pill-meter, hatch-track-list (charts); kpi-card, ranked-list, data-table, sidebar-nav (blocks)

What changed, per shadcn convention:

- `lib/utils.ts` with `cn()` (clsx + tailwind-merge), shipped as its own registry item `utils` (`registry:lib`).
- `cva` variants + `VariantProps`; `buttonVariants` / `badgeVariants` exported.
- Radix primitives: `@radix-ui/react-slot` (`asChild`), `@radix-ui/react-tabs`, `@radix-ui/react-dialog`.
- `data-slot` on every part, plus `data-variant` / `data-size` on Button.
- Props typed as `React.ComponentProps<"button">` etc. No `forwardRef`, which matches React 19 shadcn.
- New files live in `apps/web/registry/ui/*.tsx` and install to `components/ui/<name>.tsx`. `build-registry.mts` marks `ui/` as `registry:ui` and `lib/` as `registry:lib`.
- Tokens: `registry/tokens/shadcn.css` maps the shadcn names onto the existing `--fu-*` tokens, so the look is unchanged and `bg-primary`, `text-muted-foreground`, `border-input` and the rest all work:
  - `--background`→page, `--foreground`→ink, `--card`/`--popover`→surface, `--primary`→body
  - `--secondary`/`--muted`/`--accent`→hover, `--destructive`→negative, `--border`→line
  - `--input`→line-strong, `--ring`→accent, plus `--brand` (the Ingot accent) and `--chart-1..5`
  - Radii are mapped onto shadcn's `--radius-xs..xl`. This is needed because tailwind-merge can't dedupe custom `rounded-fu-*` classes.

**Pixel parity:** `apps/web/scripts/ui-parity/run.mjs` renders old vs new for every variant and size at 2x. The overlay cases cover the open select, the open dropdown, a shown tooltip, an open dialog, hover states and selected rows; the harness clicks or hovers, then captures the full viewport and crops it. **Every case of all 28 components differs by 0 pixels**, with two explained exceptions:

- tabs-static shows 2 px of sub-pixel anti-aliasing
- empty-state differs by 865 px on the shared sheet only, from a fractional y offset; its solo case is 0 px

The case files are `scripts/ui-parity/cases*.tsx`. Evidence is in `docs/codegen-quality/core/` (`*.before.png`, `*.after.png`, `parity.json`).

**`npx shadcn add` check:** I installed all 28 in one command into a fresh Vite + Tailwind v4 project, from a local copy of `public/r` (registry built with `SITE_URL=http://localhost:8765`). Results:

- 28 files went to `src/components/ui/`, and `utils` to `src/lib/utils.ts`
- Radix, cva and the other npm deps installed automatically
- the token CSS was written into `src/index.css` through `cssVars`
- `tsc --strict` passes

**API changes people will notice** (the old `registry/components` API is unchanged):

| Component | Change |
|---|---|
| Switch | No `label` prop; put a `<label>` next to it, as in shadcn. |
| Checkbox | Radix `checked` / `onCheckedChange`. The check keeps stroke 2 for pixel parity, which breaks the 1.5px rule; it needs an owner decision. `indeterminate` shows a check. |
| DropdownMenuItem | `variant="destructive"` replaces `danger`. |
| data-table | The row checkbox is controlled, and "Clear" now unticks the rows. |
| segmented-control | Gains a controlled `value` / `onValueChange`. |
| Dropdown (open) | The trigger's hover fill is not drawn while the menu is open, because the Radix modal sets `pointer-events: none`. Static frames are identical. |

### Pixel risk and open items for A

| Item | Risk | Note |
|---|---|---|
| shadcn variable mapping | none | measured 0 px |
| Tabs: Radix instead of base-ui | none | The sliding indicator is back (`aa54a044`). `TabsList` measures the active trigger with a MutationObserver and a ResizeObserver; static frames are identical. |
| Dialog: Radix + tw-animate-css | none (static) | Needs `tw-animate-css` imported in the user's CSS, as stock shadcn does. |
| `--accent` naming | trap | In shadcn, `accent` is the **hover fill**, not the brand colour. Ingot's brand colour is `--brand` / `bg-brand`. Say so in the docs page. |
| Token CSS | done | The `tokens` item carries `cssVars` (theme → `@theme inline`, light → `:root`, dark → `.dark`), so the CLI writes the tokens into the user's CSS. The CLI also adds harmless self-referencing `--x: var(--x)` lines in `@layer theme`; the unlayered `:root` wins. |
| `data-table` | done | Now composes `ui/badge` and `ui/checkbox`; the legacy badge file is gone from the item. |
| Site demos | none yet | The site still imports `registry/components/*`, which is untouched. `registry/ui` and `registry/lib` are excluded from the site's `tsconfig` (they import `@/lib/utils` the shadcn way); they are type-checked in the shadcn sandbox instead. Switching the demos is a separate step. |


---

## B. Generated library: prototype on 10 components × 3 systems

### How it's generated today (findings)

1. Figma: `serialize.js` → `packages/figma-library/export/data/<sys>/<id>.json` (absolute-positioned node tree, **hex colours only, no variable bindings**) plus `<id>.png` (the Figma render).
2. `convert.mjs` `build()` → an element tree `{tag, st, name, kids, text, icon, svg}`, then `toTSX()` → inline-style JSX.
3. `apps/web/scripts/library-finalize.mjs` inlines icons through a `dangerouslySetInnerHTML` helper → `public/library-code/<sys>/<slug>.txt`.
4. `scripts/code-gate.mjs` copies the files to `public/c/<sha256(salt:slug)[:32]>.txt` (the gated copy).
5. QA (`qa.mjs`) renders the code and compares it with the Figma PNG on three metrics:
   - **score**: half size, blur 0.8, pixelmatch threshold 0.12 over ink pixels
   - **strict**: 1x, threshold 0.2
   - **layout**: one-third size, blur 0.6, threshold 0.1
   - plus SSIM and edge alignment

### The transform (prototype)

New, **opt-in, and nothing existing is changed**: `packages/figma-library/export/clean/`

- `palette.mjs`: builds a per-system colour palette from every tree in `data/<sys>/`.
  - Colours that match the system's shell theme (`apps/mcp/shell-kit/themes.json`) get semantic names (`surface`, `ink`, `accent`, `line`…).
  - Colours used in 3 or more components get OKLCH scale names (`neutral-500`, `blue-600`).
  - Colours within ΔE 0.01 of another merge into one token.
  - Output: `tokens-<sys>.css` with `--fu-*` variables plus an `@theme inline` block, so `bg-fu-surface` and `text-fu-neutral-500` are real Tailwind classes.
- `clean.mjs`: `toCleanTSX(tree, meta, opts)` takes the same `build()` tree and emits shadcn-style TSX:
  - **Tailwind classes, not inline styles.** Spacing and sizes use the 4px scale when they land on it (`p-3`, `w-63`) and arbitrary values otherwise.
  - **Colours → tokens.** Coverage is 98–99%, and the remaining literals are counted in the stats. Alpha is written as `bg-fu-accent/16`. Inset strokes become `ring-1 ring-inset ring-fu-line`.
  - **Fixed width only on the outer frame.** Children take `self-stretch` / `flex-1 min-w-0` where Figma had "fill", so the component reflows when the root is resized.
  - **Semantic tags:**
    - `table/thead/tbody/tr/th/td` for tables (with `display: contents` / flex so the layout is unchanged)
    - `<button type="button">` for clickable parts, `role="tab"` for tab rows, `ul/li` for lists
  - **Typed data prop.** Text becomes `export type XData`, `export const xDefaults` holds the current Figma values, and the signature is `{ data?: Partial<XData> } & React.ComponentProps<"div">`.
    - Repeated rows become arrays plus `.map()`.
    - Per-row styling becomes a lookup (`statusTone[row.status]`, `amountTone[row.amount.charAt(0)]`).
    - Per-row icons are a field (`row.icon` → `<RowIcon name=…>`).
    - The selected tab is `itemsActive: number`.
    - Pill meters and bar runs become `Array.from({ length: 38 })` with a numeric fill in `data`.
  - **shadcn root.** `data-slot`, `className` merged with `cn()`, `...props` spread, a named export.
  - **Icons as components** (`function CheckIcon(props: React.ComponentProps<"svg">)`) with `currentColor` and the 1.5 stroke kept. There's no `dangerouslySetInnerHTML`.
  - **Composes `@/components/ui/badge` and `button`** only when the sizes match exactly. In these 10 picks none qualified, so nothing composed. Plain pills keep their own markup rather than shifting pixels.
- `qa-clean.mjs`: the harness. "Before" is the **shipped** `.txt`. It bundles both versions with esbuild, compiles Tailwind v4 with the palette CSS, renders with puppeteer, and scores both against the Figma PNG using the exact `qa.mjs` metrics (copied verbatim into `qa-score.mjs`).

```bash
SBX=<sandbox with react, tailwind, esbuild, puppeteer> node clean/qa-clean.mjs picks.json out/
# variants: ROUND_INT=1  SNAP=1  MERGE=0  DROP_MINW=1  COMPOSE=0
```

### Results (final settings)

Scores are perceptual score / strict / layout against the Figma PNG. "Changed" is the share of pixels that differ between the current render and the clean render.

| System | Component | Current code | Clean code | Changed | Lines | Bytes |
|---|---|---|---|---|---|---|
| loopo | Button Primary | 100 / 95.5 / 100 | **100 / 94.9 / 100** | 1.68% | 24→34 | 1.9k→1.6k |
| loopo | Input | 100 / 99.5 / 100 | **100 / 99.5 / 100** | 0.04% | 28→38 | 2.4k→1.8k |
| loopo | Locations | 61.9 / 73.1 / 59.6 ¹ | **100 / 96.7 / 100** | 11.2% ¹ | 305→56 | 46k→3.1k |
| loopo | Toast | 100 / 97 / 100 | **100 / 97 / 100** | 0% | 22→32 | 1.9k→1.6k |
| montra | Money In KPI | 100 / 96 / 100 | **99.7 / 95 / 100** | 1.31% | 36→52 | 4.9k→4.0k |
| montra | All Transactions card | 100 / 98.3 / 100 | **99.9 / 98.2 / 99.9** | 0.8% | 232→231 | 37k→15.5k |
| montra | Tabs row | 100 / 99.6 / 100 | **100 / 97.6 / 100** | 1.72% | 27→47 | 3.2k→2.5k |
| abotix | Policy table | 97 / 83.5 / 97.5 ¹ | **100 / 98.2 / 100** | 3.47% | 260→370 | 75k→62k |
| abotix | Notification | 100 / 99.8 / 100 | **100 / 99.8 / 100** | 0% | 31→45 | 3.2k→2.5k |
| abotix | Footer modal | 100 / 98.1 / 100 | **100 / 96.9 / 100** | 0.78% | 36→64 | 4.3k→3.7k |

- **All 10 score ≥ 99.7 perceptual and ≥ 99.9 layout.** 8 of 10 are at 100/100.
- All 10 pass `tsc --strict` against the `components/ui` files that `shadcn add` installs.
- The strict metric (1x, no blur) drifts by about 1 point on some components. That is sub-pixel anti-aliasing from Tailwind's rem-based classes and `leading-*` rounding; there is no visible layout difference.

¹ The current Locations and Policy table code scores low **in this harness only**: the clean code is rendered with Tailwind preflight, and the shipped inline-style code with `<p>` margins reset. `qa.json` scores both at 100 in the production harness. Treat "Changed" for those two as including that offset.

Evidence per component is in `docs/codegen-quality/generated/<slug>/`:

- `compare.png`: Figma | current | clean | diff (red = the clean render differs from Figma)
- `before.tsx` / `after.tsx`

Raw numbers are in `results.json`, the variant runs in `results-*.json`, and the token CSS in `tokens-<sys>.css`.

Both Emre complaints, as they look in `after.tsx`:

```tsx
// before (shipped)
<p style={{ width: "142.4px", height: "20px", flexShrink: 0, margin: 0, ..., fontSize: "15.3px", fontWeight: 500, color: "#222222" }}>United States</p>
… 38 hand-written pill <div>s per row …

// after
export type LocationsRow = { code: string; country: string; count: string; share: string; filled: number };
// rows: [{ code: "US", country: "United States", count: "7,920", share: "43%", filled: 38 }, …]
{d.rows.map((row, i) => (
  <tr key={i} className="flex items-center self-stretch shrink-0 gap-[13.2px] px-[8.8px] h-[41.6px] rounded-[9px]">
    …
    <td className="shrink-0 w-[142.4px] h-5 font-fu text-[15.3px] font-medium leading-5 text-fu-neutral-950">{row.country}</td>
    <td className="flex items-start shrink-0 gap-[2.4px]">
      {Array.from({ length: 38 }, (_, j) => (
        <div key={j} className={cn("shrink-0 w-[3.3px] h-[13.2px] rounded-full",
          j < row.filled ? (pillMeterOnTone[row.code] ?? "[background:linear-gradient(…)]") : (pillMeterOffTone[row.code] ?? "bg-fu-accent/16"))} />
      ))}
    </td>
    …
```

### Each fix and its pixel-match risk (measured)

Each variant flips one setting from the final configuration and re-runs all 10 components. For every row: the mean perceptual score, the worst perceptual score and the mean strict score.

| Variant | Mean score | Worst score | Mean strict | Tokens (loopo/montra/abotix) |
|---|---|---|---|---|
| **Final** (tenths, ΔE 0.01, keep min-w, compose) | 100.0 | 99.7 (Money In KPI) | 97.4 | 93/127/93 |
| Whole-px rounding (`ROUND_INT=1`) | 99.4 | 96.6 (Locations) | 94.7 | 93/127/93 |
| Snap spacing to 2px (`SNAP=1`) | 98.8 | 92.7 (Footer modal) | 94.5 | 93/127/93 |
| Exact colours, no merge (`MERGE=0`) | 100.0 | 99.7 (Money In KPI) | 97.2 | 121/153/118 |
| Drop text min-width (`DROP_MINW=1`) | 99.9 | 99.7 (Money In KPI) | 97.1 | 93/127/93 |
| No core composition (`COMPOSE=0`) | 100.0 | 99.7 (Money In KPI) | 97.4 | 93/127/93 |

| Fix | Pixel risk | Evidence / decision |
|---|---|---|
| Inline style → Tailwind classes | none | It's a 1:1 mapping; Toast and Notification differ by 0 px |
| Hex → exact palette tokens | none | The same colour, just named |
| Merging near colours (ΔE ≤ 0.01) | very low | Cuts tokens by about 20% (loopo 121→93, montra 153→127, abotix 118→93); see the `MERGE=0` row: the scores are identical. **Keep 0.01.** 0.02 gives fewer tokens (loopo 78) but hasn't been pixel-checked. |
| Rounding to whole px | **high on scaled files** | Montra and Loopo are scaled to 0.91 in Figma (3.4px pills, 2.3px gaps). Rounding lost 28px across a 38-pill meter (Locations 96.6, mean strict 97.4→94.7). **Decision:** whole px only within 0.15px; real fractions keep tenths (`w-[3.4px]`). |
| Snapping spacing to a 2px / 4px grid | **high** | Errors accumulate across rows (Footer modal 92.7, mean 98.8). **Don't snap.** Use the scale class only when a value already lands on it. |
| Dropping text `min-width` | low | It's cleaner. Measured: mean strict 97.4→97.1, worst score unchanged. **Keep min-w on single texts**; drop it inside repeated rows (there it is per-row noise, and the row array needs it gone). |
| Inset stroke → `ring-inset` | none | Identical box. |
| Table tags (`table`/`tr`/`td` with `contents`/flex) | none | Needs `border-collapse`; Policy table matches at 100. |
| Rows → arrays + tone lookups | none, when the mapping is exact | The detector rejects a run of rows unless every row's style is reproduced by ≤ 6 lookups. **Found in review:** a status dot drawn as SVG kept row 1's colour; fixed with `currentColor` + a colour class. The visual check caught it, not the score; see Rollout. |
| Fixed width only on the root (`self-stretch`, `flex-1`) | none at design size | Same render at the Figma width; reflows when resized. |
| Composing `ui/badge` and `ui/button` | medium | Only when the size classes match exactly. 0 of 10 qualified here. Forcing it would swap Figma's exact sizes for the core component's (not measured). |
| Icons as components | none | Same paths, `currentColor`, stroke 1.5 kept. |

### What it does **not** do yet

- Policy table rows each carry a different sparkline SVG, so they stay unrolled (49 fields, 370 lines). Next step: data-driven sparklines (`points: number[]` → `<path d>`), or the core chart component.
- Data keys are still partly heuristic. Values now get named by their shape (`code`, `count`, `share`, `change`, `amount`, `date`), and generic layer names (`head`, `th`, `cell`…) are skipped, but free text still falls back to its first words. A naming pass with a small model, checked by the type-check, would finish this.
- Montra keeps 3 literal colours (one-off gradients).
- Small components get longer (Button 24→34 lines) because of the type, defaults and data. Larger ones get much shorter (Locations 305→56, bytes −93%).

**Done since the first review:**

- **Meters in repeated rows.** A run of ≥ 8 identical text-less parts is read as a meter: `filled` becomes a number field on each row, and the meter renders as `Array.from`. When a row's meter colour differs (Locations' grey "Other countries"), it becomes a lookup that lists only the exceptions and falls back to the common colour. Locations is now a 6-item `rows` array: 305→56 lines, still 100 / 96.7 / 100.
- **Small-tile metric** (`tile`, `tileColor` in `qa-clean.mjs`). The worst 24px tile's pixel match, and the largest shift of a tile's mean ink colour, both blended over white so transparent Figma corners don't read as black ink. Injecting the status-dot bug into a correct render (558 px of indigo turned teal) moved `tileColor` from 18.8 to 43.5, a change that whole-image scores average away.

---

## Rollout: all 11 systems gated, nothing swapped yet

1. **Generator flag: done.** Running `DATA_ROOT=<main>/packages/figma-library/export/data node regen.mjs loopo --clean` writes `out-clean/<sys>/<slug>.tsx` plus `tokens.css` next to the shipped code, never over it. `out-clean/` is a build output and is not committed.
2. **Gate: done.** `clean/qa-clean.mjs` renders, `clean/gate.mjs` decides, and `clean/sheet.mjs` writes `compare.png` per component and contact sheets for the visual check. A component passes when, against Figma:
   - score ≥ 99 and layout ≥ 99
   - its strict score is no more than 1.5 below the shipped code's
   - its `tileColor` is ≤ max(shipped + 4, 12)
   - it passes `tsc --strict` in a shadcn project

   Anything that fails keeps the shipped code.
3. **Loopo, all 346 components:**

   | Check | Result |
   |---|---|
   | Converts | 346 / 346 |
   | `tsc --strict` (all 346 together, against the `shadcn add`-installed ui) | 0 errors |
   | Pixel gate | **230 / 346 pass (66.5%)** |
   | Mean perceptual score vs Figma | clean 99.4, shipped code 91.8 in the same harness |
   | Size | `.tsx` bytes about −18% overall. Lines go up (45.8k → 63.2k), because small components gain a type and defaults. |

   - **The gate caught a real bug** that the scores missed. In *Canvas H (P&L snapshot)*, a list nested inside a repeated KPI tile became a shared array, so all four tiles read "Gross volume $53,650". `tileColor` flagged it (165 vs 40) while the perceptual score stayed high. It's fixed: nested lists inside a repeat template are no longer extracted. That changed only components that had already failed. The 118 failures were re-run, and Canvas H now passes.
   - **The 116 remaining failures**, from the contact sheets (`docs/codegen-quality/loopo-gate/fails-sheet-*.png`, Figma left, clean right): every one I checked has the right content, colours and structure. They miss by a 1px vertical offset (line-height rounding in rows), or by lighter text anti-aliasing. In 41 of them the shipped code also scores below 99 against Figma; for example Amount scores 84.1 in production `qa.json`. In 25 of those 41, the clean code beats the shipped code.
   - Per-component numbers are in `docs/codegen-quality/loopo-gate/gate.json`.

   That Loopo run is superseded by the all-systems gate below.
4. **All 11 systems gated (2026-12-17), nothing swapped.** All 4,211 components convert, and all of them pass `tsc --strict` together. Every component was rendered with the shipped and the clean code against its Figma PNG. Failures and every component whose code changed were re-run with the final converter.

   | System | Pass | + list width only | = OK | Shipped fails too | Sub-pixel | Worse |
   |---|---|---|---|---|---|---|
   | vigil | 592 | 11 | 603/627 (96.2%) | 11 | 6 | 7 |
   | abotix | 155 | 15 | 170/179 (95.0%) | 4 | 1 | 4 |
   | spendix | 242 | 7 | 249/264 (94.3%) | 8 | 2 | 5 |
   | montra | 311 | 7 | 318/350 (90.9%) | 22 | 5 | 5 |
   | hue | 776 | 19 | 795/902 (88.1%) | 87 | 9 | 11 |
   | mailpulse | 263 | 7 | 270/308 (87.7%) | 23 | 1 | 14 |
   | veriq | 223 | 6 | 229/261 (87.7%) | 16 | 0 | 16 |
   | vantage | 333 | 5 | 338/390 (86.7%) | 38 | 2 | 12 |
   | loopo | 293 | 4 | 297/346 (85.8%) | 26 | 1 | 22 |
   | auton | 212 | 21 | 233/285 (81.8%) | 40 | 0 | 12 |
   | axon | 220 | 23 | 243/299 (81.3%) | 46 | 0 | 10 |
   | **Total** | **3,620** | **125** | **3,745/4,211 (88.9%)** | **321** | **27** | **118** |

   What the columns mean:
   - **List width only.** List items size to their own text. Figma's text boxes are up to 1px wider per item, so a long tab bar drifts a few px. Re-running with Figma's widths kept (`KEEP_MINW=1`) makes these pass or match the shipped code, which proves the drift is their only difference. Keeping per-item widths would put Figma measurements into data, so it is left out on purpose.
   - **Shipped fails too.** The shipped code fails just as badly against Figma (the Figma data is hard: missing glyphs, effects); the clean code is not worse.
   - **Sub-pixel.** Only the strict metric fails, and only by sub-pixel shifts.
   - **Worse.** Strictly behind the shipped code on a metric. All 118 were checked by eye on zoomed sheets (`all-gate/worse-sheet-*.png`: Figma | shipped | clean at the flagged spot). None has a wrong colour, wrong text or missing part: they are 1–2px shifts and anti-aliasing, and several sit closer to Figma than the shipped code.

   Per-component verdicts: `docs/codegen-quality/all-gate/verdicts.json`. The table: `all-gate/summary.txt`.

   **Real bugs the gate and the sheets found, all fixed:**
   - `<button>` and `<th>` centred their text (needs `text-left`)
   - a URL field's prefix, value and suffix became a list with an "active" item
   - the core `<Button>` painted its gradient over 54 icon buttons' own fill; it is now composed only for parts without a look of their own
   - a list dropped its absolute siblings (a highlight band) and moved earlier siblings after it
   - a value, delta and caption in different type sizes became a list
   - rich text in `<span>`s lost double spaces and code indentation (`whitespace-pre` now judged on the whole run)
   - two-colour legend dots printed the first row's colour on every row
   - rows whose `<span>` text differs became one template showing the first row's words

   **QA harness fixes:**
   - Chrome crash recovery, with resume from `partial.json`
   - a 40px render margin
   - a colour-based settle of the alignment (repeated rows fooled the edge match, so auton List scored 84 at a wrong offset)
   - shots taken only after the web font has really loaded: `fonts.check()` is true for an undeclared family, and serif fallbacks cost ~30 points
   - `ICONS=` for an icons build without the `Number` bug
5. **Shipped as a second version, not a swap (owner's choice, 2026-12-17).** The plain inline-style code stays: it pastes anywhere, and previews, Vue and Figma payloads still come from it. Components that passed (3,718 of the 3,745: 26 have no published page and 1 imports a shadcn Badge) also get a Tailwind version.
   - Flow: `clean/publish-tailwind.mjs --web=<main>/apps/web` writes `public/library-code/<sys>/<slug>.tailwind.tsx`. Then `code-gate.mjs` puts it behind the token `tw:<slug>` and writes `lib/tailwind-code.generated.json`.
   - Component pages: the code tab has a **Tailwind / Plain** switch (Tailwind by default, remembered per browser). `/api/code?style=tailwind` and `/api/actions {style}` hand out the Tailwind URL. The copy button reads "Copy React code (Tailwind)".
   - Tokens: `clean/tokens-registry.mjs` writes `/r/<sys>-tokens.json` for all 11 systems. Installing it with `npx shadcn@latest add https://ingotui.com/r/<sys>-tokens.json` gives the colours, the `bg-fu-*`/`text-fu-*`/`font-fu` utilities and `cn()`. Every Tailwind file names this command in its second line.
   - User path proven: in a fresh shadcn project with the installed tokens, hue Legend and vigil Zoom row render 0 px different from the gated render, and loopo Add funds modal is identical by eye.
   - `apps/web/tsconfig.json` now excludes `public/`, so the site never type-checks the users' files.
6. **Token delivery.** Each system's `tokens.css` becomes part of that system's registry `tokens` item (`cssVars`), so pasted code resolves `bg-fu-*`.
7. **Deploy** only after the owner says "Yes, deploy", and only from the main checkout (`~/Documents/FoundryUI`), never from a worktree. Part A, the 28 shadcn-structured core components, can ship on its own before any of B.

## Follow-ups found along the way

- **Bug in the `ingotui-icons` npm package: fixed in source, not published.** An icon named `Number` shadowed the global `Number` inside the icon helper, so any `strokeWidth` other than 1.5 threw `Number3 is not a function`. `packages/icons/scripts/build.mjs` no longer uses the `Number` / `Object` globals (`aa54a044`); a `Number` icon at stroke 2 renders. The published package still has the bug until a new version goes out, which needs the owner's yes.
- **Checkbox stroke:** the migrated Checkbox keeps stroke 2 to match the old component pixel for pixel. The house rule is 1.5px. Owner call.
- Palette size: 93–127 tokens per system is a lot for people to read. A design pass could fold the scale names into about 30 semantic tokens per system, but that changes colours, so it needs Figma first.
- The QA harnesses still differ, with and without preflight (see note ¹). The tile metric is in `qa-clean.mjs` only. The gate decisions above all come from `qa-clean.mjs`.
- Chrome auto-updates (159.0.8154.59 → .107 on 2026-12-16). Re-gate a system before its swap if Chrome changed since.
