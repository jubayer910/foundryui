"use client";
import { HoverLink as Link } from "./hover-link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CIcon, type ChromeIconName } from "./chrome-icon";
import { NewMark } from "./new-mark";
import { NEW_SYSTEMS } from "@/lib/new-systems";
import { SystemLogo } from "./system-logo";
import { RAIL_ANIMATED, RailCatIcon } from "./rail-cat-icon";
import { useViewer } from "@/lib/viewer";

/*
 * The sidebar (owner pick, 2026-12-04: "Option B, expandable tree" from /dev/sidebar-options).
 * Search on top, then Components opening into every category and Design systems opening into the nine systems,
 * so the whole library is one click away. What is open is remembered in the browser.
 */

/** Systems that show the "new" mark in the sidebar (owner 2026-12-18: only Nuvio, which also sits first). */
const NEW_RAIL = ["nuvio"];
/** Shown first in the sidebar list (owner 2026-12-18). */
const RAIL_FIRST = "nuvio";

export type RailSystem = { slug: string; name: string; accent: string; live: boolean };
/** How many items each Browse page holds, keyed by href (computed on the server in rail.tsx). */
export type RailCounts = Record<string, number>;
/** One /categories hub with its item count (computed on the server in rail.tsx). */
export type RailHub = { slug: string; name: string; count: number };

type L = { href: string; label: string; icon: ChromeIconName; badge?: boolean };
const MORE: L[] = [
  { href: "/templates", label: "Free templates", icon: "layout", badge: true },
  { href: "/charts", label: "Charts", icon: "chart" },
  { href: "/icons", label: "Icons", icon: "shapes" },
];
const BUILD: L[] = [
  { href: "/mcp", label: "MCP for AI agents", icon: "plug" },
  { href: "/compare", label: "Compare", icon: "git-compare" },
];
const YOU: L[] = [
  { href: "/saved", label: "Saved and recent", icon: "bookmark" },
  { href: "/pricing", label: "Pricing", icon: "tag" },
  { href: "/wall-of-love", label: "Wall of love", icon: "heart" },
];

const ROW = "flex h-7 w-full items-center gap-2 rounded-[6px] px-2 text-left text-[13px] transition-colors max-lg:h-11 max-lg:text-[15px] ";
const tone = (on: boolean) => (on ? "bg-tile text-ink" : "text-mute hover:text-ink");
const Count = ({ n }: { n?: number }) => (n ? <span className="ml-auto text-[11px] tabular-nums text-mute/60">{n.toLocaleString("en-US")}</span> : null);
const KEY = "ingot-rail-open";

/* Every sidebar icon moves by its meaning on hover (rail-cat-icon.tsx); any icon without a motion stays static */
const navIcon = (n: ChromeIconName, size = 15) => (RAIL_ANIMATED[n] ? <RailCatIcon k={RAIL_ANIMATED[n]} size={size} /> : <CIcon name={n} size={size} />);
/* Each category's icon is drawn from parts that act out the category on hover (components/site/rail-cat-icon.tsx) */
const catIcon = (k: string) => <RailCatIcon k={k} size={15} />;

