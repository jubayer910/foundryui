import { ed, edv } from "@/lib/content/edit";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { SITE_URL } from "@/lib/catalog";
import { PageHead } from "@/components/site/page-head";
import { IlloTile } from "@/components/site/illo";

export const metadata: Metadata = pageMeta({ title: "Docs: install, tokens, Figma and AI agents", description: "Install Ingot UI with the CLI or shadcn, wire the Tailwind v4 tokens, theme a system, copy to Figma and use the library with AI agents. Licence included.", path: "/docs", image: "/docs/opengraph-image" });

const H = "mt-10 text-[14px] font-medium scroll-mt-6";
const P = "mt-2 text-[13px] leading-relaxed text-mute";
const C = "card mt-3 overflow-x-auto p-3 font-fu-mono text-[12px] leading-relaxed";

export default function DocsPage() {
  return (
    <div className="max-w-[1100px]">
      <PageHead edit="docs" title="CLI and docs" sub="Install, theme and use Ingot UI in your project." />
      <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[["install", "Install", "terminal"], ["tokens", "Tokens & theming", "tokens"], ["figma", "Figma", "frames"], ["agents", "AI agents", "server"]].map(([id, l, scene]) => (
          <li key={id}>
            <a href={"#" + id} className="group block">
              <IlloTile scene={scene} label={l} className="h-[120px] transition-colors group-hover:bg-chip" />
              <span className="mt-2 block text-[13px] font-medium" {...edv("docs", l)}>{l}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-6 grid gap-10 lg:grid-cols-[180px_1fr]">
      <aside className="hidden lg:block">
        <nav className="sticky top-5 flex flex-col text-[13px]" aria-label="On this page">
          {[["install", "Install"], ["tokens", "Tokens & theming"], ["figma", "Figma"], ["agents", "AI agents"], ["license", "License"]].map(([id, l]) => (
            <a key={id} href={"#" + id} className="flex h-7 items-center rounded-[6px] px-2 text-mute hover:bg-tile hover:text-ink" {...edv("docs", l)}>{l}</a>
          ))}
        </nav>
      </aside>
      <article className="min-w-0 max-w-2xl">
        <p className={P + " !mt-0"} {...ed("docs.ingot-ui-components-are-plain")}>Ingot UI components are plain React 19 + Tailwind CSS v4 files you own. Interactive parts use Base UI for accessibility.</p>

        <h2 id="install" className={H} {...ed("docs.install")}>Install</h2>
        <p className={P} {...ed("docs.in-a-next-js-vite")}>In a Next.js, Vite or Remix project with Tailwind v4:</p>
        <pre className={C}>{"npx ingotui init\nnpx ingotui add button kpi-card capsule-bars"}</pre>
        <p className={P} {...ed("docs.prefer-shadcn-every-free-component")}>Prefer shadcn? Every free component is a shadcn registry item:</p>
        <pre className={C}>{"npx shadcn add " + SITE_URL + "/r/button.json"}</pre>

        <h2 id="tokens" className={H} {...ed("docs.tokens-amp-theming")}>Tokens &amp; theming</h2>
        <p className={P}>Each system is a set of <code className="font-fu-mono text-xs">--fu-*</code> CSS variables. The theme bridge maps them to Tailwind utilities like <code className="font-fu-mono text-xs">bg-fu-surface</code> and <code className="font-fu-mono text-xs">text-fu-ink</code>. Import both in your global CSS:</p>
        <pre className={C}>{'@import "tailwindcss";\n@import "./styles/ingot/theme.css";\n@import "./styles/ingot/loopo.css";'}</pre>
        <p className={P}>Switch systems by swapping the token file, or scope one per area with <code className="font-fu-mono text-xs">data-system=&quot;loopo&quot;</code>. Light mode ships at launch; dark mode is the first update.</p>

        <h2 id="figma" className={H} {...ed("docs.figma")}>Figma</h2>
        <p className={P} {...ed("docs.on-any-component-page-copy")}>On any component page, “Copy to Figma” puts the component on your clipboard (charts and icons as editable vectors). Pro plans include the full Figma kit for each system with variables, components and screens.</p>

        <h2 id="agents" className={H} {...ed("docs.ai-agents")}>AI agents</h2>
        <p className={P}>
          Connect the MCP server (see <Link href="/mcp" className="font-medium text-ink underline underline-offset-2" {...ed("docs.mcp-amp-cli")}>MCP &amp; CLI</Link>). Ask your agent to run <code className="font-fu-mono text-xs">init_project</code> first: it writes the tokens and a rules file so later sessions keep using the system.
        </p>

        <h2 id="license" className={H} {...ed("docs.license")}>License</h2>
        <IlloTile scene="docs" label="Licence terms" className="mt-3 h-[130px]" />
        <p className={P} {...ed("docs.with-pro-lifetime-or-a")}>With Pro, Lifetime or a team deal, use components in unlimited personal and commercial projects, including your SaaS and client work. On the Free plan, Loopo is open source under MIT and works in commercial projects too; the other free items are for personal, learning and non-commercial projects, and they stay free forever. Pro components need an active Pro or Lifetime plan when you copy them; what you shipped stays yours. You may not resell or redistribute the library itself as a UI kit.</p>
        <p className={P}>
          The <Link href="/license" className="font-medium text-ink underline underline-offset-2" {...ed("docs.full-licence")}>full licence</Link> has a plan-by-plan table for SaaS, client, open-source and team use, answers to common questions and the numbered terms.
        </p>
      </article>
      </div>
    </div>
  );
}
