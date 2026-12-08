import type { Block } from "@/lib/blog/types";
import { Rich } from "./rich";
import { BrowserFrame } from "./browser-frame";

/** Our own screenshot (a build, a flow, a diagram) in the same browser frame, with a plain caption. */
export function ImgShot({ b }: { b: Extract<Block, { t: "img" }> }) {
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={b.src} alt={b.alt} width={1440} height={900} loading="lazy" decoding="async" className="block h-auto w-full" />
  );
  return (
    <figure className="not-prose mt-6">
      {b.url ? <BrowserFrame url={b.url}>{img}</BrowserFrame> : <div className="overflow-hidden rounded-[10px] border border-hair">{img}</div>}
      {b.caption && <figcaption className="mt-2 text-[12px] text-mute"><Rich x={b.caption} /></figcaption>}
    </figure>
  );
}
