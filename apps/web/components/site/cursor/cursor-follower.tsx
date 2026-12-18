"use client";
import { useEffect, useRef } from "react";
import { HOVERABLE } from "./hover-sounds";

/**
 * A circle that trails the pointer, in the spirit of kargul.studio (measured there: a 44 px white disc with
 * mix-blend-mode: difference, exponential follow with a ~130 ms time constant, scale eased over 500 ms).
 * Same behaviour, as a circle: an 8 px dot at rest that grows to a 40 px disc over anything clickable (links,
 * buttons, cards), always at full strength, never faded. The CSS cursor (arrow, hand over clickables) stays.
 *
 * Difference blending inverts whatever is under it, so it reads on light and dark themes without any colour.
 * Never mounted for touch or prefers-reduced-motion (see CustomCursor). The rAF loop runs only while the circle
 * is still catching up, so an idle page costs nothing.
 */

const SIZE = 40; // px, the hover disc; rest and card states are scales of it
const REST = 0.2; // 8 px dot
const HOVER = 1;
const TAU = 0.12; // s, follow time constant (kargul ≈ 0.13)

/** Areas that keep the native cursor (typing, code, frames): the follower fades out there. */
const NATIVE = "input:not([type=checkbox]):not([type=radio]):not([type=submit]):not([type=button]), textarea, select, iframe, pre, code, [contenteditable]:not([contenteditable=false]), [data-native-cursor]";

export function CursorFollower() {
  const wrap = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = wrap.current;
    const d = dot.current;
    if (!w || !d) return;
    let tx = -100, ty = -100, x = -100, y = -100;
    let raf = 0;
    let last = 0;
    let seen = false;
    let scale = REST;
    let pressed = false;

    const paint = () => {
      d.style.scale = String(pressed ? scale * 0.82 : scale);
    };
    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
      last = now;
      const k = 1 - Math.exp(-dt / TAU);
      x += (tx - x) * k;
      y += (ty - y) * k;
      w.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1) raf = requestAnimationFrame(tick);
      else {
        raf = 0;
        last = 0;
      }
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!seen) {
        // first move: appear where the pointer is, no fly-in from the corner
        seen = true;
        x = tx;
        y = ty;
        d.style.opacity = "1";
      }
      kick();
    };
    const onOver = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const t = e.target instanceof Element ? e.target : null;
      if (!t) return;
      if (t.closest(NATIVE)) {
        d.style.opacity = "0";
        return;
      }
      if (seen) d.style.opacity = "1";
      const el = t.closest(HOVERABLE);
      const off = el?.closest(":disabled, [aria-disabled=true]");
      scale = !el || off ? REST : HOVER;
      paint();
    };
    const onDown = () => {
      pressed = true;
      paint();
    };
    const onUp = () => {
      pressed = false;
      paint();
    };
    const onLeave = () => {
      d.style.opacity = "0";
      seen = false;
    };
    // pointer left the window (relatedTarget null), more reliable than pointerleave on <html>
    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget) onLeave();
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseout", onOut, { passive: true });
    window.addEventListener("blur", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseout", onOut);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return (
    <div ref={wrap} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[2147483646] mix-blend-difference" style={{ transform: "translate3d(-100px,-100px,0)", willChange: "transform" }}>
      <div
        ref={dot}
        data-cursor-follower=""
        className="-translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: SIZE,
          height: SIZE,
          scale: String(REST),
          opacity: 0,
          // inline, not bg-white: the dark theme remaps bg-white to a dark surface, and difference needs pure white
          backgroundColor: "#fff",
          transition: "scale 500ms cubic-bezier(0.65, 0, 0.35, 1), opacity 220ms ease",
        }}
      />
    </div>
  );
}
