import type { Metadata } from "next";
import { HomePageV4 } from "@/components/site/home-v4/home-page";
import { pageMeta, fmt, STATS } from "@/lib/seo";

// Static: prerendered once and served from the cache. Filtered views (?q= ?c= ?s=) are applied in the browser
// and canonicalise to "/".
export const metadata: Metadata = pageMeta({
  title: "Dashboard UI components for React, Figma and AI agents | Ingot UI",
  absoluteTitle: true,
  description: `${fmt(STATS.components)} dashboard components in ${STATS.systems} design systems: charts, KPI cards, tables, modals and full pages. React + Tailwind code checked against Figma, plus an MCP server for AI agents.`,
  path: "/",
});

// Home v4 (owner's Figma redesign, approved 2026-12-08) for signed-out visitors. Signed-in visitors are rewritten
// by proxy.ts to /home-signed-in, the library home they had before.
export default function Home() {
  return <HomePageV4 />;
}
