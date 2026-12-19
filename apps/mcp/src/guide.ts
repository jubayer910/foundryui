/**
 * What the Ingot MCP tells agents: the server instructions (read at connect time), the design guide and system
 * guide (MCP resources, read when needed), and the slash-command prompts. Written for models, not people:
 * short, ordered by what to do first, concrete, and with the reason when a rule is surprising.
 */
import { RECIPES } from "./scaffold";

export const INSTRUCTIONS = [
  "Ingot UI: 12 dashboard design systems with React + Tailwind v4 code, Figma layers, a working app-shell kit and 4,600+ components. Use it for any product UI the user asks for.",
  "",
  "Pick the path by what the user wants:",
  "1. A dashboard, admin, app, page or screen, even in one short line (\"make me a CRM\", \"settings page\", \"login screen\"): call scaffold_screen first: `description` = the user's words, `name` = the product name, `system` only if they named one (`preview: true` gives just the plan with page images). It returns the system's real template pages (Figma-checked, not generated). Run `setup.run` once, write `page` and `files`, then rename the brand and sidebar once in SHELL (`customise.shell`), put the user's product words and numbers into DATA using `customise.text.keys` (for every page, not only the first), any other visible text into TEXT (by its current wording), and real series into CHARTS for `customise.charts`. Never edit the template files in components/ingot/; if something can't be changed that way, say so and offer a swap. On narrow screens the app stacks the template's own cards by itself. Every card can be swapped for another part of the same system with swap_part: offer it, showing the option images.",
  "2. One component (\"a KPI card\", \"date range picker\"): search_components, then add_components. Each core component comes with a `usage` example: copy its props.",
  "3. A chart: get_chart. Icons: search_icons. A design in Figma: get_figma_design, then run each returned program with the Figma MCP tool use_figma.",
  "4. Changing a card (\"use a different chart\", \"other KPIs\"): swap_part with the page and slot id (no part = list options with images), then the part. Adding a page: the app already contains every page of the system's sidebar; pick the closest one and rename it through DATA.",
  "5. A new project: init_project once, and write the rules files it returns so later sessions keep the system.",
  "",
  "Before you finish: run audit_ui (`code`, `path`) on each file you wrote and fix what it reports.",
  "Never: build your own cards, charts, tables, KPIs or shell (everything comes from Ingot templates and parts), raw hex or palette colours, your own spacing, empty space, decorative dots, recharts or chart.js.",
  "No empty space means: cards in one row stretch to the same height and their body grows into it (charts take the height, lists spread, a table's pager sits at the bottom). When one card is much shorter, give it a second useful block (a breakdown, the largest items) or pair it with a card of similar height. Never leave a blank area under a card.",
  "Missing something? Use send_feedback: requested components get built first.",
  "Read ingot://guide/dashboards for the full design checklist and ingot://guide/systems to choose a system.",
].join("\n");

