"use client";
import { useEffect } from "react";

/**
 * Runs the isometric illustrations' loops only while they are on screen.
 *
 * The scenes animate SVG groups (float, rise, flow, pulse). SVG children are not GPU-composited, so every running
 * loop repaints on the main thread each frame, on or off screen. The home page held 35-63 such loops ~7,000 px below
 * the fold, costing ~2 s of paint/layerize per 5 s on a 4x-throttled CPU and delaying clicks (lead report, Dec 2026).
 * globals.css pauses `.illo` loops unless the svg carries data-play; this observer sets it while the svg is near the
 * viewport. Hover scenes (.hv) use transitions and are not affected.
 */
export function IlloPlay() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (xs) => {
        for (const x of xs) {
          if (x.isIntersecting) x.target.setAttribute("data-play", "");
          else x.target.removeAttribute("data-play");
        }
      },
      { rootMargin: "100px 0px" },
    );
    const seen = new WeakSet<Element>();
    const scan = (root: ParentNode) => {
      for (const el of root.querySelectorAll("svg.illo")) {
        if (seen.has(el)) continue;
        seen.add(el);
        io.observe(el);
      }
    };
    scan(document);
    // client navigation and late-mounted cards add new illustrations
    let queued = 0;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = requestAnimationFrame(() => {
        queued = 0;
        scan(document);
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io.disconnect();
      if (queued) cancelAnimationFrame(queued);
    };
  }, []);
  return null;
}
