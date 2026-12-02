# Dark live previews: Spendix (2026-12-02)

Figma file `LIk6T8Wj1vA1m7P3xSNCl5` ("spendix"). Same pipeline as the Abotix pilot, using the shared receiver on 127.0.0.1:9227. No pipeline code was changed.

## Result
- **257 / 264 dark previews pass pixel QA ≥ 99.** Min 95.4, mean 99.89, 223 score 100. The total of 264 is every slug with a light preview.
- Written to `apps/web/public/library-preview/spendix/<slug>.dark.html` (257 files).
- `apps/web/lib/dark-previews.json` holds 257 `spendix-*` slugs. Finalize ran with `--systems=spendix` only, and the slugs were re-checked at the end.
- Dark TSX for all 264 is in `packages/figma-library/export/out-dark/spendix/`.
- Dark data is in `packages/figma-library/export/data-dark/spendix/`: trees, dark PNGs, renders, diffs, `qa.json`, `pairs.json` and `vars.json`.
- Dark card surface: `bg/surface` → `#161616`, hairline `border/default`. Finalize found it ("0 failed").

## Pairs and mode check
- `dark-pairs`: 265 pairs.
  - One component has no light preview: `36:21997` "Dashboard page". It was not serialized. Its tree also hits a `NOISE` effect that the serializer cannot read (`offset.x` of undefined), which does not matter here.
- Coordinator check: `resolvedVariableModes` of every dark instance equals the `Color` collection's **Dark** mode (`88:1`) for **265/265**. No pair sat in a Compare frame, so **0 were repointed**.
- Resolution check:
  - The `dark-pairs` call ran past the tool timeout, but it finished and posted pairs and vars.
  - A separate re-check on the first 5 templates: 1,959 bound paints, **0 mismatches**, 0 size differences.
- Serialize: 264/264 ok. One PNG timed out (8 s, Figma under load from 4 agents) and was redone.
  - Some calls ran 40–140 s even with `budget: 30000`. Single templates such as Cards page took up to 119 s while the shared Bridge was busy.

## Failures (held, not published)
| slug | dark | strict | layout | light |
|---|---|---|---|---|
| spendix-workspace-3626316 | 95.4 | 93 | 95.6 | 94.8 (approved-extra) |
| spendix-hint-menu-3629859 | 96.3 | 90.1 | 97.3 | 98.5 (approved-extra) |
| spendix-slack-drawer-3628791 | 97.6 | 98.6 | 97.5 | 94.7 (approved-extra) |
| spendix-marketing-drawer-3636253 | 97.8 | 98.7 | 97.6 | 93.4 (approved-extra) |
| spendix-recent-changes-3626384 | 98.3 | 94.6 | 98.9 | 98.3 (approved-extra) |
| spendix-netsuite-integration-card-3626832 | 98.4 | 94 | 98.7 | 98.5 (approved-extra) |
| spendix-selected-request-card-3631976 | 98.7 | 97 | 99.8 | 99.8 |

Reasons:
- **6 of 7 also fail in light.** Light publishes them only through `data/approved-extra.json`, and dark has no approval list.
- **Selected request card is the only dark-only failure.**
  - Side by side, the Figma dark PNG and the render look the same.
  - The diff is sub-pixel horizontal and vertical text drift on many text runs. On the dark tile the light-on-dark text edges weigh more than in light.
  - This is the same converter drift family as the Abotix pilot (percentage line height and text snapping). It is not a colour problem.

## Eye check (10 random passing pages at localhost:3219)
All looked correct: dark card, readable text, brand accents intact, no light leftovers.
- period-picker-popover
- ethan-cole-menu
- setting-rows-auto-approve-small-spend
- blocked-merchants-card
- card-avg-time-to-approve-kpi
- card-renewing-in-30-days-kpi
- request-type-form
- breach-behaviour-card
- header-card-approval-thresholds
- approved-kpi

Two pages are wider than the 800 px pane, so the pane shows a horizontal scrollbar: setting-rows and request-type-form. The light pages have the same width.

## Light untouched
- Nothing in `data/spendix`, `out/spendix`, `public/library/spendix`, `public/library-code` or the light `*.html` is newer than the start of this run.
- `figma-items.json` is unchanged.
- The Figma file was not edited: clip flags are restored by the serializer, and the visible page was not switched.
- Nothing committed or deployed.
