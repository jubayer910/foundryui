/**
 * scaffold_screen's dashboard writer. From any brief, even a vague one ("make me a CRM dashboard"), it writes a whole
 * working app on the chosen system's shell kit: sidebar pages named after what the product manages, an overview
 * (KPI cards, a main visual, a side list, a small activity table), a working list page per entity (status tabs,
 * search, sort, pagination, row menu, create modal, details drawer) and a settings page. Pure string building, no I/O.
 */

export type Entity = {
  key: string; label: string; singular: string; icon: string;
  statuses: [string, "pos" | "neg" | "warn" | "info" | "neutral"][];
  seeds: string[]; detail: string; metric: string;
};

const E = (key: string, label: string, singular: string, icon: string, statuses: Entity["statuses"], seeds: string[], detail: string, metric: string): Entity => ({ key, label, singular, icon, statuses, seeds, detail, metric });

/** What a product manages, matched from the brief. Order = priority when the sidebar has few slots. */
const ENTITIES: [RegExp, Entity][] = [
  [/agent|\bai\b|assistant|bot/, E("agents", "Agents", "agent", "Robot", [["Active", "pos"], ["Paused", "neutral"], ["Error", "neg"]], ["Orchestrator", "Research Agent", "Support Agent", "Data Agent", "Writer Agent", "QA Reviewer", "Billing Agent", "Scheduler"], "Model", "Runs")],
  [/automat|workflow|trigger|pipeline|flow/, E("automations", "Automations", "automation", "Bolt", [["On", "pos"], ["Off", "neutral"], ["Failing", "neg"]], ["Triage new tickets", "Weekly report", "Research brief on request", "Follow up on leads", "Sync new signups", "Nightly cleanup"], "Trigger", "Runs")],
  [/connect|integrat|tool|api|plugin/, E("integrations", "Integrations", "integration", "PlugConnected", [["Connected", "pos"], ["Available", "neutral"], ["Error", "neg"]], ["Slack", "GitHub", "Gmail", "Notion", "Postgres", "Stripe", "Zendesk", "HubSpot"], "Scope", "Calls")],
  [/customer|client|crm|contact|lead|account/, E("customers", "Customers", "customer", "Users", [["Active", "pos"], ["Trial", "info"], ["At risk", "warn"], ["Churned", "neg"]], ["Northwind Labs", "Acme Robotics", "Lumen Health", "Orbit Freight", "Kestrel Studio", "Halcyon Bank", "Pine & Co", "Vela Systems"], "Plan", "MRR")],
  [/deal|pipeline|opportunit|sales/, E("deals", "Deals", "deal", "Target", [["Open", "info"], ["Won", "pos"], ["Lost", "neg"]], ["Northwind renewal", "Acme expansion", "Lumen pilot", "Orbit annual", "Kestrel upgrade", "Halcyon enterprise"], "Stage", "Value")],
  [/invoice|billing|payment|transaction|expense|spend|finance/, E("invoices", "Invoices", "invoice", "FileText", [["Paid", "pos"], ["Pending", "warn"], ["Overdue", "neg"]], ["INV-2041", "INV-2040", "INV-2039", "INV-2038", "INV-2037", "INV-2036", "INV-2035"], "Customer", "Amount")],
  [/campaign|newsletter|email|marketing|subscriber/, E("campaigns", "Campaigns", "campaign", "Mail", [["Sent", "pos"], ["Scheduled", "info"], ["Draft", "neutral"]], ["Spring launch", "Weekly digest", "Win-back offer", "Product update", "Webinar invite", "Onboarding series"], "Audience", "Opens")],
  [/order|product|inventory|store|shop|ecommerce/, E("orders", "Orders", "order", "Database", [["Fulfilled", "pos"], ["Processing", "info"], ["Refunded", "neutral"], ["Failed", "neg"]], ["#10482", "#10481", "#10480", "#10479", "#10478", "#10477", "#10476"], "Customer", "Total")],
  [/project|task|issue|sprint|ticket/, E("projects", "Projects", "project", "LayoutGrid", [["On track", "pos"], ["At risk", "warn"], ["Blocked", "neg"], ["Done", "neutral"]], ["Website relaunch", "Mobile app v2", "Data warehouse", "Billing migration", "Help center", "Onboarding flow"], "Lead", "Progress")],
  [/security|threat|incident|vulnerab|risk|complian/, E("incidents", "Incidents", "incident", "Shield", [["Open", "neg"], ["Investigating", "warn"], ["Resolved", "pos"]], ["Leaked API key", "Unusual login", "Prompt injection", "Expired certificate", "Public bucket", "Admin role change"], "Severity", "Assets")],
  [/team|member|people|employee|hr\b/, E("team", "Team", "member", "Users", [["Active", "pos"], ["Invited", "info"], ["Suspended", "neg"]], ["Priya Nair", "Leo Martins", "Hana Sato", "Omar Haddad", "Ava Chen", "Sam Rivera"], "Role", "Seats")],
  [/report|analytic|insight|metric/, E("reports", "Reports", "report", "Reports", [["Ready", "pos"], ["Scheduled", "info"], ["Draft", "neutral"]], ["Weekly summary", "Monthly revenue", "Usage by team", "Retention", "Funnel", "Quarterly review"], "Schedule", "Views")],
  [/run|log|history|activity|event|job/, E("runs", "Runs", "run", "ActivityI", [["Running", "info"], ["Completed", "pos"], ["Failed", "neg"]], ["R-2318", "R-2317", "R-2316", "R-2315", "R-2314", "R-2313", "R-2312"], "Source", "Duration")],
];
const FALLBACK = [ENTITIES[11][1], ENTITIES[3][1], ENTITIES[8][1]];

