#!/usr/bin/env node
/**
 * Publishes the Tailwind (shadcn-style) version of each generated component that passed the gate,
 * next to the plain version: out-clean/<sys>/<slug>.tsx → <web>/public/library-code/<sys>/<slug>.tailwind.tsx.
 * The plain <slug>.txt is never touched. code-gate.mjs puts the file behind a token (key "tw:<slug>").
 *
 * Gate: docs/codegen-quality/all-gate/verdicts.json, categories "pass" and "list-width" only.
 * Files that import shadcn ui components other than cn are left out (the token install doesn't ship them).
 * Usage: node clean/publish-tailwind.mjs [--web=<apps/web of the checkout to publish into>]
 */
import { readFileSync, writeFileSync, readdirSync, existsSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = join(HERE, "../../../..");
const WEB = process.argv.find((a) => a.startsWith("--web="))?.slice(6) ?? join(REPO, "apps/web");
const verdicts = JSON.parse(readFileSync(join(REPO, "docs/codegen-quality/all-gate/verdicts.json"), "utf8"));
const OK = new Set(["pass", "list-width"]);

let n = 0, skipped = 0;
const shipped = new Set();
for (const [slug, v] of Object.entries(verdicts)) {
  if (!OK.has(v.cat)) continue;
  const src = join(HERE, "../out-clean", v.sys, slug + ".tsx");
  const dir = join(WEB, "public/library-code", v.sys);
  if (!existsSync(src) || !existsSync(join(dir, slug + ".txt"))) { skipped++; continue; }
  let code = readFileSync(src, "utf8");
  if (/from "@\/components\/ui\//.test(code)) { skipped++; continue; }
  // second header line: what to install once
  code = code.replace(/\n/, `\n// Needs the ${v.sys} tokens once: npx shadcn@latest add https://ingotui.com/r/${v.sys}-tokens.json\n`);
  writeFileSync(join(dir, slug + ".tailwind.tsx"), code);
  shipped.add(v.sys + "/" + slug);
  n++;
}
// drop Tailwind files whose component no longer passes
for (const sys of readdirSync(join(WEB, "public/library-code"))) {
  const dir = join(WEB, "public/library-code", sys);
  if (!existsSync(dir) || sys.includes(".")) continue;
  for (const f of readdirSync(dir)) if (f.endsWith(".tailwind.tsx") && !shipped.has(sys + "/" + f.slice(0, -13))) rmSync(join(dir, f));
}
console.log("publish-tailwind:", n, "published,", skipped, "skipped");
