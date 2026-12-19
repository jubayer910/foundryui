// Ingot MCP eval: runs eval/cases.json against an MCP endpoint the way an agent following the server instructions
// would, writes each result into <out>/<id>/ as its own tiny app, compiles it, and records objective metrics.
// Usage: node eval/run.mjs --url http://localhost:8788/mcp --key fu_… --out ~/Documents/ingot-mcp-preview/src/eval --label baseline
import { execSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const URL_ = arg("url", "http://localhost:8788/mcp"), KEY = arg("key"), OUT = arg("out"), LABEL = arg("label", "run");
const only = arg("only");
const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url))).filter((c) => !only || only.split(",").includes(c.id));

let rpc = 0;
async function call(name, args) {
  let r;
  for (let i = 0; i < 4; i++) {
    try { r = await fetch(URL_, { method: "POST", headers: { authorization: "Bearer " + KEY, "content-type": "application/json", accept: "application/json, text/event-stream" }, body: JSON.stringify({ jsonrpc: "2.0", id: ++rpc, method: "tools/call", params: { name, arguments: args } }) }); break; }
    catch (e) { if (i === 3) throw e; await new Promise((x) => setTimeout(x, 1500)); }
  }
  const j = await r.json();
  const blocks = j.result?.content ?? [];
  const textOut = blocks.filter((b) => b.type === "text").map((b) => b.text).join("\n");
  return { raw: JSON.stringify(j), text: textOut, images: blocks.filter((b) => b.type === "image").length };
}
const tryJson = (t) => { try { return JSON.parse(t); } catch { return null; } };

function writeCase(dir, files, entry) {
  rmSync(dir, { recursive: true, force: true });
  for (const f of files) { const p = join(dir, f.path); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, f.content ?? ""); }
  writeFileSync(join(dir, "Entry.tsx"), entry);
  // components use Tailwind v4 + the token files: one entry stylesheet like a real project's globals.css
  const css = files.filter((f) => f.path.endsWith(".css") && !f.path.includes("/shell/")).map((f) => '@import "./' + f.path + '";').join("\n");
  writeFileSync(join(dir, "entry.css"), '@import "tailwindcss";\n' + css + "\n");
  writeFileSync(join(dir, "tsconfig.json"), JSON.stringify({ compilerOptions: { target: "es2022", lib: ["es2022", "dom"], jsx: "react-jsx", module: "esnext", moduleResolution: "bundler", strict: true, skipLibCheck: true, noEmit: true, baseUrl: ".", paths: { "@/*": ["./*"] }, types: [] }, include: ["**/*.tsx", "**/*.ts"] }));
}

function compile(dir) {
  try { execSync("npx tsc -p " + JSON.stringify(join(dir, "tsconfig.json")), { stdio: "pipe", cwd: dir }); return { ok: true, errors: 0, first: null }; }
  catch (e) { const out = String(e.stdout || e.stderr); const errs = out.split("\n").filter((l) => /error TS/.test(l)); return { ok: false, errors: errs.length, first: errs.slice(0, 3) }; }
}

