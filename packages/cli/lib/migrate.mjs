/**
 * `ingotui migrate <from> <to>`: runs the jscodeshift codemods between two versions of a system.
 *
 * Codemods ship with the CLI (codemods/index.json). Each one is a standard jscodeshift transform, so
 * it also runs on its own with `npx jscodeshift -t <file> --parser=tsx <paths>`.
 * jscodeshift is loaded from your project, then from the CLI's own install; if neither has it, the
 * runner hands over to `npx jscodeshift@17`.
 */
import { readFile, readdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { cmpVer } from "./hash.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
export const CODEMODS = join(HERE, "../codemods");
const EXTS = new Set([".tsx", ".ts", ".jsx", ".js", ".mjs", ".cjs"]);
const SKIP = new Set(["node_modules", ".next", ".git", "dist", "build", ".open-next", ".wrangler", "out", "coverage"]);

/** "loopo@1.1.0" | "1.1.0" | "1" → { system?, version: "1.1.0" | "1.0.0" } */
export function parseVersion(s) {
  const [a, b] = String(s).includes("@") ? String(s).split("@") : [undefined, String(s)];
  const v = b.replace(/^v/, "").split(".");
  if (!/^\d+$/.test(v[0] ?? "")) throw new Error(`not a version: ${s}`);
  return { system: a, version: [v[0], v[1] ?? "0", v[2] ?? "0"].join(".") };
}

export async function listCodemods() {
  return JSON.parse(await readFile(join(CODEMODS, "index.json"), "utf8")).codemods;
}

/** Codemods for `system` with from < version <= to, oldest first. */
export async function codemodsBetween(system, from, to) {
  return (await listCodemods())
    .filter((c) => c.system === system && cmpVer(c.version, from) > 0 && cmpVer(c.version, to) <= 0)
    .sort((a, b) => cmpVer(a.version, b.version));
}

async function walk(p, out) {
  let entries;
  try {
    entries = await readdir(p, { withFileTypes: true });
  } catch {
    if (EXTS.has(extname(p))) out.push(p);
    return out;
  }
  for (const e of entries) {
    if (SKIP.has(e.name) || e.name.startsWith(".")) continue;
    const full = join(p, e.name);
    if (e.isDirectory()) await walk(full, out);
    else if (EXTS.has(extname(e.name)) && !e.name.endsWith(".d.ts")) out.push(full);
  }
  return out;
}

function loadJscodeshift(cwd) {
  for (const base of [join(resolve(cwd), "package.json"), import.meta.url]) {
    try {
      return createRequire(base)("jscodeshift");
    } catch {}
  }
  return null;
}

/**
 * Runs codemods over files. Returns { files, changed: [{file, codemod}], reports }.
 * options: { cwd, paths, dry, log }
 */
export async function runCodemods(codemods, { cwd = ".", paths = ["."], dry = false, log = console.log } = {}) {
  const files = [];
  for (const p of paths) await walk(resolve(cwd, p), files);
  const result = { files: files.length, changed: [], reports: [] };
  if (!codemods.length) return result;
  const jscodeshift = loadJscodeshift(cwd);

  if (!jscodeshift) {
    // No jscodeshift installed anywhere: the same transforms through the jscodeshift CLI.
    for (const c of codemods) {
      log(`→ ${c.id} (npx jscodeshift)`);
      const args = ["--yes", "jscodeshift@17", "-t", join(CODEMODS, c.file), "--parser=tsx", "--extensions=tsx,ts,jsx,js", "--ignore-pattern=**/node_modules/**", ...(dry ? ["--dry", "--print"] : []), ...paths];
      execFileSync("npx", args, { cwd, stdio: "inherit" });
    }
    result.viaCli = true;
    return result;
  }

  const req = createRequire(import.meta.url);
  for (const c of codemods) {
    const transform = req(join(CODEMODS, c.file));
    const j = jscodeshift.withParser(transform.parser ?? "tsx");
    const api = { jscodeshift: j, j, stats: () => {}, report: (m) => result.reports.push(String(m).split(resolve(cwd) + "/").join("")) };
    for (const file of files) {
      const source = await readFile(file, "utf8");
      let out;
      try {
        out = transform({ path: file, source }, api, {});
      } catch (e) {
        result.reports.push(`${relative(cwd, file)}: ${c.id} could not parse (${String(e.message).split("\n")[0]})`);
        continue;
      }
      if (out == null || out === source) continue;
      result.changed.push({ file: relative(cwd, file), codemod: c.id });
      if (!dry) await writeFile(file, out);
    }
  }
  return result;
}
