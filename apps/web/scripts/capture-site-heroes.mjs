#!/usr/bin/env node
/**
 * Screenshot the hero (first screen) of each tool named in a comparison guide, from its official site, for the
 * "site" blog block. Our own site is captured in light and dark. Rules: docs/SEO-SYSTEM.md, "Visuals and tables".
 *
 *   PUPPETEER_CORE=/path/to/node_modules/puppeteer-core node scripts/capture-site-heroes.mjs [id ...]
 *
 * Writes public/blog/sites/<id>.webp (1440x900 viewport, WebP q80) and public/blog/sites/captured.json with the
 * capture date per id, which the block prints as "captured Mon YYYY". Re-run when a guide is updated.
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const puppeteer = require(process.env.PUPPETEER_CORE || "puppeteer-core");
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUT = path.resolve("public/blog/sites");

/** id -> official URL. Add a tool here before using it in a post. */
export const SITES = {
  // ours: OUR_BASE=http://localhost:3217 captures the current build (dark mode before it is live)
  "ingotui-light": process.env.OUR_BASE || "https://ingotui.com",
  "ingotui-dark": process.env.OUR_BASE || "https://ingotui.com",
  shadcn: "https://ui.shadcn.com",
  untitledui: "https://www.untitledui.com",
  "tailwind-plus": "https://tailwindcss.com", // /plus redirects to sign-in since it closed to new customers
  tremor: "https://tremor.so",
  mui: "https://mui.com",
  "ant-design": "https://ant.design",
  "ant-design-pro": "https://pro.ant.design",
  mantine: "https://mantine.dev",
  tailadmin: "https://tailadmin.com",
  flowbite: "https://flowbite.com",
  material: "https://m3.material.io",
  chakra: "https://chakra-ui.com",
  daisyui: "https://daisyui.com",
  refine: "https://refine.dev",
  "base-ui": "https://base-ui.com",
  radix: "https://www.radix-ui.com",
  // email marketing platforms (their reporting pages)
  "mailchimp-reports": "https://mailchimp.com/features/reports-and-analytics/",
  "klaviyo-reporting": "https://www.klaviyo.com/features/reporting",
  "brevo-email": "https://www.brevo.com/features/email-marketing/",
  "hubspot-analytics": "https://www.hubspot.com/products/marketing/analytics",
  // chart libraries
  echarts: "https://echarts.apache.org/en/index.html",
  chartjs: "https://www.chartjs.org",
  highcharts: "https://www.highcharts.com",
  nivo: "https://nivo.rocks",
  recharts: "https://recharts.org",
  victory: "https://commerce.nearform.com/open-source/victory",
  visx: "https://airbnb.io/visx",
  // Tailwind and AI-agent kits
  preline: "https://preline.co",
  wunderui: "https://wunderui.com",
  shadcnstudio: "https://shadcnstudio.com",
  tailgrids: "https://tailgrids.com",
  // MCP servers (each one's official page)
  "figma-mcp": "https://developers.figma.com/docs/figma-mcp-server/",
  "21st": "https://21st.dev",
  "playwright-mcp": "https://github.com/microsoft/playwright-mcp",
  "chrome-devtools-mcp": "https://github.com/ChromeDevTools/chrome-devtools-mcp",
  "storybook-mcp": "https://storybook.js.org/docs/ai/mcp/overview",
  context7: "https://context7.com",
  "framer-mcp": "https://www.framer.com/developers/mcp",
  // dark mode dashboard guide (the -dark suffix emulates prefers-color-scheme: dark)
  linear: "https://linear.app",
  "vercel-dark": "https://vercel.com",
  // design system examples
  carbon: "https://carbondesignsystem.com",
  "atlassian-design": "https://atlassian.design",
  polaris: "https://polaris.shopify.com",
  primer: "https://primer.style",
  "govuk-design": "https://design-system.service.gov.uk",
  fluent2: "https://fluent2.microsoft.design",
  spectrum: "https://spectrum.adobe.com",
  // analytics tools (each one's official product page)
  "ga4": "https://marketingplatform.google.com/about/analytics/",
  mixpanel: "https://mixpanel.com",
  "amplitude-analytics": "https://amplitude.com/amplitude-analytics",
  "posthog-web-analytics": "https://posthog.com/web-analytics",
  // tailwind vs shadcn
  tailwindcss: "https://tailwindcss.com",
};

