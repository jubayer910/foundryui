"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { ensureFonts, loadMarkup } from "@/components/site/card-live";
import { hasDarkPreview, previewSrc, usePreviewMode } from "@/lib/preview-mode";

/**
 * One picture on the Free wall. Light: the thumbnail (cheap, 58 of them drift by). Dark: the item's dark preview
 * page rendered live in a shadow root (none of these items has a dark thumbnail), fitted into the same w×h box,
 * so nothing shifts when the theme flips. Items without a dark version return null in dark: the tile hides
 * rather than showing a light picture on a dark page.
 */
export function FreeShot({ system, slug, thumb, w, h, className = "" }: { system: string; slug: string; thumb: string; w: number; h: number; className?: string }) {
  const mode = usePreviewMode();
  const dark = mode === "dark";
  if (!dark) return <img src={thumb} alt="" width={w} height={h} loading="lazy" decoding="async" className={"block " + className} style={{ width: w, height: h }} />;
  if (!hasDarkPreview(slug)) return null;
  return <DarkLive src={previewSrc(system, slug, "dark")} w={w} h={h} className={className} />;
}

/** True when the tile has something to show in the current mode (used to hide tiles with no dark version). */
export function useFreeShown(slug: string) {
  const mode = usePreviewMode();
  return mode !== "dark" || hasDarkPreview(slug);
}

function DarkLive({ src, w, h, className }: { src: string; w: number; h: number; className: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const host = useRef<HTMLSpanElement>(null);
  const [near, setNear] = useState(false);
  const [scale, setScale] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || near) return;
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && setNear(true), { rootMargin: "200px 600px" });
    io.observe(el);
    return () => io.disconnect();
  }, [near]);

  useEffect(() => {
    if (!near) return;
    let live = true;
    ensureFonts();
    loadMarkup(src)
      .then((markup) => {
        const el = host.current;
        if (!live || !el) return;
        const root = el.shadowRoot ?? el.attachShadow({ mode: "open" });
        root.innerHTML = markup;
        const c = root.getElementById("c");
        if (!c) return;
        // drop the preview page's white space when #c is only padding (not a painted card surface)
        const bg = getComputedStyle(c).backgroundColor;
        if (bg === "transparent" || bg === "rgba(0, 0, 0, 0)") c.style.padding = "0";
        if (c.offsetWidth && c.offsetHeight) setScale(Math.min(w / c.offsetWidth, h / c.offsetHeight));
        setReady(true);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [near, src, w, h]);

  return (
    <span ref={box} aria-hidden="true" className={"relative block overflow-hidden " + className} style={{ width: w, height: h }}>
      <span
        ref={host}
        className="pointer-events-none absolute left-1/2 top-0 origin-top"
        style={{ width: "max-content", transform: `translateX(-50%) scale(${scale})`, opacity: ready && scale > 0 ? 1 : 0, transition: "opacity .2s" }}
      />
    </span>
  );
}

/** Wraps a wall tile; drops it in dark mode when its item has no dark version. */
export function FreeTileGate({ slug, children }: { slug: string; children: React.ReactNode }) {
  return useFreeShown(slug) ? <>{children}</> : null;
}
