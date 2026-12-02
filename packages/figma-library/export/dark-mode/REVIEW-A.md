# Dark eye review — batch A

Reviewer: eye check of dark Figma frame vs code render (side-by-side composites), 2026-12-02.
Scope: 74 dark previews held back for dark pixel-QA < 99 (systems loopo, auton, spendix, vantage, abotix).
Approved slugs: `data-dark/approved-extra-A.json`.

## Counts

| System | Reviewed | Approved | Rejected |
|---|---|---|---|
| loopo | 39 | 37 | 2 |
| auton | 7 | 6 | 1 |
| spendix | 7 | 7 | 0 |
| vantage | 13 | 12 | 1 |
| abotix | 8 | 8 | 0 |
| **Total** | **74** | **70** | **4** |

## Rejected

| Slug | Dark QA | Light QA | Reason |
|---|---|---|---|
| `loopo-kpi-strip-metric-selector-18944120` | 98.3 | 98.6 | Icons differ from the dark Figma frame: Revenue bag and Conversion-rate icon are solid fills in Figma (Conversion rate is a plain solid dot), outline glyphs in code. Figma-side icon defect, fix Figma or code to agree. |
| `loopo-badge-status-19055842` | – | – | No dark instance on Foundry Library · Dark, so there is no dark Figma frame or render to review. |
| `auton-settings-nav-notifications-16948642` | 0.2 | 99.7 | Broken capture (score 0.2): the dark Figma frame is a 1634×982 crop with a white light-only main area and the nav item in the middle-left, while the render shows only the Notifications row at the top-left on a blank dark page. |
| `vantage-text-opportunity-26238325` | 98.2 | 99.3 | Title does not wrap in code: it runs on one line and is clipped at the right edge after "MG1", so "rate)" is lost (Figma wraps it to a second line); the body text then sits a line too high. |

## Approved with notes

Approved because nothing is wrong for a user, but the difference is larger than pure anti-aliasing. Pull any of these if you want zero tolerance.

| Slug | Dark QA | Note |
|---|---|---|
| `loopo-callout-next-payout-18964467` | 98 | note: one word ('in') wraps to line 2 in Figma vs line 1 in code, sub-pixel width drift |
| `auton-body-drawer-actor-16941181` | 98.4 | note: code puts a space after each JSON colon ("event": "…"), Figma has none; layout, colours and icons match |
| `spendix-slack-drawer-3628791` | 97.6 | borderline: gap between the big price and its subline is ~5 px larger in code (footer sits 5 px higher in the drawer); everything else matches |
| `spendix-marketing-drawer-3636253` | 97.8 | borderline: gap between the big price and its subline is ~5 px larger in code (footer sits 5 px higher in the drawer); everything else matches |
| `vantage-add-customer-modal-26333176` | 98.2 | borderline: plan cards ~3 px taller in code, so the rows below sit 3 px lower; focus rings on the name field and selected plan are intended |
| `vantage-body-modal-full-name-26333240` | 97.1 | borderline: plan cards ~3 px taller in code, so the rows below sit 3 px lower; focus rings intended |
| `vantage-change-plan-modal-26337739` | 98.6 | borderline: header/plan row sit ~3 px higher in code; focus ring on the selected plan intended |
| `vantage-body-modal-plan-26337799` | 97.8 | borderline: plan row ~3 px higher in code; focus ring on the selected plan intended |

## General observations

- Most low scores come from the Figma PNG having a transparent background (or shadow padding) while the render paints the page background, plus 1 px text drift. Those were approved after checking layout, colours, text and icons.
- Several Figma frames crop their own content at the edges (e.g. `loopo-payout-timeline`, `loopo-header-card-harbor-club-plans`, `spendix-recent-changes`, `vantage-stat-paused`). The render crops the same way, so they match Figma; the crop is a Figma-side framing issue, same as light.
- `loopo-kpi-strip-metric-selector` shows a Figma-side icon defect (solid-filled icons); the code draws proper outline icons. Rejected under the rule because the icons differ, but the fix belongs in Figma.
