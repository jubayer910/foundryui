import { Section, SectionTitle } from "./ui";
import { ed } from "@/lib/content/edit";
import { Hi } from "./pricing-icons";
import { JsonLd, faqLd } from "@/lib/seo";
import { TEMPLATES } from "@/components/site/templates/data";
import iconStats from "@/lib/icon-stats.json";
import { DEFAULT_SETTINGS } from "@/lib/settings";

/**
 * Home v4 · FAQ (Figma "FAQ"): title left, accordion right, the first question open. Native details/summary, so it
 * works without JS and is announced as a disclosure. Answers follow the live support answers (/support FAQPage);
 * keep them in step when those change. No prices here: they live on the cards above and on /pricing.
 */

const fmt = (n: number) => n.toLocaleString("en-US");
const SUPPORT = DEFAULT_SETTINGS.support.email;

const QA: { q: string; a: string }[] = [
  {
    q: "What do I get for free?",
    a: `With a free account: the Loopo system, ${TEMPLATES.length} dashboard templates, ${fmt(iconStats.line)} stroke icons, Copy to Figma and the MCP server with 50 calls a day. Loopo is open source under MIT, so it works in commercial projects too; the other free items are for personal, learning and non-commercial projects.`,
  },
  {
    q: "What does Lifetime mean?",
    a: "One payment for everything in Pro, for one person, that never expires: every current and future design system, every update and both light and dark mode. A later price change never applies to a Lifetime purchase already made.",
  },
  {
    q: "Can I use it in client and commercial work?",
    a: "Yes, with Pro, Lifetime or a team deal: your SaaS, products you sell and client work, with no royalty, per-user fee or revenue limit. You can hand the code over to your client. On Free, Loopo is MIT and works anywhere; the other free items are for personal and non-commercial projects only.",
  },
  {
    q: "How does my agent use it?",
    a: "Connect the Ingot UI MCP server to Claude Code, Cursor, VS Code, Codex or any remote MCP client. Your agent gets the design tokens, checked React components, charts, icons and Figma builds, so the screens it writes come from one system. Free accounts get 50 calls a day; Pro and Lifetime are unlimited.",
  },
  {
    q: "Is the code checked against Figma?",
    a: "Yes. Every generated component is rendered and compared pixel by pixel with its Figma original before it is published, and the match score is shown on its page. The check covers the look; it does not test behaviour or accessibility.",
  },
  {
    q: "Can I get a refund?",
    a: `Yes. Every paid plan has a 7-day refund, no questions asked. Write to ${SUPPORT} from the email you paid with, and the refund goes back through Creem to the card or wallet you paid with.`,
  },
];

export function HomeFaq() {
  return (
    <Section id="faq" label="Questions (FAQ)" tone="soft" className="scroll-mt-6">
      <JsonLd data={faqLd(QA)} />
      <div className="flex flex-col gap-8 md:flex-row md:gap-20">
        <SectionTitle id="faq-title" edit="home.faq.title" className="shrink-0 !text-left md:w-[145px]">
          Questions
        </SectionTitle>
        <div className="min-w-0 flex-1 border-t border-hair">
          {QA.map(({ q, a }, i) => (
            <details key={q} open={i === 0} className="group border-b border-hair" {...{ "data-section-item": `Question ${i + 1}` }}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-[22px] text-[17px] font-medium leading-[22px] tracking-[-0.01em] text-ink outline-none group-open:pb-2.5 focus-visible:underline focus-visible:underline-offset-4 [&::-webkit-details-marker]:hidden">
                <span {...ed(`home.faq.q${i + 1}`)}>{q}</span>
                <Hi name="add-01" size={18} className="mt-[2px] group-open:hidden" />
                <Hi name="minus-sign" size={18} className="mt-[2px] hidden group-open:block" />
              </summary>
              <p className="pb-[22px] text-[15px] leading-6 text-ink/60" {...ed(`home.faq.a${i + 1}`)}>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