const OWNERS = ["Priya Nair", "Leo Martins", "Hana Sato", "Omar Haddad", "Ava Chen", "Sam Rivera"];
const WHEN = ["2 min ago", "18 min ago", "1 h ago", "3 h ago", "Yesterday", "2 days ago", "Last week", "Nov 28"];

/** What a typical product of each kind manages, used to fill the sidebar when the brief is short. */
const PRESETS: [RegExp, string[]][] = [
  [/agent|agentic|\bai\b|llm|copilot|assistant/, ["agents", "automations", "integrations", "runs"]],
  [/automat|workflow|no-?code|zap/, ["automations", "runs", "integrations", "team"]],
  [/crm|sales|lead|pipeline/, ["customers", "deals", "campaigns", "reports"]],
  [/newsletter|email|marketing|campaign|subscriber|audience/, ["campaigns", "customers", "automations", "reports"]],
  [/financ|bank|invoice|billing|accounting|expense|spend|payment|fintech/, ["invoices", "customers", "reports", "team"]],
  [/e-?commerce|store|shop|order|inventory|retail/, ["orders", "customers", "reports", "campaigns"]],
  [/project|task|agile|sprint|issue|kanban/, ["projects", "team", "reports", "integrations"]],
  [/security|threat|soc|vulnerab|complian|risk/, ["incidents", "integrations", "reports", "team"]],
  [/support|helpdesk|ticket|customer service/, ["projects", "customers", "automations", "reports"]],
  [/saas|analytics|admin|dashboard/, ["customers", "reports", "invoices", "team"]],
];

/** How many pages the brief asks for ("3-4 features" counts Overview), or null when it doesn't say. */
export function requestedPages(brief: string): number | null {
  const m = brief.toLowerCase().match(/(\d)\s*(?:-|to|or)?\s*(\d)?\s*(?:features?|items?|links?|pages?|menus?|tabs?|sections?)/);
  return m ? Number(m[2] ?? m[1]) : null;
}

/**
 * Sidebar entities for a brief: the things it names first, then what that kind of product usually manages
 * (so a one-line prompt still gets a full app), then generic fallbacks. `count` excludes Overview and Settings.
 */
export function entitiesFor(brief: string, count: number): Entity[] {
  const d = brief.toLowerCase();
  const byKey = Object.fromEntries(ENTITIES.map(([, e]) => [e.key, e]));
  const named = ENTITIES.filter(([re]) => re.test(d)).map(([, e]) => e);
  const preset = (PRESETS.find(([re]) => re.test(d))?.[1] ?? []).map((k) => byKey[k]);
  const seen = new Set<string>();
  const out: Entity[] = [];
  for (const e of [...named, ...preset, ...FALLBACK]) if (e && !seen.has(e.key) && out.length < count) { seen.add(e.key); out.push(e); }
  return out;
}

