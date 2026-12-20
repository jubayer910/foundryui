#!/usr/bin/env node
/**
 * Semver per design system, with a CHANGELOG generated from git. See docs/VERSIONING.md.
 *
 *   node scripts/versions.mjs status [system|all]          what changed since the last release
 *   node scripts/versions.mjs release <system|all> [major|minor|patch] [options]
 *       --version 1.2.0          set the version instead of bumping
 *       --at <commit>            backfill a release from git history (kit items only: their source is what users get)
 *       --breaking "slug: note"  record a breaking change (repeatable); forces a major bump
 *       --codemod <id>           codemod(s) in packages/cli/codemods that migrate this release (repeatable)
 *       --dry                    print, write nothing
 *
 * What counts as "the code a user has" (hashed per component):
 *   kit items (Loopo hand-built registry, apps/web/registry)    → the files /r/<slug>.json serves
 *   library items (generated, public/library-code/<sys>/*.txt)  → the finalised file users copy
 * A component changed when that hash changed. The changelog notes for it are the git commits that
 * touched its source since the previous release's commit.
 *
 * Output (public, no code inside, safe for Pro systems):
 *   public/versions/<sys>.json          manifest: version, releases, per-component hash history
 *   public/versions/<sys>/CHANGELOG.md  human changelog, newest first
 */
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const WEB = join(dirname(fileURLToPath(import.meta.url)), "..");
const REPO = join(WEB, "../..");
const OUT = join(WEB, "public/versions");
const argv = process.argv.slice(2);
const flag = (n) => argv.includes("--" + n);
const opt = (n) => { const i = argv.indexOf("--" + n); return i > -1 ? argv[i + 1] : undefined; };
const opts = (n) => argv.flatMap((a, i) => (a === "--" + n ? [argv[i + 1]] : []));
const positional = argv.filter((a, i) => !a.startsWith("--") && !argv[i - 1]?.startsWith("--"));
const [cmd, which = "all", bumpArg] = positional;

const git = (...a) => execFileSync("git", a, { cwd: REPO, encoding: "utf8", maxBuffer: 1 << 28 });
const norm = (s) => s.replace(/\r\n/g, "\n");
/** Same function as the CLI (packages/cli/lib/hash.mjs): file contents in target order, CRLF-normalised. */
export const hashFiles = (files) => {
  const h = createHash("sha256");
  for (const f of [...files].sort((a, b) => (a.target < b.target ? -1 : 1))) h.update(norm(f.content)).update("\0");
  return h.digest("hex").slice(0, 16);
};

/** Imports registry/catalog.ts (now or at a commit) from a temp .mts copy: old versions load too, and Node stays quiet. */
async function catalogAt(commit) {
  const dir = mkdtempSync(join(tmpdir(), "ingot-cat-"));
  const f = join(dir, "catalog.mts");
  writeFileSync(f, commit ? git("show", commit + ":apps/web/registry/catalog.ts") : readFileSync(join(WEB, "registry/catalog.ts"), "utf8"));
  return import(pathToFileURL(f).href);
}
const { SYSTEMS } = await catalogAt();
const figmaItems = JSON.parse(readFileSync(join(WEB, "lib/figma-items.json"), "utf8"));

const readAt = (commit, rel) => (commit ? git("show", commit + ":" + rel) : readFileSync(join(REPO, rel), "utf8"));