const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(SITES);
mkdirSync(OUT, { recursive: true });
const logFile = path.join(OUT, "captured.json");
const log = existsSync(logFile) ? JSON.parse(readFileSync(logFile, "utf8")) : {};

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--hide-scrollbars"] });
for (const id of ids) {
  const url = SITES[id];
  if (!url) { console.log("unknown id", id); continue; }
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  const dark = id.endsWith("-dark");
  if (id.startsWith("ingotui")) await page.evaluateOnNewDocument((d) => { localStorage.setItem("ingot-theme", d ? "dark" : "light"); }, dark);
  await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: dark ? "dark" : "light" }]);
  try {
    await page.goto(url, { waitUntil: "networkidle2", timeout: 45000 });
  } catch (e) { console.log("slow load", id, String(e).slice(0, 80)); }
  await new Promise((r) => setTimeout(r, 2500));
  // Close cookie and promo banners: prefer the privacy-preserving button, then hide what is left.
  await page.evaluate(() => {
    const btns = [...document.querySelectorAll("button, a[role=button]")];
    const pick = (re) => btns.find((b) => re.test((b.textContent || "").trim()) && b.offsetParent);
    if (!/^(localhost|ingotui\.com)$/.test(location.hostname)) (pick(/^(reject all|decline|reject|only necessary|necessary only)$/i) || pick(/^(accept all|accept|got it|ok|i agree|agree)$/i))?.click();
    for (const el of document.querySelectorAll("body *")) {
      const s = getComputedStyle(el);
      if ((s.position === "fixed" || s.position === "sticky") && /cookie|consent|gdpr/i.test((el.id || "") + " " + (el.className?.toString?.() || "") + " " + (el.textContent || "").slice(0, 300)) && el.getBoundingClientRect().top > 200) el.style.display = "none"; // hide, never remove: frameworks own these nodes
    }
    // common consent managers (OneTrust, Cookiebot, Osano): hide, don't accept
    document.querySelectorAll("#onetrust-consent-sdk, #onetrust-banner-sdk, #CybotCookiebotDialog, .osano-cm-window, .govuk-cookie-banner, [class*='cookie-banner'], [id*='cookie-banner']").forEach((e) => (e.style.display = "none"));
    // anything fixed at the bottom of the first screen that talks about cookies or consent
    for (const y of [880, 820, 760]) {
      let el = document.elementFromPoint(720, y), top = null;
      while (el && el !== document.body) { if (getComputedStyle(el).position === "fixed") top = el; el = el.parentElement; }
      if (top && /cookie|consent|privacy/i.test(top.textContent || "")) top.style.display = "none";
    }
    // our own shot: no dev badge and no dated promo bar
    if (location.hostname === "localhost" || location.hostname === "ingotui.com") {
      document.querySelectorAll("nextjs-portal").forEach((e) => e.remove());
      const bar = [...document.querySelectorAll("body *")].find((e) => { const r = e.getBoundingClientRect(); return r.top < 2 && r.height > 20 && r.height < 70 && r.width > 1000 && /Lifetime|deal|% off/i.test(e.textContent || ""); });
      if (bar) bar.style.display = "none"; // hide, not remove: React still owns the node
    }
    window.scrollTo(0, 0);
  });
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: path.join(OUT, id + ".webp"), type: "webp", quality: 80 });
  log[id] = { url, at: new Date().toISOString().slice(0, 10) };
  console.log("ok", id);
  await page.close();
}
await browser.close();
writeFileSync(logFile, JSON.stringify(log, null, 1) + "\n");
