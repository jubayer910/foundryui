"use client";
import { useState, type ReactNode } from "react";
import ICONS from "./icons.json";
import type { RailCounts, RailSystem } from "@/components/site/rail-nav";

type Hub = { slug: string; name: string; count: number };
type IconName = keyof typeof ICONS;

function I({ n, size = 15, className = "" }: { n: IconName; size?: number; className?: string }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className={"shrink-0 " + className} dangerouslySetInnerHTML={{ __html: ICONS[n] }} />;
}

const fmt = (n: number) => n.toLocaleString("en-US");

/* ---------- shared pieces, all in the live rail's recipe ---------- */

function Row({ icon, label, count, active, badge, onClick, right, indent }: { icon?: IconName; label: string; count?: number; active?: boolean; badge?: ReactNode; onClick?: () => void; right?: ReactNode; indent?: boolean }) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        className={"flex h-7 w-full items-center gap-2 rounded-[6px] px-2 text-left text-[13px] transition-colors " + (indent ? "pl-[26px] " : "") + (active ? "bg-tile text-ink" : "text-mute hover:text-ink")}
      >
        {icon && <I n={icon} />}
        <span className="truncate">{label}</span>
        {badge}
        {right ?? (count ? <span className="ml-auto text-[11px] tabular-nums text-mute/60">{fmt(count)}</span> : null)}
      </button>
    </li>
  );
}

function SysTile({ s, size = 16 }: { s: RailSystem; size?: number }) {
  // the system's own colour, carrying its initial: a stand-in for its logo, not a decoration
  return (
    <span className="flex shrink-0 items-center justify-center rounded-[4px] text-[9px] font-semibold text-[#fff]" style={{ width: size, height: size, background: s.accent }} aria-hidden="true">
      {s.name[0]}
    </span>
  );
}

function SysRow({ s, active, onClick }: { s: RailSystem; active?: boolean; onClick?: () => void }) {
  return (
    <li>
      <button type="button" onClick={onClick} className={"flex h-7 w-full items-center gap-2 rounded-[6px] px-2 text-left text-[13px] transition-colors " + (active ? "bg-tile text-ink" : "text-mute hover:text-ink")}>
        <SysTile s={s} />
        <span className="truncate">{s.name}</span>
        {s.slug === "loopo" && <span className="ml-auto rounded-full bg-chip px-1.5 text-[10px] font-medium leading-4 text-ink">Free</span>}
      </button>
    </li>
  );
}

function Search({ total }: { total: number }) {
  return (
    <label className="flex h-8 items-center gap-2 rounded-[8px] bg-chip px-2.5 text-[13px] text-mute focus-within:ring-1 focus-within:ring-ink/20">
      <I n="search-01" size={14} />
      <input className="min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-mute" placeholder={"Search " + fmt(total) + " items"} />
      <kbd className="rounded-[4px] border border-hair px-1 font-sans text-[10px] text-mute">⌘K</kbd>
    </label>
  );
}

function Eyebrow({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-1 flex items-center justify-between px-2">
      <p className="eyebrow">{children}</p>
      {action}
    </div>
  );
}

function Head() {
  return (
    <div className="mb-5 flex items-center justify-between px-2">
      <span className="text-[14px] font-semibold tracking-[-0.01em]">ingotUI</span>
      <span className="flex size-6 items-center justify-center rounded-full bg-ink text-[11px] font-medium text-on-ink">D</span>
    </div>
  );
}

function Foot({ links }: { links: string[] }) {
  return <p className="mt-auto flex flex-wrap gap-x-3 gap-y-1 border-t border-hair px-2 pt-3 text-[12px] text-mute">{links.map((l) => <span key={l} className="hover:text-ink">{l}</span>)}</p>;
}

/* ---------- A. Search first, clear groups ---------- */