const results = [];
for (const c of cases) {
  const t0 = Date.now();
  let calls = [], files = [], entry = "", note = "", setupCmd = null, usage = null, importLine = null, o_kind = c.kind === "component" ? "component" : "dashboard";
  if (c.kind === "screen") {
    const r = await call("scaffold_screen", { description: c.prompt, name: c.name });
    calls.push({ tool: "scaffold_screen", chars: r.raw.length, images: r.images });
    const o = tryJson(r.text);
    if (o?.page) {
      files = [...(o.files ?? []), { path: "page.tsx", content: o.page.content }];
      entry = 'export { default } from "./page";\n';
      note = (o.system?.slug ?? "") + " | " + (o.app?.sidebar ?? []).join(", ");
      setupCmd = o.setup?.run ?? null;
      o_kind = o.app?.kind ?? "dashboard";
    } else note = "no page: " + r.text.slice(0, 160);
  } else {
    const s = await call("search_components", { query: c.prompt, limit: 5 });
    calls.push({ tool: "search_components", chars: s.raw.length, images: s.images });
    const hits = tryJson(s.text) ?? [];
    const top = Array.isArray(hits) ? hits[0] : hits.matches?.[0];
    if (top) {
      const g = await call("get_component_code", { slug: top.slug });
      calls.push({ tool: "get_component_code", chars: g.raw.length, images: g.images });
      const o = tryJson(g.text);
      files = Array.isArray(o) ? o : o?.files ?? [];
      usage = o?.usage ?? null; importLine = o?.import ?? null;
      const main = files.find((f) => f.path.includes(top.slug)) ?? files.find((f) => /export (function|\{)/.test(f.content ?? "") && !/utils|icons|chart-kit|tokens|\.css$/.test(f.path)) ?? files[0];
      const exported = main ? [...(main.content ?? "").matchAll(/export (?:function|const) (\w+)|export \{ (\w+)/g)].map((m) => m[1] ?? m[2]) : [];
      const want = top.slug.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join("");
      const name = exported.find((n) => n === want) ?? exported[0] ?? "C";
      if (usage && importLine) entry = importLine.replace('"@/', '"./') + '\nimport "./entry.css";\nexport default function E() { return <div style={{ padding: 32, display: "flex", gap: 16 }}>' + usage + '</div>; }\n';
      else entry = main ? 'import { ' + name + ' } from "./' + main.path.replace(/\.tsx?$/, "") + '";\n' + 'import "./entry.css";\n' + '\nexport default function E() { return <div style={{ padding: 32 }}><' + name + ' /></div>; }\n' : "export default function E() { return null; }\n";
      note = top.slug;
    }
  }
  const dir = join(OUT, c.id);
  writeCase(dir, files, entry);
  // large files come as {download, command}: run them like an agent would
  for (const f of files) if (f.command && !f.content) { try { execSync(f.command, { cwd: dir, stdio: "pipe" }); } catch (e) { note += " | download failed"; } }
  if (setupCmd) { try { execSync(setupCmd, { cwd: dir, stdio: "pipe" }); } catch (e) { note += " | setup failed"; } }
  const comp = compile(dir);
  const page = files.find((f) => f.path === "page.tsx")?.content ?? files.map((f) => f.content).join("\n");
  const all = files.map((f) => f.content ?? "").join("\n");
  const m = {
    id: c.id, prompt: c.prompt, ms: Date.now() - t0, note,
    biggestResponseChars: Math.max(0, ...calls.map((x) => x.chars)), totalChars: calls.reduce((s, x) => s + x.chars, 0), calls,
    overAgentLimit: calls.some((x) => x.chars / 4 > 25000), overWarn: calls.some((x) => x.chars / 4 > 10000),
    compiles: comp.ok, compileErrors: comp.errors, firstErrors: comp.first,
    shell: /AppShell|ig-sidebar|<aside|Sidebar/.test(all),
    charts: (page.match(/<(CapsuleBars|LineHighlight|Donut|StackedBlocks|PillMeter|RankedList|HatchTrackList|AreaTrend|BarTrend|BarList|\w*Chart\w*|Fit)\b/g) ?? []).length,
    states: ["loading|skeleton", "empty|nothing here|no \\w+ yet", "error|try again|failed to load"].filter((p) => new RegExp(p, "i").test(page)).length,
    entityCountKpis: (page.match(/label=\{?"(Total|Active) \w+"/g) ?? []).length,
    darkAware: /data-theme=\{?["']dark|defaultTheme="dark"|theme(?:\.dark|: ?["']dark)|dark: true|\.dark\b/.test(page.split("\n").filter((l) => !/^\s*(\*|\/\/|\/\*)/.test(l)).join("\n")),
    kind: o_kind,
  };
  results.push(m);
  console.log(c.id.padEnd(16), (m.compiles ? "compiles" : "FAILS(" + m.compileErrors + ")").padEnd(12), ("max " + Math.round(m.biggestResponseChars / 4) + " tok").padEnd(14), "shell", m.shell ? "y" : "n", " charts", m.charts, " states", m.states + "/3", " entity-KPIs", m.entityCountKpis, " ", note.slice(0, 60));
}
mkdirSync(new URL("./results/", import.meta.url), { recursive: true });
writeFileSync(new URL("./results/" + LABEL + ".json", import.meta.url), JSON.stringify(results, null, 2));
console.log("saved eval/results/" + LABEL + ".json");
