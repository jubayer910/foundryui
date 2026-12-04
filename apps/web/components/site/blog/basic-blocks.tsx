import type { ReactNode } from "react";
import type { Block } from "@/lib/blog/types";
import { Rich } from "./rich";

const P = "mt-4 text-[15px] leading-[1.7] text-ink-2";

/** Hugeicons tick-02 and cancel-01, stroke 1.5, for Yes / No cells. */
const TICK = <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mt-[2px] shrink-0 text-[#15803d]"><path d="M5 14.5s1.5 0 3.5 3.5c0 0 5.559-9.167 10.5-11" /></svg>;
const CROSS = <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mt-[2px] shrink-0 text-mute"><path d="M19 5 5 19M5 5l14 14" /></svg>;

/** A table cell: a leading "Yes" or "No" gets an icon, so a row can be scanned without reading. */
function Cell({ x }: { x: string }) {
  const m = x.match(/^(Yes|No)\b[,.;:]?\s*([\s\S]*)$/);
  if (!m) return <Rich x={x} />;
  return (
    <span className="flex gap-1.5">
      {m[1] === "Yes" ? TICK : CROSS}
      <span><span className={m[1] === "Yes" ? "text-ink" : ""}>{m[1]}</span>{m[2] ? <>{" "}<Rich x={m[2]} /></> : null}</span>
    </span>
  );
}

/**
 * The text blocks of a post (everything markdown can express). No catalogue imports, so the admin editor's
 * live preview renders posts with exactly the markup the site uses. Returns undefined for the other block types.
 */
export function basicBlock(b: Block, i: number): ReactNode | undefined {
  switch (b.t) {
    case "p":
      return <p key={i} className={P}><Rich x={b.x} /></p>;
    case "h2":
      return <h2 key={i} id={b.id} className="mt-12 scroll-mt-6 text-[20px] font-medium leading-tight tracking-[-0.015em]">{b.x}</h2>;
    case "h3":
      return <h3 key={i} className="mt-8 text-[16px] font-medium tracking-[-0.01em]">{b.x}</h3>;
    case "ul":
      return (
        <ul key={i} className="mt-4 border-t border-hair">
          {b.items.map((x) => <li key={x} className="border-b border-hair py-2.5 text-[15px] leading-[1.6] text-ink-2"><Rich x={x} /></li>)}
        </ul>
      );
    case "ol":
      return (
        <ol key={i} className="mt-4 flex flex-col gap-3">
          {b.items.map((x, n) => (
            <li key={x} className="flex gap-3 text-[15px] leading-[1.6] text-ink-2">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-chip text-[12px] font-medium text-ink tabular-nums">{n + 1}</span>
              <span><Rich x={x} /></span>
            </li>
          ))}
        </ol>
      );
    case "takeaway":
      return (
        <aside key={i} className="mt-6 rounded-[8px] bg-tile px-5 py-4">
          <p className="text-[12px] font-medium uppercase tracking-[0.04em] text-mute">Key takeaway</p>
          <p className="mt-1 text-[15px] font-medium leading-snug"><Rich x={b.x} /></p>
        </aside>
      );
    case "table":
      return (
        <figure key={i} className="mt-8">
          <div className="overflow-x-auto rounded-[12px] border border-hair">
            <table className={"w-full border-collapse text-left text-[14px] leading-snug " + (b.head.length >= 5 ? "min-w-[860px]" : "min-w-[620px]")}>
              <thead className="bg-tile">
                <tr>{b.head.map((h, hi) => <th key={h} scope="col" className={"px-4 py-3 text-[12px] font-medium uppercase tracking-[0.04em] text-mute " + (hi === 0 ? "sticky left-0 bg-tile" : "")}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {b.rows.map((r, ri) => {
                  const ours = /\(our product\)|^\[?Ingot UI/i.test(r[0] ?? "");
                  return (
                    <tr key={ri} className={"border-t border-hair align-top " + (ours ? "bg-chip/60" : "")}>
                      {r.map((c, ci) => (ci === 0
                        ? <th key={ci} scope="row" className={"sticky left-0 min-w-[140px] px-4 py-3.5 font-medium " + (ours ? "bg-chip" : "bg-paper")}><Rich x={c} /></th>
                        : <td key={ci} className="px-4 py-3.5 text-ink-2"><Cell x={c} /></td>))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {b.caption && <figcaption className="mt-2 text-[12px] text-mute">{b.caption}</figcaption>}
        </figure>
      );
    case "code":
      return (
        <figure key={i} className="mt-5">
          {b.label && <figcaption className="mb-1.5 text-[12px] text-mute">{b.label}</figcaption>}
          <pre className="overflow-x-auto rounded-[8px] bg-tile p-4 font-fu-mono text-[12.5px] leading-relaxed"><code>{b.x}</code></pre>
        </figure>
      );
  }
  return undefined;
}

/** Text blocks only (used by the editor preview). */
export function BasicBlocks({ blocks }: { blocks: Block[] }) {
  return <>{blocks.map((b, i) => basicBlock(b, i) ?? null)}</>;
}
