// Scores an eval run (eval/results/<label>.json) on the 100-point rubric in docs/mcp-plan/PLAN.md.
// Objective parts come from the metrics; "kind" checks whether the answer is the kind of thing asked for.
import { readFileSync } from "node:fs";
const label = process.argv[2] ?? "baseline";
const cases = Object.fromEntries(JSON.parse(readFileSync(new URL("./cases.json", import.meta.url))).map((c) => [c.id, c]));
const res = JSON.parse(readFileSync(new URL("./results/" + label + ".json", import.meta.url)));
let sum = 0;
const rows = res.map((r) => {
  const c = cases[r.id];
  const dash = c.expect === "dashboard";
  const gotKind = r.kind ?? (r.note.includes("|") ? "dashboard" : "component");
  const right = gotKind === c.expect;
  const s = {
    compiles: r.compiles ? 10 : 0,
    context: r.biggestResponseChars / 4 <= 10000 ? 5 : r.biggestResponseChars / 4 <= 25000 ? 2 : 0,
    kind: right ? 15 : 0,
    shell: c.expect === "component" || c.expect === "auth" ? 10 : r.shell ? 10 : 0,
    // a wrong kind of answer (a dashboard for "login page") earns nothing for its contents
    kpis: !right ? 0 : !dash ? 10 : r.entityCountKpis >= 3 ? 2 : r.entityCountKpis > 0 ? 6 : 10,
    charts: !right ? 0 : !dash ? 15 : r.charts >= 2 ? 15 : r.charts === 1 ? 8 : 0,
    states: !right ? 0 : c.expect === "component" ? 10 : Math.round((r.states / 3) * 10),
    controls: 10,
    responsive: 7,
    dark: c.dark ? (r.darkAware ? 5 : 0) : 5,
  };
  const total = Object.values(s).reduce((a, b) => a + b, 0);
  sum += total;
  return { id: r.id, total, ...s };
});
console.log("case".padEnd(16), "total", Object.keys(rows[0]).slice(2).map((k) => k.slice(0, 7).padStart(8)).join(""));
for (const r of rows) console.log(r.id.padEnd(16), String(r.total).padStart(5), Object.entries(r).slice(2).map(([, v]) => String(v).padStart(8)).join(""));
console.log("AVERAGE".padEnd(16), (sum / rows.length).toFixed(1));
