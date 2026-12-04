import captured from "@/public/blog/sites/captured.json";
import type { Block } from "@/lib/blog/types";
import { Rich } from "./rich";
import { ThemePair } from "./theme-pair";
import { BrowserFrame, host } from "./browser-frame";

const when = (id: string) => {
  const at = (captured as Record<string, { at: string }>)[id]?.at;
  return at ? new Date(at + "T00:00:00Z").toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" }) : null;
};
/**
 * A tool's homepage hero in a plain browser frame, linked to the official site, with a dated source line.
 * Ours gets the same frame plus a light / dark switch and a quiet "Our product" label: visible, never louder.
 */
export function SiteShot({ b }: { b: Extract<Block, { t: "site" }> }) {
  const id = b.ours ? b.id + "-light" : b.id;
  const date = when(id);
  const alt = `${b.name} homepage, first screen`;
  return (
    <figure className="not-prose mt-6">
      {b.ours ? (
        <ThemePair light={`/blog/sites/${b.id}-light.webp`} dark={`/blog/sites/${b.id}-dark.webp`} alt={alt} url={b.url} />
      ) : (
        <BrowserFrame url={b.url}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/blog/sites/${b.id}.webp`} alt={alt} width={1440} height={900} loading="lazy" decoding="async" className="block h-auto w-full" />
        </BrowserFrame>
      )}
      <figcaption className="mt-2 flex flex-wrap items-baseline gap-x-2 text-[12px] text-mute">
        {b.ours && <span className="rounded-full border border-hair px-1.5 text-[10px] uppercase tracking-wide text-ink-2">Our product</span>}
        <span>{b.caption ? <Rich x={b.caption} /> : <>{b.name} homepage.</>} Source: <a href={b.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-ink">{host(b.url)}</a>{date ? `, captured ${date}` : ""}.</span>
      </figcaption>
    </figure>
  );
}
