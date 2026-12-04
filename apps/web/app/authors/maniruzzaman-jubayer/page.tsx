import type { Metadata } from "next";
import Link from "next/link";
import { posts, fmtDate } from "@/lib/blog";
import { AUTHOR, AUTHOR_PATH, authorLd } from "@/lib/author";
import { JsonLd, abs, breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: `${AUTHOR.name}, ${AUTHOR.role} and founder of Ingot UI`,
  description: `${AUTHOR.name} writes the Ingot UI guides on dashboard design, UI kits and design systems. Design engineer since 2021, building SaaS, fintech and AI products in Figma and code.`,
  path: AUTHOR_PATH,
});

/** Author profile: who writes the guides, what they know, and where else they publish. */
export default function AuthorPage() {
  const list = posts.filter((p) => !p.draft);
  return (
    <div className="max-w-[860px]">
      <JsonLd
        data={[
          breadcrumbLd([["Ingot UI", "/"], ["Resources", "/blog"], [AUTHOR.name, AUTHOR_PATH]]),
          { "@context": "https://schema.org", "@type": "ProfilePage", "@id": abs(AUTHOR_PATH) + "#webpage", url: abs(AUTHOR_PATH), name: AUTHOR.name, mainEntity: authorLd() },
        ]}
      />
      <nav className="flex items-center gap-1 text-[12px] text-mute" aria-label="Breadcrumb">
        <Link href="/blog" className="hover:text-ink">Resources</Link>
        <span aria-hidden="true">/</span>
        <span>Author</span>
      </nav>
      <header className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={AUTHOR.photo} alt={AUTHOR.name} width={96} height={96} className="size-24 shrink-0 rounded-full object-cover" />
        <div>
          <h1 className="text-[30px] font-medium leading-[1.12] tracking-[-0.025em]">{AUTHOR.name}</h1>
          <p className="mt-1 text-[14px] text-mute">{AUTHOR.role}, {AUTHOR.roleHere}. {AUTHOR.location}.</p>
        </div>
      </header>
      <p className="mt-6 text-[16px] leading-[1.65] text-ink-2">{AUTHOR.bio}</p>
      <p className="mt-3 text-[16px] leading-[1.65] text-ink-2">
        The guides on this site come from that work: the components they show are real Ingot UI components, each one checked against its Figma original, and the comparisons follow the <Link href="/about#editorial" className="text-ink underline underline-offset-2">editorial policy</Link>.
      </p>
      <h2 className="mt-8 text-[13px] font-medium">Elsewhere</h2>
      <ul className="mt-2 flex flex-wrap gap-2 text-[13px]">
        {AUTHOR.sameAs.map((u) => (
          <li key={u}>
            <a href={u} rel="me noopener" target="_blank" className="inline-flex rounded-full bg-chip px-3 py-1 text-ink hover:bg-chip-2">{new URL(u).hostname.replace(/^www\./, "")}</a>
          </li>
        ))}
      </ul>
      <h2 className="mt-10 text-[13px] font-medium">Guides by {AUTHOR.short} ({list.length})</h2>
      <ul className="mt-3 divide-y divide-hair border-y border-hair">
        {list.map((p) => (
          <li key={p.slug}>
            <Link href={"/blog/" + p.slug} className="flex flex-col gap-0.5 py-3 hover:bg-tile sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <span className="text-[15px] font-medium leading-snug">{p.title}</span>
              <time dateTime={p.updated ?? p.date} className="shrink-0 text-[12px] text-mute">{fmtDate(p.updated ?? p.date)}</time>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
