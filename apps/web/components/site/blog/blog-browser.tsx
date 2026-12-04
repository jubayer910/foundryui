"use client";
import { useMemo, useState } from "react";
import { Icon } from "@/registry/components/icons";
import { PostCard, type CardPost } from "@/components/site/blog/post-card";

type Item = CardPost & { description: string };

/**
 * The guide grid with category chips and a search box. Every post is in the server HTML (this renders with
 * all items first), so crawlers and no-JS readers see the full list; filtering only hides cards.
 */
export function BlogBrowser({ items, categories }: { items: Item[]; categories: string[] }) {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    return items.filter((p) => (cat === "All" || p.category === cat) && (!t || (p.title + " " + p.description + " " + p.category).toLowerCase().includes(t)));
  }, [items, cat, q]);

  return (
    <section className="mt-16" aria-labelledby="all-guides">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-hair pb-5">
        <h2 id="all-guides" className="text-[24px] font-medium tracking-[-0.02em]">All guides</h2>
        <div className="flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-1.5">
            {["All", ...categories].map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
                className={"rounded-full px-3 py-1.5 text-[13px] transition-colors " + (cat === c ? "bg-ink text-paper" : "bg-chip text-ink hover:bg-chip-2")}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="flex h-9 w-full items-center gap-2 rounded-full border border-hair px-3 sm:w-[220px]">
            <Icon name="search" size={15} className="shrink-0 text-mute" />
            <span className="sr-only">Search guides</span>
            <input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder="Search guides" className="w-full bg-transparent text-[13px] outline-none placeholder:text-mute" />
          </label>
        </div>
      </div>
      {shown.length ? (
        <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => <li key={p.slug}><PostCard p={p} headingLevel="h3" edit="blog" /></li>)}
        </ul>
      ) : (
        <p className="mt-10 text-[14px] text-mute">No guides match that search. Try another word or pick All.</p>
      )}
    </section>
  );
}