/** Every component of a system as { slug, name, kind, files: [{target, content}], sources: [repo paths] }. */
async function componentsOf(sys, commit) {
  const list = [];
  if (sys === "loopo") {
    for (const it of (await catalogAt(commit)).CATALOG) {
      if (it.tier !== "free") continue;
      const files = it.files.map((f) => ({
        target: (f.endsWith(".css") ? "styles/ingot/" : "components/ingot/") + basename(f),
        content: readAt(commit, "apps/web/registry/" + f),
      }));
      list.push({ slug: it.slug, name: it.name, kind: "kit", files, sources: it.files.map((f) => "apps/web/registry/" + f) });
    }
  }
  if (!commit) {
    for (const it of figmaItems.filter((i) => i.system === sys)) {
      const p = join(WEB, "public/library-code", sys, it.slug + ".txt");
      if (!existsSync(p)) continue;
      const content = readFileSync(p, "utf8");
      const fn = (content.match(/export function (\w+)\(/) || [])[1] || it.slug;
      list.push({
        slug: it.slug,
        name: it.name,
        kind: "library",
        files: [{ target: `components/ingot/${sys}/${fn}.tsx`, content }],
        sources: [`packages/figma-library/export/out/${sys}/${it.slug}.tsx`, `packages/figma-library/export/interactive/${sys}`],
      });
    }
  }
  return list;
}

const empty = (sys) => ({ system: sys, version: "0.0.0", updated: null, releases: [], components: {} });
const load = (sys) => (existsSync(join(OUT, sys + ".json")) ? JSON.parse(readFileSync(join(OUT, sys + ".json"), "utf8")) : empty(sys));
const cmpVer = (a, b) => { const x = a.split(".").map(Number), y = b.split(".").map(Number); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i]; return 0; };
const bump = (v, kind) => { const [a, b, c] = v.split(".").map(Number); return kind === "major" ? `${a + 1}.0.0` : kind === "minor" ? `${a}.${b + 1}.0` : `${a}.${b}.${c + 1}`; };

/** Compare the current components with a manifest. */
function changes(manifest, comps, sys) {
  const now = new Map(comps.map((c) => [c.slug, c]));
  const added = [], changed = [], removed = [];
  for (const c of comps) {
    const prev = manifest.components[c.slug];
    const h = hashFiles(c.files);
    if (!prev || prev.removed) added.push(c.slug);
    else if (prev.h !== h) changed.push(c.slug);
  }
  // a backfilled (kit-only) release can't see library items; don't call them removed
  for (const [slug, prev] of Object.entries(manifest.components)) if (!prev.removed && !now.has(slug) && (comps.some((c) => c.kind === prev.kind))) removed.push(slug);
  return { added, changed, removed };
}

/** Commits that touched each component's sources between two commits, from one git log. */
function notesFor(comps, slugs, from, to) {
  if (!from || !slugs.length) return {};
  const range = from + ".." + to;
  const paths = [...new Set(comps.filter((c) => slugs.includes(c.slug)).flatMap((c) => c.sources))];
  const out = git("log", "--format=@@%h\t%ad\t%s", "--date=short", "--name-only", range, "--", ...paths);
  const byFile = new Map();
  let cur = null;
  for (const line of out.split("\n")) {
    if (line.startsWith("@@")) { const [h, d, s] = line.slice(2).split("\t"); cur = { hash: h, date: d, subject: s }; }
    else if (line && cur) (byFile.get(line) ?? byFile.set(line, []).get(line)).push(cur);
  }
  const notes = {};
  for (const c of comps) {
    if (!slugs.includes(c.slug)) continue;
    const seen = new Map();
    for (const [file, commits] of byFile) if (c.sources.some((s) => file === s || file.startsWith(s + "/"))) commits.forEach((x) => seen.set(x.hash, x));
    notes[c.slug] = [...seen.values()];
  }
  return notes;
}

function changelog(m) {
  const sys = SYSTEMS.find((s) => s.slug === m.system);
  const name = (slug) => m.components[slug]?.name ?? slug;
  let md = `# ${sys?.name ?? m.system} changelog\n\nGenerated from git by \`apps/web/scripts/versions.mjs\`. Check yours with \`npx ingotui diff\`.\n`;
  for (const r of m.releases) {
    md += `\n## ${r.version} (${r.date})${r.backfilled ? " · backfilled from git" : ""}\n`;
    if (r.breaking?.length) md += `\n### Breaking\n\n` + r.breaking.map((b) => `- ${b}`).join("\n") + (r.codemods?.length ? `\n\nMigrate with \`npx ingotui migrate ${r.previous ?? "0.0.0"} ${r.version}\` (codemods: ${r.codemods.join(", ")}).` : "") + "\n";
    if (r.added.length) md += `\n### Added (${r.added.length})\n\n` + (r.added.length > 40 ? r.added.slice(0, 40).map((s) => `- ${name(s)}`).join("\n") + `\n- … and ${r.added.length - 40} more` : r.added.map((s) => `- ${name(s)}`).join("\n")) + "\n";
    if (r.changed.length) md += `\n### Changed (${r.changed.length})\n\n` + r.changed.map((c) => `- **${name(c.slug)}**` + (c.notes.length ? "\n" + c.notes.map((n) => `  - ${n.subject} (\`${n.hash}\`, ${n.date})`).join("\n") : "")).join("\n") + "\n";
    if (r.removed.length) md += `\n### Removed\n\n` + r.removed.map((s) => `- ${name(s)}`).join("\n") + "\n";
    if (!r.added.length && !r.changed.length && !r.removed.length && !r.breaking?.length) md += "\nNo component changes.\n";
  }
  return md;
}

