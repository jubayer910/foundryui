#!/usr/bin/env node
/**
 * Finalises the generated component code before every build (runs from `npm run build`).
 *
 * 1. Copy-ready code: each public/library-code/<sys>/<slug>.txt imports icons from the
 *    icon package. That package is not on npm yet, so copied code would not compile.
 *    The icons a file uses are inlined as small SVG components, and leftover old-brand
 *    text is replaced. The file then needs nothing but React.
 * 2. Live previews: each file is compiled and rendered with React to static HTML at
 *    public/library-preview/<sys>/<slug>.html. Component pages show that page in an
 *    iframe, so visitors see the real code's output, not a Figma screenshot.
 *
 * Idempotent: already-finalised files are left as they are, and a preview is only
 * re-rendered when its code file is newer. Usage: node scripts/library-finalize.mjs [--force]
 *
 * --dark [--systems=abotix,...] [--threshold=99]: dark live previews instead (nothing above runs, light files are
 * never read for writing). Source: packages/figma-library/export/out-dark/<sys>/<slug>.dark.tsx (made by
 * `qa.mjs <sys> --dark` + `regen.mjs <sys> --dark`), made copy-ready in place, rendered to
 * public/library-preview/<sys>/<slug>.dark.html (same page as the light file plus color-scheme: dark) for every slug
 * that has a light preview and scored >= threshold in data-dark/<sys>/qa.json; lib/dark-previews.json is merged.
 */
