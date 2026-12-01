/**
 * Builds lib/v0-demos.generated.json: for every hand-built registry item with a demo in registry/demos.tsx, the
 * source of a Next.js page (app/page.tsx) that renders that demo. /r/v0/<slug>.json sends it to v0, so
 * "Open in v0" shows the component working instead of an empty project.
 * Run: node scripts/build-v0-demos.mts   (also part of `npm run registry`)
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const demosPath = join(root, "registry/demos.tsx");
const src = ts.createSourceFile(demosPath, readFileSync(demosPath, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

// export name -> registry file name ("Button" -> "button"), read from the component sources
const exportsOf: Record<string, string> = {};
for (const f of readdirSync(join(root, "registry/components"))) {
  if (!f.endsWith(".tsx") && !f.endsWith(".ts")) continue;
  const code = readFileSync(join(root, "registry/components", f), "utf8");
  for (const m of code.matchAll(/^export (?:function|const) (\w+)/gm)) exportsOf[m[1]] = f.replace(/\.tsx?$/, "");
}

// top-level consts the demos use (e.g. `row`), copied into each page that needs them
const consts: Record<string, string> = {};
let demos: ts.ObjectLiteralExpression | null = null;
src.forEachChild((n) => {
  if (!ts.isVariableStatement(n)) return;
  for (const d of n.declarationList.declarations) {
    if (!ts.isIdentifier(d.name) || !d.initializer) continue;
    if (d.name.text === "DEMOS" && ts.isObjectLiteralExpression(d.initializer)) demos = d.initializer;
    else consts[d.name.text] = "const " + d.name.text + " = " + d.initializer.getText(src) + ";";
  }
});
if (!demos) throw new Error("DEMOS not found in registry/demos.tsx");

const out: Record<string, string> = {};
for (const p of (demos as ts.ObjectLiteralExpression).properties) {
  if (!ts.isPropertyAssignment(p) || !ts.isObjectLiteralExpression(p.initializer)) continue;
  const slug = ts.isStringLiteral(p.name) ? p.name.text : p.name.getText(src);
  const node = p.initializer.properties.find((q) => ts.isPropertyAssignment(q) && q.name.getText(src) === "node") as ts.PropertyAssignment | undefined;
  if (!node || !ts.isArrowFunction(node.initializer)) continue;
  let body = node.initializer.body;
  while (ts.isParenthesizedExpression(body)) body = body.expression;
  const jsx = body.getText(src);
  const idents = new Set<string>();
  const walk = (n: ts.Node) => {
    if (ts.isIdentifier(n)) idents.add(n.text);
    n.forEachChild(walk);
  };
  walk(body);
  const byFile: Record<string, string[]> = {};
  for (const id of idents) if (exportsOf[id]) (byFile[exportsOf[id]] ??= []).push(id);
  const imports = Object.entries(byFile)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([f, names]) => "import { " + names.sort().join(", ") + ' } from "@/components/ingot/' + f + '";');
  const locals = Object.keys(consts).filter((c) => idents.has(c)).map((c) => consts[c]);
  out[slug] = [
    '"use client";',
    ...imports,
    "",
    ...locals,
    ...(locals.length ? [""] : []),
    "export default function Page() {",
    "  return (",
    '    <main className="flex min-h-screen items-center justify-center bg-fu-page p-8 font-fu text-fu-ink">',
    '      <div className="flex w-full max-w-3xl justify-center rounded-fu-lg border border-fu-line bg-fu-surface p-8 shadow-fu-card">',
    "        " + jsx.split("\n").map((l, i) => (i ? "  " + l : l)).join("\n"),
    "      </div>",
    "    </main>",
    "  );",
    "}",
    "",
  ].join("\n");
}

writeFileSync(join(root, "lib/v0-demos.generated.json"), JSON.stringify(out, null, 1));
console.log("v0 demos: " + Object.keys(out).length + " pages");
