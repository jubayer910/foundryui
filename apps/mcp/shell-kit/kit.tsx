"use client";
/**
 * Ingot UI shell kit: the app shell of a dashboard (icon rail, sidebar, topbar with breadcrumb, ⌘K search,
 * notifications and account menu) plus the working primitives every page is built from: PageHeader, Card, KpiCard,
 * DataTable (tabs, search, sort, pagination, row menus), Tabs, Dropdown, Switch, Pill, Modal, Drawer, toasts.
 * Every colour comes from theme.css (the system's --ig-* tokens). Served by the Ingot UI MCP (scaffold_screen).
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as I from "./icons";

export { I as Icons };
export type IconC = (p: { size?: number; style?: React.CSSProperties; className?: string }) => ReactNode;
export type NavItem = { id: string; label: string; icon: IconC; badge?: number; group?: string };
export type Command = { id: string; label: string; icon?: IconC; run: () => void };
export type Notice = { id: string | number; title: string; body: string; time: string; tone?: "pos" | "neg" | "warn" | "info" };
export type Tone = "pos" | "neg" | "warn" | "info" | "neutral";

/* ---------- small hooks ---------- */

/** Closes a popover on outside click or Escape. */
export function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) close(); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key); };
  }, [open, close]);
  return ref;
}
function useEscape(fn: () => void) {
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && fn(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [fn]);
}

const ToastCtx = createContext<(msg: string) => void>(() => {});
/** Show a short confirmation, e.g. toast("Agent created"). */
export const useToast = () => useContext(ToastCtx);

/* ---------- shell ---------- */

export interface AppShellProps {
  brand: string;
  layout: "frame" | "panel" | "flat";
  rail?: boolean;
  /** Icon rail only, no sidebar (Vigil): the rail is the whole navigation. */
  railOnly?: boolean;
  nav: NavItem[];
  /** Pinned to the bottom of the sidebar, e.g. Settings. */
  footer?: NavItem[];
  page: string;
  onNavigate: (id: string) => void;
  user: { name: string; email: string; initials: string };
  notifications?: Notice[];
  /** Extra ⌘K actions (pages and nav are added for you). */
  commands?: Command[];
  workspace?: string;
  /** Start in dark mode (the topbar toggle switches it). */
  defaultTheme?: "light" | "dark";
  /** False for dark-only systems (Vantage): no theme toggle. */
  canSwitchTheme?: boolean;
  children: ReactNode;
}

export function AppShell({ brand, layout, rail, railOnly, nav, footer = [], page, onNavigate, user, notifications = [], commands = [], workspace = "Workspace", defaultTheme = "light", canSwitchTheme = true, children }: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [theme, setTheme] = useState(defaultTheme);
  const [palette, setPalette] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 2600); return () => clearTimeout(t); }, [toast]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPalette((p) => !p); } };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  const all = [...nav, ...footer];
  const current = all.find((n) => n.id === page);
  const groups = nav.reduce<Record<string, NavItem[]>>((g, n) => ((g[n.group ?? "Main"] ??= []).push(n), g), {});
  const NavBtn = ({ n }: { n: NavItem }) => (
    <button className="ig-nav" aria-current={n.id === page ? "page" : undefined} title={collapsed ? n.label : undefined} onClick={() => onNavigate(n.id)}>
      <n.icon size={16} />
      <span className="ig-hide-c">{n.label}</span>
      {n.badge !== undefined && <span className="ig-badge ig-hide-c">{n.badge}</span>}
    </button>
  );
  return (
    <ToastCtx.Provider value={setToast}>
      <div className="ig-app" data-layout={layout} data-theme={theme}>
        {rail && layout === "frame" && (
          <aside className="ig-rail" aria-label="Quick navigation">
            <span className="ig-rail-logo" aria-hidden><I.LayoutGrid size={15} /></span>
            {nav.map((n) => (
              <button key={n.id} className="ig-rail-btn" data-on={n.id === page} aria-label={n.label} title={n.label} onClick={() => onNavigate(n.id)}>
                <n.icon size={18} />
              </button>
            ))}
          </aside>
        )}
        <div className="ig-frame">
          <nav className="ig-sidebar" data-collapsed={collapsed} aria-label="Main" hidden={railOnly}>
            <div className="ig-sb-head">
              <span className="ig-brand ig-hide-c"><span className="ig-brand-mark" aria-hidden>{brand.slice(0, 1)}</span>{brand}</span>
              <button className="ig-sq" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={() => setCollapsed((c) => !c)}>
                {collapsed ? <I.ChevronsRight size={16} /> : <I.ChevronsLeft size={16} />}
              </button>
            </div>
            {Object.entries(groups).map(([g, items]) => (
              <div className="ig-sb-group" key={g}>
                <p className="ig-sb-label ig-hide-c">{g}</p>
                {items.map((n) => <NavBtn key={n.id} n={n} />)}
              </div>
            ))}
            {footer.length > 0 && <div className="ig-sb-foot">{footer.map((n) => <NavBtn key={n.id} n={n} />)}</div>}
          </nav>
          <div className="ig-main">
            <Topbar workspace={workspace} title={current?.label ?? ""} user={user} notifications={notifications} onSearch={() => setPalette(true)} onNavigate={onNavigate} hasSettings={all.some((n) => n.id === "settings")}
              theme={canSwitchTheme ? theme : undefined} onTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))} />
            <div className="ig-mobile-nav" role="tablist" aria-label="Pages">
              {all.map((n) => <button key={n.id} role="tab" aria-selected={n.id === page} className="ig-tab" onClick={() => onNavigate(n.id)}>{n.label}</button>)}
            </div>
            <main className="ig-content">{children}</main>
          </div>
        </div>
        {palette && (
          <Palette onClose={() => setPalette(false)} items={[
            ...all.map((n) => ({ id: "go-" + n.id, label: "Go to " + n.label, icon: n.icon, run: () => onNavigate(n.id) })),
            ...commands,
          ]} />
        )}
        {toast && <div className="ig-toast" role="status"><I.Check size={15} /> {toast}</div>}
      </div>
    </ToastCtx.Provider>
  );
}