function OptionA({ systems, counts }: { systems: RailSystem[]; counts: RailCounts }) {
  const [on, setOn] = useState("/");
  const r = (href: string, icon: IconName, label: string, extra?: { badge?: ReactNode }) => <Row key={href} icon={icon} label={label} count={counts[href]} active={on === href} onClick={() => setOn(href)} {...extra} />;
  return (
    <div className="flex h-full flex-col px-3 py-4">
      <Head />
      <Search total={counts["/"]} />
      <div className="mt-5 flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto">
        <div>
          <Eyebrow>Library</Eyebrow>
          <ul>
            {r("/", "grid-view", "Components")}
            {r("/templates", "layout-01", "Free templates")}
            {r("/charts", "chart-line-data-01", "Charts")}
            {r("/icons", "shapes", "Icons")}
            {r("/categories", "folder-01", "Categories")}
          </ul>
        </div>
        <div>
          <Eyebrow action={<span className="text-[11px] text-mute hover:text-ink">All</span>}>Design systems</Eyebrow>
          <ul>{systems.map((s) => <SysRow key={s.slug} s={s} active={on === s.slug} onClick={() => setOn(s.slug)} />)}</ul>
        </div>
        <div>
          <Eyebrow>Build with AI</Eyebrow>
          <ul>
            {r("/mcp", "plug-socket", "MCP for AI agents")}
            {r("/docs", "book-02", "Docs and CLI")}
          </ul>
        </div>
      </div>
      <div className="mt-4">
        <ul className="mb-3">{r("/pricing", "tag-01", "Pricing")}</ul>
        <Foot links={["Compare", "Wall of love", "Changelog", "Support"]} />
      </div>
    </div>
  );
}

/* ---------- B. Expandable tree ---------- */

function OptionB({ systems, counts, hubs }: { systems: RailSystem[]; counts: RailCounts; hubs: Hub[] }) {
  const [open, setOpen] = useState<Record<string, boolean>>({ components: true, systems: false });
  const [on, setOn] = useState("kpi-cards");
  const toggle = (k: string) => setOpen((o) => ({ ...o, [k]: !o[k] }));
  const Chevron = ({ k }: { k: string }) => <I n="arrow-down-01" size={14} className={"ml-1 text-mute transition-transform " + (open[k] ? "" : "-rotate-90")} />;
  return (
    <div className="flex h-full flex-col px-3 py-4">
      <Head />
      <Search total={counts["/"]} />
      <div className="mt-5 flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto">
        <ul>
          <Row icon="grid-view" label="Components" count={counts["/"]} onClick={() => toggle("components")} right={<span className="ml-auto flex items-center text-[11px] tabular-nums text-mute/60">{fmt(counts["/"])}<Chevron k="components" /></span>} />
          {open.components && (
            <li>
              <ul className="relative my-0.5 before:absolute before:inset-y-1 before:left-[15px] before:w-px before:bg-hair">
                <Row indent label="All components" active={on === "all"} onClick={() => setOn("all")} />
                {hubs.map((h) => <Row key={h.slug} indent label={h.name} count={h.count} active={on === h.slug} onClick={() => setOn(h.slug)} />)}
              </ul>
            </li>
          )}
          <Row icon="layers-01" label="Design systems" onClick={() => toggle("systems")} right={<span className="ml-auto flex items-center text-[11px] tabular-nums text-mute/60">{systems.length}<Chevron k="systems" /></span>} />
          {open.systems && (
            <li>
              <ul className="my-0.5 pl-[22px]">{systems.map((s) => <SysRow key={s.slug} s={s} active={on === s.slug} onClick={() => setOn(s.slug)} />)}</ul>
            </li>
          )}
          <Row icon="layout-01" label="Free templates" count={counts["/templates"]} active={on === "t"} onClick={() => setOn("t")} />
          <Row icon="chart-line-data-01" label="Charts" count={counts["/charts"]} active={on === "c"} onClick={() => setOn("c")} />
          <Row icon="shapes" label="Icons" count={counts["/icons"]} active={on === "i"} onClick={() => setOn("i")} />
        </ul>
        <div className="mt-4">
          <Eyebrow>Build</Eyebrow>
          <ul>
            <Row icon="plug-socket" label="MCP for AI agents" active={on === "m"} onClick={() => setOn("m")} />
            <Row icon="book-02" label="Docs and CLI" active={on === "d"} onClick={() => setOn("d")} />
          </ul>
        </div>
      </div>
      <div className="mt-4">
        <ul className="mb-3">
          <Row icon="bookmark-02" label="Saved and recent" />
          <Row icon="tag-01" label="Pricing" />
        </ul>
        <Foot links={["Compare", "Wall of love", "Changelog", "Support"]} />
      </div>
    </div>
  );
}

/* ---------- C. Icon rail + section panel ---------- */

const SECTIONS: { k: string; icon: IconName; label: string }[] = [
  { k: "library", icon: "grid-view", label: "Library" },
  { k: "systems", icon: "layers-01", label: "Systems" },
  { k: "ai", icon: "plug-socket", label: "AI" },
  { k: "you", icon: "user", label: "You" },
];

