"use client";
import { useEffect, useState } from "react";
import { readSoundPref, writeSoundPref } from "./cursor/click-sounds";
import { soundAllowed } from "./cursor/custom-cursor";

// Hugeicons volume-high / volume-off, 1.5px stroke (owner, 2026-12-18)
const ON = '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M14 14.814V9.186c0-3.145 0-4.717-.925-5.109c-.926-.391-2.015.72-4.193 2.945c-1.128 1.152-1.771 1.407-3.376 1.407c-1.403 0-2.105 0-2.61.344C1.85 9.487 2.01 10.882 2.01 12s-.159 2.513.888 3.227c.504.344 1.206.344 2.609.344c1.605 0 2.248.255 3.376 1.407c2.178 2.224 3.267 3.336 4.193 2.945c.925-.392.925-1.964.925-5.11M17 9c.625.82 1 1.863 1 3s-.375 2.18-1 3m3-8c1.25 1.366 2 3.106 2 5s-.75 3.634-2 5"/>';
const OFF = '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M22 22L2 2m15 8c.63.767 1 1.705 1 2.72c0 .444-.071.873-.204 1.28M20 8c1.25 1.23 2 2.795 2 4.5c0 1.416-.517 2.737-1.41 3.848M14 14c0 3.145 0 5.531-.926 5.923c-.926.391-2.016-.72-4.195-2.945c-1.13-1.152-1.773-1.407-3.379-1.407c-1.112 0-2.473.148-3.163-.907C2 14.15 2 13.434 2 12c0-1.433 0-2.15.337-2.664c.69-1.055 2.05-.907 3.163-.907c1.107 0 1.857.01 2.46-.469M14 9.5c0-3.145.026-5.031-.9-5.423c-.77-.326-1.568.39-3.1 1.923"/>';

/** Sound on / off: one icon button next to the theme switch. Click flips it; saved in localStorage "ingot:sound". */
export function SoundToggle() {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const sync = () => setOn(soundAllowed());
    sync();
    window.addEventListener("ingot-sound", sync);
    return () => window.removeEventListener("ingot-sound", sync);
  }, []);
  const flip = () => {
    const next = !on;
    writeSoundPref(next ? "on" : "off");
    setOn(next);
    window.dispatchEvent(new CustomEvent("ingot-sound", { detail: next ? "on" : "off" }));
  };
  const label = on ? "Sound on. Click to mute" : "Sound off. Click to turn on";
  return (
    <button
      type="button"
      onClick={flip}
      aria-pressed={on}
      aria-label={label}
      title={label}
      className={"flex size-7 items-center justify-center rounded-full bg-chip transition-colors hover:text-ink " + (on ? "text-ink" : "text-mute")}
    >
      <svg viewBox="0 0 24 24" width={15} height={15} aria-hidden="true" data-icon={on ? "volume-high" : "volume-off"} dangerouslySetInnerHTML={{ __html: on ? ON : OFF }} />
    </button>
  );
}
