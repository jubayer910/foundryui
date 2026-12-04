import Link from "next/link";
import { Icon } from "@/registry/components/icons";
import { PostBody } from "@/components/site/blog/post-body";
import { PostCover } from "@/components/site/illo";
import { Rich } from "@/components/site/blog/rich";
import { ItemCard } from "@/components/site/item-card";
import { fmtDate, readingTime, toc, wordCount, type Post } from "@/lib/blog";
import { entries } from "@/lib/library";
import { JsonLd, ORG_ID, abs, breadcrumbLd, faqLd, plain, PUBLISHER } from "@/lib/seo";
import { AUTHOR, AUTHOR_PATH, authorLd } from "@/lib/author";
import { BlogToc } from "@/components/site/blog/blog-toc";
import { SharePost } from "@/components/site/blog/share-post";
import { PostCard } from "@/components/site/blog/post-card";

const SUMMARIZE = [
  ["ChatGPT", "/logos/chatgpt.svg", (q: string) => "https://chatgpt.com/?q=" + q],
  ["Claude", "/logos/claude.svg", (q: string) => "https://claude.ai/new?q=" + q],
  ["Perplexity", "/logos/perplexity.svg", (q: string) => "https://www.perplexity.ai/search?q=" + q],
] as const;

/** The post page. Shared by the static code-post route (app/blog/[slug]) and the per-request database route (app/blog-db/[slug]). */
export function PostArticle({ p, more }: { p: Post; more: Post[] }) {
  const url = abs("/blog/" + p.slug);
  const contents = toc(p);
  const comps = p.related.map((s) => entries.find((e) => e.slug === s)).filter((e): e is NonNullable<typeof e> => !!e).slice(0, 4);
  const prompt = encodeURIComponent(`Summarize the key points of "${p.title}" by ${PUBLISHER} (${url}) for a founder building a dashboard.`);

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": url + "#article",
    headline: p.title,
    description: p.description,
    url,
    mainEntityOfPage: url,
    image: abs("/blog/" + p.slug + "/opengraph-image"),
    datePublished: p.date,
    dateModified: p.updated ?? p.date,
    author: authorLd(),
    publisher: { "@id": ORG_ID },
    articleSection: p.category,
    keywords: p.keyword,
    wordCount: wordCount(p),
    inLanguage: "en",
    about: p.systems.map((s) => ({ "@type": "CreativeWork", name: s, url: abs("/systems/" + s) })),
  };

  return (
    <article className="max-w-[1100px]">
      {p.draft && (
        <p role="status" className="mb-5 flex items-center gap-2 rounded-[8px] bg-[#fff4dc] px-3 py-2 text-[13px] text-[#8a5a00]">
          <Icon name="lock" size={15} />
          Draft preview. Only staff can see this page; it is not on the blog, the sitemap or llms.txt until it is published.
        </p>
      )}
      <JsonLd data={[article, breadcrumbLd([["Ingot UI", "/"], ["Resources", "/blog"], [p.title, "/blog/" + p.slug]]), ...(p.faq.length ? [faqLd(p.faq.map((f) => ({ q: plain(f.q), a: plain(f.a) })))] : [])]} />
      <header className="max-w-[1000px]">
        <nav className="flex items-center gap-1 text-[12px] text-mute" aria-label="Breadcrumb">
          <Link href="/blog" className="hover:text-ink">Resources</Link>
          <span aria-hidden="true">/</span>
          <span>{p.category}</span>
        </nav>
        <h1 className="mt-4 text-[32px] font-medium leading-[1.08] tracking-[-0.03em] text-balance sm:text-[44px]">{p.title}</h1>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-mute">
            <span className="inline-flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={AUTHOR.photo} alt="" width={28} height={28} className="size-7 rounded-full object-cover" />
              <Link href={AUTHOR_PATH} rel="author" className="font-medium text-ink hover:underline">{AUTHOR.name}</Link>
            </span>
            <span>Published <time dateTime={p.date}>{fmtDate(p.date)}</time></span>
            {p.updated && p.updated !== p.date && <span>Updated <time dateTime={p.updated}>{fmtDate(p.updated)}</time></span>}
            <span>{readingTime(p)} min read</span>
          </p>
          <SharePost url={url} title={p.title} />
        </div>
      </header>

      <div className="mt-7">
        <PostCover slug={p.slug} category={p.category} title={p.title} size="wide" scene={p.cover} />
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-5 flex flex-col gap-3">
            <BlogToc items={[...contents.map((h) => ({ id: h.id, label: h.label })), ...(p.faq.length ? [{ id: "faq", label: "FAQ" }] : [])]} />
            <div className="flex items-center gap-3 rounded-[10px] bg-tile p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={AUTHOR.photo} alt="" width={52} height={52} loading="lazy" className="size-[52px] shrink-0 rounded-full object-cover" />
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-[14px] font-medium">{AUTHOR.name}<span className="rounded-full border border-hair px-1.5 text-[10px] font-normal uppercase tracking-wide text-mute">Author</span></p>
                <p className="text-[12px] text-mute">{AUTHOR.role}</p>
                <Link href={AUTHOR_PATH} className="text-[12px] font-medium text-ink underline underline-offset-2">Read all guides</Link>
              </div>
            </div>
            <div className="rounded-[10px] bg-ink p-4 text-paper">
              <p className="text-[15px] font-medium leading-snug">Build it with real components</p>
              <p className="mt-1 text-[12px] leading-relaxed opacity-75">The Loopo system is free in Figma and React, with code checked against the design.</p>
              <Link href="/systems/loopo" className="mt-3 inline-flex rounded-full bg-paper px-3 py-1.5 text-[12px] font-medium text-ink hover:opacity-90">Get Loopo free</Link>
            </div>
          </div>
        </aside>

        <div className="min-w-0 max-w-[680px]">
          {p.lede && <p className="text-[18px] leading-[1.6] text-ink"><Rich x={p.lede} /></p>}

          {(p.category === "Lists" || p.category === "Comparisons") && (
            <p className="mt-4 rounded-[8px] border border-hair px-3 py-2 text-[13px] leading-relaxed text-ink-2">
              <span className="font-medium text-ink">Disclosure:</span> Ingot UI is our product, so where it appears in this guide, weigh that. The other tools were checked on their own sites, and no one paid to be included. <Link href="/about#editorial" className="underline underline-offset-2">Editorial policy</Link>.
            </p>
          )}

          <p className="mt-5 flex flex-wrap items-center gap-1.5 text-[12px] text-mute">
            Summarize with
            {SUMMARIZE.map(([name, logo, href]) => (
              <a key={name} href={href(prompt)} target="_blank" rel="noopener nofollow" className="inline-flex items-center gap-1.5 rounded-full bg-chip py-0.5 pl-2 pr-2.5 text-ink hover:bg-chip-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logo} alt="" width={13} height={13} className="size-[13px] shrink-0" />
                {name}
              </a>
            ))}
          </p>

          {contents.length > 0 && (
            <details className="card mt-6 lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-[13px] font-medium">
                On this page
                <Icon name="plus" size={14} className="text-mute" />
              </summary>
              <ol className="border-t border-hair px-4 py-2">
                {contents.map((h) => <li key={h.id}><a href={"#" + h.id} className="block py-1 text-[13px] text-mute hover:text-ink">{h.label}</a></li>)}
              </ol>
            </details>
          )}

          <PostBody blocks={p.body} />

          {p.faq.length > 0 && (
            <section className="mt-14" aria-labelledby="faq">
              <h2 id="faq" className="scroll-mt-6 text-[20px] font-medium tracking-[-0.015em]">Frequently asked questions</h2>
              <div className="mt-4 border-t border-hair">
                {p.faq.map((f) => (
                  <details key={f.q} className="group border-b border-hair">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-[15px] font-medium">
                      <h3 className="font-medium">{f.q}</h3>
                      <Icon name="plus" size={14} className="shrink-0 text-mute transition-transform group-open:rotate-45" />
                    </summary>
                    <p className="pb-4 pr-8 text-[15px] leading-[1.65] text-ink-2"><Rich x={f.a} /></p>
                  </details>
                ))}
              </div>
            </section>
          )}

          <section className="mt-14 flex gap-4 rounded-[8px] bg-tile p-5" aria-labelledby="about-author">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={AUTHOR.photo} alt={AUTHOR.name} width={56} height={56} loading="lazy" className="size-14 shrink-0 rounded-full object-cover" />
            <div>
              <p id="about-author" className="text-[13px] font-medium">Written by <Link href={AUTHOR_PATH} rel="author" className="hover:underline">{AUTHOR.name}</Link></p>
              <p className="text-[12px] text-mute">{AUTHOR.role}, {AUTHOR.roleHere}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-2">{AUTHOR.bio}</p>
              <p className="mt-2 flex flex-wrap gap-x-3 text-[13px]">
                <Link href={AUTHOR_PATH} className="font-medium text-ink underline underline-offset-2">All guides by {AUTHOR.short}</Link>
                <a href={AUTHOR.site} rel="me noopener" target="_blank" className="text-ink-2 underline underline-offset-2 hover:text-ink">maniruzzamanjubayer.com</a>
                <a href="https://www.linkedin.com/in/jubayer910" rel="me noopener" target="_blank" className="text-ink-2 underline underline-offset-2 hover:text-ink">LinkedIn</a>
              </p>
            </div>
          </section>

          <section className="mt-4 rounded-[8px] bg-tile p-5">
            <p className="text-[13px] font-medium">About Ingot UI</p>
            <p className="mt-1 text-[14px] leading-relaxed text-ink-2">
              Ingot UI is a library of nine dashboard design systems built from real product screens. Every generated React component is checked against its Figma original before it ships. <Link href="/about#editorial" className="font-medium text-ink underline underline-offset-2">How we write guides</Link>.
            </p>
          </section>
        </div>
      </div>

      {comps.length > 0 && (
        <section className="mt-16" aria-labelledby="in-this-guide">
          <h2 id="in-this-guide" className="text-[13px] font-medium">Components in this guide</h2>
          <div className="mt-3 grid grid-cols-1 gap-x-3 gap-y-5 sm:grid-cols-2 xl:grid-cols-4">{comps.map((e) => <ItemCard key={e.slug} item={e} />)}</div>
        </section>
      )}

      {more.length > 0 && (
        <section className="mt-20 border-t border-hair pt-10" aria-labelledby="keep-reading">
          <h2 id="keep-reading" className="text-[22px] font-medium tracking-[-0.02em]">Keep reading</h2>
          <ul className="mt-6 grid gap-x-6 gap-y-10 md:grid-cols-3">
            {more.map((o) => (
              <li key={o.slug}><PostCard p={{ slug: o.slug, title: o.title, category: o.category, date: o.updated ?? o.date, minutes: readingTime(o), cover: o.cover }} /></li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
