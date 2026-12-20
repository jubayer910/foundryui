"use client";
import Link from "next/link";
import { openProGate } from "@/lib/pro-gate";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { LivePreview } from "./live-preview";
import { CodeStyleSwitch, FrameworkSwitch, useCodeStyle, useFramework } from "./framework-switch";
import { VueVote } from "./vue-vote";
import { CIcon } from "./chrome-icon";
import { darkThumb, hasDarkPreview, useSiteTheme, type PreviewMode } from "@/lib/preview-mode";
import { staticHtml } from "@/lib/static-html";

/**
 * Preview and code for a component generated from Figma, laid out like the hand-built workbench:
 * Preview / Code tabs and a stage that fills the column.
 * The preview is the real code's output and reacts to the pointer (hover, tooltips, tabs).
 */
export function GeneratedStage({ slug, system, src, w, h, thumb, alt, hasCode, interactive, surface, hasVue = false, hasTailwind = false, segmented = false, toolbarLead, toolbarInfo, toolbarEnd }: { slug: string; system: string; src: string | null; w: number; h: number; thumb: string; alt: string; hasCode: boolean; interactive?: boolean; surface?: CSSProperties; hasVue?: boolean; hasTailwind?: boolean; segmented?: boolean; toolbarLead?: ReactNode; toolbarInfo?: ReactNode; toolbarEnd?: ReactNode }) {
  const [fw, setFw] = useFramework(hasVue);
  const [style, setStyle] = useCodeStyle(hasTailwind);
  const tw = fw === "react" && style === "tailwind";
  const [tab, setTab] = useState<"preview" | "code">("preview");
  // preview mode: follows the site theme until the visitor flips the switch on this page
  const site = useSiteTheme();
  const [pick, setPick] = useState<PreviewMode | null>(null);
  const mode = pick ?? site;
  const darkReady = src ? hasDarkPreview(slug) : !!darkThumb(slug);
  const dark = mode === "dark" && darkReady;
  const shown = src && dark ? staticHtml(`/library-preview/${system}/${slug}.dark.html`) : src && staticHtml(src);
  const [code, setCode] = useState<string | null>(null);
  const [locked, setLocked] = useState<null | "login_required" | "upgrade_required">(null);
  const [codeFw, setCodeFw] = useState(fw + (tw ? ":tw" : ""));
  if (codeFw !== fw + (tw ? ":tw" : "")) {
    setCodeFw(fw + (tw ? ":tw" : ""));
    setCode(null);
  }
  useEffect(() => {
    if (tab !== "code" || code !== null || locked) return;
    fetch("/api/code?slug=" + encodeURIComponent(slug) + (fw === "vue" ? "&framework=vue" : tw ? "&style=tailwind" : ""))
      .then((r) => r.json() as Promise<{ codeUrl?: string; locked?: boolean; reason?: "login_required" | "upgrade_required" }>)
      .then(async (d) => {
        if (d.locked) return setLocked(d.reason ?? "upgrade_required");
        if (!d.codeUrl) throw new Error("no code");
        setCode(await (await fetch(d.codeUrl)).text());
      })
      .catch(() => setCode("// Couldn’t load the code."));
  }, [tab, code, locked, slug, fw, tw]);

  return (
    <div className="flex min-w-0 flex-1 flex-col">
      <div className="mb-2 flex flex-wrap items-center gap-1.5">
        {segmented ? (
          // one control with an icon per view (affectUI style): reads as a switch, not as two separate actions
          <div role="tablist" aria-label="View" className="inline-flex items-center gap-px rounded-full bg-chip p-0.5">
            {(hasCode ? (["preview", "code"] as const) : (["preview"] as const)).map((t) => (
              <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={"flex h-7 items-center gap-1.5 rounded-full px-3 text-[13px] capitalize transition-colors " + (tab === t ? "bg-card text-ink shadow-[0_0_0_1px_var(--color-hair-2)]" : "text-mute hover:text-ink")}>
                <CIcon name={t === "preview" ? "view" : "source-code"} size={14} />
                {t}
              </button>
            ))}
          </div>
        ) : (
          (hasCode ? (["preview", "code"] as const) : (["preview"] as const)).map((t) => (
            <button key={t} onClick={() => setTab(t)} data-on={tab === t} className="pill capitalize">
              {t}
            </button>
          ))
        )}
        {/* the segmented bar (detail page option): everything else sits on the right, info first, actions last */}
        {segmented && toolbarLead}
        {segmented && <span className="flex-1" aria-hidden="true" />}
        {segmented && toolbarInfo}
        {hasTailwind && fw === "react" && tab === "code" && !locked && <CodeStyleSwitch value={style} onChange={setStyle} className="ml-auto" />}
        {hasVue && tab === "code" && !locked && <FrameworkSwitch value={fw} onChange={setFw} className={hasTailwind && fw === "react" ? "" : "ml-auto"} />}
        {!hasVue && hasCode && !segmented && <VueVote slug={slug} className="ml-auto" />}
        {tab === "preview" && (src || darkThumb(slug)) && (
          <div role="radiogroup" aria-label="Preview theme" className={"inline-flex items-center gap-px rounded-full bg-chip p-0.5 " + (hasVue || !hasCode ? "ml-auto" : "")}>
            {(["light", "dark"] as const).map((m) => {
              const off = m === "dark" && !darkReady;
              return (
                <button
                  key={m}
                  type="button"
                  role="radio"
                  aria-checked={(m === "dark") === dark}
                  disabled={off}
                  title={off ? "Dark preview coming soon for this component" : m === "dark" ? "Dark preview" : "Light preview"}
                  aria-label={m === "dark" ? "Dark preview" : "Light preview"}
                  onClick={() => setPick(m)}
                  className={"flex h-6 items-center gap-1 rounded-full text-[12px] capitalize transition-colors " + (segmented ? "w-7 justify-center" : "px-2") + " disabled:cursor-not-allowed disabled:opacity-40 " + ((m === "dark") === dark ? "bg-card text-ink shadow-[0_0_0_1px_var(--color-hair-2)]" : "text-mute hover:text-ink")}
                >
                  <CIcon name={m === "dark" ? "moon" : "sun"} size={13} />
                  {!segmented && m}
                </button>
              );
            })}
          </div>
        )}
        {toolbarEnd}
      </div>
      <div data-light-stage={tab === "preview" && !dark ? "" : undefined} className="flex min-h-[320px] flex-1 flex-col overflow-hidden rounded-[8px] bg-tile sm:min-h-[520px] shadow-[inset_0_0_0_1px_var(--color-hair)]" style={tab === "preview" ? (dark ? { backgroundColor: "#101010", boxShadow: "inset 0 0 0 1px #262626", colorScheme: "dark" } : surface) : undefined}>
        {tab === "preview" ? (
          <div className="flex flex-1 items-center justify-center p-4 sm:p-8">
            <div className="w-full">
              {shown ? (
                <LivePreview key={shown} src={shown} w={w} h={h} thumb={thumb} alt={alt} />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={dark ? darkThumb(slug) ?? thumb : thumb} alt={alt} width={Math.min(w, 960)} className="mx-auto h-auto max-h-[80vh] w-auto max-w-full rounded-[6px] shadow-[0_1px_3px_rgb(0_0_0/0.08),0_8px_24px_-12px_rgb(0_0_0/0.18)]" />
              )}
            </div>
          </div>
        ) : locked ? (
          <div className="flex flex-1 items-center justify-center bg-white p-8">
            <div className="max-w-sm text-center text-[13px] leading-snug">
              <p className="font-medium">This component is in a Pro system</p>
              <p className="mt-1 text-mute">Its code is included in Pro, Team and Lifetime. The live preview is free to explore.</p>
              <div className="mt-3 flex flex-col items-center gap-2">
                <button type="button" onClick={() => openProGate()} className="btn-ink inline-flex">
                  Get Pro
                </button>
                {locked === "login_required" && (
                  <Link href={"/sign-in?next=/components/" + slug} className="text-mute underline underline-offset-2 hover:text-ink">
                    Already bought? Log in
                  </Link>
                )}
              </div>
            </div>
          </div>
        ) : (
          <pre className="max-h-[680px] flex-1 overflow-auto bg-white p-4 font-fu-mono text-[12.5px] leading-relaxed">
            <code>{code ?? "Loading…"}</code>
          </pre>
        )}
      </div>
      {tab === "code" && tw && !locked && (
        <p className="mt-2 text-[12px] leading-snug text-mute">
          Tailwind version. Install the tokens once: <code className="font-fu-mono text-ink">npx shadcn@latest add https://ingotui.com/r/{system}-tokens.json</code>
        </p>
      )}
      {src && interactive && tab === "preview" && <p className="mt-2 text-[12px] text-mute">Live preview from the React code. Hover the marks, rows and tabs.</p>}
    </div>
  );
}
