import { ed, edv, sec } from "@/lib/content/edit";
import type { Metadata } from "next";
import Link from "next/link";
import { PostCover } from "@/components/site/illo";
import { posts as codePosts, readingTime, type Post } from "@/lib/blog";
import { AUTHOR, AUTHOR_PATH, authorLd } from "@/lib/author";
import { Byline } from "@/components/site/blog/post-card";
import { BlogBrowser } from "@/components/site/blog/blog-browser";
import { NewPosts } from "./new-posts";
import { JsonLd, abs, breadcrumbLd, pageMeta, SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Resources: dashboard UI guides for founders and developers",
  description: "Practical guides on dashboard UI kits, shadcn alternatives, Figma to React, KPI cards, charts and building dashboards with AI agents and MCP. Written by Maniruzzaman Jubayer, founder of Ingot UI.",
  path: "/blog",
  image: "/blog/opengraph-image",
});

/**
 * Static (prerendered): the code guides. Posts written in the admin are fetched in the browser from
 * /api/blog/posts and shown above them (NewPosts), so they appear without a redeploy and without rendering
 * this large page per request (Worker CPU limit). Each admin post is also server-rendered at /blog/<slug>
 * and listed in /sitemap-posts.xml.
 */
export default function BlogIndex() {
  const posts = codePosts;
  const [lead, ...rest] = posts;
  const card = (p: Post) => ({ slug: p.slug, title: p.title, description: p.description, category: p.category, date: p.updated ?? p.date, minutes: readingTime(p), cover: p.cover ?? null });
  const categories = [...new Set(posts.map((p) => p.category))];
  return (
    <div className="max-w-[1100px]">
      <JsonLd
        data={[
          breadcrumbLd([["Ingot UI", "/"], ["Resources", "/blog"]]),
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            name: SITE_NAME + " Resources",
            url: abs("/blog"),
            publisher: { "@id": abs("/#organization") },
            author: authorLd(),
            blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: abs("/blog/" + p.slug), datePublished: p.date, dateModified: p.updated ?? p.date })),
          },
        ]}
      />

      <header className="rounded-[14px] bg-tile px-6 py-10 sm:px-10 sm:py-14" {...sec("blog.top", "Top of page")}>
        <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-mute" {...ed("blog.head.eyebrow")}>Resources</p>
        <h1 className="mt-3 max-w-[720px] text-[34px] font-medium leading-[1.06] tracking-[-0.035em] text-balance sm:text-[48px]" {...ed("blog.head.title")}>
          Guides for building better dashboards
        </h1>
        <p className="mt-4 max-w-[560px] text-[15px] leading-relaxed text-ink-2" {...ed("blog.head.sub")}>
          Practical guides on dashboard UI kits, Figma to React, KPI cards, charts and building with AI agents. Every number comes from the live library, and every comparison says where another tool is the better pick.
        </p>
        <div className="mt-6 flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={AUTHOR.photo} alt="" width={32} height={32} className="size-8 rounded-full object-cover" />
          <p className="text-[13px] text-ink-2">
            Written by <Link href={AUTHOR_PATH} rel="author" className="font-medium text-ink underline underline-offset-2">{AUTHOR.name}</Link>, founder of Ingot UI
          </p>
        </div>
      </header>

      <NewPosts exclude={posts.map((p) => p.slug)} />

      {lead && (
        <section className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]" aria-label="Featured guide" {...sec("blog.featured", "Featured guide")}>
          <Link href={"/blog/" + lead.slug} className="group grid overflow-hidden rounded-[14px] bg-ink text-paper md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
            <div className="overflow-hidden [&>*]:rounded-none">
              <PostCover slug={lead.slug} category={lead.category} title={lead.title} size="lead" scene={lead.cover} />
            </div>
            <div className="flex flex-col p-6 sm:p-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-paper/60">Featured <span aria-hidden="true">/</span> {lead.category}</p>
              <h2 className="mt-3 text-[24px] font-medium leading-[1.15] tracking-[-0.02em] text-balance group-hover:underline group-hover:underline-offset-4" {...edv("blog", lead.title)}>{lead.title}</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-paper/75" {...edv("blog", lead.description)}>{lead.description}</p>
              <div className="mt-auto pt-6"><Byline date={lead.updated ?? lead.date} minutes={readingTime(lead)} light /></div>
            </div>
          </Link>
          <aside className="flex flex-col justify-between rounded-[14px] border border-hair p-6">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-mute">Free system</p>
              <p className="mt-3 text-[20px] font-medium leading-snug tracking-[-0.015em]" {...ed("blog.cta.title")}>Build what you read about</p>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-2" {...ed("blog.cta.body")}>The Loopo design system is free in Figma and React, with every component checked against its design.</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Link href="/systems/loopo" className="btn-ink">Get Loopo free</Link>
              <Link href="/systems" className="btn-line">All systems</Link>
            </div>
          </aside>
        </section>
      )}

      <BlogBrowser items={rest.map(card)} categories={categories} />
    </div>
  );
}
