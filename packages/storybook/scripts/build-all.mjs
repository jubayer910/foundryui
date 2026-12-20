#!/usr/bin/env node
/**
 * Static Storybooks for Cloudflare Pages (storybook.ingotui.com/<system>/).
 *   node scripts/build-all.mjs              all nine systems
 *   node scripts/build-all.mjs loopo montra just these
 * Free systems build in full mode (live React). Pro systems build in preview mode: the static markup
 * ingotui.com already serves, no component source in the bundle. Output: dist/<system>/ + dist/index.html.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(HERE, "dist");
const all = readdirSync(join(HERE, "../../apps/web/public/library-code"));
const pick = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const systems = pick.length ? pick : ["loopo", ...all.filter((s) => s !== "loopo")];
mkdirSync(DIST, { recursive: true });

for (const sys of systems) {
  execFileSync("node", [join(HERE, "scripts/generate.mjs"), sys], { stdio: "inherit", env: { ...process.env, NODE_NO_WARNINGS: "1" } });
  rmSync(join(DIST, sys), { recursive: true, force: true });
  execFileSync("npx", ["storybook", "build", "--quiet", "-o", join(DIST, sys)], { cwd: HERE, stdio: "inherit", env: { ...process.env, INGOT_SYSTEM: sys } });
  // a Pro build must never carry component source: fail loudly if it does
  const meta = JSON.parse(readFileSync(join(HERE, "generated", sys, "system.json"), "utf8"));
  if (meta.mode === "preview") {
    const js = readdirSync(join(DIST, sys, "assets")).filter((f) => f.endsWith(".js")).map((f) => readFileSync(join(DIST, sys, "assets", f), "utf8")).join("\n");
    if (/from Ingot UI \(ingotui\.com\)/.test(js)) throw new Error(sys + ": component source found in a preview build");
  }
}

const built = readdirSync(DIST).filter((d) => !d.includes("."));
const metas = built.map((s) => { try { return JSON.parse(readFileSync(join(HERE, "generated", s, "system.json"), "utf8")); } catch { return { slug: s, name: s, mode: "?" }; } });
writeFileSync(
  join(DIST, "index.html"),
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ingot UI Storybooks</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400..600&display=swap">
<style>body{margin:0;background:#f5f5f5;color:#202020;font:15px/1.5 Geist,system-ui,sans-serif}main{max-width:720px;margin:0 auto;padding:64px 16px}h1{font-size:28px;letter-spacing:-.02em;margin:0 0 8px}p{color:#747474;margin:0 0 32px}ul{list-style:none;padding:0;display:grid;gap:8px}a{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;background:#fff;border:1px solid #ececec;border-radius:12px;color:inherit;text-decoration:none}a:hover{border-color:#e1e1e1;background:#fafafa}span{color:#747474;font-size:13px}</style></head>
<body><main><h1>Ingot UI Storybooks</h1><p>One Storybook per design system, generated from the registry. Free systems run the real React code; Pro systems show previews, and the code lives on <a style="display:inline;padding:0;border:0;background:none;text-decoration:underline" href="https://ingotui.com/pricing">ingotui.com</a>.</p><ul>
${metas.map((m) => `<li><a href="./${m.slug}/"><strong>${m.name}</strong><span>${m.components} components · ${m.mode === "full" ? "live code" : "previews"}</span></a></li>`).join("\n")}
</ul></main></body></html>\n`,
);
console.log("built: " + built.join(", ") + " → dist/");
