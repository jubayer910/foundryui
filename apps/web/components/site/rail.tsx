import { HoverLink as Link } from "./hover-link";
import { systems } from "@/lib/catalog";
import { codeCount, entries } from "@/lib/library";
import { HUBS } from "@/lib/hubs";
import { isPart } from "@/lib/seo";
import { TEMPLATES } from "./templates/data";
import iconStats from "@/lib/icon-stats.json";
import { AccountLink } from "./account-link";
import { SignupCard } from "./signup-card";
import { RailNav, type RailCounts, type RailHub } from "./rail-nav";
import { Logo } from "./logo";
import { XFooterLink } from "./follow-x";
import { DiscordFooterLink } from "./join-discord";
import { ThemeToggle } from "./theme-toggle";
import { SoundToggle } from "./sound-toggle";

export const railSystems = systems.map((s) => ({ slug: s.slug, name: s.name, accent: s.accent, live: s.status === "live" || codeCount(s.slug) > 0 }));

/** Sidebar counts: same sources as the pages they link to (library, /templates, /categories rows, /charts, /icons). */
export const railCounts: RailCounts = {
  "/": entries.length,
  "/templates": TEMPLATES.length,
  "/categories": HUBS.length + 1,
  "/charts": entries.filter((e) => e.category === "Charts").length,
  "/icons": iconStats.line,
};

/** Sidebar category tree: every /categories hub with how many items it holds (same rule as the hub page). */
// short names so every row fits next to its icon; the category page keeps its full title
const SHORT: Record<string, string> = {
  "auth-and-payments": "Auth & payments",
  "kpi-cards": "KPI cards",
  tables: "Tables",
  cards: "Cards",
  modals: "Modals",
  drawers: "Drawers",
  forms: "Forms",
  navigation: "Navigation",
  "page-headers": "Page headers",
  "page-templates": "Page templates",
  menus: "Menus",
  popovers: "Popovers",
  editors: "Editors",
  feedback: "Feedback",
  "buttons-badges": "Buttons & badges",
};
export const railHubs: RailHub[] = HUBS.map((h) => ({
  slug: h.slug,
  name: SHORT[h.slug] ?? h.h1,
  count: (h.slugs ? entries.filter((e) => h.slugs!.includes(e.slug)) : entries.filter((e) => e.category === h.category && !isPart(e.name))).length,
}));

export function Rail() {
  return (
    <aside className="sticky top-[var(--bar-h,0px)] hidden h-[calc(100dvh-var(--bar-h,0px))] w-[232px] shrink-0 flex-col border-r border-hair px-3 py-4 lg:flex">
      <div className="mb-6 flex items-center justify-between px-2">
        <Link href="/" aria-label="Ingot UI home">
          <Logo animated />
        </Link>
        <AccountLink />
      </div>
      {/* full rail width (the aside pads 12px), so the search box focus ring is never clipped and the scrollbar sits on the rail edge */}
      <div className="-mx-3 min-h-0 flex-1 overflow-y-auto px-3 pt-0.5 [scrollbar-width:thin]">
        <RailNav systems={railSystems} counts={railCounts} hubs={railHubs} />
      </div>
      <div className="mt-4 flex flex-col gap-3">
        <SignupCard />
        <div className="flex items-center justify-between px-2">
          <span className="text-[12px] text-mute">Theme</span>
          <span className="flex items-center gap-1.5">
            <ThemeToggle />
            <SoundToggle />
          </span>
        </div>
        <p className="flex flex-wrap gap-x-3 border-t border-hair px-2 pt-3 text-[12px] text-mute">
          {/* owner, 2026-12-18: no About / Changelog / Support / Resources / Docs links in the rail; they stay in the home footer */}
          <XFooterLink />
          <DiscordFooterLink />
        </p>
      </div>
    </aside>
  );
}
