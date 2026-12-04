"use client";
import { useState } from "react";
import { BrowserFrame } from "./browser-frame";

/** Our own homepage in light and dark, with a two-option switch above the frame. Both images are in the HTML. */
export function ThemePair({ light, dark, alt, url }: { light: string; dark: string; alt: string; url: string }) {
  const [mode, setMode] = useState<"light" | "dark">("light");
  return (
    <div>
      <div role="group" aria-label="Theme" className="mb-2 inline-flex rounded-full bg-chip p-0.5 text-[12px]">
        {(["light", "dark"] as const).map((m) => (
          <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)} className={"rounded-full px-3 py-1 capitalize transition-colors " + (mode === m ? "bg-paper text-ink shadow-sm" : "text-mute hover:text-ink")}>
            {m}
          </button>
        ))}
      </div>
      <BrowserFrame url={url}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={light} alt={alt + ", light mode"} width={1440} height={900} loading="lazy" decoding="async" className={"h-auto w-full " + (mode === "light" ? "block" : "hidden")} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dark} alt={alt + ", dark mode"} width={1440} height={900} loading="lazy" decoding="async" className={"h-auto w-full " + (mode === "dark" ? "block" : "hidden")} />
      </BrowserFrame>
    </div>
  );
}
