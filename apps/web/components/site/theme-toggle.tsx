"use client";
import { useEffect, useState } from "react";
import { CIcon } from "./chrome-icon";

export type ThemePref = "system" | "light" | "dark";
const KEY = "ingot-theme";

/** Inline script for <head>: sets data-theme before first paint so there is no light flash in dark mode.
 *  /admin stays light (its own design has no dark pass yet). */
export const THEME_SCRIPT = `(function(){try{var p=localStorage.getItem("${KEY}")||"system";var d=!/^\\/admin(\\/|$)/.test(location.pathname)&&(p==="dark"||(p==="system"&&matchMedia("(prefers-color-scheme: dark)").matches));document.documentElement.dataset.theme=d?"dark":"light"}catch(e){}})()`;

function apply(pref: ThemePref) {
  const dark = !/^\/admin(\/|$)/.test(location.pathname) && (pref === "dark" || (pref === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches));
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

function read(): ThemePref {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : "system";
  } catch {
    return "system";
  }
}

const OPTIONS: { value: ThemePref; label: string; icon: "computer" | "sun" | "moon" }[] = [
  { value: "system", label: "System theme", icon: "computer" },
  { value: "light", label: "Light theme", icon: "sun" },
  { value: "dark", label: "Dark theme", icon: "moon" },
];

/** Three-way theme switch (system / light / dark), saved per browser. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const [pref, setPref] = useState<ThemePref>("system");
  useEffect(() => {
    setPref(read());
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => read() === "system" && apply("system");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  const choose = (v: ThemePref) => {
    setPref(v);
    try {
      localStorage.setItem(KEY, v);
    } catch {}
    apply(v);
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
