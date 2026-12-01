"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

/** Free copies used so far, as a line and a small segmented bar under the sidebar sign-up button. */
export function FreeMeter() {
  const [left, setLeft] = useState<number | null>(null);
  const [limit, setLimit] = useState(5);
  useEffect(() => {
    const load = () =>
      fetch("/api/usage")
        .then((r) => r.json())
        .then((d: { remaining: number | null; limit?: number }) => {
          setLeft(d.remaining);
          if (d.limit && d.limit > 0 && d.limit <= 20) setLimit(d.limit);
        })
        .catch(() => {});
    load();
    window.addEventListener("fu-usage", load);
    return () => window.removeEventListener("fu-usage", load);
  }, []);
  if (left === null) return null;
  const used = limit - Math.max(0, Math.min(limit, left));
  return (
    <Link href="/sign-up" className="mt-3 flex flex-col gap-1.5 text-[12px] text-mute hover:text-ink" title="A free account removes the limit">
      <span>{used >= limit ? `All ${limit} free copies used` : `${used} of ${limit} free copies used`}</span>
      <span className="flex gap-1" role="img" aria-label={`${used} of ${limit} free copies used`}>
        {Array.from({ length: limit }, (_, i) => (
          <span key={i} className={"h-1 flex-1 rounded-full " + (i < used ? "bg-ink" : "bg-chip-2")} />
        ))}
      </span>
    </Link>
  );
}
