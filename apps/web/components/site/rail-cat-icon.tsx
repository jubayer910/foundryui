/**
 * Sidebar category icons (owner brief, 2026-12-05): each icon is drawn from separate parts, and on hover the
 * parts act out what the category is, not a generic wiggle or fade. Tables re-sort their rows, the drawer
 * slides in over the page, the menu drops open and its highlight moves down, the modal opens over a dimmed
 * page, and so on. Motion lives in globals.css under "Sidebar category icons" (.rc-*), triggered by the row's
 * hover, and is off for reduced motion. 24 grid, 1.5 stroke, round caps, like the rest of the chrome icons.
 */

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const SOFT = { fill: "currentColor", fillOpacity: 0.14, stroke: "none" };

import { useId } from "react";

// the drawer clips its sliding panel to the page; the id comes from useId because the rail renders twice (desktop + mobile)
const ICONS: Record<string, React.ReactNode | ((id: string) => React.ReactNode)> = {
  // All components: four building blocks that snap together
  all: (
    <g {...S}>
      <rect className="rc-b1" x="3.5" y="3.5" width="7" height="7" rx="2" />
      <rect className="rc-b2" x="13.5" y="3.5" width="7" height="7" rx="2" />
      <rect className="rc-b3" x="3.5" y="13.5" width="7" height="7" rx="2" />
      <rect className="rc-b4" x="13.5" y="13.5" width="7" height="7" rx="2" />
    </g>
  ),
  // Auth and payments: the card swipes through, and the padlock's shackle springs open (access granted)
  "auth-and-payments": (
    <g {...S}>
      <g className="rc-card">
        <rect x="2" y="5" width="16" height="11" rx="2.5" />
        <path d="M2 9h16M5 12.5h3" />
      </g>
      <rect x="14" y="15" width="8" height="6" rx="1.6" />
      <path className="rc-shackle" d="M15.8 15v-1.6a2.2 2.2 0 0 1 4.4 0V15" />
    </g>
  ),
  // KPI cards: the bars climb one after another and the trend arrow shoots up
  "kpi-cards": (
    <g {...S}>
      <path d="M3 20.5h18" />
      <path className="rc-bar1" d="M6 20.5v-4" strokeWidth="2.6" />
      <path className="rc-bar2" d="M11 20.5v-7" strokeWidth="2.6" />
      <path className="rc-bar3" d="M16 20.5v-10" strokeWidth="2.6" />
      <g className="rc-arrow">
        <path d="M5 10l5-4.5 3 2.5 6-5" />
        <path d="M15.5 3H19v3.5" />
      </g>
    </g>
  ),
  // Tables: the header stays put while the rows sort themselves
  tables: (
    <g {...S}>
      <rect x="3" y="3.5" width="18" height="17" rx="2.5" />
      <path d="M3 8.5h18" />
      <path className="rc-r1" d="M6.5 12h11" />
      <path className="rc-r2" d="M6.5 15h5" />
      <path className="rc-r3" d="M6.5 18h8" />
    </g>
  ),
  // Cards and panels: flick the front card away and the next one comes forward
  cards: (
    <g {...S}>
      <rect className="rc-back" x="8" y="3" width="12" height="14" rx="2.5" opacity=".55" />
      <g className="rc-front">
        <rect x="4" y="7" width="12" height="14" rx="2.5" />
        <path d="M7 11.5h6M7 14.5h3.5" />
      </g>
    </g>
  ),
  // Modals and dialogs: the page dims behind and the dialog opens in the middle
  modals: (
    <g {...S}>
      <g className="rc-page">
        <rect x="2" y="3.5" width="20" height="17" rx="2.5" />
        <path d="M5 6.5h4" />
      </g>
      <g className="rc-dialog">
        <rect x="6.5" y="8.5" width="11" height="8.5" rx="1.8" />
        <path d="M9 11.5h4" />
        <path className="rc-dialog-btn" d="M12.5 14.2h2.5" />
      </g>
    </g>
  ),
  // Drawers and side panels: the panel slides in from the right edge of the page
  drawers: (id) => (
    <g {...S}>
      <rect x="2" y="3.5" width="20" height="17" rx="2.5" />
      <path d="M5 7.5h5M5 10.5h3" opacity=".6" />
      <clipPath id={id}>
        <rect x="2" y="3.5" width="20" height="17" rx="2.5" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <g className="rc-panel">
          <rect x="13" y="3.5" width="9" height="17" {...SOFT} />
          <path d="M13 3.5v17" />
          <path d="M15.5 8h4M15.5 11h2.5" />
        </g>
      </g>
    </g>
  ),
  // Forms and inputs: characters get typed into the field, the caret follows, then the field checks out
  forms: (
    <g {...S}>
      <rect x="2.5" y="7" width="19" height="10" rx="2.5" />
      <path className="rc-c1" d="M6 12h1" strokeWidth="2.2" />
      <path className="rc-c2" d="M8.8 12h1" strokeWidth="2.2" />
      <path className="rc-c3" d="M11.6 12h1" strokeWidth="2.2" />
      <path className="rc-caret" d="M13.8 9.8v4.4" />
      <path className="rc-ok" pathLength={1} d="M15.8 12.2l1.4 1.4 2.6-2.8" />
    </g>
  ),
  // Navigation: the active highlight moves from one item to the next
  navigation: (
    <g {...S}>
      <rect className="rc-pill" x="3" y="4" width="18" height="5" rx="2.5" {...SOFT} />
      <path d="M6 6.5h2M10 6.5h7" />
      <path d="M6 12h2M10 12h5" />
      <path d="M6 17.5h2M10 17.5h6" />
    </g>
  ),
  // Page headers: the title writes itself, the action button pops in, the divider rules under them
  "page-headers": (
    <g {...S}>
      <rect x="2.5" y="3" width="19" height="18" rx="2.5" />
      <path className="rc-title" d="M5.5 6.8h7" />
      <rect className="rc-action" x="15" y="5.3" width="3.8" height="3" rx="1.5" {...SOFT} stroke="currentColor" strokeWidth="1.2" />
      <path className="rc-rule" pathLength={1} d="M2.5 10.5h19" />
      <path d="M5.5 14h9M5.5 17h6" opacity=".45" />
    </g>
  ),
  // Page templates: the layout assembles itself: sidebar, then header, then the content blocks
  "page-templates": (
    <g {...S}>
      <rect x="2" y="3" width="20" height="18" rx="2.5" />
      <path className="rc-side" d="M8 3v18" />
      <path className="rc-head" d="M8 8h14" />
      <rect className="rc-k1" x="10.5" y="10.5" width="4.5" height="3.5" rx="1" {...SOFT} />
      <rect className="rc-k2" x="16.5" y="10.5" width="3.5" height="3.5" rx="1" {...SOFT} />
      <rect className="rc-k3" x="10.5" y="15.5" width="9.5" height="3" rx="1" {...SOFT} />
    </g>
  ),
  // Menus: the dropdown unfolds under its trigger and the hover highlight runs down the items
  menus: (
    <g {...S}>
      <rect x="3" y="2.5" width="12" height="4.5" rx="1.6" />
      <path d="M11 4.2l1 1 1-1" />
      <g className="rc-drop">
        <rect x="3" y="9" width="17" height="12.5" rx="2.2" />
        <rect className="rc-hl" x="4.5" y="10.5" width="14" height="3" rx="1.2" {...SOFT} />
        <path d="M6.5 12h7M6.5 15.2h9M6.5 18.4h6" />
      </g>
    </g>
  ),
  // Popovers: tap the trigger and the bubble grows out of it, pointing back at what opened it
  popovers: (
    <g {...S}>
      <rect className="rc-trigger" x="2.5" y="16" width="8" height="5" rx="2.5" />
      <g className="rc-bubble">
        <path d="M9.5 3h9a2.5 2.5 0 0 1 2.5 2.5v4a2.5 2.5 0 0 1-2.5 2.5h-5.5l-3.5 3v-3a2.5 2.5 0 0 1-2.5-2.5v-4A2.5 2.5 0 0 1 9.5 3z" />
        <path d="M10 6.8h7M10 9h4" />
      </g>
    </g>
  ),
  // Editors and canvases: a vector curve is drawn between its anchors and its handle swings into place
  editors: (
    <g {...S}>
      <path className="rc-curve" pathLength={1} d="M4.5 18.5C7 9 13 21 19.5 5.5" />
      <rect className="rc-a1" x="3" y="17" width="3" height="3" rx=".6" {...SOFT} stroke="currentColor" strokeWidth="1.2" />
      <rect className="rc-a2" x="18" y="4" width="3" height="3" rx=".6" {...SOFT} stroke="currentColor" strokeWidth="1.2" />
      <g className="rc-handle">
        <path d="M19.5 5.5L13 4" strokeWidth="1.1" />
        <circle cx="12.6" cy="3.9" r="1.3" {...SOFT} stroke="currentColor" strokeWidth="1.1" />
      </g>
    </g>
  ),
  // Empty states and feedback: the bell rings (body one way, clapper the other) and sends out sound
  feedback: (
    <g {...S}>
      <g className="rc-bell">
        <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z" />
        <path d="M12 3.5V5" />
      </g>
      <path className="rc-clapper" d="M10.2 20.5a2 2 0 0 0 3.6 0" />
      <path className="rc-waves" d="M2.5 8.5a9 9 0 0 1 2-3.5M21.5 8.5a9 9 0 0 0-2-3.5" />
    </g>
  ),
  // Buttons and badges: the pointer comes in and clicks; the button presses down and a ripple spreads
  "buttons-badges": (
    <g {...S}>
      <g className="rc-btn">
        <rect x="2.5" y="5" width="16" height="7.5" rx="3.75" />
        <path d="M7 8.75h7" />
      </g>
      <circle className="rc-ripple" cx="13" cy="9.5" r="4" fill="currentColor" fillOpacity=".28" stroke="none" />
      <path className="rc-pointer" d="M13 10l7.5 3-3.2 1.2-1.3 3.3z" fill="currentColor" fillOpacity=".12" />
    </g>
  ),
};

export function RailCatIcon({ k, size = 15 }: { k: string; size?: number }) {
  const id = "rc" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const raw = ICONS[k];
  if (!raw) return null;
  const icon = typeof raw === "function" ? raw(id) : raw;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className="rc shrink-0 overflow-visible" aria-hidden="true">
      {icon}
    </svg>
  );
}