export function RailNav({ systems, counts, hubs = [], onNavigate }: { systems: RailSystem[]; counts?: RailCounts; hubs?: RailHub[]; onNavigate?: () => void }) {
  const path = usePathname();
  const router = useRouter();
  // Saved and recent is a personal list: only for people with an account (the hint hides it before paint on repeat visits)
  const { signedIn } = useViewer();
  // Components stays closed by default (owner, 2026-12-05); it only opens itself on a category page, so you see where you are
  const inCats = path.startsWith("/categories");
  const inSystems = path.startsWith("/systems");

  // open groups: the one you are in starts open; what you opened or closed yourself is remembered
  const [open, setOpen] = useState<{ c: boolean; s: boolean }>({ c: inCats, s: inSystems });
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null") as { c: boolean; s: boolean } | null;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- the remembered state only exists in the browser
      if (saved) setOpen({ c: saved.c || inCats, s: saved.s || inSystems });
    } catch {}
  }, [inCats, inSystems]);
  const toggle = (k: "c" | "s") =>
    setOpen((o) => {
      const next = { ...o, [k]: !o[k] };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {}
      return next;
    });

  // search: Enter opens the library filtered by the words; ⌘K or / focuses it (the library page has its own box)
  const [q, setQ] = useState("");
  const box = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (path === "/") return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input,textarea,select,[contenteditable]")) return;
      if (e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        box.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [path]);

  const on = (href: string) => path === href || path.startsWith(href + "/");
  const link = (l: L) => (
    <li key={l.href}>
      <Link href={l.href} onClick={onNavigate} aria-current={on(l.href) ? "page" : undefined} className={ROW + tone(on(l.href))}>
        {navIcon(l.icon)}
        {l.label}
        {l.badge && <NewMark />}
        <Count n={counts?.[l.href]} />
      </Link>
    </li>
  );
  const group = (k: "c" | "s", icon: ChromeIconName, label: string, n: number, children: ReactNode) => (
    <li>
      <button type="button" onClick={() => toggle(k)} aria-expanded={open[k]} className={ROW + "text-mute hover:text-ink"}>
        {navIcon(icon)}
        {label}
        <span className="ml-auto flex items-center gap-1 text-[11px] tabular-nums text-mute/60">
          {n.toLocaleString("en-US")}
          <CIcon name="chevron-down" size={14} className={"text-mute transition-transform duration-150 " + (open[k] ? "" : "-rotate-90")} />
        </span>
      </button>
      {open[k] && children}
    </li>
  );
  const sub = (href: string, label: string, lead: ReactNode, n?: number, exact?: boolean, tag?: ReactNode) => {
    const here = exact ? path === href : on(href);
    return (
      <li key={href}>
        <Link href={href} onClick={onNavigate} aria-current={here ? "page" : undefined} className={ROW + "pl-[26px] " + tone(here)}>
          {lead}
          <span className="truncate">{label}</span>
          {tag}
          <Count n={n} />
        </Link>
      </li>
    );
  };

  return (
    <nav aria-label="Primary" className="flex flex-col gap-5">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          const words = q.trim();
          // Results open on /components (the library without the home hero, owner 2026-12-07). Already there: hand the
          // words to its grid (browser.tsx), which only reads ?q= on load.
          if (path === "/components") window.dispatchEvent(new CustomEvent("ingot:search", { detail: words }));
          else router.push(words ? "/components?q=" + encodeURIComponent(words) : "/components");
          onNavigate?.();
        }}
      >
        <label className="field-pill flex h-8 items-center gap-2 rounded-[8px] bg-chip px-2.5 text-mute max-lg:h-11">
          <CIcon name="search" size={14} />
          <input
            ref={box}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search the library"
            placeholder={"Search " + (counts?.["/"] ?? 0).toLocaleString("en-US") + " items"}
            className="min-w-0 flex-1 bg-transparent text-[13px] text-ink outline-none placeholder:text-mute max-lg:text-[15px] [&::-webkit-search-cancel-button]:hidden"
          />
          <kbd className="rounded-[4px] border border-hair px-1 font-sans text-[10px] text-mute max-lg:hidden">⌘K</kbd>
        </label>
      </form>

      <ul className="flex flex-col">
        {group(
          "c",
          "grid",
          "Components",
          counts?.["/"] ?? 0,
          <ul className="relative my-0.5 before:absolute before:inset-y-1 before:left-[15px] before:w-px before:bg-hair">
            {sub("/", "All components", catIcon("all"), undefined, true)}
            {hubs.map((h) => sub("/categories/" + h.slug, h.name, catIcon(h.slug), h.count))}
          </ul>,
        )}
        {group(
          "s",
          "layers",
          "Design systems",
          systems.length,
          <ul className="my-0.5">
            {[...systems.filter((s) => s.slug === RAIL_FIRST), ...systems.filter((s) => s.slug !== RAIL_FIRST)].map((s) =>
              sub(
                "/systems/" + s.slug,
                s.name,
                // the system's glass app icon (components/site/system-logo.tsx)
                <span className="flex shrink-0" aria-hidden="true">
                  <SystemLogo slug={s.slug} size={16} />
                </span>,
                undefined,
                false,
                // the two newest systems carry the "new" mark until their date in lib/new-systems.ts
                NEW_RAIL.includes(s.slug) ? (
                  <NewMark until={NEW_SYSTEMS[s.slug]} />
                ) : s.slug === "loopo" ? (
                  // owner 2026-12-18: a small, plain "Free" so people see Loopo costs nothing (not coloured)
                  <span className="ml-1 shrink-0 rounded-[4px] border border-hair-2 px-1 text-[10px] font-medium leading-[14px] text-mute">Free</span>
                ) : null,
              ),
            )}
          </ul>,
        )}
        {MORE.map(link)}
      </ul>

      <div>
        <p className="eyebrow mb-1 px-2">Build</p>
        <ul className="flex flex-col">{BUILD.map(link)}</ul>
      </div>
      <div>
        <p className="eyebrow mb-1 px-2">You</p>
        <ul className="flex flex-col">{YOU.filter((l) => l.href !== "/saved" || signedIn).map(link)}</ul>
      </div>
    </nav>
  );
}
