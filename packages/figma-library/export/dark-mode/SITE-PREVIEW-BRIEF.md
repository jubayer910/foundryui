# Dark live previews for the site (pipeline brief)

Owner (2026-12-02): when a visitor turns Dark on, EVERY component on ingotui.com shows its real dark version: the live code-rendered preview, never an image. Light stays exactly as today. Detail pages get a Light/Dark switch for the preview.

## Contract the site will use (do not change without telling the coordinator)

- Light preview (unchanged): `apps/web/public/library-preview/<sys>/<slug>.html`
- Dark preview (new): `apps/web/public/library-preview/<sys>/<slug>.dark.html` — same page shape as the light file (`<style>` in head, component inside `#c`, same width/height/padding), only the colours (and anything else the Dark mode changes) differ. CardLive (components/site/card-live.tsx) copies `<style>` + `#c` into a shadow root; LivePreview (live-preview.tsx) iframes it. So the dark file must work in both.
- Dark TSX next to the light one wherever the pipeline keeps generated code (e.g. `out/<sys>/<slug>.dark.tsx`), so "Copy code" can offer the dark variant later. Not wired to the site in this phase.
- A manifest `apps/web/lib/dark-previews.json`: `{ "<slug>": true, … }` for every slug whose dark file passed QA. The site shows dark only for slugs in this list.

## Method (reuse the existing pipeline, light data untouched)

Pipeline today: `packages/figma-library/export/serialize.js` runs in the Desktop Bridge and posts each Foundry Library component tree + 1x PNG to `receive.mjs` (port 9231) → `data/<sys>/<id>.json`; `convert.mjs` → TSX in `out/`; `qa.mjs` compares the render to the Figma PNG; `publish.mjs` / `regen.mjs`; `apps/web/scripts/library-finalize.mjs` renders TSX → preview HTML.

Dark run:
1. Every Foundry Library component is already bound to the local `Color` collection (modes Light/Dark; Vantage: "Original (dark)" default, "Light", "Dark"). Each file has a page `Foundry Library · Dark` with one instance per component inside frames set to Dark.
2. Serialize the DARK appearance: either serialize those instances, or a temporary instance inside a temporary frame with explicit mode Dark (clean it up). Bound paints must be resolved for the node's mode — check whether `paint.color` already returns the dark value; if not, resolve with `variable.resolveForConsumer(node)` (fills, strokes, text segment fills, gradient stops, effect colours). Keep the MAIN component id as the key so slugs map 1:1.
3. Write to separate folders: `data-dark/<sys>/<id>.json` and the dark 1x PNG; `out-dark/<sys>/`. Never overwrite `data/`, `out/`, light previews, thumbnails or `figma-items.json`.
4. Convert with the same convert.mjs (add a flag or wrapper for the dark paths), render with the same finalize logic into `<slug>.dark.html`.
5. Pixel QA each dark render against the dark Figma PNG with the same qa.mjs scoring; threshold ≥ 99 like light (owner rule: code must pass pixel QA). Record failures; fix converter issues that are dark-specific; list the rest.
6. Then write/merge `apps/web/lib/dark-previews.json`.

## Practical

- Bridge: all 9 files are open in Figma Desktop with the Desktop Bridge plugin; write via `mcp__figma-console__figma_execute` with `fileKey`. If a file is missing from `figma_list_open_files`, tell the coordinator; don't reopen it yourself. Keep calls < 40 s; serialize in batches (`off`/`lim` args exist).
- receive.mjs: a copy may already be running on 9231 (another session's pipeline). Run your own receiver on a free loopback port (e.g. 9241) bound to 127.0.0.1 only, and stop it when done.
- Read `figma-console-execute-quirks` notes in memory and `dark-mode-learnings.md` in the shared notes folder.
- No git commits on main, no deploys. Work files may live in `packages/figma-library/export` of the main checkout (git-ignored data/out folders) — add new folders only.

## Files

- Main checkout: `~/Documents/FoundryUI` (pipeline + public assets live here).
- Site work happens in the worktree `~/Documents/FoundryUI-dark` (branch `dark-mode`); its `apps/web/public/library-preview` is a symlink to the main checkout's, so dark files written there show up in the worktree's dev server (localhost:3219).
