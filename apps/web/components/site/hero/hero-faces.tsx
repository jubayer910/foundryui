"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

type Face = { handle: string; name: string; src: string };

/**
 * Real people who posted about Ingot UI on X, under the home hero buttons. The page is prerendered with the default
 * faces; the owner's picks from admin → Wall of love arrive from /api/site and replace them.
 */
export function HeroFaces({ initial }: { initial: Face[] }) {
  const [faces, setFaces] = useState(initial);
  useEffect(() => {
    let alive = true;
    fetch("/api/site")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { heroFaces?: Face[] } | null) => alive && d?.heroFaces && setFaces(d.heroFaces))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  if (!faces.length) return null;
  return (
    <Link href="/wall-of-love" className="group mt-5 inline-flex items-center gap-2.5 text-[13px] text-black/60 hover:text-black/80">
      <span className="flex">
        {faces.map((f, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={f.handle} src={f.src} alt="" title={f.name} width={24} height={24} className={"size-6 rounded-full object-cover ring-2 ring-[#fcfbf8]" + (i ? " -ml-1.5" : "")} />
        ))}
      </span>
      <span>
        Loved by builders on <span className="font-medium text-black/80 group-hover:underline">X</span>
      </span>
    </Link>
  );
}