function Topbar({ workspace, title, user, notifications, onSearch, onNavigate, hasSettings, theme, onTheme }: { workspace: string; title: string; user: AppShellProps["user"]; notifications: Notice[]; onSearch: () => void; onNavigate: (id: string) => void; hasSettings: boolean; theme?: "light" | "dark"; onTheme: () => void }) {
  const toast = useToast();
  const [bell, setBell] = useState(false);
  const [me, setMe] = useState(false);
  const [unread, setUnread] = useState(notifications.length);
  const closeBell = useCallback(() => setBell(false), []);
  const closeMe = useCallback(() => setMe(false), []);
  const bellRef = useDismiss(bell, closeBell);
  const meRef = useDismiss(me, closeMe);
  return (
    <header className="ig-topbar">
      <div style={{ display: "flex", alignItems: "center", gap: 13, minWidth: 0 }}>
        <div className="ig-crumbs"><I.LayoutGrid size={14} /><span>{workspace}</span><I.ChevronRight size={14} /><span className="ig-crumb-now">{title}</span></div>
        <button className="ig-search" onClick={onSearch} aria-label="Search (Command K)"><I.Search size={16} />Search…<span className="ig-kbd">⌘ K</span></button>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {theme && (
          <button className="ig-icon-btn" aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} onClick={onTheme}>
            {theme === "dark" ? <I.Sun size={16} /> : <I.Moon size={16} />}
          </button>
        )}
        <div ref={bellRef} style={{ position: "relative" }}>
          <button className="ig-icon-btn" aria-label={"Notifications, " + unread + " unread"} aria-expanded={bell} onClick={() => setBell((b) => !b)}>
            <I.Bell size={16} />
            {unread > 0 && <span className="ig-count">{unread}</span>}
          </button>
          {bell && (
            <div className="ig-pop" style={{ top: 40, right: 0, width: 340 }}>
              <div className="ig-pop-head">Notifications<button className="ig-ghost" style={{ height: 24 }} disabled={!unread} onClick={() => { setUnread(0); toast("All caught up"); }}>Mark all as read</button></div>
              {notifications.length === 0 && <p className="ig-empty">You're all caught up.</p>}
              {notifications.map((n, i) => (
                <div key={n.id} style={{ display: "flex", gap: 10, padding: 10, borderRadius: 8, background: i < unread ? "var(--ig-hover)" : "transparent" }}>
                  <Pill tone={n.tone ?? "info"} style={{ width: 26, height: 26, padding: 0, justifyContent: "center", flexShrink: 0 }}>{n.tone === "neg" ? <I.X size={13} /> : n.tone === "warn" ? <I.Pause size={13} /> : <I.Bell size={13} />}</Pill>
                  <div>
                    <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color: "var(--ig-ink)" }}>{n.title}</p>
                    <p style={{ margin: "2px 0 0", fontSize: 12, color: "var(--ig-muted)" }}>{n.body}</p>
                    <p style={{ margin: "4px 0 0", fontSize: 11, color: "var(--ig-faint)" }}>{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div ref={meRef} style={{ position: "relative" }}>
          <button className="ig-icon-btn" style={{ padding: 0 }} aria-label="Account menu" aria-expanded={me} onClick={() => setMe((m) => !m)}><span className="ig-avatar">{user.initials}</span></button>
          {me && (
            <div className="ig-pop" style={{ top: 40, right: 0, minWidth: 220 }}>
              <div style={{ padding: "8px 10px" }}><p style={{ margin: 0, fontWeight: 500, color: "var(--ig-ink)" }}>{user.name}</p><p style={{ margin: "2px 0 0", fontSize: 12, color: "var(--ig-muted)" }}>{user.email}</p></div>
              <div className="ig-pop-sep" />
              {hasSettings && <button className="ig-pop-item" onClick={() => { setMe(false); onNavigate("settings"); }}><I.Settings size={16} /> Settings</button>}
              <button className="ig-pop-item" onClick={() => { setMe(false); toast("Help opens in a new tab"); }}><I.Book size={16} /> Help and docs</button>
              <div className="ig-pop-sep" />
              <button className="ig-pop-item ig-danger" onClick={() => { setMe(false); toast("Signed out"); }}><I.Logout size={16} /> Sign out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function Palette({ items, onClose }: { items: Command[]; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const list = items.filter((x) => x.label.toLowerCase().includes(q.toLowerCase()));
  useEffect(() => setI(0), [q]);
  const pick = (n: number) => { const it = list[n]; if (!it) return; onClose(); it.run(); };
  return (
    <div className="ig-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ig-palette" role="dialog" aria-modal="true" aria-label="Command menu">
        <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search pages and actions…" aria-label="Search"
          onKeyDown={(e) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowDown") { e.preventDefault(); setI((x) => Math.min(list.length - 1, x + 1)); } if (e.key === "ArrowUp") { e.preventDefault(); setI((x) => Math.max(0, x - 1)); } if (e.key === "Enter") pick(i); }} />
        <div style={{ padding: 6, maxHeight: 340, overflow: "auto" }}>
          {list.map((it, n) => { const Ic = it.icon ?? I.ChevronRight; return <button key={it.id} className="ig-pop-item" data-active={n === i} onMouseEnter={() => setI(n)} onClick={() => pick(n)}><Ic size={16} />{it.label}</button>; })}
          {!list.length && <p className="ig-empty">Nothing found.</p>}
        </div>
      </div>
    </div>
  );
}

/* ---------- page primitives ---------- */

export function PageHeader({ title, sub, actions }: { title: string; sub?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="ig-head">
      <div><h1 className="ig-title">{title}</h1>{sub && <p className="ig-sub">{sub}</p>}</div>
      {actions && <div className="ig-actions">{actions}</div>}
    </div>
  );
}

export function Card({ title, sub, action, children, style }: { title?: ReactNode; sub?: ReactNode; action?: ReactNode; children: ReactNode; style?: React.CSSProperties }) {
  return (
    <section className="ig-card" style={style} aria-label={typeof title === "string" ? title : undefined}>
      {(title || action) && <div className="ig-card-head"><div>{title && <h2 className="ig-card-title">{title}</h2>}{sub && <p className="ig-card-sub">{sub}</p>}</div>{action}</div>}
      {/* the body takes the rest of the card: cards in a row share one height, and charts and lists grow into it, so no card shows empty space */}
      <div className="ig-card-body">{children}</div>
    </section>
  );
}

/** KPI card: label + icon, value, change vs the period, then three breakdown rows (the layout every system template uses). */
export function KpiCard({ icon: Ic, label, value, unit, delta, good = "up", compare, rows, trend, loading }: { icon: IconC; label: string; value: string; unit?: string; delta: string; good?: "up" | "down"; compare: string; rows?: { icon?: IconC; label: string; value: ReactNode }[]; trend?: number[]; loading?: boolean }) {
  const up = !delta.trim().startsWith("-") && !delta.trim().startsWith("−");
  const positive = good === "up" ? up : !up;
  if (loading) return <div className="ig-card" aria-busy="true"><Skeleton w={110} /><div style={{ height: 16 }} /><Skeleton w={90} h={24} /><div style={{ height: 12 }} /><Skeleton w={140} /></div>;
  return (
    <div className="ig-card">
      <div className="ig-kpi-label"><Ic size={16} />{label}</div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 12 }}>
        <div>
          <div className="ig-kpi-value">{value}{unit && <small> {unit}</small>}</div>
          <div className="ig-kpi-delta"><span className={positive ? "ig-up" : "ig-down"}><I.ArrowUp size={13} style={{ transform: up ? undefined : "rotate(180deg)" }} />{delta}</span>{compare}</div>
        </div>
        {trend && <Sparkline data={trend} tone={positive ? "pos" : "neg"} w={80} h={30} />}
      </div>
      {rows && rows.length > 0 && (
        <div className="ig-kpi-rows">
          {rows.map((r) => { const R = r.icon; return <div className="ig-kpi-row" key={r.label}><span>{R && <R size={14} />}{r.label}</span><span>{r.value}</span></div>; })}
        </div>
      )}
    </div>
  );
}

export function Pill({ tone = "neutral", children, style }: { tone?: Tone; children: ReactNode; style?: React.CSSProperties }) {
  return <span className="ig-pill" data-tone={tone} style={style}>{children}</span>;
}

export function Tabs<T extends string>({ value, onChange, items, label }: { value: T; onChange: (v: T) => void; items: { id: T; label: string; count?: number }[]; label: string }) {
  return (
    <div className="ig-tabs" role="tablist" aria-label={label}>
      {items.map((t) => <button key={t.id} role="tab" aria-selected={t.id === value} className="ig-tab" onClick={() => onChange(t.id)}>{t.label}{t.count !== undefined && <span className="ig-n">{t.count}</span>}</button>)}
    </div>
  );
}

export function Dropdown<T extends string>({ value, options, onChange, icon: Ic, label }: { value: T; options: { id: T; label: string }[]; onChange: (v: T) => void; icon?: IconC; label: string }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const ref = useDismiss(open, close);
  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button className="ig-btn" aria-haspopup="listbox" aria-expanded={open} aria-label={label} onClick={() => setOpen((o) => !o)}>
        {Ic && <Ic size={16} />}{options.find((o) => o.id === value)?.label}<I.ChevronDown size={14} />
      </button>
      {open && (
        <div className="ig-pop" role="listbox" style={{ top: 40, right: 0 }}>
          {options.map((o) => <button key={o.id} role="option" aria-selected={o.id === value} className="ig-pop-item" onClick={() => { onChange(o.id); setOpen(false); }}><span style={{ flex: 1 }}>{o.label}</span>{o.id === value && <I.Check size={15} />}</button>)}
        </div>
      )}
    </div>
  );
}

export function Switch({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return <button role="switch" aria-checked={on} aria-label={label} className="ig-switch" onClick={() => onChange(!on)} />;
}

export type RowAction = { label: string; icon: IconC; onClick: () => void; danger?: boolean; hidden?: boolean };
export function RowMenu({ items }: { items: RowAction[] }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const ref = useDismiss(open, close);
  return (
    <div ref={ref} style={{ position: "relative", display: "inline-block" }}>
      <button className="ig-ghost" aria-label="More actions" aria-expanded={open} onClick={() => setOpen((o) => !o)}><I.Dots size={16} /></button>
      {open && (
        <div className="ig-pop" style={{ top: 32, right: 0, minWidth: 170 }}>
          {items.filter((x) => !x.hidden).map((x) => <button key={x.label} className={"ig-pop-item" + (x.danger ? " ig-danger" : "")} onClick={() => { setOpen(false); x.onClick(); }}><x.icon size={15} />{x.label}</button>)}
        </div>
      )}
    </div>
  );
}

export function SearchInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return <label className="ig-mini-search"><I.Search size={14} /><input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} /></label>;
}

export type Column<T> = { key: string; label: string; render: (row: T) => ReactNode; sort?: (row: T) => string | number; width?: number };
/**
 * Data table with everything wired: optional status tabs (counts included), search, a sortable column, pagination,
 * a row menu and row click. Keep pageSize at 5 for a small table on an overview.
 */
export function DataTable<T extends { id: string }>({ title, rows, columns, tabs, searchText, pageSize = 8, actions, onRowClick, empty = "Nothing here yet.", emptyAction, toolbar, status = "ready", onRetry }: {
  title?: string; rows: T[]; columns: Column<T>[]; tabs?: { label: string; value: (row: T) => string; options: string[] }; searchText?: (row: T) => string;
  pageSize?: number; actions?: (row: T) => RowAction[]; onRowClick?: (row: T) => void; empty?: string; emptyAction?: ReactNode; toolbar?: ReactNode;
  /** Wire this to your fetch: "loading" shows skeleton rows, "error" a retry message. */
  status?: Status; onRetry?: () => void;
}) {
  const [tab, setTab] = useState("All");
  const [q, setQ] = useState("");
  const sortable = columns.find((c) => c.sort);
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [asc, setAsc] = useState(true);
  const [p, setP] = useState(0);
  const view = useMemo(() => {
    let r = rows.filter((x) => (!tabs || tab === "All" || tabs.value(x) === tab) && (!searchText || searchText(x).toLowerCase().includes(q.toLowerCase())));
    const c = columns.find((x) => x.key === sortKey);
    if (c?.sort) r = [...r].sort((a, b) => { const A = c.sort!(a), B = c.sort!(b); return (A > B ? 1 : A < B ? -1 : 0) * (asc ? 1 : -1); });
    return r;
  }, [rows, tab, q, sortKey, asc, columns, tabs, searchText]);
  useEffect(() => setP(0), [tab, q]);
  const pages = Math.max(1, Math.ceil(view.length / pageSize));
  const shown = view.slice(p * pageSize, p * pageSize + pageSize);
  return (
    <section aria-label={title}>
      {(title || tabs || searchText || toolbar) && (
        <div className="ig-card-head" style={{ marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            {title && <h2 className="ig-card-title">{title}</h2>}
            {tabs && <Tabs label={"Filter " + (title ?? "rows")} value={tab} onChange={setTab} items={["All", ...tabs.options].map((o) => ({ id: o, label: o, count: o === "All" ? rows.length : rows.filter((r) => tabs.value(r) === o).length }))} />}
          </div>
          <div className="ig-actions">{toolbar}{searchText && <SearchInput value={q} onChange={setQ} placeholder={"Search " + (title ?? "").toLowerCase() + "…"} />}</div>
        </div>
      )}
      <div className="ig-table-wrap">
        <div className="ig-table-scroll">
          <table className="ig-table">
            <thead>
              <tr>
                {columns.map((c) => (
                  <th key={c.key} style={c.width ? { width: c.width } : undefined}>
                    {c.sort ? <button className="ig-sort" onClick={() => { if (sortKey === c.key) setAsc((a) => !a); else { setSortKey(c.key); setAsc(true); } }}>{c.label}<I.ChevronDown size={12} style={{ transform: sortKey === c.key && !asc ? "rotate(180deg)" : undefined, opacity: sortKey === c.key ? 1 : 0.5 }} /></button> : c.label}
                  </th>
                ))}
                {actions && <th style={{ width: 44 }} />}
              </tr>
            </thead>
            <tbody>
              {status === "loading" && Array.from({ length: Math.min(pageSize, 5) }, (_, i) => (
                <tr key={"sk" + i} aria-hidden>{columns.map((c) => <td key={c.key}><Skeleton w={c.key === columns[0].key ? 140 : 72} /></td>)}{actions && <td />}</tr>
              ))}
              {status === "error" && <tr><td colSpan={columns.length + (actions ? 1 : 0)}><ErrorState onRetry={onRetry} /></td></tr>}
              {status === "ready" && shown.map((r) => (
                <tr key={r.id} onClick={onRowClick ? (e) => { if (!(e.target as HTMLElement).closest("button,a,input")) onRowClick(r); } : undefined} style={onRowClick ? { cursor: "pointer" } : undefined}>
                  {columns.map((c) => <td key={c.key}>{c.render(r)}</td>)}
                  {actions && <td><RowMenu items={actions(r)} /></td>}
                </tr>
              ))}
              {status === "ready" && !shown.length && <tr><td colSpan={columns.length + (actions ? 1 : 0)}><EmptyState title={rows.length ? "No matches" : empty} body={rows.length ? "Try another word or clear the filters." : undefined} action={rows.length ? <button className="ig-btn" onClick={() => { setQ(""); setTab("All"); }}>Clear filters</button> : emptyAction} /></td></tr>}
            </tbody>
          </table>
        </div>
        <div className="ig-table-foot">
          <span>Showing {view.length ? p * pageSize + 1 : 0}–{Math.min(view.length, p * pageSize + pageSize)} of {view.length}</span>
          <span style={{ display: "flex", gap: 6 }}>
            <button className="ig-btn" style={{ height: 30 }} disabled={p === 0} onClick={() => setP((n) => n - 1)}>Previous</button>
            <button className="ig-btn" style={{ height: 30 }} disabled={p >= pages - 1} onClick={() => setP((n) => n + 1)}>Next</button>
          </span>
        </div>
      </div>
      {sortable ? null : null}
    </section>
  );
}

export function Modal({ title, onClose, children, footer }: { title: string; onClose: () => void; children: ReactNode; footer: ReactNode }) {
  useEscape(onClose);
  return (
    <div className="ig-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ig-modal" role="dialog" aria-modal="true" aria-label={title}>
        <div className="ig-modal-head"><h2 className="ig-card-title">{title}</h2><button className="ig-sq" aria-label="Close" onClick={onClose}><I.X size={15} /></button></div>
        <div className="ig-modal-body">{children}</div>
        <div className="ig-modal-foot">{footer}</div>
      </div>
    </div>
  );
}

export function Drawer({ title, sub, onClose, children, footer }: { title: ReactNode; sub?: ReactNode; onClose: () => void; children: ReactNode; footer?: ReactNode }) {
  useEscape(onClose);
  return (
    <>
      <div className="ig-overlay" style={{ background: "rgba(17,17,17,.18)" }} onMouseDown={onClose} />
      <aside className="ig-drawer" role="dialog" aria-modal="true">
        <div className="ig-modal-head" style={{ padding: "18px 18px 12px", boxShadow: "inset 0 -1px 0 var(--ig-line-soft)" }}><div><h2 className="ig-card-title">{title}</h2>{sub && <p className="ig-card-sub">{sub}</p>}</div><button className="ig-sq" aria-label="Close" onClick={onClose}><I.X size={15} /></button></div>
        <div style={{ padding: 18, display: "flex", flexDirection: "column", gap: 14, overflow: "auto", flex: 1 }}>{children}</div>
        {footer && <div className="ig-modal-foot">{footer}</div>}
      </aside>
    </>
  );
}

export const FieldRow = ({ label, value }: { label: string; value: ReactNode }) => <div className="ig-field-row"><span className="ig-muted">{label}</span><span style={{ color: "var(--ig-ink)" }}>{value}</span></div>;

/**
 * Fits a fixed-size Ingot library component (they keep their Figma size) to the column it sits in, scaling it down
 * when the column is narrower. Library cards bring their own frame, so don't also wrap them in <Card>.
 */
export function Fit({ children }: { children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ k: 1, h: 0 });
  useEffect(() => {
    const o = outer.current, i = inner.current;
    if (!o || !i) return;
    const measure = () => {
      const w = i.scrollWidth, h = i.scrollHeight;
      const k = w ? Math.min(1, o.clientWidth / w) : 1;
      setBox((b) => (Math.abs(b.k - k) > 0.001 || b.h !== h * k ? { k, h: h * k } : b));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={outer} style={{ width: "100%", height: box.h || undefined, overflow: "hidden" }}>
      <div ref={inner} style={{ width: "max-content", transform: `scale(${box.k})`, transformOrigin: "0 0" }}>{children}</div>
    </div>
  );
}

/** Size of the box a chart may fill: charts draw at the card body's real height, so a chart beside a taller card grows instead of leaving a gap. */
export function useFill<T extends HTMLElement>(minH: number) {
  const ref = useRef<T>(null);
  const [box, setBox] = useState({ w: 640, h: minH });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const w = Math.round(e.contentRect.width) || 640, h = Math.max(minH, Math.round(e.contentRect.height));
      setBox((b) => (b.w === w && b.h === h ? b : { w, h }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [minH]);
  return [ref, box] as const;
}

/* ---------- data states: loading, empty, error ---------- */

export type Status = "loading" | "ready" | "error";

/**
 * Demo data loading so every page shows its real states: "loading" for a moment, then "ready". Add ?state=error or
 * ?state=empty to the URL to see those. Replace with your fetch (SWR / React Query) and keep the same three states.
 */
export function useDemoStatus(ms = 650): { status: Status; empty: boolean; retry: () => void } {
  const [status, setStatus] = useState<Status>("loading");
  const [tick, setTick] = useState(0);
  const forced = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("state") : null;
  useEffect(() => {
    setStatus("loading");
    const t = setTimeout(() => setStatus(forced === "error" && tick === 0 ? "error" : "ready"), ms);
    return () => clearTimeout(t);
  }, [ms, tick, forced]);
  return { status, empty: forced === "empty", retry: () => setTick((n) => n + 1) };
}

export function Skeleton({ w = "100%", h = 12, r = 6 }: { w?: number | string; h?: number; r?: number }) {
  return <span className="ig-skeleton" style={{ width: w, height: h, borderRadius: r }} aria-hidden />;
}

export function EmptyState({ icon: Ic = I.Inbox, title, body, action }: { icon?: IconC; title: string; body?: ReactNode; action?: ReactNode }) {
  return (
    <div className="ig-state" role="status">
      <span className="ig-state-ico"><Ic size={18} /></span>
      <p className="ig-state-title">{title}</p>
      {body && <p className="ig-state-body">{body}</p>}
      {action}
    </div>
  );
}

export function ErrorState({ title = "We couldn't load this", body = "Check your connection and try again.", onRetry }: { title?: string; body?: string; onRetry?: () => void }) {
  return (
    <div className="ig-state" role="alert">
      <span className="ig-state-ico" data-tone="neg"><I.Alert size={18} /></span>
      <p className="ig-state-title">{title}</p>
      <p className="ig-state-body">{body}</p>
      {onRetry && <button className="ig-btn" onClick={onRetry}><I.Refresh size={14} /> Try again</button>}
    </div>
  );
}

/* ---------- charts (themeable: series colours come from --ig-accent and --ig-series-*) ---------- */

const SERIES = ["var(--ig-accent)", "var(--ig-series-2)", "var(--ig-series-3)", "var(--ig-series-4)", "var(--ig-series-5)"];
/** Round axis maximum and step (1, 2, 2.5 or 5 × 10^n), so ticks read 0, 200, 400… instead of 0, 127, 253. */
function niceScale(max: number, ticks = 4) {
  const raw = max / ticks || 1;
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * p).find((x) => x >= raw) ?? 10 * p;
  return { max: step * Math.ceil(max / step), step };
}
const fmt = (n: number) => (Math.abs(n) >= 1e6 ? (n / 1e6).toFixed(1) + "M" : Math.abs(n) >= 1e4 ? Math.round(n / 1e3) + "k" : Math.abs(n) >= 1e3 ? (n / 1e3).toFixed(1) + "k" : String(Math.round(n * 10) / 10));

/** Tiny trend line for KPI cards. */
export function Sparkline({ data, tone = "pos", w = 96, h = 32 }: { data: number[]; tone?: "pos" | "neg" | "accent"; w?: number; h?: number }) {
  const min = Math.min(...data), max = Math.max(...data);
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, h - 3 - ((v - min) / (max - min || 1)) * (h - 6)]);
  const d = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const c = tone === "accent" ? "var(--ig-accent)" : tone === "neg" ? "var(--ig-neg)" : "var(--ig-pos)";
  return (
    <svg width={w} height={h} viewBox={"0 0 " + w + " " + h} aria-hidden style={{ overflow: "visible", flexShrink: 0 }}>
      <path d={d + " L" + w + " " + h + " L0 " + h + " Z"} style={{ fill: c, opacity: 0.12 }} />
      <path d={d} fill="none" style={{ stroke: c }} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Trend over time: one or two series (the second dashed, for "previous period"), soft area, gridlines, axis labels
 * and a hover tooltip. Pass your own labels and numbers; `format` turns a value into text (e.g. v => "$" + v).
 */
export function AreaTrend({ labels, series, height = 240, format = fmt }: { labels: string[]; series: { name: string; data: number[]; dashed?: boolean }[]; height?: number; format?: (v: number) => string }) {
  const [hover, setHover] = useState<number | null>(null);
  const [fill, box] = useFill<HTMLDivElement>(height);
  const W = box.w, H = box.h, L = 44, B = 24, T = 8;
  const all = series.flatMap((s) => s.data);
  const scale = niceScale(Math.max(...all) * 1.05);
  const max = scale.max, min = Math.min(0, Math.min(...all));
  const x = (i: number) => L + (i / (labels.length - 1)) * (W - L - 8);
  const y = (v: number) => T + (1 - (v - min) / (max - min || 1)) * (H - T - B);
  const path = (d: number[]) => d.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1)).join(" ");
  const ticks = Array.from({ length: Math.round(max / scale.step) + 1 }, (_, i) => i * scale.step);
  const step = Math.ceil(labels.length / 8);
  const color = (k: number) => (series[k]?.dashed ? "var(--ig-faint)" : SERIES[k % SERIES.length]);
  return (
    <div className="ig-chart">
      <div ref={fill} className="ig-chart-box" style={{ minHeight: height }}>
      <svg viewBox={"0 0 " + W + " " + H} width={W} height={H} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} role="img" aria-label={series.map((s) => s.name).join(" and ") + " over time"}
        onMouseLeave={() => setHover(null)}
        onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); const px = ((e.clientX - r.left) / r.width) * W; setHover(Math.max(0, Math.min(labels.length - 1, Math.round(((px - L) / (W - L - 8)) * (labels.length - 1))))); }}>
        {ticks.map((t, i) => <g key={i}><line x1={L} x2={W - 8} y1={y(t)} y2={y(t)} style={{ stroke: "var(--ig-line)" }} strokeDasharray={i ? "3 3" : undefined} /><text x={L - 8} y={y(t) + 4} textAnchor="end" fontSize="11" style={{ fill: "var(--ig-faint)" }}>{format(t)}</text></g>)}
        {labels.map((l, i) => i % step === 0 && <text key={l + i} x={x(i)} y={H - 6} textAnchor="middle" fontSize="11" style={{ fill: "var(--ig-faint)" }}>{l}</text>)}
        {series[0] && <path d={path(series[0].data) + " L" + x(labels.length - 1) + " " + y(min) + " L" + x(0) + " " + y(min) + " Z"} style={{ fill: SERIES[0], opacity: 0.1 }} />}
        {series.map((s, k) => <path key={s.name} d={path(s.data)} fill="none" style={{ stroke: color(k) }} strokeWidth={s.dashed ? 1.4 : 2} strokeDasharray={s.dashed ? "4 4" : undefined} strokeLinejoin="round" />)}
        {hover !== null && <g><line x1={x(hover)} x2={x(hover)} y1={T} y2={H - B} style={{ stroke: "var(--ig-line)" }} />{series.map((s, k) => <circle key={s.name} cx={x(hover)} cy={y(s.data[hover])} r="4" style={{ fill: "var(--ig-surface)", stroke: color(k) }} strokeWidth="2" />)}</g>}
      </svg>
      {hover !== null && (
        <div className="ig-tip" style={{ left: (x(hover) / W) * 100 + "%" }}>
          <p className="ig-tip-head">{labels[hover]}</p>
          {series.map((s, k) => <p key={s.name} className="ig-tip-row"><span className="ig-tip-key" style={{ background: color(k) }} />{s.name}<b>{format(s.data[hover])}</b></p>)}
        </div>
      )}
      </div>
      {series.length > 1 && <div className="ig-legend">{series.map((s, k) => <span key={s.name}><i style={{ background: color(k) }} />{s.name}</span>)}</div>}
    </div>
  );
}

/** Bars per period (stacked when several series). Hover shows the values. */
export function BarTrend({ labels, series, height = 220, format = fmt }: { labels: string[]; series: { name: string; data: number[] }[]; height?: number; format?: (v: number) => string }) {
  const [hover, setHover] = useState<number | null>(null);
  const [fill, box] = useFill<HTMLDivElement>(height);
  const W = box.w, H = box.h, L = 40, B = 24, T = 8;
  const totals = labels.map((_, i) => series.reduce((s, x) => s + (x.data[i] ?? 0), 0));
  const scale = niceScale(Math.max(...totals) * 1.05 || 1);
  const max = scale.max;
  const bw = ((W - L - 8) / labels.length) * 0.56;
  const x = (i: number) => L + ((i + 0.5) / labels.length) * (W - L - 8) - bw / 2;
  const y = (v: number) => T + (1 - v / max) * (H - T - B);
  return (
    <div className="ig-chart">
      <div ref={fill} className="ig-chart-box" style={{ minHeight: height }}>
      <svg viewBox={"0 0 " + W + " " + H} width={W} height={H} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} role="img" aria-label={series.map((s) => s.name).join(", ") + " by period"} onMouseLeave={() => setHover(null)}>
        {Array.from({ length: Math.round(max / scale.step) + 1 }, (_, i) => i * scale.step).map((t) => <g key={t}><line x1={L} x2={W - 8} y1={y(t)} y2={y(t)} style={{ stroke: "var(--ig-line)" }} strokeDasharray={t ? "3 3" : undefined} /><text x={L - 8} y={y(t) + 4} textAnchor="end" fontSize="11" style={{ fill: "var(--ig-faint)" }}>{format(t)}</text></g>)}
        {labels.map((l, i) => {
          let acc = 0;
          return (
            <g key={l + i} onMouseEnter={() => setHover(i)} style={{ cursor: "default" }}>
              <rect x={x(i) - 4} y={T} width={bw + 8} height={H - T - B} fill="transparent" />
              {series.map((s, k) => { const v = s.data[i] ?? 0; const top = y(acc + v), h = y(acc) - top; acc += v; return <rect key={s.name} x={x(i)} y={top} width={bw} height={Math.max(0, h)} rx={k === series.length - 1 ? 4 : 0} style={{ fill: SERIES[k % SERIES.length], opacity: hover === null || hover === i ? 1 : 0.45 }} />; })}
              <text x={x(i) + bw / 2} y={H - 6} textAnchor="middle" fontSize="11" style={{ fill: hover === i ? "var(--ig-ink)" : "var(--ig-faint)" }}>{l}</text>
            </g>
          );
        })}
      </svg>
      {hover !== null && (
        <div className="ig-tip" style={{ left: ((x(hover) + bw / 2) / W) * 100 + "%" }}>
          <p className="ig-tip-head">{labels[hover]}</p>
          {series.map((s, k) => <p key={s.name} className="ig-tip-row"><span className="ig-tip-key" style={{ background: SERIES[k % SERIES.length] }} />{s.name}<b>{format(s.data[hover] ?? 0)}</b></p>)}
        </div>
      )}
      </div>
      {series.length > 1 && <div className="ig-legend">{series.map((s, k) => <span key={s.name}><i style={{ background: SERIES[k % SERIES.length] }} />{s.name}</span>)}</div>}
    </div>
  );
}

/** Share of a whole: donut with the total in the middle and a legend with values and percentages. */
export function Donut({ parts, center, format = fmt }: { parts: { name: string; value: number }[]; center?: string; format?: (v: number) => string }) {
  const [hover, setHover] = useState<number | null>(null);
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  let a0 = -Math.PI / 2;
  const R = 70, r = 48, C = 80;
  const arcs = parts.map((p) => {
    const a1 = a0 + (p.value / total) * Math.PI * 2;
    const big = a1 - a0 > Math.PI ? 1 : 0;
    const P2 = (a: number, rad: number) => (C + rad * Math.cos(a)).toFixed(2) + " " + (C + rad * Math.sin(a)).toFixed(2);
    const d = "M" + P2(a0, R) + " A" + R + " " + R + " 0 " + big + " 1 " + P2(a1 - 0.0001, R) + " L" + P2(a1 - 0.0001, r) + " A" + r + " " + r + " 0 " + big + " 0 " + P2(a0, r) + " Z";
    a0 = a1;
    return d;
  });
  const shown = hover === null ? null : parts[hover];
  return (
    <div className="ig-donut">
      <svg width="160" height="160" viewBox="0 0 160 160" role="img" aria-label={"Share: " + parts.map((p) => p.name + " " + Math.round((p.value / total) * 100) + "%").join(", ")}>
        {arcs.map((d, i) => <path key={i} d={d} style={{ fill: SERIES[i % SERIES.length], opacity: hover === null || hover === i ? 1 : 0.35 }} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} />)}
        <text x="80" y="76" textAnchor="middle" fontSize="20" fontWeight="600" style={{ fill: "var(--ig-ink)" }}>{shown ? Math.round((shown.value / total) * 100) + "%" : center ?? format(total)}</text>
        <text x="80" y="96" textAnchor="middle" fontSize="11" style={{ fill: "var(--ig-muted)" }}>{shown ? shown.name : "Total"}</text>
      </svg>
      <ul className="ig-donut-legend">
        {parts.map((p, i) => <li key={p.name} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}><i style={{ background: SERIES[i % SERIES.length] }} /><span>{p.name}</span><b>{format(p.value)}</b><em>{Math.round((p.value / total) * 100)}%</em></li>)}
      </ul>
    </div>
  );
}

