# 21st.dev submission pack (prepared 2026-12-09)

Five free Loopo components rewritten for the 21st.dev community registry, as single files that use the standard shadcn theme variables (`bg-card`, `text-foreground`, `fill-muted`, `stroke-border` and so on). They are checked like this:
- type-checked
- rendered in light and dark with the default shadcn theme
- hover tested
- no overflow

Why: Ahrefs link intersect (see `docs/BACKLINKS.md` section E) shows shadcnblocks gets 32 links from 21st.dev; we have none. Each component page links its author profile, and the code header credits ingotui.com.

## How to publish (owner, about 5 minutes per component)

1. Sign in at https://21st.dev with GitHub (the jubayer910 account). In the profile, set the website to `https://ingotui.com` and the display name to Ingot UI.
2. Open https://21st.dev/publish for each folder below, in this order (one or two a day reads better than five at once):
   - Paste `code.tsx` into the component code field.
   - Paste `demos/default/code.demo.tsx` into the demo field. Demos import from `@/components/ui/<slug>`, the path the form expects.
   - Dependencies: none beyond React. Tailwind config and globals.css: leave empty; the default shadcn theme is enough.
   - Preview image: `demos/default/preview.png` (2x, cropped to the component).
   - Name, slug, description and tags: from the table below.
   - Website or source link, if the form has one: `https://ingotui.com/systems/loopo`.
   - License: MIT.
3. Components go to "on review" first, then "posted". Tick each row below when it is posted, and log the URL in `docs/BACKLINKS.md` section D.

| Order | Folder | Name | Slug | Description | Tags | Posted |
|---|---|---|---|---|---|---|
| 1 | capsule-bars | Capsule Bars | capsule-bars | Monthly bar chart drawn as capsules in pale full-height tracks. The focused month is saturated; the others are tinted and hatched. Hover to focus, tooltip included. Pure SVG, no chart library. | chart, bar chart, dashboard, analytics, svg | in review 2026-12-10 |
| 2 | kpi-card | KPI Card | kpi-card | Metric card with label, icon, value, a delta pill (up green, down red) and an area sparkline in an inner well. Pass your own series or let it draw a steady demo line. | kpi, stat card, metric, sparkline, dashboard | in review 2026-12-10 |
| 3 | trend-line-highlight | Trend Line with Highlight | trend-line-highlight | Dense weekly trend line with a soft area, a dashed last-year comparison, a highlighted point with an annotation, and a hover tooltip for any week. Pure SVG. | line chart, trend, analytics, comparison, dashboard | in review 2026-12-10 |
| 4 | donut-chart | Donut Chart | donut-chart | Thick ring with rounded ends and gaps, a centre total and a legend with shares. Hover a slice or a legend row to read it. Pure SVG. | donut, pie chart, chart, traffic sources, dashboard | in review 2026-12-10 |
| 5 | ranked-list | Ranked List | ranked-list | Top countries, pages or products where each row is its own bar: the pale fill shows the share, label inside, value at the end. | list, ranking, bar list, analytics, dashboard | in review 2026-12-10 |

## Rules for this pack
- Only free Loopo components go here. Never paste Pro system code.
- Keep the one-line credit comment at the top of each file; no other promotion in the code or demo.
- If 21st.dev asks for changes in review, edit the files here first, then re-paste.

## Regular publishing (from 2026-12-10)

Task `ingot-21st-publisher` publishes one component every Tuesday and Friday at 10:00 BD time through the 21st CLI (`npx @21st-dev/cli`). The 21st CLI generates the cover itself.

**Owner, once:** run `npx @21st-dev/cli login` in Terminal and sign in with the GitHub account that owns @mhjubayer910. The token is saved in `~/.config/21st`. Without that login the task stops and logs it.

**Each run:**
1. Run `21st whoami`. If you are not signed in, stop.
2. Run `21st components --status all`. If any component was rejected, stop: fix it from the review note and ask the owner before publishing more. If more than 3 components are still in review, skip this run so the queue does not flood the reviewers.
3. Take the first unticked row below. Rewrite it from `packages/figma-library/export/out/loopo/<source>.tsx` into one self-contained file `docs/backlinks/21st-dev/<slug>/code.tsx`:
   - use shadcn theme variables only, with no `--fu-*` tokens and no `oklch(var(...))`;
   - React only, no other dependencies;
   - realistic demo data;
   - the one-line credit comment on top.
   Add `demos/default/code.demo.tsx`.
4. Type-check it. Then run `21st publish <code.tsx> --description "<desc>" --prepare --wait-video`. Then run `21st publish <code.tsx> --draft <draft> --auto`.
5. Tick the row with the date and log it in `docs/BACKLINKS.md` section D. Commit only those docs files as tv08249@gmail.com.

**Queue** (generic, useful pieces first; never Pro systems):

| # | Source (out/loopo) | Name | Slug | Done |
|---|---|---|---|---|
| 6 | loopo-heatmap-18955054 | Send-Time Heatmap | send-time-heatmap | 2026-12-10 |
| 7 | loopo-cohort-grid-18944841 | Cohort Retention Grid | cohort-retention-grid | 2026-12-16 |
| 8 | loopo-command-palette-18744407 | Command Palette | command-palette-dashboard | |
| 9 | loopo-email-funnel-card-18954634 | Funnel Card | funnel-card | |
| 10 | loopo-date-range-popover-18945032 | Date Range Popover | date-range-popover | |
| 11 | loopo-revenue-comparison-card-18944176 | Revenue Comparison Card | revenue-comparison-card | |
| 12 | loopo-weekly-bars-18846123 | Weekly Bars | weekly-bars | |
| 13 | loopo-bulk-action-bar-18946762 | Bulk Action Bar | bulk-action-bar | |
| 14 | loopo-filter-toolbar-18945675 | Filter Toolbar with Chips | filter-toolbar | |
| 15 | loopo-notifications-popover-18744478 | Notifications Popover | notifications-popover | |
| 16 | loopo-permissions-matrix-18965593 | Permissions Matrix | permissions-matrix | |
| 17 | loopo-plan-card-18965711 | Plan and Usage Card | plan-usage-card | |
| 18 | loopo-payout-timeline-18966262 | Payout Timeline | payout-timeline | |
| 19 | loopo-getting-started-card-18959734 | Getting Started Checklist | getting-started-checklist | |
| 20 | loopo-pagination-18946580 | Table Pagination | table-pagination | |
| 21 | loopo-toast-18953120 | Toast | dashboard-toast | |
| 22 | loopo-revenue-by-channel-card-18944380 | Revenue by Channel | revenue-by-channel | |
| 23 | loopo-kpi-strip-18744127 | KPI Strip | kpi-strip | |
| 24 | loopo-integration-card (stripe-integration-card-18953517) | Integration Card | integration-card | |
| 25 | loopo-step-stats-18852767 | Step Stats | step-stats | |
| 26 | loopo-annotation-popover-18945170 | Chart Annotation Popover | chart-annotation-popover | |
| 27 | loopo-wallet-card-25066749 | Wallet Card | wallet-card | |
| 28 | loopo-members-table-18965443 | Members Table | members-table | |
| 29 | loopo-transactions-table-18958987 | Transactions Table | transactions-table | |

At 2 a week this queue runs to about mid-March 2027. Extend it from the same folder when it runs low.
