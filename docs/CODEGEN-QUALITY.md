# Code quality: making Ingot code read like shadcn/ui

Status: **prototype for owner review.** Branch `codegen/shadcn-structure`, not on main, not deployed, the library not regenerated.
Origin: paying-user ticket T-E49V6M (Emre): "the generated code looks like a direct Figma-to-React export".

Two different code paths ship on ingotui.com, so the fix has two parts:

| | What ships | Where it comes from | Count |
|---|---|---|---|
| **A. Core registry** | `npx shadcn add https://ingotui.com/r/<name>.json` | hand-written `apps/web/registry/components/*.tsx` | 29 |
| **B. Generated library** | copy button / MCP `get_component_code` / `public/c/<token>.txt` | Figma tree → `convert.mjs` → `public/library-code/<sys>/<slug>.txt` | ~1,850 components (4,088 `.txt` with variants) |

Emre's complaint is about **B** (inline `style={{…}}`, hex colours, fixed px everywhere, `<div>` soup, text baked in). A only needed structural alignment.

---

## A. Core registry components: done for 5 of 29

Applied to **button, badge, input, tabs, dialog** (commit `04cb7fe5`).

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

**Pixel parity:** `apps/web/scripts/ui-parity/run.mjs` renders old vs new for every variant and size at 2x. **All 5 components differ by 0 pixels (100%).** Evidence is in `docs/codegen-quality/core/` (`*.before.png`, `*.after.png`, `parity.json`).

**`npx shadcn add` check:** I tested this in a fresh Next + Tailwind v4 project against a local copy of `public/r`. `button`, `badge`, `input`, `tabs` and `dialog` install to `src/components/ui/*`, `utils` installs to `src/lib/utils.ts`, deps are auto-installed, and `tsc --strict` passes.

### Pixel risk and open items for A

| Item | Risk | Note |
|---|---|---|
| shadcn variable mapping | none | measured 0 px |
| Tabs: Radix instead of base-ui | low | The **sliding indicator animation is lost**: the active underline is now an `after:` per trigger. Static frames are identical. Re-add with a `layout` animation or keep base-ui for Tabs only. |
| Dialog: Radix + tw-animate-css | none (static) | Needs `tw-animate-css` imported in the user's CSS, as stock shadcn does. |
| `--accent` naming | trap | In shadcn, `accent` is the **hover fill**, not the brand colour. Ingot's brand colour is `--brand` / `bg-brand`. Say so in the docs page. |
| Token CSS not auto-imported | medium (DX) | `shadcn add` drops `styles/ingot/*.css` but doesn't add an import to `globals.css`. Move tokens to the registry `cssVars` field (or a `registry:style` item) so the CLI writes them. |
| `data-table` used the old Badge API | handled | Ships the legacy `components/badge.tsx` inside the data-table item until data-table is migrated. |
| Site demos | none yet | The site still imports `registry/components/*`, which is untouched. Switch the demos per component as each one migrates. |

**Remaining 24:** same recipe. Do them in batches of 5, each gated by `ui-parity` at 0 differing pixels.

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
| loopo | Locations | 61.9 / 73.1 / 59.6 ¹ | **100 / 96.8 / 100** | 11.2% ¹ | 305→169 | 46k→9.8k |
| loopo | Toast | 100 / 97 / 100 | **100 / 97 / 100** | 0% | 22→32 | 1.9k→1.6k |
| montra | Money In KPI | 100 / 96 / 100 | **99.7 / 95 / 100** | 1.31% | 36→52 | 4.9k→4.0k |
| montra | All Transactions card | 100 / 98.3 / 100 | **99.9 / 98.2 / 99.9** | 0.8% | 232→231 | 37k→15k |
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
<td className="w-[142.4px] h-5 font-fu text-[15.3px] font-medium leading-5 text-fu-neutral-950">{d.country}</td>
<td className="flex items-start shrink-0 gap-[2.3px]">
  {Array.from({ length: 38 }, (_, i) => (
    <div key={i} className={cn("shrink-0 w-[3.3px] h-[13.2px] rounded-full", i < d.pillMeter2 ? "bg-gradient-…" : "bg-fu-accent/16")} />
  ))}
</td>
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
- Locations rows aren't an array yet. The "Other countries" row has a different meter colour, which the detector rejects. Same fix as tones: allow the meter colour as a lookup.
- Data keys are heuristic (`kPITitle`, `head2`, `sub3`). Better names need Figma layer names, or a naming pass with a small model, checked by the type-check.
- Montra keeps 3 literal colours (one-off gradients).
- Small components get longer (Button 24→34 lines) because of the type, defaults and data. Larger ones get much shorter (Locations 305→169, bytes −79%).

---

## Rollout plan (nothing below is done)

1. **Generator flag.** In `regen.mjs`, `--clean` writes `public/library-code-clean/<sys>/<slug>.txt` next to the current files, so nothing is replaced yet.
2. **Gate, per component.** The clean file ships only if:
   - it passes the production `qa.mjs` at **score ≥ 99 and layout ≥ 99**, and its strict score is no more than 1.5 below the current file's
   - it passes `tsc --strict` in the shadcn sandbox
   - it gets a **visual check**: an automatic contact sheet of compare.png, and the owner skims it for each system
   - The score alone missed the status-dot colour bug on a 1,000px-wide table, so the visual check is not optional. Add a "small-region" metric, the worst diff over 24px tiles, to catch it automatically.

   Anything that fails keeps the current code.
3. **Phases.**
   - Loopo first (it has a real `--fu-*` token file)
   - then one Montra-scaled system to prove the tenths rule
   - then the rest, one system per batch: palette → regen → gate → owner review → swap the `.txt` and rebuild `public/c` with `code-gate.mjs`
4. **Token delivery.** Each system's `tokens-<sys>.css` becomes part of that system's registry `tokens` item (`cssVars`), so pasted code resolves `bg-fu-*`.
5. **Deploy** only after the owner says "Yes, deploy", and only from the main checkout (`~/Documents/FoundryUI`), never from a worktree.

## Follow-ups found along the way

- **Bug in the `ingotui-icons` npm package:** `packages/icons/react/*.js` exports an icon named `Number`, which shadows the global `Number` inside the icon helper. Any `strokeWidth` other than 1.5 throws `Number3 is not a function`. This affects users of the published package. The prototype doesn't need the package, because icons are inlined as components.
- Palette size: 93–127 tokens per system is a lot for people to read. A design pass could fold the scale names into about 30 semantic tokens per system, but that changes colours, so it needs Figma first.
- The QA harnesses differ, with and without preflight (see note ¹). Align `qa.mjs` and `qa-clean.mjs` before the gate runs at scale.