/** Bars that show progress toward a goal or a ranking (top channels, plan usage…). */
export function BarList({ items, format = fmt }: { items: { name: string; value: number; max?: number }[]; format?: (v: number) => string }) {
  const max = Math.max(...items.map((i) => i.max ?? i.value)) || 1;
  return (
    <ul className="ig-barlist">
      {items.map((it) => <li key={it.name}><span className="ig-barlist-row"><span>{it.name}</span><b>{format(it.value)}</b></span><span className="ig-barlist-track"><span style={{ width: (it.value / (it.max ?? max)) * 100 + "%" }} /></span></li>)}
    </ul>
  );
}

/* ---------- auth (login / sign up) ---------- */

/** Sign-in and sign-up on the system's surface, with validation, a busy state and a working mode switch. */
export function AuthScreen({ brand, mode: initial = "sign-in", onSubmit }: { brand: string; mode?: "sign-in" | "sign-up"; onSubmit?: (v: { email: string; password: string; name?: string; mode: "sign-in" | "sign-up" }) => Promise<void> | void }) {
  const [mode, setMode] = useState(initial);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "sign-up" && name.trim().length < 2) return setError("Enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Enter a valid email address.");
    if (password.length < 8) return setError("Use at least 8 characters for the password.");
    setError(null); setBusy(true);
    try { await onSubmit?.({ email, password, name: mode === "sign-up" ? name : undefined, mode }); setDone(true); }
    catch (err) { setError(err instanceof Error ? err.message : "Something went wrong. Try again."); }
    finally { setBusy(false); }
  };
  return (
    <div className="ig-app ig-auth" data-layout="flat">
      <form className="ig-auth-card" onSubmit={submit} noValidate>
        <span className="ig-brand"><span className="ig-brand-mark" aria-hidden>{brand.slice(0, 1)}</span>{brand}</span>
        <h1 className="ig-title" style={{ marginTop: 20 }}>{mode === "sign-in" ? "Welcome back" : "Create your account"}</h1>
        <p className="ig-sub">{mode === "sign-in" ? "Log in to continue to " + brand + "." : "Start free. No card needed."}</p>
        {done ? (
          <div className="ig-state" role="status"><span className="ig-state-ico" data-tone="pos"><I.Check size={18} /></span><p className="ig-state-title">{mode === "sign-in" ? "You're signed in" : "Account created"}</p></div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
            {mode === "sign-up" && <label className="ig-label">Full name<input className="ig-field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>}
            <label className="ig-label">Email<input className="ig-field" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@company.com" /></label>
            <label className="ig-label">
              <span style={{ display: "flex", justifyContent: "space-between" }}>Password{mode === "sign-in" && <a href="#forgot" className="ig-link">Forgot password?</a>}</span>
              <input className="ig-field" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "sign-in" ? "current-password" : "new-password"} />
            </label>
            {error && <p role="alert" className="ig-error">{error}</p>}
            <button className="ig-primary" type="submit" disabled={busy} style={{ justifyContent: "center", width: "100%" }}>{busy ? "Please wait…" : mode === "sign-in" ? "Log in" : "Create account"}</button>
          </div>
        )}
        <p className="ig-sub" style={{ textAlign: "center", marginTop: 16 }}>
          {mode === "sign-in" ? "New here? " : "Already have an account? "}
          <button type="button" className="ig-link" onClick={() => { setMode(mode === "sign-in" ? "sign-up" : "sign-in"); setError(null); setDone(false); }}>{mode === "sign-in" ? "Create an account" : "Log in"}</button>
        </p>
      </form>
    </div>
  );
}

