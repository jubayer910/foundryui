# Dark live previews: Vantage (2026-12-02)

Figma file `nG9LOj0Kw0l4iD7sSXFmc9` ("Vantage").
- Dark target: the `Color` mode **"Dark"** (`334:1`). The other modes are "Original (dark)" `334:0` (the default, which today's light previews show) and "Light" `348:2`.
- The Bridge stayed on "Foundry Library · Light". The Dark page was only loaded, never shown.
- No pipeline code was changed.

## Result
- **372 / 385 dark previews pass pixel QA ≥ 99** (updated after the Account fix, see below). Before the fix the result was 371/385, min 55.5, mean 99.78. The total of 385 is every slug with a light preview.
- Written to `apps/web/public/library-preview/vantage/<slug>.dark.html` (372 files).
- The manifest holds 372 `vantage-*` slugs. Finalize ran with `--systems=vantage`.
- Dark TSX for 392 components is in `out-dark/vantage/`. Data is in `data-dark/vantage/`.
- Dark card surface: finalize mapped the light card (Original (dark) `#232323` / `#2e2e2e`) to Dark `#161616` / `#262626`. So the "Dark" mode is the neutral grey ladder, one step darker than Original (dark).

## Pairs and mode check
- `dark-pairs`: 397 pairs. It reported 4 duplicates, and the first copy it found for each was in the `Compare · Original (dark)` hero frame.
- **4 pairs repointed** to the instance in the category frames, then `pairs.json` was re-posted:

  | main | was | now |
  |---|---|---|
  | 262:30816 | 337:52264 | 337:54671 |
  | 315:10711 | 337:52280 | 341:75232 |
  | 262:31083 | 337:52401 | 339:68286 |
  | 262:37371 | 337:52516 | 339:56499 |

- After repointing, 397/397 resolve to Dark `334:1`, with 0 duplicates and 0 size differences.
- Resolution check: 1,600 bound paints, **0 mismatches**.
- 7 paired components have no light data or preview and were serialized anyway. Finalize did not publish them:
  - sidebar
  - 2 × admin widget
  - 120 chart
  - bulk action bar
  - 2 × efficiency chart
- Serialize: 397/397 ok, 0 errors. The 4 repointed pairs were serialized from the corrected instances, before QA.

## Failures (held, not published)
| slug | dark | strict | layout | light |
|---|---|---|---|---|
| vantage-stats-mg1-4-wk-26237329 | 96.3 | 92.3 | 97.9 | 100 |
| vantage-summary-26436567 | 96.9 | 92.8 | 97.3 | 99.5 |
| vantage-body-modal-full-name-26333240 | 97.1 | 93.7 | 96.9 | 89.3 (approved-extra) |
| vantage-bottleneck-list-26330776 | 97.6 | 86.9 | 98 | 99.8 |
| vantage-body-modal-plan-26337799 | 97.8 | 97.9 | 98 | 96.2 (approved-extra) |
| vantage-mini-kpis-26231345 | 98.1 | 93.7 | 99 | 100 |
| vantage-text-opportunity-26238325 | 98.2 | 80.8 | 98.7 | 99.3 |
| vantage-add-customer-modal-26333176 | 98.2 | 97 | 97.8 | 98.8 (approved-extra) |
| vantage-stat-paused-26333041 | 98.6 | 93.2 | 99 | 100 |
| vantage-change-plan-modal-26337739 | 98.6 | 98.5 | 98.4 | 97.7 (approved-extra) |
| vantage-weekly-report-template-drawer-26433461 | 98.7 | 98.8 | 98.7 | 98.3 (approved-extra) |
| vantage-stage-head-mg1-first-meeting-26330563 | 98.8 | 94.9 | 98.8 | 99.4 |
| vantage-stage-head-follow-up-2-26330578 | 98.8 | 95.1 | 99.1 | 99 |

Reasons:
- **Account (55.5) is a Figma source change, not dark.**
  - Main `262:33882` now contains a stray empty 100×100 frame, "Frame 2147241111", inside its `Stack`.
  - That makes the Stack 135 px tall in a 48 px row, and it renders outside the row, which does not clip. Both the main and the dark instance show this.
  - The light data (10 Nov) predates the change, so the light preview is fine.
  - Fix: delete that frame in Figma, then re-export light and dark. Not done here, because this run does not edit Figma.
- **5 of 14 also fail light QA.** Light publishes them only through approved-extra.
- **The rest ("light 100" but dark < 99) are not dark-specific converter bugs.** Example: Stats, MG1 · 4 wk.
  - Its dark tree has the **same geometry** as the light tree, and the dark Figma PNG matches the light Figma PNG pixel-aligned.
  - The render sits 1 px lower (offset [0,-1]): the same text-snapping drift seen in the Abotix pilot.
  - Light QA could not see it. Vantage's light previews are a dark design on a transparent PNG, and light QA flattens onto **white**, so the white text disappears and the score reads 100.
  - Dark QA flattens onto `#161616`, so the text is visible and counts.
  - The light 100s for Vantage text-heavy components are therefore optimistic. The fix is the same converter change as for Abotix (an explicit height for hug text whose Figma height is rounded), and it would change light output.

## Update: Account fixed (owner approved)
- The coordinator deleted the stray frame "Frame 2147241111" (279:9523) from main 262:33882. Its Stack is 34 px again, and the dark instance's render bounds are back to 292×48.
- I re-serialized that one slug from its dark instance (339:63034), then re-ran QA, regen and finalize with `--systems=vantage`.
- **vantage-account-26233882 now scores 100** (strict 99.5, layout 100, offset 0,0). It is in the manifest.
- Its light files were not touched. The light preview is still built from the 10 Nov data.
- The full QA re-run gave `vantage-gains-26434147` a one-off 98.4. Three single-slug re-runs all scored 100, so it was a render glitch while the machine was busy, and Gains stays published.
- Final count: 372/385, with 13 held. The 13 are the table above minus Account.

## Eye check (10 random passing pages at localhost:3219)
All looked correct: neutral dark surfaces, purple accents, readable text, nothing clipped.
- body-modal-new-subscriptions-in-august
- node-enmanuel-suseidy
- new-collection-modal
- august-target
- footer-modal-adds-49-to-mrr
- body-modal-positive-messages
- renewal
- node-alberto-ciany
- assumption-new-customers
- req-qualified-legs

## Light untouched
- Nothing in `data/vantage`, `out/vantage`, `public/library/vantage`, `public/library-code` or the light `*.html` is newer than the start of this run.
- Figma is unchanged apart from reads: clip flags are restored, and the visible page is still "Foundry Library · Light".
- Nothing committed or deployed.
