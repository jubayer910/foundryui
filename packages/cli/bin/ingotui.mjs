#!/usr/bin/env node
/**
 * ingot-ui CLI — add Ingot UI components to your project and keep them current.
 *   npx ingotui init                     tokens + theme bridge + cx + icons
 *   npx ingotui add kpi-card donut       components and their dependencies (recorded in ingot.json)
 *   npx ingotui list                     everything available
 *   npx ingotui diff [slug…]             what changed upstream since the version you copied
 *   npx ingotui update [slug…]           take the latest version of unedited components
 *   npx ingotui migrate <from> <to>      run the codemods for breaking changes between two versions
 *   add … --vue / init --vue             Vue 3 versions (pilot: the Loopo set and the most-used components)
 * Env: INGOT_URL (default https://ingotui.com), INGOT_DIR (default ".")
 */
import { mkdir, writeFile, readFile, readdir, access } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { execSync } from "node:child_process";
import { hashFiles, cmpVer } from "../lib/hash.mjs";
import { unifiedDiff } from "../lib/diff.mjs";
import { readLock, writeLock } from "../lib/lock.mjs";
import { codemodsBetween, parseVersion, runCodemods } from "../lib/migrate.mjs";

const SITE = (process.env.INGOT_URL ?? "https://ingotui.com").replace(/\/$/, "");
const ROOT = process.env.INGOT_DIR ?? ".";
const [, , cmd, ...args] = process.argv;
const has = (f) => args.includes("--" + f);
const optVal = (f) => { const i = args.indexOf("--" + f); return i > -1 ? args[i + 1] : undefined; };
const force = has("force");
const vue = has("vue");
const names = args.filter((a, i) => !a.startsWith("--") && !["--system"].includes(args[i - 1]));

const color = process.stdout.isTTY && !has("no-color") && !process.env.NO_COLOR;
const paint = (code) => (s) => (color ? "\x1b[" + code + "m" + s + "\x1b[0m" : String(s));
const c = { dim: paint(2), ok: paint(32), bold: paint(1), red: paint(31), warn: paint(33) };

async function get(path) {
  const r = await fetch(SITE + path);
  if (!r.ok) throw new Error(r.status === 404 ? "not found: " + path : "HTTP " + r.status + " for " + path);
  return r.json();
}