/* ---------- ready-made pages ---------- */

export type EntityRow = { id: string; name: string; owner: string; status: string; detail: string; metric: string; updated: string };
export type EntityMeta = { label: string; singular: string; detail: string; metric: string; statuses: [string, Tone][]; icon: IconC; /** column title for `owner`, or false to hide it (e.g. products) */ owner?: string | false };
const cap = (s: string) => s.slice(0, 1).toUpperCase() + s.slice(1);

/**
 * A full list page for one kind of thing (agents, invoices, customers…): header with a create action, status tabs,
 * search, sort, pagination, row menu, create modal, details drawer, and loading / empty / error states.
 */
export function EntityPage({ meta: m, rows, onAdd, onUpdate, onRemove, status = "ready", onRetry }: {
  meta: EntityMeta; rows: EntityRow[]; onAdd: (name: string) => void; onUpdate: (id: string, patch: Partial<EntityRow>) => void; onRemove: (id: string) => void; status?: Status; onRetry?: () => void;
}) {
  const toast = useToast();
  const Ic = m.icon;
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");
  const [open, setOpen] = useState<EntityRow | null>(null);
  const cur = open && rows.find((r) => r.id === open.id);
  const [first, second] = m.statuses;
  const tone = (s: string): Tone => m.statuses.find(([x]) => x === s)?.[1] ?? "neutral";
  const flip = (r: EntityRow) => r.status === first[0] ? second[0] : first[0];
  const create = () => { if (name.trim().length < 2) return; onAdd(name.trim()); setCreating(false); setName(""); toast(name.trim() + " created"); };
  return (
    <>
      <PageHeader title={m.label} sub={status === "ready" ? rows.length + " " + m.label.toLowerCase() + ", " + rows.filter((r) => r.status === first[0]).length + " " + first[0].toLowerCase() : "Loading…"}
        actions={<button className="ig-primary" onClick={() => setCreating(true)}><I.Plus size={16} /> New {m.singular}</button>} />
      <DataTable title={"All " + m.label.toLowerCase()} rows={rows} status={status} onRetry={onRetry} searchText={(r) => r.name + " " + r.owner + " " + r.detail} onRowClick={setOpen}
        empty={"No " + m.label.toLowerCase() + " yet"} emptyAction={<button className="ig-primary" onClick={() => setCreating(true)}><I.Plus size={16} /> New {m.singular}</button>}
        tabs={{ label: "Status", value: (r) => r.status, options: m.statuses.map(([s]) => s) }}
        columns={[
          { key: "name", label: cap(m.singular), render: (r) => <span className="ig-cell-main"><span className="ig-ico"><Ic size={15} /></span><span className="ig-strong">{r.name}</span></span>, sort: (r) => r.name },
          { key: "detail", label: m.detail, render: (r) => <span className="ig-muted">{r.detail}</span>, sort: (r) => r.detail },
          { key: "metric", label: m.metric, render: (r) => <span style={{ fontVariantNumeric: "tabular-nums" }}>{r.metric}</span>, sort: (r) => parseFloat(r.metric.replace(/[^\d.]/g, "")) || 0 },
          ...(m.owner === false ? [] : [{ key: "owner", label: m.owner ?? "Owner", render: (r: EntityRow) => r.owner, sort: (r: EntityRow) => r.owner }]),
          { key: "updated", label: "Updated", render: (r) => <span className="ig-muted">{r.updated}</span> },
          { key: "status", label: "Status", render: (r) => <Pill tone={tone(r.status)}>{r.status}</Pill> },
        ]}
        actions={(r) => [
          { label: "Open", icon: I.Eye, onClick: () => setOpen(r) },
          { label: "Set " + flip(r).toLowerCase(), icon: r.status === first[0] ? I.Pause : I.Play, onClick: () => { onUpdate(r.id, { status: flip(r) }); toast(r.name + " updated"); } },
          { label: "Delete", icon: I.Trash, danger: true, onClick: () => { onRemove(r.id); toast(r.name + " deleted"); } },
        ]} />
      {creating && (
        <Modal title={"New " + m.singular} onClose={() => setCreating(false)} footer={<><button className="ig-btn" onClick={() => setCreating(false)}>Cancel</button><button className="ig-primary" disabled={name.trim().length < 2} onClick={create}><I.Plus size={16} /> Create</button></>}>
          <label className="ig-label">Name<input className="ig-field" autoFocus value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && create()} placeholder={"Name this " + m.singular} /></label>
        </Modal>
      )}
      {cur && (
        <Drawer title={cur.name} sub={cap(m.singular)} onClose={() => setOpen(null)}
          footer={<><button className="ig-btn ig-danger" onClick={() => { onRemove(cur.id); setOpen(null); toast(cur.name + " deleted"); }}><I.Trash size={14} /> Delete</button><button className="ig-primary" onClick={() => { onUpdate(cur.id, { status: flip(cur) }); toast(cur.name + " updated"); }}>Set {flip(cur).toLowerCase()}</button></>}>
          <div><Pill tone={tone(cur.status)}>{cur.status}</Pill></div>
          <div><FieldRow label={m.detail} value={cur.detail} /><FieldRow label={m.metric} value={cur.metric} />{m.owner !== false && <FieldRow label={m.owner ?? "Owner"} value={cur.owner} />}<FieldRow label="Updated" value={cur.updated} /></div>
        </Drawer>
      )}
    </>
  );
}