function OptionC({ systems, counts, hubs }: { systems: RailSystem[]; counts: RailCounts; hubs: Hub[] }) {
  const [sec, setSec] = useState("library");
  const [on, setOn] = useState("/");
  const title = SECTIONS.find((s) => s.k === sec)!.label;
  return (
    <div className="flex h-full">
      <div className="flex w-[52px] shrink-0 flex-col items-center gap-1 border-r border-hair py-4">
        <span className="mb-4 flex size-7 items-center justify-center rounded-[8px] bg-ink text-[12px] font-semibold text-on-ink">i</span>
        <button type="button" className="mb-2 flex size-9 items-center justify-center rounded-[8px] text-mute hover:text-ink" aria-label="Search">
          <I n="search-01" size={18} />
        </button>
        {SECTIONS.map((s) => (
          <button key={s.k} type="button" onClick={() => setSec(s.k)} className={"flex w-11 flex-col items-center gap-0.5 rounded-[8px] py-1.5 text-[10px] transition-colors " + (sec === s.k ? "bg-tile text-ink" : "text-mute hover:text-ink")}>
            <I n={s.icon} size={18} />
            {s.label}
          </button>
        ))}
        <span className="mt-auto flex size-7 items-center justify-center rounded-full bg-ink text-[11px] font-medium text-on-ink">D</span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col px-2 py-4">
        <p className="mb-4 px-2 text-[14px] font-semibold">{title}</p>
        <div className="min-h-0 flex-1 overflow-y-auto">
          {sec === "library" && (
            <>
              <ul>
                <Row label="All components" count={counts["/"]} active={on === "/"} onClick={() => setOn("/")} />
                <Row label="Free templates" count={counts["/templates"]} active={on === "t"} onClick={() => setOn("t")} />
                <Row label="Charts" count={counts["/charts"]} active={on === "c"} onClick={() => setOn("c")} />
                <Row label="Icons" count={counts["/icons"]} active={on === "i"} onClick={() => setOn("i")} />
              </ul>
              <div className="mt-4">
                <Eyebrow>Categories</Eyebrow>
                <ul>{hubs.map((h) => <Row key={h.slug} label={h.name} active={on === h.slug} onClick={() => setOn(h.slug)} />)}</ul>
              </div>
            </>
          )}
          {sec === "systems" && (
            <>
              <ul>{systems.map((s) => <SysRow key={s.slug} s={s} active={on === s.slug} onClick={() => setOn(s.slug)} />)}</ul>
              <div className="mt-4">
                <ul>
                  <Row icon="git-compare" label="Compare systems" />
                </ul>
              </div>
            </>
          )}
          {sec === "ai" && (
            <ul>
              <Row icon="plug-socket" label="MCP for AI agents" active />
              <Row icon="command-line" label="CLI" />
              <Row icon="book-02" label="Docs" />
            </ul>
          )}
          {sec === "you" && (
            <ul>
              <Row icon="bookmark-02" label="Saved" />
              <Row icon="clock-01" label="Recent" />
              <Row icon="tag-01" label="Pricing" />
              <Row icon="favourite" label="Wall of love" />
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- D. Personal and guided ---------- */

const NEEDS = ["Dashboard", "Table", "Form", "Chart", "Sign in"];
const RECENT = ["Loopo KPI card", "Veriq data table"];

function OptionD({ counts }: { counts: RailCounts }) {
  const [done, setDone] = useState(1);
  const steps = ["Create your free account", "Copy your first component", "Connect your AI agent"];
  return (
    <div className="flex h-full flex-col px-3 py-4">
      <Head />
      <Search total={counts["/"]} />
      <div className="mt-4 flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto">
        {done < 3 && (
          <div className="rounded-[10px] border border-hair p-3">
            <div className="flex items-center justify-between">
              <p className="text-[12px] font-medium">Get started</p>
              <span className="text-[11px] tabular-nums text-mute">{done} of 3</span>
            </div>
            <div className="mt-2 flex gap-1">{steps.map((_, i) => <span key={i} className={"h-1 flex-1 rounded-full " + (i < done ? "bg-ink" : "bg-chip")} />)}</div>
            <ul className="mt-2.5 flex flex-col gap-1.5">
              {steps.map((s, i) => (
                <li key={s}>
                  <button type="button" onClick={() => setDone(i + 1)} className={"flex items-center gap-2 text-left text-[12px] " + (i < done ? "text-mute line-through" : "text-ink")}>
                    <I n={i < done ? "checkmark-circle-02" : "arrow-right-01"} size={14} className={i < done ? "text-mute" : ""} />
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div>
          <Eyebrow>Find by need</Eyebrow>
          <div className="flex flex-wrap gap-1.5 px-2">
            {NEEDS.map((n) => (
              <span key={n} className="rounded-full bg-chip px-2.5 py-1 text-[12px] text-ink hover:bg-chip-2">{n}</span>
            ))}
          </div>
        </div>
        <div>
          <Eyebrow>Browse</Eyebrow>
          <ul>
            <Row icon="grid-view" label="Components" count={counts["/"]} active />
            <Row icon="layers-01" label="Design systems" count={9} />
            <Row icon="layout-01" label="Free templates" count={counts["/templates"]} />
            <Row icon="chart-line-data-01" label="Charts" count={counts["/charts"]} />
            <Row icon="shapes" label="Icons" count={counts["/icons"]} />
          </ul>
        </div>
        <div>
          <Eyebrow action={<span className="text-[11px] text-mute hover:text-ink">Saved</span>}>Recent</Eyebrow>
          <ul>{RECENT.map((r) => <Row key={r} icon="clock-01" label={r} />)}</ul>
        </div>
      </div>
      <div className="mt-4">
        <ul className="mb-3">
          <Row icon="plug-socket" label="MCP for AI agents" />
        </ul>
        <Foot links={["Pricing", "Docs", "Compare", "Support"]} />
      </div>
    </div>
  );
}

/* ---------- the board ---------- */

const NOTES: { k: string; name: string; idea: string; good: string[]; cost: string }[] = [
  {
    k: "A",
    name: "Search first, clear groups",
    idea: "The smallest change. Search sits on top, the 9 design systems get their own group, and marketing pages move to the footer.",
    good: ["Search is one click (or ⌘K) from every page", "The systems, our main product, are always visible", "Groups match what people came to do: browse, pick a system, build with AI"],
    cost: "Low. Same component, new groups plus a search field.",
  },
  {
    k: "B",
    name: "Expandable tree",
    idea: "Components opens into all 15 categories with counts, and Design systems folds open the same way. It remembers what you opened.",
    good: ["Every category is one click away, no detour through /categories", "Counts show how much is inside before you click", "Closed by default, so it stays short"],
    cost: "Medium. Open state saved in the browser; category pages already exist.",
  },
  {
    k: "C",
    name: "Icon rail and section panel",
    idea: "A slim icon rail switches sections (Library, Systems, AI, You), and the panel shows only that section. Like Linear or Figma.",
    good: ["Scales to many more pages without getting long", "Each section has room for its full list", "Feels like a pro tool"],
    cost: "Higher. A new layout; the content area stays 232px.",
  },
  {
    k: "D",
    name: "Personal and guided",
    idea: "A Get started checklist for new people (it disappears once done), quick needs like Table or Sign in, and your recent items.",
    good: ["New visitors see the next step right away", "Returning users get back to their work in one click", "Needs speak the user's words, not our category names"],
    cost: "Medium. Uses /api/usage for the steps, plus recent items from Saved.",
  },
];

export function Options({ systems, counts, hubs }: { systems: RailSystem[]; counts: RailCounts; hubs: Hub[] }) {
  const views = [<OptionA key="A" systems={systems} counts={counts} />, <OptionB key="B" systems={systems} counts={counts} hubs={hubs} />, <OptionC key="C" systems={systems} counts={counts} hubs={hubs} />, <OptionD key="D" counts={counts} />];
  return (
    <div className="mt-8 grid gap-10 md:grid-cols-2">
      {NOTES.map((n, i) => (
        <section key={n.k} aria-labelledby={"opt-" + n.k}>
          <h2 id={"opt-" + n.k} className="text-[15px] font-semibold">
            {n.k}. {n.name}
          </h2>
          <p className="mt-1 text-[13px] text-mute">{n.idea}</p>
          <div className="mt-4 flex h-[760px] overflow-hidden rounded-[12px] border border-hair bg-paper">
            <aside className="w-[232px] shrink-0 border-r border-hair">{views[i]}</aside>
            <div className="flex-1 bg-tile/40 p-5" aria-hidden="true">
              <div className="h-3 w-24 rounded-full bg-chip" />
              <div className="mt-2 h-2 w-40 rounded-full bg-chip" />
              <div className="mt-6 grid grid-cols-2 gap-3">{[0, 1, 2, 3].map((x) => <div key={x} className="h-28 rounded-[10px] bg-card" />)}</div>
            </div>
          </div>
          <ul className="mt-3 flex flex-col gap-1">
            {n.good.map((g) => (
              <li key={g} className="flex items-start gap-1.5 text-[12px] text-ink-2">
                <I n="checkmark-circle-02" size={14} className="mt-px text-mute" />
                {g}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[12px] text-mute">Effort: {n.cost}</p>
        </section>
      ))}
    </div>
  );
}