// A component from the generated library: free systems need no account; Pro ones report "locked".
async function fromLibrary(slug) {
  const r = await fetch(SITE + "/api/code?slug=" + encodeURIComponent(slug) + (vue ? "&framework=vue" : ""));
  if (!r.ok) return null;
  const d = await r.json();
  if (d.locked) return { locked: true };
  if (!d.codeUrl) return null;
  const code = await (await fetch(new URL(d.codeUrl, SITE))).text();
  const fn = (code.match(vue ? /name: "(\w+)"/ : /export function (\w+)\(/) || [])[1] || slug;
  return { system: slug.split("-")[0], files: [{ target: "components/ingot/" + slug.split("-")[0] + "/" + fn + (vue ? ".vue" : ".tsx"), content: code }] };
}

/** Latest files of a component: a hand-built registry item (/r) or a generated library one. */
async function fetchItem(name) {
  try {
    const item = await get((vue ? "/r/vue/" : "/r/") + name + ".json");
    return { ...item, system: item.meta?.system ?? "loopo" };
  } catch (e) {
    const lib = await fromLibrary(name).catch(() => null);
    if (lib) return lib;
    if (vue) throw new Error("no Vue version yet. Ask for one at " + SITE + "/components/" + name + " (Want this in Vue?)");
    throw e;
  }
}

const manifests = new Map();
/** public/versions/<system>.json: version, releases and each component's hash history. */
async function manifest(system) {
  if (!manifests.has(system)) manifests.set(system, get("/versions/" + system + ".json").catch(() => null));
  return manifests.get(system);
}

const exists = (p) => access(p).then(() => true, () => false);
const readLocal = async (target) => ({ target, content: await readFile(join(ROOT, target), "utf8").catch(() => null) });

async function add(slugs) {
  const seen = new Set();
  const deps = new Set();
  const queue = [...slugs];
  const lock = await readLock(ROOT);
  while (queue.length) {
    const s = queue.shift();
    const name = s.startsWith("http") ? s.split("/").pop().replace(/\.json$/, "") : s;
    if (seen.has(name)) continue;
    seen.add(name);
    let item;
    try {
      item = await fetchItem(name);
    } catch (e) {
      console.log(c.red("✗ " + name) + c.dim(" — " + e.message));
      continue;
    }
    if (item.locked) {
      console.log(c.red("✗ " + name) + c.dim(" — a Pro component: add it through the Ingot MCP with your API key, or copy it from " + SITE + "/components/" + name));
      continue;
    }
    (item.dependencies ?? []).forEach((d) => deps.add(d));
    queue.push(...(item.registryDependencies ?? []));
    let current = true;
    for (const f of item.files) {
      const out = join(ROOT, f.target);
      if ((await exists(out)) && !force) {
        if ((await readFile(out, "utf8")) !== f.content) current = false;
        console.log(c.dim("• skip " + f.target + " (exists, use --force)"));
        continue;
      }
      await mkdir(dirname(out), { recursive: true });
      await writeFile(out, f.content);
      console.log(c.ok("✓ ") + f.target);
    }
    // record what was written, so `diff` and `update` know the version you have
    const m = await manifest(item.system);
    const hash = hashFiles(item.files);
    if (current && m?.components[name]) lock.components[name] = { system: item.system, version: m.components[name].v, hash, files: item.files.map((f) => f.target) };
  }
  await writeLock(ROOT, lock);
  if (deps.size) {
    const list = [...deps].join(" ");
    console.log("\n" + c.bold("npm install " + list));
    if (has("install")) execSync("npm install " + list, { stdio: "inherit", cwd: ROOT });
  }
}

/** Files under components/ingot and styles/ingot that match a released version, for projects without ingot.json. */
async function adoptUnlocked(lock) {
  const files = [];
  const walk = async (d) => {
    for (const e of await readdir(join(ROOT, d), { withFileTypes: true }).catch(() => [])) {
      const p = join(d, e.name);
      if (e.isDirectory()) await walk(p);
      else if (/\.(tsx?|css)$/.test(e.name)) files.push(p);
    }
  };
  await walk("components/ingot");
  await walk("styles/ingot");
  const locked = new Set(Object.values(lock.components).flatMap((x) => x.files));
  const loose = files.filter((f) => !locked.has(f));
  if (!loose.length) return 0;
  const systems = [...new Set(["loopo", ...loose.map((f) => f.split("/")[2]).filter((s) => s && !s.includes("."))])];
  let found = 0;
  for (const sys of systems) {
    const m = await manifest(sys);
    if (!m) continue;
    for (const [slug, comp] of Object.entries(m.components)) {
      if (lock.components[slug] || !comp.files.some((f) => loose.includes(f))) continue;
      const local = await Promise.all(comp.files.map(readLocal));
      if (local.some((f) => f.content == null)) continue;
      const h = hashFiles(local);
      const hit = comp.history.find(([, hh]) => hh === h);
      if (!hit) continue;
      lock.components[slug] = { system: sys, version: hit[0], hash: h, files: comp.files };
      found++;
    }
  }
  return found;
}

/** For each locked component: where it stands against the latest release. */
async function status(lock, only) {
  const rows = [];
  for (const [slug, entry] of Object.entries(lock.components)) {
    if (only.length && !only.includes(slug)) continue;
    const m = await manifest(entry.system);
    const comp = m?.components[slug];
    const local = await Promise.all(entry.files.map(readLocal));
    const missing = local.filter((f) => f.content == null).map((f) => f.target);
    const edited = !missing.length && hashFiles(local) !== entry.hash;
    if (!m || !comp) { rows.push({ slug, entry, unknown: true, local, missing, edited }); continue; }
    const releases = m.releases.filter((r) => cmpVer(r.version, entry.version) > 0 && cmpVer(r.version, comp.v) <= 0).reverse();
    rows.push({ slug, entry, comp, m, local, missing, edited, outdated: comp.h !== entry.hash && !comp.removed, releases });
  }
  return rows;
}

function printChanges(r) {
  for (const rel of r.releases) {
    const ch = rel.changed.find((x) => x.slug === r.slug);
    const lines = [...(rel.breaking ?? []).filter((b) => b.startsWith(r.slug + ":") || !b.includes(":")).map((b) => c.red("breaking: ") + b), ...(ch?.notes ?? []).map((n) => n.subject + c.dim(" (" + n.hash + ", " + n.date + ")"))];
    if (!lines.length && !ch) continue;
    console.log("  " + c.bold(rel.version) + c.dim(" · " + rel.date));
    for (const l of lines.length ? lines : ["updated"]) console.log("    " + l);
  }
}

async function diffCmd() {
  const lock = await readLock(ROOT);
  const adopted = await adoptUnlocked(lock);
  if (adopted) {
    console.log(c.dim(`Found ${adopted} Ingot file(s) without ingot.json and matched them to released versions.`) + (has("save") ? c.ok(" Saved to ingot.json.") : c.dim(" Add --save to record them.")) + "\n");
    if (has("save")) await writeLock(ROOT, lock);
  }
  const rows = await status(lock, names);
  if (!rows.length) return console.log("No Ingot components recorded here yet. Add some with " + c.bold("npx ingotui add <slug>") + ", or run diff where components/ingot lives.");
  let outdated = 0;
  for (const r of rows) {
    const tag = r.entry.system + "@" + r.entry.version;
    if (r.unknown) { console.log(c.warn("? " + r.slug) + c.dim(" " + tag + " — not in the " + r.entry.system + " release manifest")); continue; }
    const editedNote = r.edited ? c.warn(" (edited by you)") : r.missing.length ? c.warn(" (missing: " + r.missing.join(", ") + ")") : "";
    if (!r.outdated) { console.log(c.ok("✓ " + r.slug) + c.dim(" " + tag + " — up to date") + editedNote); continue; }
    outdated++;
    console.log(c.bold("↑ " + r.slug) + " " + c.dim(tag) + " → " + c.ok(r.entry.system + "@" + r.comp.v) + editedNote);
    printChanges(r);
    if (has("stat")) continue;
    let latest;
    try {
      latest = await fetchItem(r.slug);
    } catch (e) {
      console.log(c.dim("    (could not fetch the latest code: " + e.message + ")"));
      continue;
    }
    if (latest.locked) { console.log(c.dim("    Pro code: see it on " + SITE + "/components/" + r.slug + " or through the Ingot MCP")); continue; }
    for (const f of latest.files) {
      const mine = r.local.find((l) => l.target === f.target)?.content ?? "";
      const d = unifiedDiff(mine, f.content, { from: f.target + " (yours)", to: f.target + " (" + r.comp.v + ")", color });
      if (d.text) console.log("\n" + d.text.split("\n").map((l) => "    " + l).join("\n") + "\n");
    }
  }
  console.log("\n" + (outdated ? `${outdated} of ${rows.length} component(s) have updates. ` + c.bold("npx ingotui update " + rows.filter((r) => r.outdated).map((r) => r.slug).join(" ")) : `All ${rows.length} component(s) are up to date.`));
}

async function updateCmd() {
  const lock = await readLock(ROOT);
  if (await adoptUnlocked(lock)) await writeLock(ROOT, lock);
  const rows = (await status(lock, names)).filter((r) => r.outdated);
  if (!rows.length) return console.log("Everything is up to date.");
  const migrations = new Map();
  for (const r of rows) {
    if (r.edited && !force) {
      console.log(c.warn("• skip " + r.slug) + c.dim(" — you edited it. See " + c.bold("npx ingotui diff " + r.slug) + ", or --force to overwrite your changes."));
      continue;
    }
    const latest = await fetchItem(r.slug).catch((e) => ({ error: e.message }));
    if (latest.error || latest.locked) { console.log(c.red("✗ " + r.slug) + c.dim(" — " + (latest.error ?? "Pro code: update it through the Ingot MCP"))); continue; }
    for (const f of latest.files) {
      await mkdir(dirname(join(ROOT, f.target)), { recursive: true });
      await writeFile(join(ROOT, f.target), f.content);
    }
    lock.components[r.slug] = { ...r.entry, version: r.comp.v, hash: hashFiles(latest.files), files: latest.files.map((f) => f.target) };
    console.log(c.ok("✓ " + r.slug) + c.dim(" " + r.entry.version + " → " + r.comp.v));
    if (r.releases.some((x) => x.breaking?.length || x.codemods?.length)) migrations.set(r.entry.system, [r.entry.version, r.comp.v]);
  }
  await writeLock(ROOT, lock);
  for (const [sys, [from, to]] of migrations) console.log("\n" + c.warn("Breaking changes in " + sys + " " + from + " → " + to + ". Update your own code with ") + c.bold(`npx ingotui migrate ${sys}@${from} ${sys}@${to}`));
}

async function migrateCmd() {
  const [fromArg, toArg, ...paths] = names;
  if (!fromArg || !toArg) return console.log("usage: npx ingotui migrate <from> <to> [paths…] [--system loopo] [--dry]\n  e.g. npx ingotui migrate loopo@1.1.0 loopo@2.0.0 src");
  const from = parseVersion(fromArg), to = parseVersion(toArg);
  const lock = await readLock(ROOT);
  const system = optVal("system") ?? from.system ?? to.system ?? Object.values(lock.components)[0]?.system ?? "loopo";
  const mods = await codemodsBetween(system, from.version, to.version);
  if (!mods.length) return console.log(`No codemods for ${system} ${from.version} → ${to.version}. Nothing to migrate.`);
  const m = await manifest(system);
  if (m && cmpVer(to.version, m.version) > 0 && !force) {
    return console.log(c.warn(`${system} ${to.version} isn't released yet (latest is ${m.version}).`) + c.dim(" Run with --force to apply its codemods anyway."));
  }
  console.log(c.bold(`${system} ${from.version} → ${to.version}`) + c.dim(` · ${mods.length} codemod(s)${has("dry") ? " · dry run" : ""}`));
  for (const mod of mods) console.log("  " + c.bold(mod.version) + " " + mod.description);
  const res = await runCodemods(mods, { cwd: ROOT, paths: paths.length ? paths : ["."], dry: has("dry") });
  if (res.viaCli) return;
  console.log("");
  for (const ch of res.changed) console.log((has("dry") ? c.warn("~ ") : c.ok("✓ ")) + ch.file + c.dim(" (" + ch.codemod + ")"));
  for (const rep of res.reports) console.log(c.warn("! ") + rep);
  console.log(c.dim(`\n${res.files} file(s) scanned, ${res.changed.length} ${has("dry") ? "would change" : "changed"}.`));
}

async function main() {
  if (cmd === "list") {
    const idx = await get("/r/index.json");
    for (const it of idx.items) console.log(c.bold(it.name.padEnd(20)) + c.dim(it.category.padEnd(18)) + it.description);
    return;
  }
  if (cmd === "init") {
    await add(["tokens", "cx", "icons"]);
    console.log("\nAdd to your global CSS (after @import \"tailwindcss\"):\n" + c.bold('@import "./styles/ingot/theme.css";\n@import "./styles/ingot/loopo.css";') + c.dim("\n(adjust the relative path to where your CSS lives)"));
    return;
  }
  if (cmd === "add" && names.length) return add(names);
  if (cmd === "diff") return diffCmd();
  if (cmd === "update") return updateCmd();
  if (cmd === "migrate") return migrateCmd();
  console.log(`${c.bold("ingot-ui")} — ${SITE}

  init                     tokens, theme bridge, cx and icons
  add <slug…>              components + their dependencies  [--force] [--install] [--vue]
  list                     every free component
  diff [slug…]             what changed since the version you copied  [--stat] [--save]
  update [slug…]           take the latest of components you haven't edited  [--force]
  migrate <from> <to>      codemods for breaking changes, e.g. loopo@1.1.0 loopo@2.0.0  [paths…] [--dry]`);
}

main().catch((e) => {
  console.error(c.red(e.message));
  process.exit(1);
});
