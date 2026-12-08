import type { ReactNode } from "react";
import { ed, edv, sec } from "@/lib/content/edit";
import { StreakArt, type ArtShape } from "./streak-art";
import { StreakIngot } from "./streak-ingot";

/**
 * The short hero band at the top of each sidebar page: the home hero's warm paper and grain, a big title, one line
 * of copy, and an animated streak illustration on the right that matches the page. `edit` keeps the admin's
 * in-place text editing keys (<edit>.head.title / .sub) that PageHead used.
 */
/**
 * `aside` (e.g. a customer quote on Pricing) sits on the right over the art; on phones it drops under the text.
 * `width` is the page's own content width (its max-w wrapper): the band still spans the page, but its text and art
 * line up with the content below on wide screens.
 */
export function PageHero({ title, sub, art, eyebrow, edit, aside, width, children }: { title: string; sub?: ReactNode; art: ArtShape | "ingot"; eyebrow?: ReactNode; edit?: string; aside?: ReactNode; width?: number; children?: ReactNode }) {
  // "pricing" edits pricing.head.title; a dotted base like "mcp.hero" edits mcp.hero.title
  // pages without an edit key still get editable text, keyed by the default words
  const e = (k: string) => (edit ? ed(edit.includes(".") ? `${edit}.${k}` : `${edit}.head.${k}`) : edv("hero", k === "title" ? title : sub));
  const artCls = "-z-10 !overflow-visible" + (aside ? " max-lg:hidden" : "");
  // full width of the page even inside a max-width wrapper: 100cqw is the main column (site-main is a container)
  return (
    <section aria-labelledby="page-title" {...(edit ? sec(`${edit.split(".")[0]}.top`, "Top of page") : {})} className="hero-paper relative isolate left-1/2 -mt-4 w-[calc(100cqw+2rem)] -translate-x-1/2 overflow-hidden border-b border-black/[.06] sm:w-[calc(100cqw+3rem)] lg:-mt-5">
      <div className="relative mx-auto box-content px-4 sm:px-6" style={width ? { maxWidth: width } : undefined}>
        {art === "ingot" ? <StreakIngot size={0.5} className={artCls} /> : <StreakArt shape={art} className={artCls} />}
        <div className={"relative pt-8 sm:py-10 " + (aside ? "pb-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:items-center lg:gap-10" : "pb-8 max-sm:pb-[132px] sm:pr-[42%] lg:pr-[38%]")}>
          <div>
            {eyebrow}
            <h1 id="page-title" className={"hero-title !text-[34px] sm:!text-[44px] " + (eyebrow ? "mt-3" : "")} {...e("title")}>
              {title}
            </h1>
            {sub && (
              <p className="mt-2 max-w-[560px] text-pretty text-[15px] leading-[1.5] text-black/[.66]" {...e("sub")}>
                {sub}
              </p>
            )}
            {children}
          </div>
          {aside && <div className="mt-6 lg:mt-0">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