/** Settings: sections (workspace, notifications, danger zone), unsaved-changes bar, save with confirmation. */
export function SettingsPage({ workspace }: { workspace: string }) {
  const toast = useToast();
  const initial = { ws: workspace, email: "team@company.com", tz: "utc", failures: true, weekly: false };
  const [v, setV] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [confirm, setConfirm] = useState(false);
  const dirty = JSON.stringify(v) !== JSON.stringify(saved);
  const set = <K extends keyof typeof v>(k: K, x: (typeof v)[K]) => setV((o) => ({ ...o, [k]: x }));
  return (
    <>
      <PageHeader title="Settings" sub="Workspace, notifications and account" actions={dirty ? <><button className="ig-btn" onClick={() => setV(saved)}>Discard</button><button className="ig-primary" onClick={() => { setSaved(v); toast("Settings saved"); }}><I.Check size={16} /> Save changes</button></> : undefined} />
      <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 720 }}>
        <Card title="Workspace" sub="How your workspace appears to your team">
          <div style={{ display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
            <label className="ig-label">Workspace name<input className="ig-field" value={v.ws} onChange={(e) => set("ws", e.target.value)} /></label>
            <label className="ig-label">Billing email<input className="ig-field" type="email" value={v.email} onChange={(e) => set("email", e.target.value)} /></label>
            <div className="ig-label">Time zone<Dropdown label="Time zone" value={v.tz} onChange={(x) => set("tz", x)} options={[{ id: "utc", label: "UTC" }, { id: "est", label: "New York (EST)" }, { id: "cet", label: "Berlin (CET)" }, { id: "bst", label: "Dhaka (BST)" }]} /></div>
          </div>
        </Card>
        <Card title="Notifications" sub="Email me when">
          <div className="ig-list-row"><span style={{ flex: 1 }}>Something fails</span><Switch on={v.failures} onChange={(x) => set("failures", x)} label="Email on failures" /></div>
          <div className="ig-list-row"><span style={{ flex: 1 }}>Every Monday, with a summary</span><Switch on={v.weekly} onChange={(x) => set("weekly", x)} label="Weekly summary" /></div>
        </Card>
        <Card title="Danger zone" sub="These actions can't be undone">
          <div className="ig-list-row"><span style={{ flex: 1 }}>Delete this workspace and all its data</span><button className="ig-btn ig-danger" onClick={() => setConfirm(true)}><I.Trash size={14} /> Delete workspace</button></div>
        </Card>
      </div>
      {confirm && (
        <Modal title="Delete workspace?" onClose={() => setConfirm(false)} footer={<><button className="ig-btn" onClick={() => setConfirm(false)}>Cancel</button><button className="ig-primary" style={{ background: "var(--ig-neg)" }} onClick={() => { setConfirm(false); toast("Deletion requested"); }}>Delete</button></>}>
          <p style={{ margin: 0, color: "var(--ig-body)" }}>Everything in {v.ws} will be removed for everyone. This can't be undone.</p>
        </Modal>
      )}
    </>
  );
}
