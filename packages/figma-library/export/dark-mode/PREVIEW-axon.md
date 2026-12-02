# Dark live previews — Axon (2026-12-02)

Figma file `s8dzTyDpYzwDoDkqPekxXk` ("Axon"). 298 light previews; 300 Foundry Library components paired.

## Result
- **251 / 298 dark previews pass pixel QA ≥ 99** (only slugs with a light preview count). Published set: min 99.0, mean 99.82. Over all 298: min 92.2, mean 99.50, 151 at 100.
- Written: `apps/web/public/library-preview/axon/<slug>.dark.html` (251), with `<meta name="color-scheme" content="dark">`, `:root{color-scheme:dark}`, a transparent body and the dark card surface `#161616` (light `#ffffff` → `bg/surface` Dark).
- Manifest `apps/web/lib/dark-previews.json`: 251 axon slugs (`library-finalize --dark --systems=axon`: "251 dark previews, 49 held, 0 failed").
- Dark TSX: `packages/figma-library/export/out-dark/axon/<slug>.dark.tsx` (299; one has an error, see below).
- Dark data: `packages/figma-library/export/data-dark/axon/`.

## Pairing bug found and fixed (Axon-specific)
- `dark-pairs.js` reported 300 pairs, mismatch 0, size [] and 3 dups. But the `Foundry Library · Dark` page starts with a `Compare · Light` frame whose explicit mode is **Light**. The script accepts any frame with an explicit mode, so 3 components were paired with their **Light** copy:
  - KPI card 732:41007
  - Wallet card 812:55489
  - "Reject INV-20931?" modal 732:43261
- **Fixed before serializing**, without code changes. I rebuilt the pairs in a one-off `figma_execute` that uses the same logic but only accepts frames whose explicit mode is named "Dark", and POSTed them to the receiver's `/pairs`. The 3 now point at their `Compare · Dark` instances: 832:58912, 832:59013, 832:59139.
- Then the coordinator's check: every pair's `resolvedVariableModes["VariableCollectionId:832:56788"]` equals the Dark mode 832:1. 300/300 pass, 0 bad. The map is keyed by collection id, not `collection.key`. Control: the old Light instance 832:58605 resolves to 832:0, so the check really catches Light copies.
- **Fixed count: 3.** MailPulse needed 0 (310/310 resolve to Dark).
- Suggested permanent fix for `dark-pairs.js` (not applied, other agents use it): only accept frames whose explicit mode name is "Dark".

## Steps
- `serialize.js` (dark): 300/300 ok, err []. One 60-item call hung behind other Bridge traffic. Nothing was written and it was retried in smaller batches.
- `qa.mjs axon --dark --bg=#161616`, `regen.mjs axon --dark`, `library-finalize.mjs --dark --systems=axon`.
- No pipeline code was changed. Light data, light previews and the Figma file were not touched.
- 2 items have no light preview and are held:
  - `axon-proposed-step-73240549` (90.7)
  - `axon--73346909`: unnamed node, convert error `Cannot read properties of undefined (reading 'toUpperCase')`, the same as light.

