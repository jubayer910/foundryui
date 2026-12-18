"use client";
import { useEffect, useState } from "react";
import { playClickSound, readSoundPref, type SoundName } from "./click-sounds";
import { HOVERABLE, classify, playHover, unlockAudio } from "./hover-sounds";
import { CursorFollower } from "./cursor-follower";

/** Hover sounds + the circle cursor follower (owner approved 2026-12-18). Set to false to switch both off. */
export const HOVER_FX = true;

/**
 * Ingot UI's site cursor. Same approach as recent.design: a pure CSS `cursor: url(data:image/svg+xml…)`
 * image, so the OS still draws it (no lag, no rAF loop, no extra DOM, no layout cost, never blocks a click).
 * This component only switches it on: it sets `data-ingot-cursor` on <html> while the device has a mouse or
 * trackpad (`(hover: hover) and (pointer: fine)`); touch devices never get it. The cursor images and the
 * rules for where the native cursor stays (text fields, selects, code, iframes, disabled controls, any
 * Tailwind `cursor-*` other than pointer) live in app/globals.css under "Custom cursor".
 *
 * There is no motion, so prefers-reduced-motion needs nothing for the cursor itself; it only turns the click
 * sound off by default (see `soundAllowed`).
 */

/**
 * The click sound played on interactive elements. `null` keeps the site silent. To switch one on, set it to
 * a key of SOUNDS in ./click-sounds.ts ("softTick" | "keyTap" | "woodKnock" | "glassPop" | "paperFlick");
 * preview them all at /dev/cursor-sounds.
 */
export const CLICK_SOUND = "softTick" as SoundName | null;

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

/** Elements that count as "interactive" for the click sound (mirrors the hover-cursor list in globals.css). */
export const INTERACTIVE =
  "a[href], button, [role=button], [role=link], [role=tab], [role=menuitem], [role=menuitemradio], [role=menuitemcheckbox], [role=option], [role=switch], [role=checkbox], [role=radio], summary, label[for], input[type=checkbox], input[type=radio], input[type=submit], input[type=button], input[type=reset], .cursor-pointer";

/**
 * Whether this visitor hears click sounds: an explicit "ingot:sound" choice in localStorage wins; otherwise
 * on, except for prefers-reduced-motion visitors, who get silence by default.
 */
export function soundAllowed() {
  const pref = readSoundPref();
  if (pref) return pref === "on";
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function CustomCursor() {
  // the follower mounts only on a fine pointer without reduced motion (decided after hydration)
  const [follow, setFollow] = useState(false);
  useEffect(() => {
    if (!HOVER_FX) return;
    const fine = window.matchMedia(FINE_POINTER);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setFollow(fine.matches && !calm.matches);
    apply();
    fine.addEventListener("change", apply);
    calm.addEventListener("change", apply);

    // Hover sounds: one sound each time the pointer enters a new hoverable thing. Moving out of a child back into
    // its parent (toolbar button → its card) stays quiet, and so does re-entering the same element within 300 ms.
    let current: Element | null = null;
    let leftAt = 0;
    let leftEl: Element | null = null;
    const onOver = (e: PointerEvent) => {
      if (!e.isTrusted || e.pointerType !== "mouse" || !fine.matches || calm.matches) return;
      const t = e.target instanceof Element ? e.target : null;
      const el = t?.closest(HOVERABLE) ?? null;
      if (el === current) return;
      const prev = current;
      if (prev) {
        leftAt = performance.now();
        leftEl = prev;
      }
      current = el;
      if (!el || el.closest(":disabled, [aria-disabled=true]")) return;
      if (prev && el.contains(prev)) return;
      if (el === leftEl && performance.now() - leftAt < 300) return;
      const kind = classify(el);
      // dev only: which voice was picked, to check the mapping from devtools (html[data-hover-kind])
      if (process.env.NODE_ENV === "development") document.documentElement.dataset.hoverKind = kind ?? "none";
      if (!soundAllowed()) return;
      if (kind) playHover(kind, el.getBoundingClientRect());
    };
    // hover cannot start audio (autoplay rule): the first real press or key on the page builds the context
    const onGesture = (e: Event) => {
      if (!e.isTrusted || !soundAllowed()) return;
      unlockAudio();
      document.removeEventListener("pointerdown", onGesture, true);
      document.removeEventListener("keydown", onGesture, true);
    };
    // the rail's sound toggle (components/site/sound-toggle.tsx) fires "ingot-sound" inside its click, a valid
    // gesture: switching sound on builds the context right away instead of waiting for the next press
    const onToggle = () => {
      if (soundAllowed()) unlockAudio();
    };
    window.addEventListener("ingot-sound", onToggle);
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerdown", onGesture, true);
    document.addEventListener("keydown", onGesture, true);
    return () => {
      fine.removeEventListener("change", apply);
      calm.removeEventListener("change", apply);
      window.removeEventListener("ingot-sound", onToggle);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerdown", onGesture, true);
      document.removeEventListener("keydown", onGesture, true);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const fine = window.matchMedia(FINE_POINTER);
    const apply = () => (fine.matches ? root.setAttribute("data-ingot-cursor", "") : root.removeAttribute("data-ingot-cursor"));
    apply();
    fine.addEventListener("change", apply);

    const sound = CLICK_SOUND;
    // Real mouse/pen presses only (isTrusted: never synthetic clicks, never on load). pointerdown is a user
    // gesture, so the AudioContext created on the first press is allowed to start.
    const onDown = (e: PointerEvent) => {
      if (!sound || !e.isTrusted || e.button !== 0 || e.pointerType === "touch" || !fine.matches) return;
      const el = e.target instanceof Element ? e.target.closest(INTERACTIVE) : null;
      if (!el || el.closest(":disabled, [aria-disabled=true], [data-no-click-sound]")) return;
      if (!soundAllowed()) return;
      playClickSound(sound);
    };
    if (sound) document.addEventListener("pointerdown", onDown, { capture: true, passive: true });

    return () => {
      fine.removeEventListener("change", apply);
      document.removeEventListener("pointerdown", onDown, { capture: true });
      root.removeAttribute("data-ingot-cursor");
    };
  }, []);
  return follow ? <CursorFollower /> : null;
}