function rowsFor(e: Entity, n = 8) {
  return e.seeds.slice(0, n).map((name, i) => ({
    id: e.key + "-" + (i + 1),
    name,
    owner: OWNERS[i % OWNERS.length],
    status: e.statuses[i % 5 === 3 ? Math.min(2, e.statuses.length - 1) : i % 4 === 2 ? 1 : 0][0],
    detail: e.detail === "Model" ? ["GPT-4.1", "Claude Sonnet", "Llama 3.1 70B"][i % 3] : e.detail === "Trigger" ? ["Every day 09:00", "On new ticket", "On Slack message", "Every Monday"][i % 4] : e.detail === "Plan" ? ["Pro", "Team", "Enterprise", "Starter"][i % 4] : e.detail === "Severity" ? ["High", "Critical", "Medium", "Low"][i % 4] : e.detail === "Stage" ? ["Proposal", "Negotiation", "Discovery", "Closed"][i % 4] : e.detail === "Customer" ? ["Northwind Labs", "Acme Robotics", "Lumen Health", "Orbit Freight"][i % 4] : e.detail === "Audience" ? ["All subscribers", "Trial users", "Churned", "Paid"][i % 4] : e.detail === "Scope" ? ["Read", "Read and write", "Admin", "Read"][i % 4] : e.detail === "Role" ? ["Admin", "Editor", "Viewer", "Editor"][i % 4] : e.detail === "Lead" ? OWNERS[(i + 2) % 6] : e.detail === "Schedule" ? ["Weekly", "Monthly", "Daily", "On demand"][i % 4] : ["Web", "API", "Schedule", "Manual"][i % 4],
    metric: e.metric === "MRR" || e.metric === "Amount" || e.metric === "Total" || e.metric === "Value" ? "$" + (((i * 37) % 9) * 1240 + 860).toLocaleString("en-US") : e.metric === "Progress" ? ((i * 23) % 80) + 15 + "%" : e.metric === "Duration" ? ((i * 17) % 90) + 8 + "s" : String(((i * 131) % 900) + 40),
    updated: WHEN[i % WHEN.length],
  }));
}

const ICON_OK = new Set(["Robot", "Bolt", "PlugConnected", "Users", "Target", "FileText", "Mail", "Database", "LayoutGrid", "Shield", "Reports", "ActivityI", "LayoutDashboard", "Settings"]);

export type ShellTheme = { layout: "frame" | "panel" | "flat"; rail: boolean; railOnly?: boolean; dark: boolean; fontLink: string };
export type Visual = { name: string; importPath: string; label: string };

