# Dark live previews: Auton (2026-12-02)

Figma file `Q7K7Ix4KwJryX5XvLhaCZg` ("Auton"). Pipeline as in PREVIEW-PILOT-abotix.md, shared receiver on 127.0.0.1:9227, no pipeline code changed.

## Result
- **279 / 286 dark previews published** (QA ≥ 99), out of the 286 light-previewed slugs.
  - Published set: min 99.0, mean 99.96. 247 of them score 100.
  - All 286: min 0.2, mean 99.47.
- `auton-team-page-16946792` scored 100 in dark but has no light preview, so it is not published.
- Pairs: 287, 0 paint mismatches over 6,141 bound paints, size [].
- **dup = 4. This is a pairing bug that needed a data fix** (details below). After the fix, all 287 paired instances resolve the `Dark` mode.
- Serialize: 287 / 287 ok, 0 errors.
- Output:
  - `<slug>.dark.html`: 279 files.
  - `out-dark/auton/*.dark.tsx`: 287 files.
  - `data-dark/auton/`.
- Manifest: all 279 Auton slugs are in `dark-previews.json`, checked after the last finalize.
- Light data untouched, checked the same way as for Loopo.

## Pairing fix (Auton-specific)
- **Cause:** Auton's `Compare · Light vs Dark` frame sets mode Dark on the outer frame, but its child frame `Light` sets Light. `dark-pairs.js` only checks that a top-level frame has an explicit mode, and it keeps the first instance it finds. For 4 mains, that first instance was the **Light** copy:
  - KPI, Registered agents
  - Toast
  - Register agent modal
  - Agents table
- **Fix:** `data-dark/auton/pairs.json` was edited by hand to point at the category-frame instances, which resolve to Dark:
  - `169:31650→284:69694`
  - `169:38948→286:88515`
  - `169:32729→285:82921`
  - `169:31973→285:71312`
- The original file is saved in the scratchpad as `auton-pairs.orig.json`.
- **Re-running `dark-pairs.js` for Auton overwrites this fix.**
- `dark-pairs.js` itself was not changed, because other agents run it. A safe additive fix would skip any instance whose `resolvedVariableModes` is not Dark.
- **Any system where `dark-pairs` reports a non-empty `dup` should be checked for the same problem.**

## Failures (7)

| slug | dark score | strict | layout | light score |
|---|---|---|---|---|
| auton-settings-nav-notifications-16948642 | 0.2 | 0 | 0.2 | 99.7 |
| auton-list-16933426 | 73.2 | 60.5 | 71.3 | 80.7 (approved-extra) |
| auton-workspace-acme-16950309 | 93.6 | 94.1 | 94 | 100 |
| auton-empty-state-build-it-with-the-sdk-16946416 | 97.7 | 94.5 | 97 | 96.9 (approved-extra) |
| auton-credit-card-widget-24141786 | 98.2 | 95.5 | 99.8 | 98.5 (approved-extra) |
| auton-body-drawer-actor-16941181 | 98.4 | 95.5 | 98.5 | 98.1 (approved-extra) |
| auton-hints-16950159 | 98.7 | 97.3 | 98.6 | 97.3 (approved-extra) |

Reasons:
- **Settings nav, Notifications (0.2, light 99.7): Figma-file problem.**
  - The main component `169:48642` contains a stray `CODE_INSTANCE` "Code 1" (`202:42080`, 1512×982).
  - Its render bounds become 1634×982, so the dark PNG is a large white or grey code-layer export, not the 207×36 nav item.
  - The light export predates the layer or was taken without it. The next light re-export of this item will break the same way.
  - Fix: the owner deletes "Code 1" from the component. It is the only code layer among the Auton and Loopo library components.
- **Workspace, Acme (93.6, light 100):**
  - The 28 px avatar tile is light (#ededed) on dark, and the dark "A" glyph inside it renders slightly differently.
  - On a small 290×44 component, these edge pixels dominate the ink count. In light, the near-white tile is not counted as ink.
  - It looks correct by eye.
- **List (73.2, light 80.7, approved-extra):** an 8 px horizontal offset of the whole list. This is a converter issue that is already present in light.
- **Empty state SDK, Credit card widget, Body drawer Actor, Hints (97.7–98.7):** all are also below 99 in light and are only published there through `approved-extra`. Same causes: drift and anti-aliasing.

## Eye check
10 random published previews were opened at `localhost:3219/library-preview/auton/<slug>.dark.html`, and all look right:
- Header drawer SR
- Gmail integration card
- Settings nav
- Snowflake integration card
- Role Owner
- Decision bar Revoke early
- Header modal Simulation v8
- Body drawer Expires in
- SDK banner
- gh-app-deploy drawer

## Odd
- Auton's 16 `Grid` frames on the dark page are not clipped. They were already unclipped before the run; the serializer restores only flags it changed.