async function release(sys) {
  const at = opt("at");
  const commit = git("rev-parse", "--short", at ?? "HEAD").trim();
  const date = at ? git("show", "-s", "--format=%ad", "--date=short", at).trim() : new Date().toISOString().slice(0, 10);
  const m = load(sys);
  const comps = await componentsOf(sys, at);
  const { added, changed, removed } = changes(m, comps, sys);
  const breaking = opts("breaking");
  const kind = breaking.length || (removed.length && m.releases.length) ? "major" : bumpArg ?? (added.length ? "minor" : "patch");
  const version = opt("version") ?? (m.releases.length ? bump(m.version, kind) : "1.0.0");
  if (m.releases.length && cmpVer(version, m.version) <= 0) throw new Error(`${sys}: ${version} is not above ${m.version}`);
  if (!added.length && !changed.length && !removed.length && !breaking.length) {
    console.log(`${sys}: nothing changed since ${m.version}`);
    return;
  }
  const prevCommit = m.releases[0]?.commit;
  const notes = notesFor(comps, changed, prevCommit, at ?? "HEAD");
  const r = {
    version, previous: m.releases[0]?.version ?? null, date, commit, ...(at ? { backfilled: true } : {}),
    added, changed: changed.map((slug) => ({ slug, notes: notes[slug] ?? [] })), removed,
    ...(breaking.length ? { breaking } : {}), ...(opts("codemod").length ? { codemods: opts("codemod") } : {}),
  };
  for (const c of comps) {
    const h = hashFiles(c.files);
    const prev = m.components[c.slug];
    const history = prev?.history ?? [];
    if (!prev || prev.h !== h || prev.removed) history.push([version, h]);
    m.components[c.slug] = { name: c.name, kind: c.kind, files: c.files.map((f) => f.target), h, v: history.at(-1)[0], history };
  }
  for (const s of removed) m.components[s] = { ...m.components[s], removed: version };
  m.version = version;
  m.updated = date;
  m.releases.unshift(r);
  console.log(`${sys} ${r.previous ?? "—"} → ${version}${at ? " (backfilled at " + commit + ")" : ""}: +${added.length} added, ~${changed.length} changed, -${removed.length} removed`);
  for (const c of r.changed) console.log(`  ~ ${c.slug}: ${c.notes.map((n) => n.subject).join(" | ") || "(no source commits in range)"}`);
  if (flag("dry")) return;
  mkdirSync(join(OUT, sys), { recursive: true });
  writeFileSync(join(OUT, sys + ".json"), JSON.stringify(m) + "\n");
  writeFileSync(join(OUT, sys, "CHANGELOG.md"), changelog(m));
}

async function status(sys) {
  const m = load(sys);
  const { added, changed, removed } = changes(m, await componentsOf(sys), sys);
  console.log(`${sys} ${m.version}: ${added.length} added, ${changed.length} changed, ${removed.length} removed since the last release`);
  for (const s of changed.slice(0, 20)) console.log("  ~ " + s);
}

const targets = which === "all" ? SYSTEMS.map((s) => s.slug) : [which];
if (!["status", "release"].includes(cmd) || targets.some((t) => !SYSTEMS.find((s) => s.slug === t))) {
  console.log("usage: node scripts/versions.mjs status|release <system|all> [major|minor|patch] [--version x.y.z] [--at commit] [--breaking 'slug: note'] [--codemod id] [--dry]");
  process.exit(1);
}
for (const t of targets) await (cmd === "release" ? release(t) : status(t));
