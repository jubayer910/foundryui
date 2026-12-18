/**
 * Sidebar category icons (owner, 2026-12-05): the same Hugeicons the rail always used (chrome-icons.json c-*),
 * with the exact same paths, only split into their parts so each part can move by the category's meaning on
 * hover. At rest every icon looks exactly like the library icon. Motion lives in globals.css under
 * "Sidebar category icons" (.rc-*), triggered by the row's hover, and is off for reduced motion.
 */

type Part = { c?: string; d: string; cap?: "round" | "square"; join?: "round"; fill?: boolean };

const R = "round" as const;

const ICONS: Record<string, Part[]> = {
  // c-grid-view: the four blocks pull apart and snap back together
  all: [
    { c: "rc-b1", join: R, d: "M3.889 9.663C4.393 10 5.096 10 6.5 10s2.107 0 2.611-.337a2 2 0 0 0 .552-.552C10 8.607 10 7.904 10 6.5s0-2.107-.337-2.611a2 2 0 0 0-.552-.552C8.607 3 7.904 3 6.5 3s-2.107 0-2.611.337a2 2 0 0 0-.552.552C3 4.393 3 5.096 3 6.5s0 2.107.337 2.611a2 2 0 0 0 .552.552Z" },
    { c: "rc-b2", join: R, d: "M14.889 9.663C15.393 10 16.096 10 17.5 10s2.107 0 2.611-.337a2 2 0 0 0 .552-.552C21 8.607 21 7.904 21 6.5s0-2.107-.337-2.611a2 2 0 0 0-.552-.552C19.607 3 18.904 3 17.5 3s-2.107 0-2.611.337a2 2 0 0 0-.552.552C14 4.393 14 5.096 14 6.5s0 2.107.337 2.611a2 2 0 0 0 .552.552Z" },
    { c: "rc-b3", join: R, d: "M3.889 20.663C4.393 21 5.096 21 6.5 21s2.107 0 2.611-.337a2 2 0 0 0 .552-.552C10 19.607 10 18.904 10 17.5s0-2.107-.337-2.611a2 2 0 0 0-.552-.552C8.607 14 7.904 14 6.5 14s-2.107 0-2.611.337a2 2 0 0 0-.552.552C3 15.393 3 16.096 3 17.5s0 2.107.337 2.611a2 2 0 0 0 .552.552Z" },
    { c: "rc-b4", join: R, d: "M14.889 20.663C15.393 21 16.096 21 17.5 21s2.107 0 2.611-.337c.218-.146.406-.334.552-.552C21 19.607 21 18.904 21 17.5s0-2.107-.337-2.611a2 2 0 0 0-.552-.552C19.607 14 18.904 14 17.5 14s-2.107 0-2.611.337a2 2 0 0 0-.552.552C14 15.393 14 16.096 14 17.5s0 2.107.337 2.611c.146.218.334.406.552.552Z" },
  ],
  // c-credit-card: the card swipes, its magnetic strip reads across, then the number line is written
  "auth-and-payments": [
    { c: "rc-card", cap: R, join: R, d: "M10 4h4c3.771 0 5.657 0 6.828 1.172S22 8.229 22 12s0 5.657-1.172 6.828S17.771 20 14 20h-4c-3.771 0-5.657 0-6.828-1.172S2 15.771 2 12s0-5.657 1.172-6.828S6.229 4 10 4" },
    { c: "rc-card rc-strip", cap: R, join: R, d: "M2.5 9h19" },
    { c: "rc-card rc-num", cap: R, join: R, d: "M14 15h4" },
  ],
  // c-chart-increase: the trend line climbs from the axis and the arrow head lands at its tip
  "kpi-cards": [
    { cap: R, d: "M21 21H10c-3.3 0-4.95 0-5.975-1.025S3 17.3 3 14V3" },
    { c: "rc-trend", cap: R, join: R, d: "M7.997 16.999c3.532 0 10.915-1.464 10.7-10.566" },
    { c: "rc-head", cap: R, join: R, d: "M16.489 8.043l1.883-1.897a.497.497 0 0 1 .703-.003l1.922 1.9" },
  ],
  // c-table-01: something is set down on the table (top dips, legs flex) and its drawer slides out
  tables: [
    { c: "rc-top", cap: R, join: R, d: "M20 10H4M20 10V4M4 10V4M22 4h-2M2 4h2M4 4h16" },
    { c: "rc-legr", cap: R, join: R, d: "M20 10s2.375 1.822 1.375 4.667s0 4.74.625 5.333" },
    { c: "rc-legl", cap: R, join: R, d: "M4 10s-2.375 1.822-1.375 4.667s0 4.74-.625 5.333" },
    { c: "rc-top rc-handle", cap: R, join: R, d: "M11 7h2" },
  ],
  // c-cards-02: the back card slides away, the front card lifts toward you and its heart beats
  cards: [
    { c: "rc-back", d: "M16.924 19c1.096-.613 1.469-1.96 2.214-4.653l1.054-3.81c.746-2.693 1.119-4.04.486-5.101s-2.024-1.422-4.806-2.144l-1.967-.51c-2.782-.722-4.173-1.083-5.269-.47c-.78.436-1.193 1.244-1.636 2.646" },
    { c: "rc-front", d: "M3 11c0-2.828 0-4.243.879-5.121C4.757 5 6.172 5 9 5h2c2.828 0 4.243 0 5.121.879C17 6.757 17 8.172 17 11v5c0 2.828 0 4.243-.879 5.121C15.243 22 13.828 22 11 22H9c-2.828 0-4.243 0-5.121-.879C3 20.243 3 18.828 3 16z" },
    { c: "rc-heart", cap: R, d: "M7.761 11.276c.805-.457 1.507-.273 1.929.02c.173.12.26.181.31.181s.137-.06.31-.18c.422-.294 1.124-.478 1.929-.02c1.056.599 1.294 2.577-1.14 4.246c-.465.318-.697.477-1.099.477s-.634-.159-1.098-.477c-2.435-1.669-2.197-3.647-1.14-4.247Z" },
  ],
  // c-browser: the window opens with an overshoot, then its title bar is drawn
  modals: [
    { c: "rc-win", cap: R, join: R, d: "M3 12c0-4.243 0-6.364 1.318-7.682S7.758 3 12 3s6.364 0 7.682 1.318S21 7.758 21 12s0 6.364-1.318 7.682S16.242 21 12 21s-6.364 0-7.682-1.318S3 16.242 3 12" },
    { c: "rc-bar", cap: R, join: R, d: "M3 9h18" },
  ],
  // c-sidebar-right: the side panel (its edge and its items) slides in from the right
  drawers: [
    { d: "M2 12c0-3.69 0-5.534.814-6.841a4.8 4.8 0 0 1 1.105-1.243C5.08 3 6.72 3 10 3h4c3.28 0 4.919 0 6.081.916c.43.338.804.759 1.105 1.243C22 6.466 22 8.31 22 12s0 5.534-.814 6.841a4.8 4.8 0 0 1-1.105 1.243C18.92 21 17.28 21 14 21h-4c-3.28 0-4.919 0-6.081-.916a4.8 4.8 0 0 1-1.105-1.243C2 17.534 2 15.69 2 12Z" },
    { c: "rc-edge", join: R, d: "M14.5 3v18" },
    { c: "rc-items", cap: R, join: R, d: "M18 7h1m-1 3h1" },
  ],
  // c-input-short-text: the letter is typed in, the caret jumps after it and blinks
  forms: [
    { c: "rc-caret", cap: R, join: R, d: "M15 5v14m0-14a2 2 0 0 1 2-2m-2 2a2 2 0 0 0-2-2m2 16a2 2 0 0 0 2 2m-2-2a2 2 0 0 1-2 2" },
    { c: "rc-letter", cap: R, join: R, d: "M5 15l1.497-5.614a.52.52 0 0 1 1.006 0L9 15M6 13h2" },
    { cap: R, join: R, d: "M12 6H8c-2.828 0-4.243 0-5.121.879C2 7.757 2 9.172 2 12s0 4.243.879 5.121C3.757 18 5.172 18 8 18h4m6-11.983c1.553.047 2.48.22 3.121.862C22 7.757 22 9.172 22 12s0 4.243-.879 5.121c-.641.642-1.568.815-3.121.862" },
  ],
  // c-compass: the needle spins to find its heading and settles
  navigation: [
    { cap: R, d: "M21 13a9 9 0 1 1-18 0a9 9 0 0 1 18 0" },
    { c: "rc-crown", cap: R, join: R, d: "M12 3.5V2m-2 0h4" },
    { c: "rc-needle", d: "M14.773 10.257c.733.727-.44 6.636-1.644 6.74c-1.01.088-1.325-1.904-1.538-2.536c-.21-.623-.443-.847-1.061-1.052c-1.57-.519-2.355-.779-2.51-1.19c-.412-1.089 5.816-2.89 6.753-1.962Z" },
  ],
  // c-heading-01: the H rises from the baseline, its crossbar is drawn, then the 1 drops in
  "page-headers": [
    { c: "rc-stem", cap: R, join: R, d: "M4 5v14M14 5v14" },
    { c: "rc-cross", cap: R, join: R, d: "M4 12h10" },
    { c: "rc-one", cap: R, join: R, d: "M17 19h1.5M20 19h-1.5M18.5 19v-8L17 12" },
  ],
  // c-layout-01: the layout assembles: the header row comes down, then the sidebar grows
  "page-templates": [
    { cap: R, join: R, d: "M3.891 20.109C2.5 18.717 2.5 16.479 2.5 12c0-4.478 0-6.718 1.391-8.109S7.521 2.5 12 2.5c4.478 0 6.718 0 8.109 1.391S21.5 7.521 21.5 12c0 4.478 0 6.718-1.391 8.109S16.479 21.5 12 21.5c-4.478 0-6.718 0-8.109-1.391" },
    { c: "rc-header", d: "M2.5 9h19" },
    { c: "rc-side", d: "M8 21.5V9" },
  ],
  // c-menu-01: the menu items drop in one after another
  menus: [
    { c: "rc-m1", cap: R, join: R, d: "M4 5h16" },
    { c: "rc-m2", cap: R, join: R, d: "M4 12h16" },
    { c: "rc-m3", cap: R, join: R, d: "M4 19h16" },
  ],
  // c-bubble-chat: the bubble pops out of its tail, then its typing dots bounce
  popovers: [
    { c: "rc-bubble", cap: "square", join: R, d: "M12 21.5A9.5 9.5 0 1 0 2.5 12c0 1.338.164 2.56.619 3.695c.699 1.742.563 3.23-.619 4.805c1.361.664 3.368.642 4.5-.427a9.44 9.44 0 0 0 5 1.427Z" },
    { c: "rc-d1", cap: R, join: R, d: "M7.7 12h-.2M7.9 12a.4.4 0 1 1-.8 0a.4.4 0 0 1 .8 0" },
    { c: "rc-d2", cap: R, join: R, d: "M12.2 12H12M12.4 12a.4.4 0 1 1-.8 0a.4.4 0 0 1 .8 0" },
    { c: "rc-d3", cap: R, join: R, d: "M16.7 12h-.2M16.9 12a.4.4 0 1 1-.8 0a.4.4 0 0 1 .8 0" },
  ],
  // c-pen-tool-03: the pen writes (rocks on its tip) while its cap clicks down
  editors: [
    { c: "rc-pen rc-nib", cap: R, join: R, d: "m9.5 14.5l-7 7m8-7a1 1 0 1 1-2 0a1 1 0 0 1 2 0" },
    { c: "rc-pen rc-body", cap: R, join: R, d: "m18.5 12l-1.762 4.028c-.85 1.944-1.276 2.915-2.076 3.538c-.8.624-1.846.798-3.938 1.147L3 22a1 1 0 0 1-1-1l1.287-7.724c.349-2.092.523-3.138 1.147-3.938c.623-.8 1.594-1.225 3.538-2.076L12 5.5" },
    { c: "rc-pen rc-cap", cap: R, join: R, d: "M18.379 11.879L12.12 5.62a2.121 2.121 0 0 1 3-3l6.26 6.26a2.121 2.121 0 0 1-3 3" },
  ],
  // c-notification-03: the bell swings from its top, the rim follows, the clapper swings the other way
  feedback: [
    { c: "rc-bell", cap: R, join: R, d: "M20 18.501L18.349 7.934a6.426 6.426 0 0 0-12.698 0L4 18.501" },
    { c: "rc-rim", cap: R, join: R, d: "M20 18.5c0-1.657-3.582-3-8-3s-8 1.343-8 3s3.582 3 8 3s8-1.343 8-3" },
    { c: "rc-clapper", cap: R, join: R, d: "M13 18.5h-2" },
  ],
  // c-cursor-pointer-02: the pointer presses in, then the inner and outer click rings ripple out
  "buttons-badges": [
    { c: "rc-pointer", join: R, d: "m14.535 11.087l4.023 1.574c2.32.907 3.48 1.361 3.441 2.081c-.038.72-1.249 1.05-3.67 1.71c-.721.197-1.082.296-1.331.546c-.25.25-.349.61-.545 1.33c-.66 2.422-.99 3.633-1.71 3.671c-.72.039-1.175-1.121-2.082-3.441l-1.575-4.023c-.95-2.429-1.425-3.643-.81-4.259c.616-.615 1.83-.14 4.26.81Z" },
    { c: "rc-ring1", fill: true, d: "M10.858 7.083a.75.75 0 0 0 1.284-.774zm-4.549 5.06a.75.75 0 1 0 .774-1.285zM5.75 8.5A2.75 2.75 0 0 1 8.5 5.75v-1.5A4.25 4.25 0 0 0 4.25 8.5zM8.5 5.75c1 0 1.875.533 2.358 1.333l1.284-.774A4.25 4.25 0 0 0 8.5 4.25zm-1.417 5.108A2.75 2.75 0 0 1 5.75 8.5h-1.5c0 1.547.827 2.9 2.06 3.642z" },
    { c: "rc-ring2", fill: true, d: "M14.252 8.135a.75.75 0 0 0 1.496-.095zm-6.21 7.614a.75.75 0 0 0 .094-1.498zM2.75 8.506A5.757 5.757 0 0 1 8.507 2.75v-1.5A7.257 7.257 0 0 0 1.25 8.507zM8.507 2.75a5.757 5.757 0 0 1 5.745 5.385l1.496-.095a7.257 7.257 0 0 0-7.241-6.79zm-.37 11.502A5.757 5.757 0 0 1 2.75 8.506h-1.5c0 3.851 3 7.001 6.791 7.242z" },
  ],
  // ---- The rest of the sidebar (chrome-icons.json, same paths) ----
  // grid (Components): the four tiles pull apart and snap back together
  "nav-grid": [
    { c: "rc-b1", cap: R, join: R, d: "M4 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4" },
    { c: "rc-b2", cap: R, join: R, d: "M14 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4" },
    { c: "rc-b3", cap: R, join: R, d: "M4 15a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4" },
    { c: "rc-b4", cap: R, join: R, d: "M14 15a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4" },
  ],
  // layers (Design systems): the stack fans open layer by layer and settles back
  "nav-layers": [
    { c: "rc-l1", cap: R, join: R, d: "m8.643 3.146l-1.705.788C4.313 5.147 3 5.754 3 6.75s1.313 1.603 3.938 2.816l1.705.788c1.652.764 2.478 1.146 3.357 1.146s1.705-.382 3.357-1.146l1.705-.788C19.687 8.353 21 7.746 21 6.75s-1.313-1.603-3.938-2.816l-1.705-.788C13.705 2.382 12.879 2 12 2s-1.705.382-3.357 1.146" },
    { c: "rc-l2", cap: R, join: R, d: "M20.788 11.097c.141.199.212.406.212.634c0 .982-1.313 1.58-3.938 2.776l-1.705.777c-1.652.753-2.478 1.13-3.357 1.13s-1.705-.377-3.357-1.13l-1.705-.777C4.313 13.311 3 12.713 3 11.731c0-.228.07-.435.212-.634" },
    { cap: R, join: R, d: "M20.377 16.266c.415.331.623.661.623 1.052c0 .981-1.313 1.58-3.938 2.776l-1.705.777C13.705 21.624 12.879 22 12 22s-1.705-.376-3.357-1.13l-1.705-.776C4.313 18.898 3 18.299 3 17.318c0-.391.208-.72.623-1.052" },
  ],
  // chart (Charts): the three bars grow up from the baseline one after another
  "nav-chart": [
    { c: "rc-bar1", cap: R, join: R, d: "M3 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -6" },
    { c: "rc-bar3", cap: R, join: R, d: "M15 9a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -10" },
    { c: "rc-bar2", cap: R, join: R, d: "M9 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -14" },
    { cap: R, join: R, d: "M4 20h14" },
  ],
  // shapes (Icons): circle, triangle, cross and square pop in one by one
  "nav-shapes": [
    { c: "rc-s1", cap: R, join: R, d: "M3 6.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0" },
    { c: "rc-s3", cap: R, join: R, d: "M2.5 21h8l-4 -7l-4 7" },
    { c: "rc-s2", cap: R, join: R, d: "M14 3l7 7M14 10l7 -7" },
    { c: "rc-s4", cap: R, join: R, d: "M14 14h7v7h-7l0 -7" },
  ],
  // plug (MCP for AI agents): the plug pushes into its socket and the cord follows
  "nav-plug": [
    { c: "rc-plug", cap: R, join: R, d: "M9.785 6l8.215 8.215l-2.054 2.054a5.81 5.81 0 1 1 -8.215 -8.215l2.054 -2.054" },
    { c: "rc-cord", cap: R, join: R, d: "M4 20l3.5 -3.5" },
    { c: "rc-prong", cap: R, join: R, d: "M15 4l-3.5 3.5M20 9l-3.5 3.5" },
  ],
  // book-open (Docs and CLI): the text lines are written onto the page and the page corner flips
  "nav-book": [
    { c: "rc-t1", cap: R, join: R, d: "M15.5 7h-7" },
    { c: "rc-t2", cap: R, join: R, d: "M12.499 11h-4" },
    { cap: R, join: R, d: "M20 22H6a2 2 0 0 1-2-2m0 0a2 2 0 0 1 2-2h14V6c0-1.886 0-2.828-.586-3.414S17.886 2 16 2h-6c-2.828 0-4.243 0-5.121.879C4 3.757 4 5.172 4 8z" },
    { c: "rc-curl", cap: R, join: R, d: "M19.5 18s-1 .763-1 2s1 2 1 2" },
  ],
  // git-compare (Compare): the two arrows trade places across, the end points pulse
  "nav-compare": [
    { c: "rc-n1", cap: R, join: R, d: "M4 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" },
    { c: "rc-n2", cap: R, join: R, d: "M16 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" },
    { cap: R, join: R, d: "M11 6h5a2 2 0 0 1 2 2v8" },
    { c: "rc-h1", cap: R, join: R, d: "M14 9l-3 -3l3 -3" },
    { cap: R, join: R, d: "M13 18h-5a2 2 0 0 1 -2 -2v-8" },
    { c: "rc-h2", cap: R, join: R, d: "M10 15l3 3l-3 3" },
  ],
  // bookmark (Saved and recent): the bookmark drops onto the page and squashes as it lands
  "nav-bookmark": [{ c: "rc-mark", cap: R, join: R, d: "M18 7v14l-6 -4l-6 4v-14a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4" }],
  // heart (Wall of love): the heart beats twice, like a pulse
  "nav-heart": [{ c: "rc-love", cap: R, join: R, d: "M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" }],
  // tag (Pricing): the price tag swings on its hole
  "nav-tag": [
    { c: "rc-tag", cap: R, join: R, d: "M6.5 7.5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" },
    { c: "rc-tag", cap: R, join: R, d: "M3 6v5.172a2 2 0 0 0 .586 1.414l7.71 7.71a2.41 2.41 0 0 0 3.408 0l5.592 -5.592a2.41 2.41 0 0 0 0 -3.408l-7.71 -7.71a2 2 0 0 0 -1.414 -.586h-5.172a3 3 0 0 0 -3 3" },
  ],
};

/** Sidebar chrome icon name → animated icon key (layout reuses the page-templates motion) */
export const RAIL_ANIMATED: Record<string, string> = {
  grid: "nav-grid", layers: "nav-layers", layout: "page-templates", chart: "nav-chart", shapes: "nav-shapes",
  plug: "nav-plug", "book-open": "nav-book", "git-compare": "nav-compare", bookmark: "nav-bookmark", tag: "nav-tag", heart: "nav-heart",
};

export function RailCatIcon({ k, size = 15 }: { k: string; size?: number }) {
  const parts = ICONS[k];
  if (!parts) return null;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className="rc shrink-0 overflow-visible" aria-hidden="true" data-icon={"cat-" + k}>
      {parts.map((p, i) =>
        p.fill ? (
          <path key={i} className={p.c} d={p.d} fill="currentColor" />
        ) : (
          <path key={i} className={p.c} d={p.d} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap={p.cap} strokeLinejoin={p.join} pathLength={1} />
        ),
      )}
    </svg>
  );
}
