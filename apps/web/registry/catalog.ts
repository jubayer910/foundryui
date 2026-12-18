/**
 * Ingot UI catalogue — the single source of truth for every published item.
 * Pure data (no JSX) so build scripts, the website, the CLI and the MCP server can all read it.
 */
export type Category = "foundations" | "primitives" | "overlays" | "charts" | "dashboard-blocks" | "navigation";
export type Tier = "free" | "pro";

export interface CatalogItem {
  slug: string;
  name: string;
  category: Category;
  tier: Tier;
  description: string;
  /** files under registry/components (or registry/tokens for css) */
  files: string[];
  /** npm dependencies */
  dependencies?: string[];
  /** other catalogue slugs this item needs */
  registryDependencies?: string[];
  tags: string[];
}

export interface DesignSystem {
  slug: string;
  name: string;
  status: "live" | "in-progress";
  tier: Tier;
  tagline: string;
  description: string;
  accent: string;
  font: string;
  figmaKey: string;
}

export const SYSTEMS: DesignSystem[] = [
  { slug: "loopo", name: "Loopo", status: "live", tier: "free", tagline: "Warm analytics, soft surfaces", description: "A light analytics system with warm orange data, pill buttons, soft hairline cards and Geist type. Extracted from the Loopo finance dashboard.", accent: "#fd4b23", font: "Geist", figmaKey: "lBBGdEStjKRYnwrTdJs1T3" },
  { slug: "mailpulse", name: "MailPulse", status: "in-progress", tier: "pro", tagline: "Violet newsletter growth", description: "A newsletter and audience-growth system with violet accents, square heat cells and dual-tone icons.", accent: "#7c53f9", font: "Geist", figmaKey: "HO8FIKAQjZlHdfM65hYYis" },
  { slug: "auton", name: "Auton", status: "in-progress", tier: "pro", tagline: "Automation control room", description: "An operations and automation dashboard system.", accent: "#2563eb", font: "Geist", figmaKey: "Q7K7Ix4KwJryX5XvLhaCZg" },
  { slug: "axon", name: "Axon", status: "in-progress", tier: "pro", tagline: "Dense data, calm chrome", description: "A data-dense product system with a full brand book already in Figma.", accent: "#0f766e", font: "Geist", figmaKey: "s8dzTyDpYzwDoDkqPekxXk" },
  { slug: "veriq", name: "Veriq", status: "in-progress", tier: "pro", tagline: "Trust and verification", description: "A verification and compliance dashboard system.", accent: "#4f46e5", font: "Geist + Inter", figmaKey: "PB3XpCt9pnD9EiJfqXAiN3" },
  { slug: "vantage", name: "Vantage", status: "in-progress", tier: "pro", tagline: "Admin at a glance", description: "An admin dashboard system built from the Vantage Admin screens.", accent: "#e11d48", font: "Geist", figmaKey: "nG9LOj0Kw0l4iD7sSXFmc9" },
  { slug: "montra", name: "Montra", status: "in-progress", tier: "pro", tagline: "Finance, calm and exact", description: "A business finance system: cash position, transactions, budgets, invoices, forecasts and cash flow, in neutral greys with a blue series palette.", accent: "#4996fe", font: "Geist", figmaKey: "toYI6MQsdYYU5sQvHPWTdY" },
  { slug: "spendix", name: "Spendix", status: "in-progress", tier: "pro", tagline: "Spend control for teams", description: "A company spend system: cards, requests, approvals, subscriptions and team spending, with slate type and a blue accent.", accent: "#2563eb", font: "Geist + Manrope", figmaKey: "LIk6T8Wj1vA1m7P3xSNCl5" },
  { slug: "abotix", name: "Abotix", status: "in-progress", tier: "pro", tagline: "AI security operations", description: "An AI security system: threat monitoring, vulnerabilities, attack paths, AI pentests, agents, policies and compliance.", accent: "#1666f4", font: "Geist + Inter", figmaKey: "Wbmq8H1cYhZN0uX1YdppR2" },
  { slug: "vigil", name: "Vigil", status: "in-progress", tier: "pro", tagline: "Video security operations", description: "A video security and access system: live camera walls with AI detections, an alert queue with response playbooks, sites, door access, event history, incident reports and analytics, in Geist with a violet accent.", accent: "#6742d5", font: "Geist + Geist Mono", figmaKey: "jm56fPJk9DNaHNAmnH2cYK" },
  { slug: "hue", name: "Hue", status: "in-progress", tier: "pro", tagline: "AI agent evaluation", description: "An AI agent evaluation system: eval runs and pass rates, simulated worlds, scorecards with judge scores, regressions, model comparison, datasets, traces and an agent fleet, in Inter with a green accent.", accent: "#20b65a", font: "Inter + JetBrains Mono", figmaKey: "x60Vg4DNtR0hdmA1tqEFrH" },
  { slug: "nuvio", name: "Nuvio", status: "in-progress", tier: "pro", tagline: "AI marketing workspace", description: "An AI marketing workspace: an ask-anything home with templates, activity, campaigns, AI creatives, briefs, workflow automation, project boards, integrations and credits, in Geist with a near-black ink and soft status tints.", accent: "#171717", font: "Geist + Geist Mono", figmaKey: "0XIYclB8nmdj8T4KQ1wBsi" },
];

