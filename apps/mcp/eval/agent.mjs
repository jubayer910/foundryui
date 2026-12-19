// Real-agent eval: runs Claude Code headless (claude -p) against an Ingot MCP endpoint with a short user prompt,
// in an empty app folder, records every tool call it makes, then compiles what it wrote.
// Usage: node eval/agent.mjs --url http://localhost:8788/mcp --key fu_… --out <dir> --label before --only 01-saas
import { execSync, spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i > 0 ? process.argv[i + 1] : d; };
const URL_ = arg("url"), KEY = arg("key"), OUT = arg("out"), LABEL = arg("label", "agent"), only = arg("only"), model = arg("model", "sonnet");
const cases = JSON.parse(readFileSync(new URL("./cases.json", import.meta.url))).filter((c) => !only || only.split(",").includes(c.id));
const mcp = join(OUT, ".mcp-eval.json");
mkdirSync(OUT, { recursive: true });
writeFileSync(mcp, JSON.stringify({ mcpServers: { "ingot-ui": { type: "http", url: URL_, headers: { Authorization: "Bearer " + KEY } } } }));

const results = [];
for (const c of cases) {
  const dir = join(OUT, c.id);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  // the folder an agent starts in: an empty React 19 + TypeScript + Tailwind v4 app, "@/" = this folder
  writeFileSync(join(dir, "README.md"), "# App\n\nReact 19 + TypeScript + Tailwind CSS v4 (Vite). The `@/` import alias points at this folder. Pages go in `app/<name>/page.tsx` with a default export. Fonts are already loaded. Do not run npm install or a dev server.\n");
  const prompt = c.prompt + (/ingot/i.test(c.prompt) ? "" : ". Use Ingot UI.");
  const t0 = Date.now();
  const r = spawnSync("claude", ["-p", prompt, "--output-format", "stream-json", "--verbose", "--model", model, "--mcp-config", mcp, "--strict-mcp-config", "--permission-mode", "acceptEdits",
    "--allowedTools", "mcp__ingot-ui__*", "Bash(curl:*)", "Bash(mkdir:*)", "Bash(ls:*)", "Read", "Write", "Edit", "Glob", "Grep", "--max-turns", "40", "--max-budget-usd", "2"], { cwd: dir, encoding: "utf8", timeout: 15 * 60_000, maxBuffer: 1 << 28 });
  const events = (r.stdout || "").split("\n").filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
  const tools = [];
  for (const e of events) for (const b of e.message?.content ?? []) if (b.type === "tool_use") tools.push(b.name.replace("mcp__ingot-ui__", "ingot:") + (b.name === "Bash" ? " " + String(b.input?.command ?? "").slice(0, 60) : b.name === "Write" ? " " + b.input?.file_path?.replace(dir + "/", "") : ""));
  const final = events.filter((e) => e.type === "result").pop();
  // files the agent wrote
  const files = [];
  const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (/\.(tsx?|css)$/.test(f)) files.push(p.replace(dir + "/", "")); } };
  walk(dir);
  writeFileSync(join(dir, "tsconfig.json"), JSON.stringify({ compilerOptions: { target: "es2022", lib: ["es2022", "dom"], jsx: "react-jsx", module: "esnext", moduleResolution: "bundler", strict: true, skipLibCheck: true, noEmit: true, baseUrl: ".", paths: { "@/*": ["./*"] }, types: [] }, include: ["**/*.tsx", "**/*.ts"] }));
  let compiles = true, errs = [];
  try { execSync("npx tsc -p tsconfig.json", { cwd: dir, stdio: "pipe" }); } catch (e) { compiles = false; errs = String(e.stdout).split("\n").filter((l) => /error TS/.test(l)).slice(0, 4); }
  const page = files.find((f) => /page\.tsx$/.test(f));
  if (page) writeFileSync(join(dir, "Entry.tsx"), 'export { default } from "./' + page.replace(/\.tsx$/, "") + '";\n');
  const m = { id: c.id, prompt, seconds: Math.round((Date.now() - t0) / 1000), cost: final?.total_cost_usd ?? null, turns: final?.num_turns ?? null, tools, firstIngotTool: tools.find((t) => t.startsWith("ingot:")) ?? null, usedScaffold: tools.some((t) => t.startsWith("ingot:scaffold_screen")), ranSetup: tools.some((t) => /curl .*\/kit\//.test(t)), ranAudit: tools.some((t) => t.startsWith("ingot:audit_ui")), files, page, compiles, errs, summary: (final?.result ?? "").slice(0, 400) };
  results.push(m);
  console.log(c.id, "|", m.seconds + "s", "| $" + (m.cost ?? "?"), "| tools:", tools.length, "| scaffold:", m.usedScaffold, "| setup:", m.ranSetup, "| audit:", m.ranAudit, "| compiles:", compiles, "| page:", page);
  console.log("   ", tools.join(" → ").slice(0, 600));
}
mkdirSync(new URL("./results/", import.meta.url), { recursive: true });
writeFileSync(new URL("./results/agent-" + LABEL + ".json", import.meta.url), JSON.stringify(results, null, 2));
