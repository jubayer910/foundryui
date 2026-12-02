"use client";
import { useSyncExternalStore } from "react";
import { CIcon } from "./chrome-icon";

export type ThemePref = "light" | "dark";
const KEY = "ingot-theme";

/** Inline script for <head>: sets data-theme before first paint so there is no light flash in dark mode.
 *  /admin stays light (its own design has no dark pass yet). */
export const THEME_SCRIPT = `(function(){try{var d=localStorage.getItem("${KEY}")==="dark"&&!/^\\/admin(\\/|$)/.test(location.pathname);document.documentElement.dataset.theme=d?"dark":"light"}catch(e){}})()`;

function apply(pref: ThemePref) {
  const dark = pref === "dark" && !/^\/admin(\/|$)/.test(location.pathname);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

function read(): ThemePref {
  try {
    const v = localStorage.getItem(KEY);
    return v === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

/** Re-render when this or another switch on the page changes the theme. */
function subscribe(cb: () => void) {
  window.addEventListener("ingot-theme", cb);
  return () => window.removeEventListener("ingot-theme", cb);
}

const OPTIONS: { value: ThemePref; label: string; icon: "sun" | "moon" }[] = [
  { value: "light", label: "Light theme", icon: "sun" },
  { value: "dark", label: "Dark theme", icon: "moon" },
];

/** Light / dark switch, saved per browser. Everyone starts in light. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const pref = useSyncExternalStore(subscribe, read, () => "light" as ThemePref);
  const choose = (v: ThemePref) => {
    try {
      localStorage.setItem(KEY, v);
    } catch {}
    apply(v);
    window.dispatchEvent(new CustomEvent("ingot-theme", { detail: v }));
  };
  return (
    <div role="radiogroup" aria-label="Theme" className={"inline-flex items-center gap-px rounded-full bg-chip p-0.5 " + className}>
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={pref === o.value}
          aria-label={o.label}
          title={o.label}
          onClick={() => choose(o.value)}
          className={"flex size-6 items-center justify-center rounded-full transition-colors " + (pref === o.value ? "bg-card text-ink shadow-[0_0_0_1px_var(--color-hair-2)]" : "text-mute hover:text-ink")}
        >
          <CIcon name={o.icon} size={14} />
        </button>
      ))}
    </div>
  );
}