export const CATEGORIES: { slug: Category; name: string; blurb: string }[] = [
  { slug: "foundations", name: "Foundations", blurb: "Tokens, icons and the utilities everything else builds on." },
  { slug: "primitives", name: "Primitives", blurb: "Buttons, inputs, selects, toggles and the small parts of every screen." },
  { slug: "overlays", name: "Overlays", blurb: "Menus, dialogs and tooltips with real motion and keyboard support." },
  { slug: "charts", name: "Charts", blurb: "Kargul-grade data visuals: finished bars, dense lines, real-looking data." },
  { slug: "dashboard-blocks", name: "Dashboard blocks", blurb: "KPI cards, tables, ranked lists and empty states ready to drop in." },
  { slug: "navigation", name: "Navigation", blurb: "Sidebars and shells that hold a product together." },
];

export const CATALOG: CatalogItem[] = [
  { slug: "tokens", name: "Design tokens", category: "foundations", tier: "free", description: "Loopo token CSS (--fu-*) plus the Tailwind v4 theme bridge that turns them into utilities.", files: ["tokens/theme.css", "tokens/loopo.css", "tokens/shadcn.css"], tags: ["tokens", "theme", "tailwind", "css variables"] },
  { slug: "utils", name: "cn utility", category: "foundations", tier: "free", description: "shadcn/ui's cn(): clsx + tailwind-merge, so a className you pass wins over the default.", files: ["lib/utils.ts"], dependencies: ["clsx", "tailwind-merge"], tags: ["utility", "classnames", "cn", "shadcn"] },
  { slug: "cx", name: "cx utility", category: "foundations", tier: "free", description: "Tiny className joiner used by every component.", files: ["components/cx.ts"], tags: ["utility", "classnames"] },
  { slug: "icons", name: "Ingot Icons", category: "foundations", tier: "free", description: "Original 24px line icons on a keyline grid: 1.5px stroke, round caps, badge zone with a 1.5px gap.", files: ["ui/icons.tsx"], registryDependencies: ["utils", "tokens"], tags: ["icons", "svg", "line icons"] },
  { slug: "chart-kit", name: "Chart kit", category: "foundations", tier: "free", description: "Shared bar finish (gradient, inside stroke, highlight, hatch), grid lines, tooltip card and seeded data.", files: ["ui/chart-kit.tsx"], registryDependencies: ["utils", "tokens"], tags: ["charts", "svg", "utility"] },
  { slug: "button", name: "Button", category: "primitives", tier: "free", description: "shadcn-style pill button (cva + asChild): default (graphite gradient), brand, destructive, outline, secondary, ghost and link variants; sm, default, lg and icon sizes.", files: ["ui/button.tsx"], dependencies: ["@radix-ui/react-slot", "class-variance-authority"], registryDependencies: ["utils", "tokens"], tags: ["button", "cta", "action"] },
  { slug: "icon-button", name: "Icon button", category: "primitives", tier: "free", description: "Square icon button with an optional notification indicator.", files: ["ui/icon-button.tsx"], dependencies: ["class-variance-authority"], registryDependencies: ["utils", "tokens", "icons"], tags: ["button", "icon", "toolbar"] },
  { slug: "badge", name: "Badge", category: "primitives", tier: "free", description: "shadcn-style status pill (cva + asChild): default, brand, success, destructive, warning and outline. No decorative dots.", files: ["ui/badge.tsx"], dependencies: ["@radix-ui/react-slot", "class-variance-authority"], registryDependencies: ["utils", "tokens"], tags: ["badge", "status", "pill", "tag"] },
  { slug: "delta-chip", name: "Delta chip", category: "primitives", tier: "free", description: "Soft trend pill with a filled triangle for KPI changes.", files: ["ui/delta-chip.tsx"], registryDependencies: ["utils", "tokens"], tags: ["delta", "trend", "kpi", "percentage"] },
  { slug: "input", name: "Input", category: "primitives", tier: "free", description: "shadcn-style bare text input with the accent focus ring and an aria-invalid error state; compose label, hint and icons around it.", files: ["ui/input.tsx"], registryDependencies: ["utils", "tokens"], tags: ["input", "form", "text field"] },
  { slug: "search-field", name: "Search field", category: "primitives", tier: "free", description: "Top-bar search with icon and keyboard shortcut hint.", files: ["ui/search-field.tsx"], registryDependencies: ["utils", "tokens", "icons"], tags: ["search", "input", "command"] },
  { slug: "select", name: "Select", category: "primitives", tier: "free", description: "shadcn-style select on Radix (Select, SelectTrigger, SelectValue, SelectContent, SelectItem…) with animated popup and check indicator.", files: ["ui/select.tsx"], dependencies: ["@radix-ui/react-select"], registryDependencies: ["utils", "tokens", "icons"], tags: ["select", "dropdown", "form"] },
  { slug: "segmented-control", name: "Segmented control", category: "primitives", tier: "free", description: "Sliding segmented control for period switches (Daily / Weekly / Monthly).", files: ["ui/segmented-control.tsx"], dependencies: ["@radix-ui/react-toggle-group"], registryDependencies: ["utils", "tokens"], tags: ["segmented", "toggle", "tabs", "period"] },
  { slug: "tabs", name: "Tabs", category: "primitives", tier: "free", description: "shadcn-style underline tabs on Radix: Tabs, TabsList, TabsTrigger, TabsContent.", files: ["ui/tabs.tsx"], dependencies: ["@radix-ui/react-tabs"], registryDependencies: ["utils", "tokens"], tags: ["tabs", "navigation"] },
  { slug: "switch", name: "Switch", category: "primitives", tier: "free", description: "shadcn-style switch on Radix with spring-like thumb travel; wrap it in your own label.", files: ["ui/switch.tsx"], dependencies: ["@radix-ui/react-switch"], registryDependencies: ["utils", "tokens"], tags: ["switch", "toggle", "settings"] },
  { slug: "checkbox", name: "Checkbox", category: "primitives", tier: "free", description: "shadcn-style checkbox on Radix (checked, onCheckedChange) with an ink fill and crisp check glyph.", files: ["ui/checkbox.tsx"], dependencies: ["@radix-ui/react-checkbox"], registryDependencies: ["utils", "tokens", "icons"], tags: ["checkbox", "form", "selection"] },
  { slug: "avatar-group", name: "Avatar group", category: "primitives", tier: "free", description: "Overlapping initials avatars with soft tints and an overflow count.", files: ["ui/avatar-group.tsx"], registryDependencies: ["utils", "tokens"], tags: ["avatar", "team", "users"] },
  { slug: "tooltip", name: "Tooltip", category: "overlays", tier: "free", description: "shadcn-style tooltip on Radix (Tooltip, TooltipTrigger, TooltipContent) with delay, scale-in motion and the system overlay shadow.", files: ["ui/tooltip.tsx"], dependencies: ["@radix-ui/react-tooltip"], registryDependencies: ["utils", "tokens"], tags: ["tooltip", "hint", "overlay"] },
  { slug: "dropdown-menu", name: "Dropdown menu", category: "overlays", tier: "free", description: "shadcn-style dropdown menu on Radix (DropdownMenu, …Trigger, …Content, …Item variant=\"destructive\", …Shortcut, …Separator).", files: ["ui/dropdown-menu.tsx"], dependencies: ["@radix-ui/react-dropdown-menu", "class-variance-authority"], registryDependencies: ["utils", "tokens"], tags: ["menu", "dropdown", "actions", "overlay"] },
  { slug: "dialog", name: "Dialog", category: "overlays", tier: "free", description: "shadcn-style modal on Radix: Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose.", files: ["ui/dialog.tsx"], dependencies: ["@radix-ui/react-dialog"], registryDependencies: ["utils", "tokens"], tags: ["dialog", "modal", "overlay", "confirm"] },
  { slug: "capsule-bars", name: "Capsule bars", category: "charts", tier: "free", description: "Values as capsules in full-height pale tracks; the focused period is saturated, the rest tint with hatch.", files: ["ui/capsule-bars.tsx"], registryDependencies: ["utils", "tokens", "chart-kit"], tags: ["chart", "bar chart", "capsule", "monthly", "revenue"] },
  { slug: "stacked-blocks", name: "Stacked blocks", category: "charts", tier: "free", description: "Parts of a total over time as separate rounded blocks with a selected-slot band and tooltip.", files: ["ui/stacked-blocks.tsx"], registryDependencies: ["utils", "tokens", "chart-kit"], tags: ["chart", "stacked bar", "weekly", "composition"] },
  { slug: "line-highlight", name: "Line with highlight band", category: "charts", tier: "free", description: "Dense 52-week trend, soft area, dashed last-year comparison, dotted highlight band, annotation and hover tooltip.", files: ["ui/line-highlight.tsx"], registryDependencies: ["utils", "tokens", "chart-kit"], tags: ["chart", "line chart", "trend", "area", "comparison"] },
  { slug: "donut", name: "Donut", category: "charts", tier: "free", description: "Thick ring with rounded ends and gaps, centre value, interactive legend with shares.", files: ["ui/donut.tsx"], registryDependencies: ["utils", "tokens", "chart-kit"], tags: ["chart", "donut", "pie", "share", "traffic sources"] },
  { slug: "pill-meter", name: "Pill meter", category: "charts", tier: "free", description: "Capacity or quota as tall gradient pills with a tint remainder.", files: ["ui/pill-meter.tsx"], registryDependencies: ["utils", "tokens", "chart-kit"], tags: ["meter", "progress", "capacity", "quota"] },
  { slug: "hatch-track-list", name: "Hatch track list", category: "charts", tier: "free", description: "Share-of-total rows: gradient fill over a hatched pale track.", files: ["ui/hatch-track-list.tsx"], registryDependencies: ["utils", "tokens", "chart-kit"], tags: ["progress", "share", "list", "payment methods"] },
  { slug: "kpi-card", name: "KPI card", category: "dashboard-blocks", tier: "free", description: "Metric card with icon, value, delta pill and an area sparkline in an inner well.", files: ["ui/kpi-card.tsx"], registryDependencies: ["utils", "tokens", "chart-kit", "delta-chip", "icons"], tags: ["kpi", "stat", "metric", "card", "sparkline", "mrr"] },
  { slug: "ranked-list", name: "Ranked list", category: "dashboard-blocks", tier: "free", description: "Row-background bars: each row is its own bar, for top countries, pages or products.", files: ["ui/ranked-list.tsx"], registryDependencies: ["utils", "tokens", "chart-kit"], tags: ["list", "ranking", "countries", "top pages"] },
  { slug: "data-table", name: "Data table", category: "dashboard-blocks", tier: "free", description: "Transactions table with sortable amount, row selection, bulk bar and status pills.", files: ["ui/data-table.tsx"], registryDependencies: ["utils", "tokens", "badge", "checkbox", "icons"], tags: ["table", "transactions", "invoices", "data grid"] },
  { slug: "empty-state", name: "Empty state", category: "dashboard-blocks", tier: "free", description: "Empty state with icon tile, title, description and one primary action.", files: ["ui/empty-state.tsx"], registryDependencies: ["utils", "tokens", "icons"], tags: ["empty", "zero state", "onboarding"] },
  { slug: "sidebar-nav", name: "Sidebar navigation", category: "navigation", tier: "free", description: "Grouped sidebar with brand, active surface, count badges and the system icon set.", files: ["ui/sidebar-nav.tsx"], registryDependencies: ["utils", "tokens", "icons"], tags: ["sidebar", "navigation", "menu", "shell"] },
];
