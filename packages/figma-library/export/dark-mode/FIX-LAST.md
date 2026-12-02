# Dark previews: last fixes (2026-12-02)

I ran my own receiver on 127.0.0.1:9227 and stopped it at the end. Bridge calls went through `figma_execute` with each file's fileKey; I did not use `figma_navigate`. Nothing was committed or deployed.

## 1. Montra: 3 components serialized from Light copies (fixed)
- **Pairs.** I re-ran `dark-pairs.js`, which now filters to the mode named "Dark": 350 pairs, 6,066 paints checked, 0 mismatches, no size differences.
  - Only these 3 pairs changed. They now point at the Dark instances. I checked `resolvedVariableModes` on each node: the old instances resolve to `Color:Light`, the new ones to `Color:Dark`.

  | main | old instance (Light) | new instance (Dark) |
  |---|---|---|
  | 38:19890 | 96:28767 | 96:28985 |
  | 38:20031 | 96:28788 | 96:29006 |
  | 38:22301 | 96:28894 | 96:29112 |

  - `dup` still lists these 3 mains: the Light copies sit in a compare frame and are skipped.
- **Re-serialize.** Only these 3 were serialized again: 3/3 ok, no errors.
- **QA.** I ran QA on these 3 only, using `ONLY_FILE`; `qa.json` merges the new results in.

  | slug | dark score | strict | layout |
  |---|---|---|---|
  | montra-money-in-kpi-3819890 | 100 | 95.7 | 100 |
  | montra-daily-cash-movement-card-3820031 | 100 | 99.0 | 100 |
  | montra-profile-menu-3822301 | 100 | 99.2 | 100 |

- **Eye check.** For all 3, the Figma PNG and the render are both dark and match.
  - The Money In KPI's outer surface is `#161616`, the same colour as the tile, so it blends into the background in both images.
- **Outputs.** Ran `regen --dark` and `finalize --dark --systems=montra`.
  - Result: 350 dark previews, 0 held, 0 failed. The 3 `.dark.html` files are written and listed in the manifest.
  - The 3 slugs were removed from `data-dark/rejected.json` and added to `data-dark/approved-extra.json`.

## 2. Loopo: Badge Status (190:55842) (fixed)
- **Why it had no dark copy.** `190:55842` is a **component set** with 6 variants: Success, Info, Warning, Neutral, Danger, Brand. The light preview shows the whole set: the 6 badges in a row inside the set's dashed purple border.
  - A component set cannot be instanced.
  - Each variant already had its own dark instance on the page.
- **What I added.** On `Foundry Library · Dark` → `Loopo / Atoms` (Dark mode) → `Grid`, I added a cell right after the "Status=Brand" cell:
  - Cell `Cell · Loopo/Atoms/Badge Status` (313:108622), cloned from a sibling so it has the same label style and bindings. Label: "Atoms/Badge Status".
  - Inside it, frame `Loopo/Atoms/Badge Status` (313:108627). It copies the set's own layout:
    - horizontal auto layout, padding 16, gap 12, radius 8;
    - 1 px dashed stroke `[6,4]`, strokes included in layout;
    - the same stroke variable `278:90533`.
  - It holds one instance of each of the 6 variants, so it is a frame of instances, not a single instance.
  - Size: 503.94 × 57.58, identical to the main set. It resolves to `Color:Dark`.
- **Rest of the file.** No main component was changed. The cell, the Grid and the Atoms frame are still clipped after the export.
- **Pairing.** `["190:55842","313:108627"]` was added to `data-dark/loopo/pairs.json` by hand: 354 entries now.
  - Note: `dark-pairs.js` only collects INSTANCE nodes. A future re-run of it will drop this entry, and it must then be added again.
- **Serialize and QA.** Serialized: ok. QA: **score 100**, strict 97.4, layout 100.
  - Eye check: the badges, dark fills and dashed border match.
- **Outputs.** Ran `regen --dark` and `finalize --dark --systems=loopo`.
  - Result: 347 dark previews, 1 held, 0 failed. The held one is `loopo-kpi-strip-metric-selector-18944120`, which is still in `rejected.json`.
  - `loopo-badge-status-19055842.dark.html` is written and listed in the manifest. It was never in `rejected.json`.

## 3. Vantage: Text, Opportunity (262:38325) (no wrap bug reproduced; approved by eye)
- **Trees.** I compared `data-dark/vantage/262-38325.json` with `data/vantage/262-38325.json`.
  - The Title node is identical: `w 410`, `sh FIXED`, `ar HEIGHT`, the same segment, the same line height and letter spacing, and no maxLines or truncation.
  - The only differences anywhere in the tree are colours, icon stroke width (`isw 1.25`) and the chip fills.
  - So the dark instance has no override, and nothing in the dark serialize path changes wrapping.
- **TSX.** The Title markup in `out-dark/…dark.tsx` is the same as in the light preview HTML: `width:410px; white-space:pre-wrap`.
- **Renders.** I re-ran QA, and also rendered the final `vantage-text-opportunity-26238325.dark.html` in headless Chrome at 2×.
  - In both, the title **wraps**: "…26% MG1" on line 1, "rate)" on line 2. This matches the dark Figma PNG line for line.
  - The "cut after MG1" in the review is most likely a misread. "MG1" ends right at the 410 px edge in the Figma PNG too.
  - I could not reproduce a one-line, clipped title.
- **Score.** 98.2 (strict 80.8, layout 98.7), the same as before.
  - The remaining diff is glyph-level: the `→` arrows have a different shape (Figma's local Geist vs the browser's Geist), plus text anti-aliasing, which counts more on `#161616` than on white.
  - It is not dark-specific: light has the same glyphs and scores 99.3.
  - Fixing it would touch the converter or fonts for light, so I left it.
- **Decision.** Clearly equal by eye, so the slug was removed from `rejected.json` and added to `approved-extra.json`.
- **Outputs.** Ran `regen --dark` and `finalize --dark --systems=vantage`.
  - Result: 385 dark previews, 7 held (below threshold, not approved), 0 failed. The `.dark.html` is written and listed in the manifest.

## State after
- **Manifest.** `apps/web/lib/dark-previews.json` holds 2,674 slugs: montra 350, loopo 347, vantage 385.
- **`data-dark/rejected.json`** still lists 4:
  - `auton-settings-nav-notifications-16948642`
  - `loopo-kpi-strip-metric-selector-18944120`
  - `mailpulse-guide-grid-13835367`
  - `mailpulse-resources-13835946`
- **`data-dark/approved-extra.json`.** Now 187 entries, up 4 from 183: the 3 Montra slugs and the Vantage one.
- **Light files untouched.** Nothing in `data/`, `out/`, the light `public/library-preview/*.html` or `public/library-code` is newer than the start of this run.
- **Backups** of the pairs, qa and list files from before this run are in the session scratchpad. They are temporary.

## Left / notes
- **Finalize timestamps.** Each run of `library-finalize --dark` touched the `.dark.html` files of every system, not only the one passed in `--systems`. All 2,674 now have new timestamps. This affects dark files only, and I did not see any content change.
- **Loopo pair.** The Badge Status pair has to be added by hand again after any future `dark-pairs` re-run for Loopo.
- **Vantage.** If the reviewer saw the clipped title in a specific browser or surface, such as the CardLive shadow root, the same markup would clip in light too. It would need a repro there.
