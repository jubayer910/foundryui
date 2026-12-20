// node --test test/   (needs the jscodeshift dev dependency)
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile, mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { codemodsBetween, parseVersion, runCodemods } from "../lib/migrate.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const { applyTransform } = require("jscodeshift/dist/testUtils");
const transform = require("../codemods/loopo/2.0.0/badge-tone-to-variant.cjs");
const fixture = (n) => readFile(join(HERE, "fixtures", n), "utf8");

test("badge-tone-to-variant: renames tone on the Ingot Badge only", async () => {
  const out = applyTransform(transform, {}, { source: await fixture("badge-tone.input.tsx"), path: "x.tsx" }, { parser: "tsx" });
  assert.equal(out + "\n", await fixture("badge-tone.output.tsx"));
});

test("badge-tone-to-variant: leaves files without the Ingot Badge untouched", () => {
  const src = `import { Badge } from "@chakra-ui/react";\nexport const A = () => <Badge tone="x" />;\n`;
  // jscodeshift's applyTransform returns "" when the transform skips a file
  assert.equal(applyTransform(transform, {}, { source: src, path: "y.tsx" }, { parser: "tsx" }), "");
});

test("badge-tone-to-variant: is idempotent", async () => {
  const once = applyTransform(transform, {}, { source: await fixture("badge-tone.input.tsx"), path: "x.tsx" }, { parser: "tsx" });
  // a second run finds nothing left to change (the tone+variant case is reported, not rewritten)
  assert.equal(applyTransform(transform, {}, { source: once, path: "x.tsx" }, { parser: "tsx" }), "");
});

test("migrate picks codemods by system and version range", async () => {
  assert.deepEqual((await codemodsBetween("loopo", "1.1.0", "2.0.0")).map((c) => c.id), ["loopo-badge-tone-to-variant"]);
  assert.deepEqual(await codemodsBetween("loopo", "2.0.0", "3.0.0"), []);
  assert.deepEqual(await codemodsBetween("montra", "1.0.0", "2.0.0"), []);
  assert.deepEqual(parseVersion("loopo@1"), { system: "loopo", version: "1.0.0" });
  assert.deepEqual(parseVersion("v1.1"), { system: undefined, version: "1.1.0" });
});

test("runCodemods rewrites a project in place, skips node_modules, and --dry writes nothing", async () => {
  const dir = await mkdtemp(join(tmpdir(), "ingot-migrate-"));
  await mkdir(join(dir, "src"), { recursive: true });
  await mkdir(join(dir, "node_modules/x"), { recursive: true });
  const input = await fixture("badge-tone.input.tsx");
  await writeFile(join(dir, "src/statuses.tsx"), input);
  await writeFile(join(dir, "node_modules/x/badge.tsx"), input);
  const mods = await codemodsBetween("loopo", "1.1.0", "2.0.0");

  const dry = await runCodemods(mods, { cwd: dir, dry: true, log: () => {} });
  assert.deepEqual(dry.changed.map((c) => c.file), ["src/statuses.tsx"]);
  assert.equal(await readFile(join(dir, "src/statuses.tsx"), "utf8"), input);

  const real = await runCodemods(mods, { cwd: dir, log: () => {} });
  assert.equal(real.changed.length, 1);
  assert.equal(await readFile(join(dir, "src/statuses.tsx"), "utf8"), await fixture("badge-tone.output.tsx"));
  assert.equal(await readFile(join(dir, "node_modules/x/badge.tsx"), "utf8"), input);
  assert.match(real.reports.join("\n"), /has both tone and variant/);
});
