"use client";
import { useEffect, useState } from "react";
import { PostCard } from "@/components/site/blog/post-card";

type Item = { slug: string; title: string; description: string; category: string; date: string; minutes: number; cover: string | null };


/** Posts written in the admin, shown above the static guides. Renders nothing until there are any. */
export function NewPosts({ exclude }: { exclude: string[] }) {
  const [items, setItems] = useState<Item[]>([]);
  useEffect(() => {
    let alive = true;
    fetch("/api/blog/posts")
      .then((r) => (r.ok ? r.json() : { posts: [] }))
      .then((d: { posts: Item[] }) => alive && setItems((d.posts ?? []).filter((p) => !exclude.includes(p.slug))))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [exclude]);
  if (!items.length) return null;
  return (
    <ul aria-label="Latest posts" className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => <li key={p.slug}><PostCard p={p} headingLevel="h2" /></li>)}
    </ul>
  );
}
