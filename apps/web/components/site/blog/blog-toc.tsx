"use client";
import { useEffect, useState } from "react";

/** Sticky "On this page" panel. Marks the section being read (scroll spy) so long guides stay easy to navigate. */
export function BlogToc({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    if (!els.length) return;
    const onScroll = () => {
      const y = window.scrollY + 120;
      let cur = els[0].id;
      for (const e of els) if (e.getBoundingClientRect().top + window.scrollY <= y) cur = e.id;
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);
  if (!items.length) return null;
  return (
    <nav aria-label="On this page" className="rounded-[10px] bg-tile p-4">
      <p className="text-[14px] font-medium">On this page</p>
      <ol className="mt-2 max-h-[46vh] overflow-y-auto">
        {items.map((h) => (
          <li key={h.id} className="border-t border-hair first:border-t-0">
            <a
              href={"#" + h.id}
              aria-current={active === h.id ? "location" : undefined}
              className={"block py-2 text-[13px] leading-snug transition-colors " + (active === h.id ? "font-medium text-ink" : "text-mute hover:text-ink")}
            >
              {h.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
