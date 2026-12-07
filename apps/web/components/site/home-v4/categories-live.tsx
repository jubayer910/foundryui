"use client";
import { useEffect, useRef, useState } from "react";
import { ensureFonts, loadMarkup } from "@/components/site/card-live";
import { surfaceStyle } from "@/lib/system-surface";
import { hasDarkPreview, previewSrc, usePreviewMode } from "@/lib/preview-mode";
import { attachLiveAnim } from "./live-anim";

/** Stage behind dark previews, as on the library cards: the dark page grey, so the components' #161616 cards stand off it. */
const DARK_STAGE = { backgroundColor: "#101010", boxShadow: "inset 0 0 0 1px #262626" };

/**
 * One category tile's preview: the real component, rendered from its QA-passed preview page (the same page the
 * library cards and component pages use) in a shadow root, centred on the tile fill with even padding.
 *
 * Unlike the library card, the preview page's own white space around the component is dropped (when #c is only
 * padding, not a card surface), so the component gets the whole padded area and reads at a useful size.
 * `crop` is for full-page templates: the page is shown at a fixed scale from its top-left corner in a framed
 * window, since a whole 1300px dashboard shrunk to 280px is unreadable.
 * Dark site theme → the component's dark preview on the dark stage, as ItemCard does.
 */
export function CategoryPreview({ system, slug, alt, crop, frame = false, animate = true, index = 0 }: { system: string; slug: string; alt: string; crop?: number; frame?: boolean; animate?: boolean; index?: number }) {
  const mode = usePreviewMode();
  const dark = mode === "dark" && hasDarkPreview(slug);
  const src = previewSrc(system, slug, dark ? "dark" : "light");

  const box = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [ready, setReady] = useState<string | null>(null);
  const [room, setRoom] = useState<{ w: number; h: number } | null>(null);
  const stage = useRef<HTMLSpanElement>(null);

  // the same build-in loop as the "Real components" cards (live-anim.ts): bars grow, lines draw, rows stagger,
  // numbers count up, then a cursor tries a control; staggered per tile so the grid doesn't move in lockstep
  useEffect(() => {
    const el = stage.current;
    return el && animate ? attachLiveAnim(el, 300 + index * 220) : undefined;
  }, [index, animate]);

  // the padded area the component may fill
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setRoom({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el || near) return;
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && setNear(true), { rootMargin: "400px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [near]);

  useEffect(() => {
    if (!near) return;
    let live = true;
    ensureFonts();
    loadMarkup(src)
      .then((markup) => {
        const h = host.current;
        if (!live || !h) return;
        const root = h.shadowRoot ?? h.attachShadow({ mode: "open" });
        root.innerHTML = markup;
        const c = root.getElementById("c");
        if (!c) return;
        // keep #c's padding only when it paints a surface (some previews draw the card on #c itself)
        const bg = getComputedStyle(c).backgroundColor;
        if (crop || bg === "transparent" || bg === "rgba(0, 0, 0, 0)") c.style.padding = "0";
        setSize({ w: c.offsetWidth, h: c.offsetHeight });
        setReady(src);
      })
      .catch(() => live && setReady(null));
    return () => {
      live = false;
    };
  }, [near, src, crop]);

  const scale = size && room ? (crop ? crop : Math.min(1, room.w / size.w, room.h / size.h)) : 0;
  const shown = ready === src && scale > 0;
  // a cropped component narrower than the window sits centred; a wide page keeps its top-left corner
  const cropLeft = crop && size && room ? Math.max(0, (room.w - size.w * crop) / 2) : 0;

  return (
    <span
      ref={stage}
      data-light-stage={dark ? undefined : ""}
      data-theme={dark ? "dark" : undefined}
      className={"relative block h-[256px] overflow-hidden rounded-[14px] p-[22px] transition-colors duration-150 " + (dark ? "" : "bg-tile group-hover:bg-chip")}
      style={dark ? DARK_STAGE : surfaceStyle(system)}
    >
      <span ref={box} role="img" aria-label={alt} className="relative flex size-full items-center justify-center">
        {crop ? (
          // a window onto the top of a big component (framed for full-page templates)
          <span className="relative block size-full overflow-hidden rounded-[8px]" style={frame ? { boxShadow: dark ? "0 0 0 1px #262626" : "0 0 0 1px rgb(0 0 0 / 0.06), 0 4px 14px rgb(0 0 0 / 0.06)" } : undefined}>
            <div
              ref={host}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 origin-top-left"
              style={{ width: "max-content", left: cropLeft, transform: `scale(${scale})`, opacity: shown ? 1 : 0, transition: "opacity .2s" }}
            />
          </span>
        ) : (
          <span
            className={"relative block shrink-0 transition-transform duration-200 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100" + (frame ? " overflow-hidden rounded-[6px]" : "")}
            style={{ width: (size?.w ?? 0) * scale, height: (size?.h ?? 0) * scale, boxShadow: frame ? (dark ? "0 0 0 1px #262626" : "0 0 0 1px rgb(0 0 0 / 0.06), 0 4px 14px rgb(0 0 0 / 0.06)") : undefined }}
          >
            <div
              ref={host}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 origin-top-left"
              style={{ width: "max-content", transform: `scale(${scale})`, opacity: shown ? 1 : 0, transition: "opacity .2s" }}
            />
          </span>
        )}
      </span>
    </span>
  );
}