## Failures (47, with light preview)
| slug | category | dark score | strict | layout | light score |
|---|---|---|---|---|---|
| axon-body-modal-post-daily-summary-73338692 | Modals | 92.2 | 90.1 | 89.4 | 99.9 |
| axon-stack-delivery-73342437 | Tables and lists | 95.1 | 87.5 | 95 | 95.3 (approved-extra) |
| axon-body-modal-describe-it-73238083 | Modals | 95.2 | 92.5 | 96.3 | 95.9 (approved-extra) |
| axon-body-modal-all-73338055 | Modals | 95.5 | 95 | 96.6 | 100 |
| axon-stack-assertions-73242275 | Tables and lists | 95.9 | 95.9 | 95.7 | 95.9 (approved-extra) |
| axon-body-modal-reason-73243339 | Modals | 96.1 | 94 | 94.8 | 99.9 |
| axon-timeline-73242233 | Cards and panels | 96.5 | 90.9 | 95.3 | 96.9 (approved-extra) |
| axon-row-73342313 | Tables and lists | 96.7 | 93 | 96.8 | 96.4 (approved-extra) |
| axon-inbox-73342392 | Tables and lists | 96.7 | 94.1 | 96.8 | 96.4 (approved-extra) |
| axon-columns-73241843 | Tables and lists | 96.9 | 92.9 | 97.2 | 96.9 (approved-extra) |
| axon-delete-acme-finance-modal-73348159 | Modals | 97 | 98 | 96.9 | 96.1 (approved-extra) |
| axon-inspector-body-73240190 | Tables and lists | 97.1 | 91.9 | 97.3 | 95.9 (approved-extra) |
| axon-inspector-73240089 | Tables and lists | 97.3 | 91.9 | 97.3 | 96.5 (approved-extra) |
| axon-decision-73243215 | Tables and lists | 97.3 | 93.2 | 97.3 | 96.4 (approved-extra) |
| axon-sync-activity-73339840 | Tables and lists | 97.3 | 89.1 | 97.3 | 97.4 (approved-extra) |
| axon-columns-general-73347844 | Charts | 97.4 | 94.2 | 97.3 | 99.4 |
| axon-stack-single-sign-on-73347917 | Charts | 97.6 | 92.7 | 97.6 | 99.1 |
| axon-test-run-page-73241702 | Templates | 97.7 | 97.9 | 97.7 | 96.1 (approved-extra) |
| axon-inbox-all-73342664 | Tables and lists | 97.7 | 95.5 | 97.6 | 97.3 (approved-extra) |
| axon-stat-p95-duration-73244327 | KPI and stats | 97.8 | 90.2 | 97.5 | 97.8 (approved-extra) |
| axon-create-workflow-modal-73238047 | Modals | 98.3 | 97.6 | 98.1 | 97.8 (approved-extra) |
| axon-header-drawer-extract-invoice-fields-73242716 | Drawers | 98.3 | 92.2 | 99 | 98 (approved-extra) |
| axon-usage-73339608 | Tables and lists | 98.3 | 91.8 | 98.6 | 99.6 |
| axon-body-drawer-api-calls-last-24-h-73338619 | Drawers | 98.4 | 95.5 | 98 | 97.4 (approved-extra) |
| axon-header-modal-73237735 | Modals | 98.5 | 91.8 | 98.6 | 98.6 (approved-extra) |
| axon-stat-runs-min-73244318 | KPI and stats | 98.5 | 95 | 98.7 | 98.8 (approved-extra) |
| axon-body-modal-failed-runs-by-workflow-73244651 | Modals | 98.5 | 98.2 | 98.4 | 98 (approved-extra) |
| axon-body-modal-instance-73338173 | Modals | 98.5 | 93.7 | 98.3 | 99.4 |
| axon-header-modal-restore-v13-to-production-73238301 | Modals | 98.6 | 84.4 | 98.6 | 98.5 (approved-extra) |
| axon-body-modal-changes-since-v14-73240404 | Modals | 98.6 | 97.5 | 98.8 | 98.1 (approved-extra) |
| axon-stats-73243998 | KPI and stats | 98.6 | 94.3 | 98.5 | 98.5 (approved-extra) |
| axon-retry-331-failed-runs-modal-73244618 | Modals | 98.6 | 98.5 | 98.4 | 97.6 (approved-extra) |
| axon-notifications-page-73342189 | Templates | 98.6 | 98.5 | 98.5 | 97 (approved-extra) |
| axon-split-73243065 | Charts | 98.7 | 98 | 98.7 | 99.1 |
| axon-queue-list-73243117 | Tables and lists | 98.7 | 99.1 | 98.9 | 100 |
| axon-stats-open-73336415 | KPI and stats | 98.7 | 97.4 | 99.2 | 98.8 (approved-extra) |
| axon-po-not-found-in-netsuite-drawer-73336855 | Drawers | 98.7 | 98.3 | 98.6 | 96.7 (approved-extra) |
| axon-assign-menu-73336970 | Tables and lists | 98.7 | 99.9 | 98.1 | 100 |
| axon-reassign-menu-73243384 | Tables and lists | 98.8 | 99.9 | 98.3 | 100 |
| axon-open-card-73336668 | Cards and panels | 98.8 | 96.4 | 99.1 | 99.6 |
| axon-page-header-system-settings-73347290 | Headers | 98.8 | 82.6 | 99.4 | 98.8 (approved-extra) |
| axon-header-modal-create-workflow-73238053 | Modals | 98.9 | 89.2 | 99.6 | 98.7 (approved-extra) |
| axon-body-modal-v14-73238326 | Modals | 98.9 | 95.9 | 99.3 | 98.4 (approved-extra) |
| axon-connect-salesforce-modal-73338130 | Modals | 98.9 | 98.2 | 98.7 | 97.8 (approved-extra) |
| axon-body-modal-starter-73346426 | Modals | 98.9 | 98.7 | 99.3 | 98.7 (approved-extra) |
| axon-time-zone-menu-73348120 | Tables and lists | 98.9 | 99.7 | 98.4 | 100 |
| axon-credit-card-widget-81355533 | Cards and panels | 98.9 | 98.1 | 97.9 | 99.8 |

Reasons:
- **33 of 47 are below 99 in light too.** Light publishes them only through `data/approved-extra.json`. Dark has no approval list, so they are held.
- **14 pass in light but not in dark.**
- **8 of the 14 come from the focus ring**: Body modal Post daily summary (99.9 → 92.2), Body modal All (100 → 95.5), Body modal Reason (99.9 → 96.1), Split, Queue list, Assign menu, Reassign menu and Time zone menu.
  - Focused inputs carry a `focus/ring` drop shadow: offset 0, blur 0, spread 3, bound to a variable. It is `#b7dfff` in light and `#1d4d77` in dark.
  - Figma does not draw it in either export. The light Figma PNG is white where the ring should be, and the dark one is the background colour. Spread is ignored because the `Input` frame does not clip content.
  - The converter emits `box-shadow: 0 0 0 3px`, so code shows a 3px ring.
  - In light, pale blue on white stays under the QA threshold. In dark, mid-blue on `#161616` counts as ink, and all 11 sub-99 items with this ring lose points from it.
  - Fixing this means dropping spread on non-clipping frames in `convert.mjs`, which would change light output. Not done; it is a decision for the owner/coordinator.
  - Design-wise, the code ring is arguably what was intended.
- **The other 6** (Columns General 97.4, Stack Single sign-on 97.6, Usage 98.3, Body modal Instance 98.5, Open card 98.8, Credit card widget 98.9) look the same as the dark Figma frames when composed side by side.
  - The loss is the 1–2px hug-text row drift described in the Abotix pilot. In Columns General every settings row sits about 2px higher.
  - Text anti-aliasing of light text on a dark background also costs points, and so does the credit-card art gradient.
  - No wrong colours were found.

## Eye check (10 random passing dark previews, in-app browser on localhost:3219)
Projection, System Settings General page, Header drawer NS, Add card modal, Stack Featured this week, Columns, Range menu, Open toolbar, Canvas Trigger, Add tile.

All have correct dark surfaces, readable text, brand blue accents and dashed and hairline borders, with no light leftovers. Add card modal shows the code focus ring on the card number field and still scores ≥ 99. Wide components scroll horizontally in a bare tab, the same as in light.