/** The page file: AppShell + Overview + one working page per entity + Settings. */
export function dashboardPage(opts: { name: string; brief: string; systemName: string; theme: ShellTheme; entities: Entity[]; minimal: boolean; smallTable: boolean; visual?: Visual }) {
  const { name, brief, systemName, theme, entities, minimal, visual } = opts;
  const brand = name.replace(/[^\w &-]/g, "").trim() || "Dashboard";
  const main = entities[0];
  const side = entities[1] ?? entities[0];
  // Bottom table: the product's stream of work (runs, deals, orders, invoices…), never a settings-like list.
  const FLOW = ["runs", "deals", "orders", "invoices", "incidents", "campaigns", "projects", "customers", "agents", "automations", "reports", "team", "integrations"];
  const activity = FLOW.map((k) => entities.find((e) => e.key === k)).find((e) => e && e !== main && e !== side) ?? entities.find((e) => e !== main) ?? main;
  // Switches only where on/off means something.
  const toggles = new Set(["agents", "automations", "integrations", "team", "reports"]).has(side.key);
  const data = Object.fromEntries(entities.map((e) => [e.key, rowsFor(e)]));
  const meta = Object.fromEntries(entities.map((e) => [e.key, { label: e.label, singular: e.singular, detail: e.detail, metric: e.metric, statuses: e.statuses, icon: ICON_OK.has(e.icon) ? e.icon : "LayoutGrid" }]));
  const kpiCount = minimal ? 3 : 4;
  const J = (v: unknown) => JSON.stringify(v, null, 2);
  return `"use client";
/**
 * ${brand}: built with the Ingot UI MCP (scaffold_screen) on the ${systemName} shell.
 * Brief: ${JSON.stringify(brief.slice(0, 200))}
 * Every control works. The rows below are demo data: replace them with your API and rename anything to fit the product.
 */
import { useState } from "react";
import { AppShell, PageHeader, Card, KpiCard, DataTable, Pill, Dropdown, Switch, Modal, Drawer, FieldRow, Fit, useToast, Icons as I, type IconC, type NavItem, type Tone } from "@/components/ingot/shell/kit";
import "@/components/ingot/shell/shell.css";
import "@/components/ingot/shell/theme.css";
${visual ? `// ${systemName} visual from the Ingot library (fixed size, matched to its Figma original).\nimport { ${visual.name} } from "${visual.importPath}";\n` : ""}
type Row = { id: string; name: string; owner: string; status: string; detail: string; metric: string; updated: string };
type Kind = ${entities.map((e) => JSON.stringify(e.key)).join(" | ")};

const ICON = I as unknown as Record<string, IconC>;
const META: Record<Kind, { label: string; singular: string; detail: string; metric: string; statuses: [string, Tone][]; icon: string }> = ${J(meta)};

const DATA: Record<Kind, Row[]> = ${J(data)};

const NAV: NavItem[] = [
  { id: "overview", label: "Overview", icon: I.LayoutDashboard },
${entities.map((e) => `  { id: "${e.key}", label: META.${e.key}.label, icon: ICON[META.${e.key}.icon] },`).join("\n")}
];
const FOOTER: NavItem[] = [{ id: "settings", label: "Settings", icon: I.Settings }];
const tone = (k: Kind, s: string): Tone => META[k].statuses.find(([x]) => x === s)?.[1] ?? "neutral";
const RANGES = [{ id: "7d", label: "Last 7 days" }, { id: "30d", label: "Last 30 days" }, { id: "90d", label: "Last 90 days" }] as const;

export default function ${brand.replace(/\W/g, "") || "Dashboard"}Page() {
  const [page, setPage] = useState<"overview" | "settings" | Kind>("overview");
  const [rows, setRows] = useState(DATA);
  const update = (k: Kind, id: string, patch: Partial<Row>) => setRows((r) => ({ ...r, [k]: r[k].map((x) => (x.id === id ? { ...x, ...patch } : x)) }));
  const remove = (k: Kind, id: string) => setRows((r) => ({ ...r, [k]: r[k].filter((x) => x.id !== id) }));
  const add = (k: Kind, name: string) => setRows((r) => ({ ...r, [k]: [{ id: k + "-" + Date.now(), name, owner: "You", status: META[k].statuses[0][0], detail: r[k][0]?.detail ?? "", metric: "0", updated: "Just now" }, ...r[k]] }));
  const nav = NAV.map((n) => (n.id in META ? { ...n, badge: rows[n.id as Kind].length } : n));
  return (
    <AppShell brand=${JSON.stringify(brand)} layout="${theme.layout}"${theme.rail ? " rail" : ""}${theme.railOnly ? " railOnly" : ""} nav={nav} footer={FOOTER} page={page} onNavigate={(id) => setPage(id as typeof page)}
      user={{ name: "Priya Nair", email: "priya@company.com", initials: "PN" }}
      notifications={[
        { id: 1, title: ${JSON.stringify(cap(main.singular) + " needs attention")}, body: ${JSON.stringify(data[main.key][3]?.name + " changed to " + main.statuses[main.statuses.length - 1][0].toLowerCase() + ".")}, time: "12 min ago", tone: "neg" },
        { id: 2, title: ${JSON.stringify("New " + side.singular)}, body: ${JSON.stringify(data[side.key][0]?.name + " was added by Leo Martins.")}, time: "1 h ago", tone: "info" },
      ]}
      commands={[${entities.map((e) => `{ id: "new-${e.key}", label: "New ${e.singular}", icon: I.Plus, run: () => setPage("${e.key}") }`).join(", ")}]}>
      {page === "overview" && <Overview rows={rows} update={update} go={(k) => setPage(k)} />}
      {page === "settings" && <Settings />}
      {page !== "overview" && page !== "settings" && <ListPage kind={page} rows={rows[page]} add={add} update={update} remove={remove} />}
    </AppShell>
  );
}

function Overview({ rows, update, go }: { rows: Record<Kind, Row[]>; update: (k: Kind, id: string, p: Partial<Row>) => void; go: (k: Kind) => void }) {
  const toast = useToast();
  const [range, setRange] = useState<(typeof RANGES)[number]["id"]>("7d");
  const k = range === "7d" ? 1 : range === "30d" ? 4.2 : 12.6;
  const compare = "vs. previous " + RANGES.find((r) => r.id === range)!.label.replace("Last ", "");
  return (
    <>
      <PageHeader title="Overview" sub={${JSON.stringify("Everything across your " + entities.map((e) => e.label.toLowerCase()).slice(0, 3).join(", ") + ".")}}
        actions={<>
          <Dropdown label="Date range" value={range} onChange={setRange} icon={I.Calendar} options={[...RANGES]} />
          <button className="ig-primary" onClick={() => go("${main.key}")}><I.Plus size={16} /> New ${main.singular}</button>
        </>} />
      <div className="ig-kpis" style={{ ["--ig-kpi-cols" as string]: ${kpiCount} }}>
${entities.slice(0, kpiCount).map((e, i) => `        <KpiCard icon={ICON[META.${e.key}.icon]} label=${JSON.stringify(i === 0 ? "Active " + e.label.toLowerCase() : "Total " + e.label.toLowerCase())} value={String(Math.round(rows.${e.key}.length * ${i === 0 ? 1 : 3} * k))} delta="${["+12.4%", "+4.1%", "-2.3%", "+8.0%"][i]}" compare={compare}
          rows={META.${e.key}.statuses.slice(0, 3).map(([s]) => ({ label: s, value: rows.${e.key}.filter((r) => r.status === s).length }))} />`).join("\n")}
${entities.length < kpiCount ? Array.from({ length: kpiCount - entities.length }, (_, i) => `        <KpiCard icon={I.Gauge} label="${["Success rate", "Avg response time", "Uptime"][i]}" value="${["97.6", "1.24", "99.9"][i]}" unit="${["%", "s", "%"][i]}" delta="${["+0.8 pts", "-0.21s", "+0.1 pts"][i]}" good="${i === 1 ? "down" : "up"}" compare={compare} rows={[{ label: "p50", value: "${["96%", "0.87s", "100%"][i]}" }, { label: "p95", value: "${["91%", "2.60s", "99.7%"][i]}" }, { label: "Worst day", value: "Tue" }]} />`).join("\n") : ""}
      </div>
      <div className="ig-grid-2">
${visual
  ? `        <Fit><${visual.name} /></Fit>`
  : `        <Card title=${JSON.stringify("Top " + main.label.toLowerCase())} sub=${JSON.stringify("By " + main.metric.toLowerCase())} action={<button className="ig-ghost" onClick={() => go("${main.key}")}>View all <I.ChevronRight size={14} /></button>}>
          {rows.${main.key}.slice(0, 5).map((r) => (
            <div className="ig-list-row" key={r.id}>
              <span className="ig-ico">{(() => { const Ic = ICON[META.${main.key}.icon]; return <Ic size={15} />; })()}</span>
              <div style={{ flex: 1, minWidth: 0 }}><p className="ig-strong" style={{ margin: 0 }}>{r.name}</p><p className="ig-muted" style={{ margin: "2px 0 0", fontSize: 12 }}>{r.detail}, {r.updated}</p></div>
              <span className="ig-muted" style={{ fontVariantNumeric: "tabular-nums" }}>{r.metric}</span>
              <Pill tone={tone("${main.key}", r.status)}>{r.status}</Pill>
            </div>
          ))}
        </Card>`}
        <Card title=${JSON.stringify(side.label)} sub=${JSON.stringify(toggles ? "Turn " + side.label.toLowerCase() + " on or off" : "Latest " + side.label.toLowerCase())} action={<button className="ig-ghost" onClick={() => go("${side.key}")}>View all <I.ChevronRight size={14} /></button>}>
          {rows.${side.key}.slice(0, 4).map((r) => {
${toggles ? `            const on = r.status === META.${side.key}.statuses[0][0];` : ""}
            return (
              <div className="ig-list-row" key={r.id}>
                <span className="ig-ico">{(() => { const Ic = ICON[META.${side.key}.icon]; return <Ic size={15} />; })()}</span>
                <div style={{ flex: 1, minWidth: 0 }}><p className="ig-strong" style={{ margin: 0, overflow: "hidden", textOverflow: "ellipsis" }}>{r.name}</p><p className="ig-muted" style={{ margin: "2px 0 0", fontSize: 12 }}>{r.detail}, {r.updated}</p></div>
${toggles ? `                <Switch on={on} label={(on ? "Turn off " : "Turn on ") + r.name} onChange={(v) => { update("${side.key}", r.id, { status: v ? META.${side.key}.statuses[0][0] : META.${side.key}.statuses[1][0] }); toast(r.name + (v ? " turned on" : " turned off")); }} />` : `                <span className="ig-muted" style={{ fontVariantNumeric: "tabular-nums" }}>{r.metric}</span>
                <Pill tone={tone("${side.key}", r.status)}>{r.status}</Pill>`}
              </div>
            );
          })}
        </Card>
      </div>
      <DataTable title=${JSON.stringify("Recent " + activity.label.toLowerCase())} rows={rows.${activity.key}} pageSize={5} searchText={(r) => r.name + " " + r.owner}
        tabs={{ label: "Status", value: (r) => r.status, options: META.${activity.key}.statuses.map(([s]) => s) }}
        columns={[
          { key: "name", label: ${JSON.stringify(cap(activity.singular))}, render: (r) => <span className="ig-strong">{r.name}</span>, sort: (r) => r.name },
          { key: "detail", label: META.${activity.key}.detail, render: (r) => <span className="ig-muted">{r.detail}</span> },
          { key: "owner", label: "Owner", render: (r) => r.owner, sort: (r) => r.owner },
          { key: "updated", label: "Updated", render: (r) => <span className="ig-muted">{r.updated}</span> },
          { key: "status", label: "Status", render: (r) => <Pill tone={tone("${activity.key}", r.status)}>{r.status}</Pill> },
        ]}
        actions={(r) => [
          { label: "Open", icon: I.Eye, onClick: () => go("${activity.key}") },
          { label: "Mark " + META.${activity.key}.statuses[0][0].toLowerCase(), icon: I.Check, onClick: () => { update("${activity.key}", r.id, { status: META.${activity.key}.statuses[0][0] }); toast(r.name + " updated"); }, hidden: r.status === META.${activity.key}.statuses[0][0] },
        ]} />
    </>
  );
}

function ListPage({ kind, rows, add, update, remove }: { kind: Kind; rows: Row[]; add: (k: Kind, n: string) => void; update: (k: Kind, id: string, p: Partial<Row>) => void; remove: (k: Kind, id: string) => void }) {
  const toast = useToast();
  const m = META[kind];
  const Ic = ICON[m.icon];
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");
  const [open, setOpen] = useState<Row | null>(null);
  const cur = open && rows.find((r) => r.id === open.id);
  const [first, second] = m.statuses;
  const create = () => { if (name.trim().length < 2) return; add(kind, name.trim()); setCreating(false); setName(""); toast(name.trim() + " created"); };
  return (
    <>
      <PageHeader title={m.label} sub={rows.length + " " + m.label.toLowerCase() + ", " + rows.filter((r) => r.status === first[0]).length + " " + first[0].toLowerCase()}
        actions={<button className="ig-primary" onClick={() => setCreating(true)}><I.Plus size={16} /> New {m.singular}</button>} />
      <DataTable title={"All " + m.label.toLowerCase()} rows={rows} searchText={(r) => r.name + " " + r.owner + " " + r.detail} onRowClick={setOpen}
        tabs={{ label: "Status", value: (r) => r.status, options: m.statuses.map(([s]) => s) }}
        columns={[
          { key: "name", label: m.singular[0].toUpperCase() + m.singular.slice(1), render: (r) => <span className="ig-cell-main"><span className="ig-ico"><Ic size={15} /></span><span className="ig-strong">{r.name}</span></span>, sort: (r) => r.name },
          { key: "detail", label: m.detail, render: (r) => <span className="ig-muted">{r.detail}</span>, sort: (r) => r.detail },
          { key: "metric", label: m.metric, render: (r) => <span style={{ fontVariantNumeric: "tabular-nums" }}>{r.metric}</span>, sort: (r) => parseFloat(r.metric.replace(/[^\\d.]/g, "")) || 0 },
          { key: "owner", label: "Owner", render: (r) => r.owner, sort: (r) => r.owner },
          { key: "updated", label: "Updated", render: (r) => <span className="ig-muted">{r.updated}</span> },
          { key: "status", label: "Status", render: (r) => <Pill tone={tone(kind, r.status)}>{r.status}</Pill> },
        ]}
        actions={(r) => [
          { label: "Open", icon: I.Eye, onClick: () => setOpen(r) },
          { label: r.status === first[0] ? "Set " + second[0].toLowerCase() : "Set " + first[0].toLowerCase(), icon: r.status === first[0] ? I.Pause : I.Play, onClick: () => { update(kind, r.id, { status: r.status === first[0] ? second[0] : first[0] }); toast(r.name + " updated"); } },
          { label: "Delete", icon: I.Trash, danger: true, onClick: () => { remove(kind, r.id); toast(r.name + " deleted"); } },
        ]} />
      {creating && (
        <Modal title={"New " + m.singular} onClose={() => setCreating(false)} footer={<><button className="ig-btn" onClick={() => setCreating(false)}>Cancel</button><button className="ig-primary" disabled={name.trim().length < 2} onClick={create}><I.Plus size={16} /> Create</button></>}>
          <label className="ig-label">Name<input className="ig-field" autoFocus value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && create()} placeholder={"Name this " + m.singular} /></label>
        </Modal>
      )}
      {cur && (
        <Drawer title={cur.name} sub={m.singular[0].toUpperCase() + m.singular.slice(1)} onClose={() => setOpen(null)}
          footer={<><button className="ig-btn ig-danger" onClick={() => { remove(kind, cur.id); setOpen(null); toast(cur.name + " deleted"); }}><I.Trash size={14} /> Delete</button><button className="ig-primary" onClick={() => { update(kind, cur.id, { status: cur.status === first[0] ? second[0] : first[0] }); toast(cur.name + " updated"); }}>{cur.status === first[0] ? "Set " + second[0].toLowerCase() : "Set " + first[0].toLowerCase()}</button></>}>
          <div><Pill tone={tone(kind, cur.status)}>{cur.status}</Pill></div>
          <div><FieldRow label={m.detail} value={cur.detail} /><FieldRow label={m.metric} value={cur.metric} /><FieldRow label="Owner" value={cur.owner} /><FieldRow label="Updated" value={cur.updated} /></div>
        </Drawer>
      )}
    </>
  );
}

function Settings() {
  const toast = useToast();
  const [ws, setWs] = useState(${JSON.stringify(brand)});
  const [alerts, setAlerts] = useState({ failures: true, weekly: false });
  return (
    <>
      <PageHeader title="Settings" sub="Workspace and notifications" />
      <Card style={{ maxWidth: 640 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <label className="ig-label">Workspace name<input className="ig-field" value={ws} onChange={(e) => setWs(e.target.value)} /></label>
          <div className="ig-label">Email me when
            <span style={{ display: "flex", justifyContent: "space-between", fontWeight: 400 }}>Something fails<Switch on={alerts.failures} onChange={(v) => setAlerts((a) => ({ ...a, failures: v }))} label="Email on failures" /></span>
            <span style={{ display: "flex", justifyContent: "space-between", fontWeight: 400 }}>Every Monday, with a summary<Switch on={alerts.weekly} onChange={(v) => setAlerts((a) => ({ ...a, weekly: v }))} label="Weekly summary" /></span>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end" }}><button className="ig-primary" onClick={() => toast("Settings saved")}><I.Check size={16} /> Save changes</button></div>
        </div>
      </Card>
    </>
  );
}
`;
}

const cap = (s: string) => s.slice(0, 1).toUpperCase() + s.slice(1);