import { readFile, writeFile, readdir, mkdir, stat, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { transform, build } from "esbuild";

const WEB = join(dirname(fileURLToPath(import.meta.url)), "..");
const CODE = join(WEB, "public/library-code");
const PREVIEW = join(WEB, "public/library-preview");
const ICONS = join(WEB, "../../packages/icons/react");
const TMP = join(WEB, "node_modules/.cache/ingot-preview");
const FORCE = process.argv.includes("--force");
const DARK = process.argv.includes("--dark");

if (!existsSync(CODE)) {
  console.log("library-finalize: no public/library-code, skipping");
  process.exit(0);
}

// --- icon bodies from the built icon package: export const Name = mk("<svg body>", "Name")
const bodies = {};
for (const style of ["stroke-rounded", "bulk", "solid", "duotone", "twotone", "stroke-sharp"]) {
  const f = join(ICONS, style + ".js");
  if (!existsSync(f)) continue;
  const src = await readFile(f, "utf8");
  const map = (bodies[style] = {});
  for (const m of src.matchAll(/export const (\w+) = \/\*#__PURE__\*\/ mk\(("(?:[^"\\]|\\.)*")/g)) map[m[1]] = JSON.parse(m[2]);
}

const IMPORT = /^import \{([^}]*)\} from "(?:foundryui|ingotui)-icons\/react\/([a-z-]+)";\n/gm;

/** Replace icon-package imports with inlined SVG components. Returns null if an icon is missing. */
function inlineIcons(code) {
  const used = [];
  let missing = null;
  const out = code.replace(IMPORT, (_, specs, style) => {
    for (const s of specs.split(",").map((x) => x.trim()).filter(Boolean)) {
      const [name, local = name] = s.split(/\s+as\s+/);
      const body = bodies[style]?.[name];
      if (body === undefined) missing = style + "/" + name;
      used.push({ local, body: body ?? "" });
    }
    return "";
  });
  if (missing) return { code, missing };
  if (!used.length) return { code };
  // An icon named like the component itself (e.g. icon Search in a component Search) would clash: rename the icon.
  const fn = out.match(/^export function (\w+)/m)?.[1];
  let body = out;
  for (const u of used) {
    if (u.local !== fn) continue;
    u.local = u.local + "Icon";
    body = body.replace(new RegExp("<" + fn + "(?=[\\s/>])", "g"), "<" + u.local);
  }
  const block = [
    "",
    "// Ingot Icons used here, inlined so this file needs no icon package.",
    "function icon(body: string) {",
    "  return function Icon({ size = 24, strokeWidth = 1.5, ...p }: { size?: number; strokeWidth?: number } & SVGProps<SVGSVGElement>) {",
    "    const html = strokeWidth == 1.5 ? body : body.replace(/stroke-width=\"([\\d.]+)\"/g, (_, w) => `stroke-width=\"${(Number(w) * Number(strokeWidth)) / 1.5}\"`);",
    "    return <svg xmlns=\"http://www.w3.org/2000/svg\" width={size} height={size} viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden {...p} dangerouslySetInnerHTML={{ __html: html }} />;",
    "  };",
    "}",
    ...used.map((u) => `const ${u.local} = icon(${JSON.stringify(u.body)});`),
    "",
  ].join("\n");
  // after the header comments, before the component
  const at = body.search(/^export function /m);
  const head = body.slice(0, at).replace(/\n*$/, "\n");
  return { code: head + 'import type { SVGProps } from "react";\n' + block + "\n" + body.slice(at) };
}

const rebrand = (s) =>
  s
    .replace(/ from Foundry UI\./, " from Ingot UI (ingotui.com).")
    .replace(/Icons: Foundry Icons\./, "Icons: Ingot Icons.")
    .replace(/foundryui-icons/g, "ingotui-icons");

// --- card surface for bare composites (owner, 2026-12-02): a chart, table or card whose outermost layer has no
// fill looks unfinished on the page. Wrap it in its own system's card (fill, hairline, radius, padding), so the
// preview and the copied code both show a finished component. Pieces of a bigger whole (modal and drawer parts,
// page headers, navigation) and small rows keep their bare look. Figma is not changed yet (owner will do it).
const SURFACE = {
  loopo: { background: "#fefefe", borderRadius: "24px", boxShadow: "inset 0 0 0 1.1px #eaeaea", padding: 23 },
  auton: { background: "#ffffff", borderRadius: "12px", boxShadow: "inset 0 0 0 1px #eff1f2", padding: 17 },
  mailpulse: { background: "#ffffff", borderRadius: "12.8px", boxShadow: "inset 0 0 0 0.9px #ededed", padding: 16 },
  axon: { background: "#ffffff", borderRadius: "12px", boxShadow: "inset 0 0 0 1px #ededed", padding: 19 },
  veriq: { background: "#ffffff", borderRadius: "14px", boxShadow: "inset 0 0 0 1px #e8e8e8", padding: 21 },
  vantage: { background: "#232323", borderRadius: "10px", boxShadow: "inset 0 0 0 1px #2e2e2e", padding: 16 },
  montra: { background: "#fefefe", borderRadius: "11px", boxShadow: "inset 0 0 0 0.9px #ededed", padding: 16 },
  spendix: { background: "#ffffff", borderRadius: "12px", boxShadow: "inset 0 0 0 1px #e2e8f0", padding: 16 },
  abotix: { background: "#ffffff", borderRadius: "8px", boxShadow: "inset 0 0 0 1px #ececec", padding: 17 },
  vigil: { background: "#fefefe", borderRadius: "14px", boxShadow: "inset 0 0 0 1px #ededed", padding: 14 },
  hue: { background: "#ffffff", borderRadius: "14px", boxShadow: "inset 0 0 0 1px #e6e6e3", padding: 15 },
  // Nuvio cards are a soft #f9f9f9 fill with no hairline (its KPI and template cards: radius 12, 16 inset)
  nuvio: { background: "#f9f9f9", borderRadius: "12px", boxShadow: "none", padding: 16 },
};
const SURFACE_CATS = new Set(["Charts", "Tables and lists", "Cards and panels", "KPI and stats", "Forms", "Editors", "Feedback", "Popovers"]);
const ITEM = new Map(JSON.parse(await readFile(join(WEB, "lib/figma-items.json"), "utf8")).map((i) => [i.slug, i]));
const SURFACE_MARK = "data-ingot-surface";
/** The code wrapped in its system's card, or null when it already has a surface or should stay bare. */
function addSurface(code, sys, slug, card = SURFACE[sys]) {
  if (code.includes(SURFACE_MARK)) return null;
  const it = ITEM.get(slug);
  if (!it || !card || !SURFACE_CATS.has(it.category) || (it.h ?? 0) < 60 || (it.w ?? 0) < 120) return null;
  const fnAt = code.search(/^export function /m);
  if (fnAt < 0) return null;
  const open = code.indexOf("  return (\n", fnAt);
  if (open < 0) return null;
  const start = open + "  return (\n".length;
  const end = code.indexOf("\n  );\n}", start);
  if (end < 0) return null;
  const rootLine = code.slice(start, code.indexOf("\n", start));
  const rootStyle = rootLine.match(/style=\{\{(.*?)\}\}/)?.[1] ?? "";
  if (/\bbackground(Color)?:/.test(rootStyle)) return null; // already a finished surface
  // a group of cards (KPI strips, card rows): its children are the surfaces, so another card around them would nest
  const kids = code.slice(start, end).split("\n").filter((l) => /^ {6}<\w/.test(l));
  const num = (st, k) => parseFloat(st.match(new RegExp("\\b" + k + ': "([\\d.]+)px"'))?.[1] ?? "0");
  const W = num(rootStyle, "width") || it.w, H = num(rootStyle, "height") || it.h;
  // only children big enough to be cards count (chart bars and dots also have a fill and a radius)
  const cardKids = kids.filter((l) => {
    if (!/\bbackground(Color)?:/.test(l) || !/borderRadius:/.test(l)) return false;
    const st = l.match(/style=\{\{(.*?)\}\}/)?.[1] ?? "";
    const w = num(st, "width"), h = num(st, "height");
    const fill = /flex: "1 1 0"|alignSelf: "stretch"/.test(st);
    return (w >= W * 0.2 || fill) && (h >= H * 0.35 || /alignSelf: "stretch"/.test(st) || (fill && h === 0)) && (h === 0 || h >= 40);
  }).length;
  if (cardKids >= 2) return null;
  const { padding, ...look } = card;
  const style = JSON.stringify({ display: "inline-block", verticalAlign: "top", ...look, padding: padding + "px" }).replace(/"(\w+)":/g, "$1: ").replace(/,(?=\w+: )/g, ", ").replace(/^\{/, "{ ").replace(/\}$/, " }");
  const body = code.slice(start, end).replace(/\n/g, "\n  ");
  return code.slice(0, start) + `    <div ${SURFACE_MARK}="" style={${style}}>\n  ` + body + "\n    </div>" + code.slice(end);
}

// --- flat cards (owner, 2026-12-07): component cards carry no outer drop shadow, like Axon's: a fill and an inset
// hairline only. Strips the outer shadows from the outermost card (and the card inside an Ingot surface), keeping inset
// hairlines and inner shadows, spread-only rings (outside borders, focus rings), small controls and atoms, and every
// floating overlay (menus, popovers, modals, drawers, toasts, tooltips, floating bars and widgets), which needs its shadow.
// Figma still has the shadows (owner will fix Figma later).
const OVERLAY_CATS = new Set(["Modals", "Menus", "Popovers", "Drawers", "Atoms"]);
const CARD_CATS = new Set(["Cards and panels", "KPI and stats", "Tables and lists"]);
const OVERLAY_NAME = /(?:^|-)(?:menu|submenu|popover|modal|drawer|toast|tooltip|dialog|picker|peek|hover-card|dropdown|switcher|notifications|search-results|bulk-action-bar|unsaved|save-bar|copilot|chat|command|palette|filter|select|lightbox|flyout|combobox|autocomplete|pill|zoom-controls?|format-toolbar|confirm|minimap|reset-link|sign-in|signup|login)(?:-|$)/;
const splitTop = (s) => { const o = []; let d = 0, cur = ""; for (const ch of s) { if (ch === "(") d++; if (ch === ")") d--; if (ch === "," && !d) { o.push(cur.trim()); cur = ""; } else cur += ch; } if (cur.trim()) o.push(cur.trim()); return o; };
/** an outer shadow with an offset or a blur (a drop shadow), not a spread-only ring */
const isDrop = (p) => !/^inset\b/.test(p) && (p.replace(/rgba?\([^)]*\)|#\w+/g, "").match(/-?[\d.]+(?:px)?/g) || []).slice(0, 3).some((v) => parseFloat(v) !== 0);
/** The code with its card's outer drop shadow removed, or null when there is none to remove. */
function flattenRoot(code, slug) {
  const it = ITEM.get(slug);
  const name = slug.replace(/-\d+$/, "");
  // the Ingot card surface (addSurface) is always flat; the component's own root only when it is a card, not an overlay
  const own = !!it && !OVERLAY_CATS.has(it.category) && !OVERLAY_NAME.test(name) && (it.h ?? 0) >= 44 && (it.w ?? 0) >= 120;
  const fnAt = code.search(/^export function /m);
  if (fnAt < 0) return null;
  const open = code.indexOf("  return (\n", fnAt);
  if (open < 0) return null;
  let at = open + "  return (\n".length;
  const lines = [];
  for (let i = 0; i < 2; i++) {
    const nl = code.indexOf("\n", at);
    lines.push([at, nl]);
    if (i === 0 && !code.slice(at, nl).includes(SURFACE_MARK)) break;
    at = nl + 1;
  }
  let out = code, changed = false;
  for (const [a, b] of lines.reverse()) {
    const line = out.slice(a, b);
    if (!own && !line.includes(SURFACE_MARK)) continue;
    // only the root tag's own style (a one-line root can hold children after it)
    const sm = line.match(/^\s*<\w+[^>]*?style=\{\{(.*?)\}\}/);
    if (!sm) continue;
    const head = sm[0];
    const next = head.replace(/(, )?boxShadow: "([^"]*)"(, )?/, (m, pre, v, post) => {
      const drops = splitTop(v).filter(isDrop);
      // a dialog-sized shadow (blur 20px or more) on the component's own root marks a floating overlay (dialogs filed
      // under Charts or Editors): keep it. Cards, KPIs and lists are cards whatever their shadow.
      if (!head.includes(SURFACE_MARK) && !CARD_CATS.has(it?.category) && drops.some((p) => parseFloat(p.replace(/rgba?\([^)]*\)|#\w+/g, "").trim().split(/\s+/)[2]) >= 20)) return m;
      const keep = splitTop(v).filter((p) => !isDrop(p));
      if (keep.length === splitTop(v).length) return m;
      changed = true;
      return keep.length ? m.replace(v, keep.join(", ")) : pre && post ? ", " : "";
    });
    out = out.slice(0, a) + next + line.slice(head.length) + out.slice(b);
  }
  return changed ? out : null;
}

// --- preview page
const FONTS = "https://fonts.googleapis.com/css2?family=Geist:wght@300..700&family=Geist+Mono:wght@400..600&family=Inter:wght@300..700&family=JetBrains+Mono:wght@400..700&display=swap";
const page = (title, body, script = "", pad = 32, dark = false) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">${dark ? '<meta name="color-scheme" content="dark">' : ""}
<title>${title.replace(/[<&]/g, "")} preview</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="${FONTS}">
<style>${dark ? ":root{color-scheme:dark}" : ""}html,body{margin:0;padding:0;background:transparent}body{font-family:'Geist',ui-sans-serif,system-ui,sans-serif;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}*,*::before,*::after{box-sizing:border-box}#c{display:inline-block;padding:${pad}px}</style>
</head><body><div id="c">${body}</div>${script}</body></html>
`;

const React = await import(pathToFileURL(join(WEB, "node_modules/react/index.js")).href);
const { renderToStaticMarkup, renderToString } = await import(pathToFileURL(join(WEB, "node_modules/react-dom/server.node.js")).href);
await mkdir(TMP, { recursive: true });

// Hand-written interactive components ("use client" + React state) run in their preview: one shared React
// runtime (library-preview/_rt.js, a classic script, so the sandboxed iframe needs no CORS) and a small
// per-component bundle that hydrates the server-rendered markup.
const RT_ENTRY = join(TMP, "_rt-entry.mjs");
await writeFile(RT_ENTRY, 'import * as react from "react"; import * as jsxr from "react/jsx-runtime"; import { hydrateRoot } from "react-dom/client"; window.FuRT = { react, jsxr, hydrateRoot };');
if (!DARK) await build({ entryPoints: [RT_ENTRY], bundle: true, minify: true, format: "iife", outfile: join(PREVIEW, "_rt.js"), define: { "process.env.NODE_ENV": '"production"' }, nodePaths: [join(WEB, "node_modules")], logLevel: "error" });
const globals = {
  name: "fu-globals",
  setup(b) {
    b.onResolve({ filter: /^react(\/jsx-runtime)?$/ }, (a) => ({ path: a.path, namespace: "fu-global" }));
    b.onLoad({ filter: /.*/, namespace: "fu-global" }, (a) => ({ contents: "module.exports = window.FuRT." + (a.path === "react" ? "react" : "jsxr") + ";", loader: "js" }));
  },
};
async function hydrateScript(file, fn) {
  const entry = file.replace(/\.mjs$/, ".entry.tsx");
  await writeFile(entry, `import { ${fn} } from ${JSON.stringify(file.replace(/\.mjs$/, ".src.tsx"))};\nwindow.FuRT.hydrateRoot(document.getElementById("c"), <${fn} />);`);
  const r = await build({ entryPoints: [entry], bundle: true, minify: true, format: "iife", write: false, jsx: "automatic", plugins: [globals], logLevel: "error" });
  return '<script src="../_rt.js"></script><script>' + r.outputFiles[0].text.replace(/<\/script/gi, "<\\/script") + "</script>";
}

if (DARK) {
  await finalizeDark();
  await rm(TMP, { recursive: true, force: true });
  process.exit(0);
}

let finalized = 0, rendered = 0, skipped = 0, surfaced = 0, flattened = 0;
const failed = [];
for (const sys of await readdir(CODE)) {
  const dir = join(CODE, sys);
  if (!(await stat(dir)).isDirectory()) continue;
  await mkdir(join(PREVIEW, sys), { recursive: true });
  for (const file of (await readdir(dir)).filter((f) => f.endsWith(".txt") && !f.endsWith(".vue.txt"))) {
    const slug = file.slice(0, -4);
    const path = join(dir, file);
    let code = await readFile(path, "utf8");

    // 1. copy-ready code
    if (/from "(?:foundryui|ingotui)-icons\/react\//.test(code) || /Foundry/.test(code.slice(0, 400))) {
      const r = inlineIcons(code);
      if (r.missing) { failed.push(slug + " (icon " + r.missing + ")"); continue; }
      code = rebrand(r.code);
      await writeFile(path, code);
      finalized++;
    }

    // 1b. card surface for bare composites
    const wrapped = addSurface(code, sys, slug);
    if (wrapped) {
      code = wrapped;
      await writeFile(path, code);
      surfaced++;
    }

    // 1c. flat cards: no outer drop shadow on the component's card
    const flat = flattenRoot(code, slug);
    if (flat) {
      code = flat;
      await writeFile(path, code);
      flattened++;
    }

    // 2. live preview
    const html = join(PREVIEW, sys, slug + ".html");
    if (!FORCE && existsSync(html) && (await stat(html)).mtimeMs >= (await stat(path)).mtimeMs) { skipped++; continue; }
    try {
      const fn = code.match(/^export function (\w+)/m)?.[1];
      if (!fn) throw new Error("no exported component");
      const { code: js } = await transform(code, { loader: "tsx", jsx: "automatic", format: "esm" });
      const tmp = join(TMP, sys + "-" + slug + ".mjs");
      await writeFile(tmp, js);
      const mod = await import(pathToFileURL(tmp).href + "?t=" + Date.now());
      const live = /^"use client";/.test(code);
      const markup = (live ? renderToString : renderToStaticMarkup)(React.createElement(mod[fn]));
      const title = code.match(/^(?:"use client";\n)?\/\/ (.+?) \(/m)?.[1] ?? slug;
      // interactive components: the same helper the copied code runs, attached to the rendered markup
      let script = "";
      if (live) {
        await writeFile(tmp.replace(/\.mjs$/, ".src.tsx"), code);
        script = await hydrateScript(tmp, fn);
      }
      const at = code.indexOf("function fuInteract(");
      if (at >= 0) {
        const { code: helper } = await transform(code.slice(at), { loader: "ts", minifyWhitespace: true });
        script = "<script>" + helper.replace(/<\/script/gi, "<\\/script") + ";(function(){var r=document.getElementById('c').firstElementChild;try{fuInteract(r)}catch(e){}})()</script>";
      }
      const surf = code.includes(SURFACE_MARK) ? SURFACE[sys]?.padding ?? 0 : 0;
      await writeFile(html, page(title, markup, script, 32 - surf));
      rendered++;
    } catch (e) {
      failed.push(slug + " (" + String(e.message).slice(0, 80) + ")");
    }
  }
}
await rm(TMP, { recursive: true, force: true });

// 3. Specs for each component page, read from its finished code (lib/component-specs.generated.json).
//    Real, per-component facts (icons, type, colours, radii, size of the code) give every page its own text.
const words = (n) => n.replace(/(Bulk|Solid|Duotone|Twotone|Sharp|Icon)$/, "").replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase()).replace(/ ([A-Z])(?=[a-z])/g, (m) => m.toLowerCase());
const px = (v) => Math.round(parseFloat(v) * 2) / 2;
const top = (arr, n) => Object.entries(arr.reduce((m, x) => ((m[x] = (m[x] || 0) + 1), m), {})).sort((a, b) => b[1] - a[1]).slice(0, n);
const specs = {};
for (const sys of await readdir(CODE)) {
  const dir = join(CODE, sys);
  if (!(await stat(dir)).isDirectory()) continue;
  for (const file of (await readdir(dir)).filter((f) => f.endsWith(".txt") && !f.endsWith(".vue.txt"))) {
    const full = await readFile(join(dir, file), "utf8");
    const cut = full.indexOf("\n// Interactions:");
    const code = cut > 0 ? full.slice(0, cut) : full;
    const fn = code.match(/^export function (\w+)/m)?.[1];
    if (!fn) continue;
    const icons = [...new Set([...code.matchAll(/^const (\w+) = icon\(/gm)].map((m) => words(m[1])))];
    const fonts = (code.match(/Fonts: ([^.]+)\./)?.[1] ?? "").split(",").map((x) => x.trim()).filter((x) => x && x !== "none");
    const sizes = [...new Set([...code.matchAll(/fontSize: "([\d.]+)px"/g)].map((m) => px(m[1])))].sort((a, b) => a - b);
    const weights = [...new Set([...code.matchAll(/fontWeight: (\d{3})/g)].map((m) => +m[1]))].sort((a, b) => a - b);
    const colors = top([...code.matchAll(/#[0-9a-fA-F]{6}\b/g)].map((m) => m[0].toLowerCase()), 6).map(([c]) => c);
    const radii = [...new Set([...code.matchAll(/borderRadius: "([\d.]+)px"/g)].map((m) => px(m[1])).filter((r) => r > 0 && r < 999))].sort((a, b) => a - b).slice(0, 5);
    const lines = code.split("\n").length;
    specs[file.slice(0, -4)] = [fn, icons, fonts, sizes, weights, colors, radii, lines, cut > 0 || /^"use client";/.test(full) ? 1 : 0];
  }
}
await writeFile(join(WEB, "lib/component-specs.generated.json"), JSON.stringify(specs));
console.log(`library-finalize: specs for ${Object.keys(specs).length} components`);
console.log(`library-finalize: ${surfaced} bare composites given their system's card surface`);
console.log(`library-finalize: ${flattened} cards made flat (outer drop shadow removed)`);
console.log(`library-finalize: ${finalized} code files made self-contained, ${rendered} previews rendered, ${skipped} up to date, ${failed.length} failed`);
if (failed.length) console.log("  failed: " + failed.slice(0, 20).join("; ") + (failed.length > 20 ? " …" : ""));

// --- dark live previews (--dark). The system's card surface in Dark: each colour of the light card is looked up among
// the file's colour variables (data-dark/<sys>/vars.json, first mode = the light preview's mode) and swapped for the
// variable's Dark value, preferring a surface/background variable for the fill and a border variable for the hairline.
async function darkCard(sys) {
  const card = SURFACE[sys];
  const vars = JSON.parse(await readFile(join(WEB, "../../packages/figma-library/export/data-dark", sys, "vars.json"), "utf8").catch(() => "[]"));
  if (!card || !vars.length) return null;
  const swap = (hex, roles) => {
    const hits = vars.filter((v) => { const ms = Object.values(v.m); return ms[0] && ms[0][0] === hex.toLowerCase() && ms[0][1] === 1; });
    const darkOf = (v) => { const k = Object.keys(v.m).find((n) => /dark/i.test(n) && !/original/i.test(n)); return k && v.m[k][1] === 1 ? v.m[k][0] : null; };
    // roles: most specific name first (bg/surface before any other white surface, border/default before dividers)
    const best = roles.map((re) => hits.find((v) => re.test(v.n) && darkOf(v))).find(Boolean) || hits.find((v) => darkOf(v));
    return best ? darkOf(best) : null;
  };
  const bg = swap(card.background, [/^bg\/surface$/i, /^(bg|surface)\/(card|surface)$/i, /^(bg|surface)\//i, /surface|card/i]);
  let missing = !bg;
  const shadow = card.boxShadow.replace(/#[0-9a-f]{6}/gi, (h) => { const d = swap(h, [/^border\/default$/i, /^border\/(card|subtle)$/i, /^border\/(?!.*raised)/i, /border|line/i]); if (!d) missing = true; return d || h; });
  return missing ? null : { ...card, background: bg, boxShadow: shadow };
}
async function finalizeDark() {
  const EXPORT = join(WEB, "../../packages/figma-library/export");
  const TH = Number((process.argv.find((a) => a.startsWith("--threshold=")) || "--threshold=99").slice(12));
  const only = process.argv.find((a) => a.startsWith("--systems="))?.slice(10).split(",");
  const approvedRaw = JSON.parse(await readFile(join(EXPORT, "data-dark", "approved-extra.json"), "utf8").catch(() => "[]"));
  const APPROVED = new Set(Array.isArray(approvedRaw) ? approvedRaw : Object.keys(approvedRaw)); // slugs
  // rejected by eye (wrong capture, real defect): held whatever the score
  const REJECTED = new Set(JSON.parse(await readFile(join(EXPORT, "data-dark", "rejected.json"), "utf8").catch(() => "[]")));
  const manifestFile = join(WEB, "lib/dark-previews.json");
  const manifest = JSON.parse(await readFile(manifestFile, "utf8").catch(() => "{}"));
  const report = [];
  for (const sys of (await readdir(join(EXPORT, "out-dark")).catch(() => [])).filter((s) => !only || only.includes(s))) {
    const qa = JSON.parse(await readFile(join(EXPORT, "data-dark", sys, "qa.json"), "utf8").catch(() => "[]"));
    const card = await darkCard(sys);
    let rendered = 0, failed = [], held = 0;
    for (const r of qa) {
      const src = join(EXPORT, "out-dark", sys, r.slug + ".dark.tsx");
      const html = join(PREVIEW, sys, r.slug + ".dark.html");
      // approved by eye (data-dark/approved-extra.json, like light's data/approved-extra.json): the render matches the dark
      // Figma frame by eye and only loses points to anti-aliasing / sub-pixel text drift
      const pass = r.score !== undefined && !REJECTED.has(r.slug) && (r.score >= TH || APPROVED.has(r.slug)) && existsSync(join(PREVIEW, sys, r.slug + ".html")) && existsSync(src);
      delete manifest[r.slug];
      if (!pass) { held++; await rm(html, { force: true }); continue; }
      try {
        let code = await readFile(src, "utf8");
        if (/from "(?:foundryui|ingotui)-icons\/react\//.test(code) || /Foundry/.test(code.slice(0, 400))) {
          const x = inlineIcons(code);
          if (x.missing) throw new Error("icon " + x.missing);
          code = rebrand(x.code);
        }
        const wrapped = addSurface(code, sys, r.slug, card || undefined);
        if (wrapped && !card) throw new Error("no dark card surface for " + sys);
        if (wrapped) code = wrapped;
        code = flattenRoot(code, r.slug) ?? code;
        await writeFile(src, code); // copy-ready dark code, like library-code/<sys>/<slug>.txt for light
        const fn = code.match(/^export function (\w+)/m)?.[1];
        if (!fn) throw new Error("no exported component");
        const { code: js } = await transform(code, { loader: "tsx", jsx: "automatic", format: "esm" });
        const tmp = join(TMP, sys + "-" + r.slug + ".dark.mjs");
        await writeFile(tmp, js);
        const mod = await import(pathToFileURL(tmp).href + "?t=" + Date.now());
        const live = /^"use client";/.test(code);
        const markup = (live ? renderToString : renderToStaticMarkup)(React.createElement(mod[fn]));
        const title = code.match(/^(?:"use client";\n)?\/\/ (.+?) \(/m)?.[1] ?? r.slug;
        let script = "";
        if (live) { await writeFile(tmp.replace(/\.mjs$/, ".src.tsx"), code); script = await hydrateScript(tmp, fn); }
        const at = code.indexOf("function fuInteract(");
        if (at >= 0) {
          const { code: helper } = await transform(code.slice(at), { loader: "ts", minifyWhitespace: true });
          script = "<script>" + helper.replace(/<\/script/gi, "<\\/script") + ";(function(){var r=document.getElementById('c').firstElementChild;try{fuInteract(r)}catch(e){}})()</script>";
        }
        const surf = code.includes(SURFACE_MARK) ? SURFACE[sys]?.padding ?? 0 : 0;
        await writeFile(html, page(title, markup, script, 32 - surf, true));
        manifest[r.slug] = true;
        rendered++;
      } catch (e) {
        failed.push(r.slug + " (" + String(e.message).slice(0, 80) + ")");
        await rm(html, { force: true });
      }
    }
    report.push({ sys, rendered, held, failed });
  }
  // drop keys whose dark file is gone (a renamed slug left its old key behind, and the template cards match keys by
  // node id, so a stale key hid the real dark preview)
  for (const k of Object.keys(manifest)) if (!existsSync(join(PREVIEW, k.split("-")[0], k + ".dark.html"))) delete manifest[k];
  const sorted = Object.fromEntries(Object.keys(manifest).sort().map((k) => [k, true]));
  await writeFile(manifestFile, JSON.stringify(sorted, null, 1) + "\n");
  for (const x of report) console.log(`library-finalize --dark: ${x.sys}: ${x.rendered} dark previews, ${x.held} held (below threshold or no light preview), ${x.failed.length} failed` + (x.failed.length ? "\n  " + x.failed.join("; ") : ""));
  console.log(`library-finalize --dark: manifest ${Object.keys(sorted).length} slugs`);
}
