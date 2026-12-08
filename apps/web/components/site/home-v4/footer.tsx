import Link from "next/link";
import { XIcon, ArrowUpRight } from "./community";
import { ed, edl, edv, sec } from "@/lib/content/edit";

/**
 * Figma s15 "Footer · dark, watermark": dark by design in both themes, so colours are literal (the theme flips
 * Tailwind's white/black). Logo, tagline and the X pill on the left, five link columns, a divider with the
 * copyright line, then the giant 7% white logo cut off by the bottom edge.
 */

const ASK = "What is Ingot UI (ingotui.com)? Summarise its dashboard design systems, MCP server and pricing.";
const q = encodeURIComponent(ASK);

type FooterLink = { label: string; href: string; external?: boolean; title?: string };

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Components", href: "/components" },
      { label: "Templates", href: "/templates" },
      { label: "Charts", href: "/charts" },
      { label: "Icons", href: "/icons" },
      { label: "Design systems", href: "/systems" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Build",
    links: [
      { label: "MCP server", href: "/mcp" },
      { label: "Docs and CLI", href: "/docs" },
      { label: "Compare", href: "/compare" },
      { label: "Changelog", href: "/changelog" },
      { label: "Roadmap", href: "/roadmap" },
    ],
  },
  {
    title: "Ingot UI",
    links: [
      { label: "Wall of love", href: "/wall-of-love" },
      { label: "Blog", href: "/blog" },
      { label: "About", href: "/about" },
      { label: "Support", href: "/support" },
      { label: "License", href: "/license" },
    ],
  },
  {
    title: "Ask AI about us",
    links: [
      { label: "ChatGPT", href: `https://chatgpt.com/?q=${q}`, external: true },
      { label: "Claude", href: `https://claude.ai/new?q=${q}`, external: true },
      { label: "Perplexity", href: `https://www.perplexity.ai/search?q=${q}`, external: true },
      // Gemini has no official prefill parameter: it opens a new chat.
      { label: "Gemini", href: "https://gemini.google.com/app", external: true, title: "Opens Gemini; ask: " + ASK },
      { label: "Grok", href: `https://grok.com/?q=${q}`, external: true },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
      { label: "Refunds", href: "/refund" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
];

const LINK = "inline-flex min-h-[18px] items-center gap-1 text-[13px] font-medium leading-[18px] text-[#fff]/55 transition-colors hover:text-[#fff] max-lg:min-h-8";

export function HomeFooter() {
  const year = new Date().getFullYear();
  return (
    <footer {...sec("home.footer", "Footer")} className="-mx-4 overflow-hidden bg-[#0a0a0a] text-[#fff] sm:-mx-6 [:root[data-theme=dark]_&]:shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]">
      <div className="mx-auto w-full max-w-[1088px] px-4 pt-14 sm:px-6 lg:pt-[72px]">
        <div className="flex flex-col gap-12 xl:flex-row xl:justify-between xl:gap-0">
          <div className="flex flex-col items-start">
            <Link href="/" aria-label="Ingot UI home" className="block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/home/footer-logo.svg" alt="Ingot UI" width={88} height={22} className="block h-[22px] w-[88px]" />
            </Link>
            <p {...ed("home.footer.tagline")} className="mt-[22px] whitespace-pre-line text-[15px] leading-6 text-[#fff]/55">{"Dashboard design systems\nfor people and agents."}</p>
            <a
              href="https://x.com/ingotui"
              target="_blank"
              rel="noopener"
              aria-label="Ingot UI on X, @ingotui (opens in a new tab)"
              className="mt-[22px] inline-flex h-9 items-center gap-2 rounded-full pl-3 pr-3.5 text-[13px] font-medium leading-[18px] text-[#fff]/80 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.16)] transition-[box-shadow,color] hover:text-[#fff] hover:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.32)]"
            >
              <XIcon size={16} />
              @ingotui
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 xl:w-[705px] xl:gap-0">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 {...edv("home.footer.col", col.title)} className="text-[13px] font-medium leading-[18px] text-[#fff]">{col.title}</h2>
                <ul className="mt-7 flex flex-col gap-3 max-lg:mt-4 max-lg:gap-1">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.external ? (
                        <a href={l.href} target="_blank" rel="noopener" title={l.title} className={LINK}>
                          {l.label}
                          <ArrowUpRight size={12} className="opacity-40" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <Link href={l.href} className={LINK} {...edl(`home.footer.link.${l.href.replace(/[^a-z0-9]+/g, "-")}`)}>
                          <span {...ed(`home.footer.link.${l.href.replace(/[^a-z0-9]+/g, "-")}`)}>{l.label}</span>
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#fff]/10 pt-[15px] text-[12px] leading-[16.8px] text-[#fff]/40 sm:flex-row sm:justify-between lg:mt-[34px]">
          <p>© {year} Ingot UI</p>
          <p {...ed("home.footer.made-for")}>Made for Figma and React</p>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/home/footer-watermark.svg" alt="" aria-hidden="true" width={1040} height={200} className="mt-10 block h-auto w-full select-none lg:mt-[47px]" draggable={false} />
      </div>
    </footer>
  );
}
