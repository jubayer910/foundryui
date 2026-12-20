# Versioning, changelogs, codemods and Storybook

How Ingot UI tells people what changed since they copied a component, and how they upgrade.

## 1. Versions per system

Every design system has its own semver version (Loopo, MailPulse, Auton, Axon, Veriq, Vantage, Montra, Spendix, Abotix). A component's version is the system version in which its code last changed.

- **What gets hashed:** the code a user actually receives.
  - Loopo kit (hand-built, `apps/web/registry`) → the files `/r/<slug>.json` serves.
  - Generated library (`public/library-code/<sys>/<slug>.txt`) → the finalised file people copy.
- **Manifest:** `apps/web/public/versions/<sys>.json` (served at `ingotui.com/versions/<sys>.json`). It holds the version, every release and each component's hash history. It has names and hashes only, no code, so it is public for Pro systems too.
- **Changelog:** `apps/web/public/versions/<sys>/CHANGELOG.md`. Each changed component lists the git commits that touched its source since the previous release (`apps/web/registry/…` for the kit, `packages/figma-library/export/out/<sys>/…` for generated code).
- **Bumps:** a breaking change or a removal → major. New components → minor. Changed code only → patch. You can override this with `major|minor|patch` or `--version`.

Current state (2026-12-01): Loopo is at **1.1.0**. 1.0.0 (Nov 8) and 1.0.1 (Nov 9) were backfilled from git, because the kit's source in git is exactly what users get. The other eight systems start at **1.0.0**.

### Cutting a release

```bash
cd ~/Documents/FoundryUI/apps/web
node scripts/versions.mjs status all          # what changed since each system's last release
node scripts/versions.mjs release loopo       # bump, write the manifest and CHANGELOG.md
node scripts/versions.mjs release all --dry   # preview every system
```

Run it after regenerating or publishing components, before the deploy, and commit `public/versions/` with the change. `library-code` is not in git, so a library release records the HEAD commit, and its notes come from the generated sources in `export/out`.

## 2. The CLI: `diff`, `update` and `ingot.json`

`npx ingotui add <slug>` now records each component in **`ingot.json`** in the project root: its system, its version and the hash of the files as written.

```bash
npx ingotui diff              # every recorded component: up to date, or what changed + a code diff
npx ingotui diff badge --stat # changelog lines only, no code
npx ingotui update            # take the latest version of components you haven't edited
npx ingotui update badge --force   # overwrite your edits too
```

- **Edited files:** if a local file's hash differs from the one in `ingot.json`, the CLI marks it "edited by you" and `update` skips it unless you pass `--force`. `diff` always shows your file against the latest code.
- **Copied before ingot.json existed:** `diff` hashes the files in `components/ingot` and `styles/ingot` and matches them to a released version through the hash history. `--save` writes the matches to `ingot.json`.
- **Pro components:** `diff` shows the version and changelog. The code itself still comes only through the MCP or the site, because `/api/code` checks the plan from the browser session. A key-based check for the CLI is a follow-up.
- After an update that crosses a breaking release, the CLI prints the `migrate` command to run.

## 3. Codemods: `ingotui migrate <from> <to>`

When a release renames a prop or a token, it ships a codemod with the CLI.

```bash
npx ingotui migrate loopo@1.1.0 loopo@2.0.0          # whole project
npx ingotui migrate 1.1 2.0 src --system loopo --dry  # preview, only src/
```

- Codemods live in `packages/cli/codemods/<system>/<version>/` and are listed in `codemods/index.json`. The runner applies every codemod for that system with `from < version ≤ to`, oldest first, and skips `node_modules`, `.next`, `dist` and similar folders.
- Each codemod is a standard **jscodeshift** transform (tsx parser). The runner loads jscodeshift from the project or the CLI's install; when neither has it, it falls back to `npx jscodeshift@17`.
- The runner refuses a version that hasn't been released yet unless you pass `--force`.

**Example included:** `loopo-badge-tone-to-variant` (Loopo 2.0.0) renames Badge's `tone` prop to `variant`, the name Button already uses. It only touches a Badge imported from an Ingot path, under any local name, and it also rewrites `BadgeProps["tone"]`. When a Badge already has both props, it reports the element and leaves it alone. Tests: `cd packages/cli && npm test` (5 tests: the fixture, other libraries untouched, idempotent, version range, in-place run with `--dry`).

> 2.0.0 is not released, and the Badge component itself still uses `tone`. The codemod is ready for when we make that change. Rename the prop in `registry/components/badge.tsx` and `demos.tsx` first, then release with
> `node scripts/versions.mjs release loopo major --breaking "badge: prop tone renamed to variant" --codemod loopo-badge-tone-to-variant`.

### Adding a codemod

1. Write `packages/cli/codemods/<sys>/<version>/<name>.cjs` (`module.exports = function (file, api) {…}`, return `undefined` when nothing changes).
2. Add it to `codemods/index.json` with `id`, `system`, `version`, `file` and `description`.
3. Add input/output fixtures and a test in `packages/cli/test/`.
4. Release the system with `--breaking … --codemod <id>`, then publish a new CLI version.

## 4. Storybook per system

`packages/storybook` generates a Storybook for each system from the registry. No story is written by hand.

```bash
cd ~/Documents/FoundryUI/packages/storybook
npm run dev                                   # Loopo on http://localhost:6006
node scripts/generate.mjs montra && INGOT_SYSTEM=montra npx storybook dev -p 6006
node scripts/build-all.mjs                    # static builds → dist/<system>/ + dist/index.html
```

- **One story per component.** It shows the component at its Figma size, with its QA score and a link to its page on ingotui.com.
- **Loopo kit:** each item has a "Usage" story (the same demo as on the site), and its docs page shows the real props from the TypeScript types (react-docgen-typescript), along with the Loopo tokens and Tailwind theme.
- **Free vs Pro:**
  - **Free (Loopo):** full mode. The stories import the real code.
  - **Pro:** preview mode. The stories render the static markup that `ingotui.com/library-preview/…` already serves publicly. No component source goes into the bundle, and `build-all.mjs` fails the build if it finds any. `generate.mjs <sys> --full` builds a Pro system with its code, for local use only; never deploy that.

### Hosting decision

**Cloudflare Pages project `ingot-storybook`, at `storybook.ingotui.com/<system>/`**, separate from the main site.

- **Separate site:** the main Worker already carries thousands of static files, and nine Storybooks would add many more. As its own Pages project, a Storybook build can't affect the site deploy, and the site deploy can't affect the Storybooks.
- **Static per system:** each Storybook is a static SPA that works under a sub-path, so one Pages project holds all nine, plus an index page.
- **Pro stays gated** because the public build has previews only. A gated full Pro Storybook for paying users would need auth in front of it (Cloudflare Access, or a route in the app that checks the plan). That is a later step.

Deploy only when the owner says so, from the main checkout:

```bash
cd ~/Documents/FoundryUI/packages/storybook && node scripts/build-all.mjs && npx wrangler pages deploy dist --project-name ingot-storybook
```

After that, add `storybook.ingotui.com` as the project's custom domain.