/** The checklist a senior product designer runs on every dashboard. Served as resource ingot://guide/dashboards. */
export const DESIGN_GUIDE = `# Ingot UI: what every dashboard needs

## Shell (always)
- Sidebar: brand, grouped nav with an active state and counts, collapse button, Settings pinned at the bottom.
- Topbar: breadcrumb, ⌘K search (palette), theme toggle, notifications, account menu.
- Page header: title, one-line subtitle, filters (date range), secondary action (Export), one primary action.
- Use the system's own layout and card surface. scaffold_screen and the shell kit give you all of this.

## Overview by product type
- Analytics / SaaS: MRR or revenue, active users, churn, conversion; revenue trend vs last period; revenue by plan; top channels.
- CRM / sales: pipeline value, won this month, win rate, average deal; won vs lost by month; pipeline by stage; top reps.
- AI / agents: runs, success rate, response time, model spend; runs per day; runs by model; busiest agents.
- Finance: cash balance, net cash flow, burn, runway; cash in vs out; spend by category; largest expenses.
- E-commerce: revenue, orders, average order value, refund rate; daily revenue; sales by channel; top products.
- Projects: open issues, closed this week, cycle time, projects on track; closed vs opened per week; issues by status; workload.
- Security: open findings, critical, mean time to fix, coverage; findings over time; by severity; most exposed assets.
- Marketing: subscribers, open rate, click rate, unsubscribes; growth; sources; top campaigns.
- Support: open tickets, first response, CSAT, resolved today; opened vs solved; by channel; top topics.
KPIs show a change against a period and a small trend. Never "Total X" counts as headline numbers.

## Layout: no empty space
- Rows are grids whose cards stretch (CSS grid default; never items-start). Each card is a flex column: header, then a body that takes the rest.
- What sits in the body grows into it: charts draw at the body's height (Ingot charts do this), lists spread their rows, a table's rows fill a full page and its pager sits at the bottom edge.
- Pair cards of similar weight: a 7–10 row table beside a list of 4–5 rich items, a chart beside a breakdown with its legend.
- A card that is still short gets a second useful block, not padding: the largest items, a split by type, the next steps. Never filler text or blank space.
- Check it: at 1440 wide no card shows more than one row-gap of blank space at its bottom.

## Pages
- List: status tabs with counts, search, sortable columns, pagination, row menu, create modal, details drawer.
- Settings: sections, save/discard bar when something changed, a separate danger zone with a confirm dialog.
- Auth: sign in and sign up with validation, a busy state, errors in words, a link between the two.

## States (the most often forgotten)
- Loading: skeletons in the shape of the content. Empty: what it is, why it's empty, one action. Error: what happened, Try again.

## Quality
- Works from 1440 down to 390 wide. Keyboard reachable, visible focus, aria labels on icon buttons, AA contrast.
- One system per product, its colours only. Icons that depict their label, 1.5px stroke. No decorative dots or bullets.
- Numbers in tabular figures; round axis ticks; series colours that differ from each other.
`;

/** Which system to choose. Served as resource ingot://guide/systems. */
export function systemsGuide(systems: { slug: string; name: string; tagline?: string; tier?: string; components?: number }[]) {
  const byRecipe = new Map<string, string[]>();
  for (const [, r] of RECIPES) for (const s of r.systems) byRecipe.set(s, [...(byRecipe.get(s) ?? []), r.key]);
  return "# Ingot UI systems: which one to use\n\nWhen the user names a system, use it. Otherwise scaffold_screen picks one that suits the product; these are the defaults.\n\n" +
    systems.map((s) => "- **" + s.name + "** (`" + s.slug + "`, " + (s.tier ?? "pro") + ", " + (s.components ?? 0) + " components): " + (s.tagline ?? "") + (byRecipe.get(s.slug) ? ". Best for: " + byRecipe.get(s.slug)!.join(", ") : "")).join("\n") +
    "\n\nVantage is dark-only. Every other system works in light and dark (the shell kit's theme toggle). Loopo is free; the others need Pro, Team or Lifetime for their library components.\n";
}

/** Slash-command prompts: what the agent is told when the user runs /ingot-ui:<name>. */
export const PROMPTS = {
  dashboard: (brief: string, system?: string) =>
    "Build this with Ingot UI: " + brief + (system ? " (system: " + system + ")" : "") + ".\n\n" +
    "1. Call scaffold_screen with the brief" + (system ? " and system \"" + system + "\"" : "") + ".\n" +
    "2. Run its setup.run command once, then write page and files at the exact paths.\n" +
    "3. Rename the demo data and labels to fit this product; keep the shell, KPIs with trends, charts, states and every working control.\n" +
    "4. Run audit_ui on the page and fix every finding.\n" +
    "5. Tell me which system was used and why, and what each sidebar page does.",
  page: (page: string, product: string) =>
    "Add a " + page + " page to " + (product || "this app") + " with Ingot UI. If the app was scaffolded already (components/ingot/shell/ exists), add a NAV item and the page to its existing page file, built from the kit's parts (EntityPage, DataTable, Modal, Drawer, KpiCard, charts); don't call scaffold_screen again. Otherwise call scaffold_screen for a new app. Keep the app's shell and theme, include loading, empty and error states, and make every control work. Run audit_ui before you finish.",
  component: (what: string) =>
    "Add this with Ingot UI: " + what + ". Call search_components (filter by the project's system if it has one), pick the closest match, add it with add_components, and use its `usage` example for the props. Fill it with this project's real data. Run audit_ui on the file you changed.",
  review: (path: string) =>
    "Review " + (path || "the UI files I changed") + " against Ingot UI: read ingot://guide/dashboards, run audit_ui on each file, and check the shell, KPIs with trends, charts, loading/empty/error states, keyboard access and contrast. List what's missing, then fix it.",
};
