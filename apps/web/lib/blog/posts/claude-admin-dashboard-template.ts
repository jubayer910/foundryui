import type { Post } from "../types";

export const post: Post = {
  slug: "claude-admin-dashboard-template",
  title: "Admin dashboard template for Claude Code: start from a working app, not a blank prompt",
  metaTitle: "Admin dashboard template for Claude Code (tested, 2026)",
  description: "Where to get an admin dashboard template Claude Code can build on: shadcn blocks, Next.js starters, paid admin kits and design-system MCP servers compared, plus a tested prompt and what it generated.",
  date: "2026-12-09",
  category: "AI agents",
  keyword: "admin dashboard template claude",
  intent: "commercial",
  lede: "Claude Code builds a much better admin dashboard when it starts from a template than from a blank prompt. There are four kinds of starting point: shadcn blocks, a Next.js starter repo, a paid admin kit, or a design-system MCP server that hands Claude a whole working app. Pick by how much of the product you want finished on day one, then give Claude the rules file that keeps it on that template.",
  body: [
    { t: "p", x: "Ask Claude Code for \"an admin dashboard\" with nothing else in the repo and you get a plausible page: a sidebar, four stat cards, a table. It usually looks like every other AI-generated dashboard, and half the buttons do nothing. A template fixes both problems, because Claude follows the code that is already there more closely than any prompt." },
    { t: "p", x: "This guide compares the ways to give Claude Code an admin template, then walks through one test run end to end, with the prompt, the files it got and screenshots of the result." },

    { t: "h2", x: "Four ways to give Claude Code an admin template" },
    { t: "table", head: ["Starting point", "What Claude gets", "Good for", "Watch out for"], rows: [
      ["[shadcn/ui blocks](https://ui.shadcn.com/blocks)", "Copy-in sections (sidebar, login, dashboard-01) installed with the shadcn CLI or the shadcn MCP server", "Teams already on shadcn who want to assemble pages themselves", "You get blocks, not an app: routing, data and states are still Claude's job, and the default look is the same as thousands of other apps"],
      ["A Next.js starter repo (for example [Vercel templates](https://vercel.com/templates))", "A cloned repo with auth, layout and a few pages", "Getting a deployable app with auth on day one", "Claude has to learn the repo's own conventions; write them into CLAUDE.md or it drifts"],
      ["A paid admin kit (for example [TailAdmin](https://tailadmin.com), [MUI templates](https://mui.com/store/))", "Dozens of finished pages and components in a zip or repo", "Wide coverage: charts, calendars, invoices, profile pages", "Large codebases; Claude often duplicates components instead of finding the existing one"],
      ["A design-system MCP server (Ingot UI, our product)", "A working app scaffolded from one system: shell, KPI cards, a page per sidebar item, plus tools to fetch more components and audit the result", "Getting a finished-looking admin that Claude keeps extending in the same style", "Ties you to one system's look; the free plan has a daily call limit"],
    ], caption: "Our product is in the last row. The other three are linked to their official pages." },
    { t: "takeaway", x: "If you want blocks, use shadcn. If you want auth and deployment first, use a starter repo. If you want a finished admin that Claude extends without drifting, use a system it can query." },

    { t: "h2", x: "What a good template gives Claude" },
    { t: "p", x: "Whatever you pick, check that it gives Claude these five things. Each one removes a class of mistakes we see in AI-built admin panels." },
    { t: "table", head: ["The template has", "So Claude does not"], rows: [
      ["One shell: sidebar, topbar, page header", "Invent a new layout on every page"],
      ["Tokens for colour, radius and type", "Hard-code hex values and one-off spacing"],
      ["A table with tabs, search, sort and a row drawer", "Ship a static table with dead filters"],
      ["Empty, loading and error states", "Leave a blank page when the data is empty"],
      ["A rules file (CLAUDE.md) that names all of the above", "Forget the rules in the next session"],
    ] },

    { t: "h2", x: "A tested run: one prompt, one working admin" },
    { t: "p", x: "We ran this on December 9, 2026 with Claude Code connected to the Ingot UI MCP server, on the free Loopo system. The brief was deliberately short." },
    { t: "code", label: "1. Connect the MCP server (once)", x: "claude mcp add --transport http ingot-ui https://mcp.ingotui.com/mcp --header \"Authorization: Bearer YOUR_API_KEY\"" },
    { t: "code", label: "2. The brief Claude passed to the tool", x: "scaffold_screen({ description: \"admin dashboard for a SaaS product: users, subscriptions, revenue, settings\", name: \"Acme Admin\", system: \"loopo\" })" },
    { t: "p", x: "We asked for an admin dashboard for a SaaS product called Acme Admin, on Loopo. Claude called `scaffold_screen` with that brief, and the tool returned five files, about 1,240 lines in all:" },
    { t: "table", head: ["File", "Lines", "What it is"], rows: [
      ["`app/acme-admin/page.tsx`", "536", "The app: overview, one page per sidebar item, create modal, details drawer, settings, demo data"],
      ["`components/ingot/shell/kit.tsx`", "426", "Shell and parts: AppShell, PageHeader, Card, KpiCard, DataTable, Modal, Drawer, toasts"],
      ["`components/ingot/shell/shell.css`", "168", "Layout and component styles"],
      ["`components/ingot/shell/theme.css`", "50", "Loopo tokens: colour, radius, type"],
      ["`components/ingot/shell/icons.tsx`", "62", "The icons the shell uses"],
    ] },
    { t: "img", src: "/blog/shots/claude-admin-overview.webp", alt: "Acme Admin overview generated by Claude Code with the Ingot UI MCP: sidebar with Overview, Orders, Customers, Reports and Invoices, four KPI cards with breakdowns, a top orders list and a customers list", caption: "The overview, exactly as generated, before any edits. Every sidebar item opens a page." },
    { t: "img", src: "/blog/shots/claude-admin-orders.webp", alt: "Orders page of the generated admin: status tabs with counts, a sortable table with order, customer, total, owner and updated columns", caption: "The Orders page: status tabs filter the table, columns sort, and search works." },
    { t: "img", src: "/blog/shots/claude-admin-drawer.webp", alt: "Order details drawer opened from a table row, with status, customer, total, owner and actions to delete or change status", caption: "Clicking a row opens a drawer with real actions." },

    { t: "h3", x: "What it got right, and what we still had to change" },
    { t: "table", head: ["Right first time", "Needed a follow-up prompt"], rows: [
      ["The full Loopo shell with breadcrumb, ⌘K search, notifications and account menu", "Section names: the brief said users and subscriptions, the scaffold used Orders, Customers, Reports and Invoices"],
      ["KPI cards on the system's card surface, with comparisons", "KPI names and demo rows, which are generic until you rename them"],
      ["Working tabs, search, sort, row drawer and create modal", "Charts: the overview has lists, not charts, until you ask for them (`get_chart`)"],
      ["No hard-coded colours outside the theme file", "Your real API in place of the demo data"],
    ], caption: "Our own test, our own product. The left column is why we built it; the right column is the honest gap." },
    { t: "code", label: "3. The follow-up prompt to send next", x: "Rename the sections to Users, Subscriptions, Revenue and Invoices. Make the KPIs MRR, active subscriptions, churn and failed payments. Add an MRR trend chart to the overview with get_chart. Keep the shell and every control working, then run audit_ui." },
    { t: "takeaway", x: "Name your sections in the first prompt. The scaffold fills in a sensible default when the brief is vague, and renaming later costs one more prompt." },

    { t: "h2", x: "Keep Claude on the template in later sessions" },
    { t: "p", x: "The template only helps if the next session uses it too. Put the rules in the repo, not in your head." },
    { t: "code", label: "CLAUDE.md (excerpt)", x: "# UI rules\n- Every screen uses AppShell from components/ingot/shell/kit.tsx. Never build a new layout.\n- Colours, radius and type come from theme.css. No hex values in components.\n- Tables use DataTable with tabs, search, sort, pagination and a row drawer.\n- Every list has empty, loading and error states.\n- Before finishing UI work, run audit_ui." },
    { t: "p", x: "With the Ingot UI MCP server, `init_project` writes this file (plus AGENTS.md and a Cursor rules file) for you. The longer version of this workflow is in [Claude Code for frontend UI](/blog/claude-code-frontend-ui)." },
    { t: "cta", h: "Try the same run", x: "Free account, the Loopo system and 50 MCP calls a day. No card.", href: "/mcp", label: "Set up the MCP server" },

    { t: "h2", x: "Which one should you pick?" },
    { t: "ul", items: [
      "**You already use shadcn and like assembling pages:** start from [shadcn blocks](https://ui.shadcn.com/blocks) and write a CLAUDE.md that names them.",
      "**You need auth and deployment more than design:** clone a Next.js starter, then add a component system on top. Our [Next.js admin template comparison](/blog/admin-dashboard-templates-nextjs) lists eight.",
      "**You want many finished page types today:** a paid admin kit, with a rules file so Claude reuses its components.",
      "**You want a finished, consistent admin that Claude keeps extending:** a design-system MCP server. Compare the options in [MCP servers for UI design](/blog/mcp-servers-for-ui-design).",
    ] },
  ],
  faq: [
    { q: "Is there an admin dashboard template made for Claude Code?", a: "Any template works if Claude can read it, but the ones that work best give it one shell, tokens, working tables and a CLAUDE.md rules file. A design-system MCP server goes further and lets Claude fetch the template and more components on demand." },
    { q: "Can Claude Code build an admin dashboard from scratch?", a: "Yes, but without a template it invents the layout and style on every page, and many controls end up static. Starting from a template gives a consistent look and working controls." },
    { q: "Is the Ingot UI admin template free?", a: "The Loopo system and 50 MCP calls a day are free with an account. Pro or Lifetime removes the limit and unlocks the other systems." },
    { q: "Does this work with Cursor or Codex too?", a: "Yes. The MCP server works with any MCP client, and init_project writes AGENTS.md and a Cursor rules file alongside CLAUDE.md." },
  ],
  related: ["kpi-card", "data-table"],
  systems: ["loopo"],
};
