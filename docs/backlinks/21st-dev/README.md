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
