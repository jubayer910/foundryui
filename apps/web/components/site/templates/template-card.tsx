import Link from "next/link";
import { ScreenPreview } from "@/components/showcase/screen-preview";
import { CIcon } from "@/components/site/chrome-icon";
import type { Template } from "./data";
import { TemplateCopy } from "./template-copy";
import { FigmaCopy } from "./figma-copy";
import { figmaPath } from "@/lib/code-paths";
import { SystemLogo } from "@/components/site/system-logo";
import { TPL_SHOT, TPL_WELL } from "@/lib/template-well";


/** Same look as every full-template card (lib/template-well.ts): #F0F0F0 well, 20px around the whole screen, nothing cut, no stroke. */
const PREVIEW = "relative aspect-[16/10] overflow-hidden";

/** A template: the whole card links to its detail page (stretched link), and coded templates can be copied right here. Coded screens render live; the others show the Figma export. */
export function TemplateCard({ t, eager = false }: { t: Template; eager?: boolean }) {
  const coded = t.screen.kind === "code";
  const label = coded
    ? `${t.systemName} ${t.title} dashboard template, rendered live from its React code`
    : `${t.systemName} ${t.title} dashboard template, preview from the Figma screen`;
  return (
    <div className="group relative flex h-full flex-col rounded-[8px] has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ink/30">
      <div className={TPL_WELL}>
        <div role="img" aria-label={label} className={"relative " + TPL_SHOT}>
          <ScreenPreview screen={t.screen} eager={eager} />
        </div>
      </div>
      <div className="flex flex-1 flex-col px-0.5 pt-3">
        <div className="flex items-start gap-3">
          <div className="min-w-0">
            <h2 className="truncate text-[15px] font-medium leading-tight tracking-[-0.01em]">
              <Link href={"/components/" + t.slug} className="focus-visible:outline-none after:absolute after:inset-0 after:rounded-[inherit] after:content-['']">
                {t.title}
              </Link>
            </h2>
            <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-mute">
              <SystemLogo slug={t.system} size={14} className="shrink-0" />
              {t.systemName}
            </p>
          </div>
          <ul className="ml-auto flex shrink-0 items-center gap-1" aria-label="Tags">
            <li className="rounded-[4px] bg-ink px-1.5 py-px text-[11px] text-white">Free</li>
            <li className="rounded-[4px] bg-chip px-1.5 py-px text-[11px] text-ink">{coded ? "Code" : "Figma"}</li>
            {coded && <li className="rounded-[4px] bg-chip px-1.5 py-px text-[11px] text-ink">Figma</li>}
          </ul>
        </div>
        <p className="mt-auto flex items-center justify-end gap-1.5 pt-2 text-[12px] text-mute">
          {coded ? (
            <span className="ml-auto flex items-center gap-1.5">
              {figmaPath(t.slug) && <FigmaCopy slug={t.slug} label={t.systemName + " " + t.title} />}
              <TemplateCopy slug={t.slug} label={t.systemName + " " + t.title} />
            </span>
          ) : (
            <span className="ml-auto inline-flex items-center gap-1 text-ink opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100 max-lg:opacity-100">
              Open <CIcon name="arrow" size={14} />
            </span>
          )}
        </p>
      </div>
    </div>
  );
}

/** Last tile: not a link, says plainly that more are coming. */
export function MoreSoonCard() {
  return (
    <div className="flex h-full flex-col">
      <div className={TPL_WELL}>
      <div className={PREVIEW + " flex flex-col items-center justify-center gap-3 px-6 text-center " + TPL_SHOT}>
          <span className="grid size-10 place-items-center rounded-[10px] bg-white text-ink shadow-[inset_0_0_0_1px_var(--color-hair-2)]">
            <CIcon name="template" size={20} />
          </span>
          <p className="text-[15px] font-medium tracking-[-0.01em]">More templates soon</p>
          <p className="max-w-[320px] text-[13px] leading-snug text-mute">
            We are adding more full screens from the twelve systems. New ones show up here and in the changelog.
          </p>
      </div>
      </div>
      <div className="px-0.5 pt-3">
        <Link href="/changelog" className="inline-flex items-center gap-1 text-[13px] font-medium underline-offset-2 hover:underline">
          See the changelog <CIcon name="arrow" size={14} />
        </Link>
      </div>
    </div>
  );
}
