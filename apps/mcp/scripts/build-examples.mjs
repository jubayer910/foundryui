// Usage examples for the core (Loopo / shadcn-style) components, taken from the site's demos
// (apps/web/registry/demos.tsx), so agents see real props instead of guessing. → src/examples.generated.json
import { readFileSync, writeFileSync } from "node:fs";
const src = readFileSync(new URL("../../web/registry/demos.tsx", import.meta.url), "utf8");
const out = {};
const re = /^ {2}("?)([a-z0-9-]+)\1: \{\s*node: \(\) => ([\s\S]*?)(?:,\s*wide: true)?\s*\},?\s*$/gm;
for (const m of src.matchAll(re)) {
  let jsx = m[3].trim().replace(/^\(\s*/, "").replace(/\s*\)$/, "");
  jsx = jsx.replace(/^<div className=\{row\}>([\s\S]*)<\/div>$/, "$1").replace(/^<div className="[^"]*">([\s\S]*)<\/div>$/, "$1").trim();
  if (jsx.length > 8 && jsx.length < 1600) out[m[2]] = jsx;
}
writeFileSync(new URL("../src/examples.generated.json", import.meta.url), JSON.stringify(out, null, 1));
console.log("examples:", Object.keys(out).length);
