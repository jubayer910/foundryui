// Pass/fail gate for clean (shadcn-style) generated code. Reads the results.json that qa-clean.mjs writes.
//   node clean/gate.mjs <qa-clean out dir> [--json]
// A component passes when, against the Figma render:
//   score >= 99 and layout >= 99         (perceptual and 1/3-size match)
//   strict within 1.5 of the shipped code (no regression at 1x)
//   tileColor <= max(shipped + 4, 12)     (no small region changed colour: a wrong badge or status dot)
// Type-checking (tsc --strict in a shadcn project) and the visual check of the contact sheet are separate steps;
// docs/CODEGEN-QUALITY.md lists them. Nothing here swaps shipped files.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [dir] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const { results } = JSON.parse(readFileSync(join(dir, "results.json"), "utf8"));
const rows = results.map((r) => {
  const a = r.after, b = r.before, why = [];
  if (!a) return { ...r, pass: false, why: ["did not render"] };
  if (a.score < 99) why.push(`score ${a.score}`);
  if (a.layout < 99) why.push(`layout ${a.layout}`);
  if (a.strict < b.strict - 1.5) why.push(`strict ${a.strict} vs ${b.strict}`);
  if (a.tileColor > Math.max(b.tileColor + 4, 12)) why.push(`tile colour ${a.tileColor} vs ${b.tileColor} at ${a.tileColorAt}`);
  return { sys: r.sys, slug: r.slug, name: r.name, pass: why.length === 0, why, after: a, before: b, lines: r.lines };
});
const pass = rows.filter((r) => r.pass).length;
const summary = { total: rows.length, pass, rate: Math.round((pass / rows.length) * 1000) / 10 };
writeFileSync(join(dir, "gate.json"), JSON.stringify({ summary, rows }, null, 1));
if (process.argv.includes("--json")) console.log(JSON.stringify(summary));
else {
  console.log(`${pass}/${rows.length} pass (${summary.rate}%)`);
  const reasons = {};
  for (const r of rows) for (const w of r.why) { const k = w.split(" ")[0] + (w.startsWith("tile") ? " colour" : ""); reasons[k] = (reasons[k] || 0) + 1; }
  console.log("fail reasons:", JSON.stringify(reasons));
}
