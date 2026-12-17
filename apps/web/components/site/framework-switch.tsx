"use client";
import { useSyncExternalStore } from "react";

export type Framework = "react" | "vue";
const KEY = "ingot-framework";

let mem: Framework = "react"; // used when storage is blocked (private windows)
const read = (): Framework => {
  try {
    return localStorage.getItem(KEY) === "vue" ? "vue" : "react";
  } catch {
    return mem;
  }
};
const subscribe = (cb: () => void) => {
  window.addEventListener(KEY, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(KEY, cb);
    window.removeEventListener("storage", cb);
  };
};
const choose = (f: Framework) => {
  mem = f;
  try {
    localStorage.setItem(KEY, f);
  } catch {}
  window.dispatchEvent(new Event(KEY)); // keeps every switch and copy button on the page in step
};

/** Remembers React or Vue across component pages (per browser). Always React where there's no Vue version. */
export function useFramework(hasVue: boolean): [Framework, (f: Framework) => void] {
  const fw = useSyncExternalStore(subscribe, read, () => "react" as Framework);
  return [hasVue ? fw : "react", choose];
}

/** React / Vue toggle shown next to the code, only on components that have a Vue version. */
export function FrameworkSwitch({ value, onChange, className = "" }: { value: Framework; onChange: (f: Framework) => void; className?: string }) {
  return (
    <div role="radiogroup" aria-label="Framework" className={"inline-flex items-center gap-0.5 rounded-full bg-chip p-0.5 " + className}>
      {(["react", "vue"] as const).map((f) => (
        <button
          key={f}
          role="radio"
          aria-checked={value === f}
          onClick={() => onChange(f)}
          className={"h-6 rounded-full px-2.5 text-[12px] font-medium transition-colors " + (value === f ? "bg-white text-ink shadow-[0_0_0_1px_var(--color-hair)]" : "text-mute hover:text-ink")}
        >
          {f === "react" ? "React" : "Vue"}
        </button>
      ))}
    </div>
  );
}

export type CodeStyle = "tailwind" | "plain";
const STYLE_KEY = "ingot-code-style";
let memStyle: CodeStyle = "tailwind";
const readStyle = (): CodeStyle => {
  try {
    return localStorage.getItem(STYLE_KEY) === "plain" ? "plain" : "tailwind";
  } catch {
    return memStyle;
  }
};
const subscribeStyle = (cb: () => void) => {
  window.addEventListener(STYLE_KEY, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(STYLE_KEY, cb);
    window.removeEventListener("storage", cb);
  };
};
const chooseStyle = (s: CodeStyle) => {
  memStyle = s;
  try {
    localStorage.setItem(STYLE_KEY, s);
  } catch {}
  window.dispatchEvent(new Event(STYLE_KEY));
};

/** Tailwind (shadcn-style, needs the system's tokens) or Plain (inline styles, pastes anywhere). Tailwind by default; Plain where there's no Tailwind version. */
export function useCodeStyle(hasTailwind: boolean): [CodeStyle, (s: CodeStyle) => void] {
  const s = useSyncExternalStore(subscribeStyle, readStyle, () => "tailwind" as CodeStyle);
  return [hasTailwind ? s : "plain", chooseStyle];
}

/** Tailwind / Plain toggle shown next to React code, only on components that have a Tailwind version. */
export function CodeStyleSwitch({ value, onChange, className = "" }: { value: CodeStyle; onChange: (s: CodeStyle) => void; className?: string }) {
  return (
    <div role="radiogroup" aria-label="Code style" className={"inline-flex items-center gap-0.5 rounded-full bg-chip p-0.5 " + className}>
      {(["tailwind", "plain"] as const).map((s) => (
        <button
          key={s}
          role="radio"
          aria-checked={value === s}
          title={s === "tailwind" ? "Tailwind classes and design tokens, shadcn/ui style" : "Inline styles, pastes into any React project"}
          onClick={() => onChange(s)}
          className={"h-6 rounded-full px-2.5 text-[12px] font-medium transition-colors " + (value === s ? "bg-white text-ink shadow-[0_0_0_1px_var(--color-hair)]" : "text-mute hover:text-ink")}
        >
          {s === "tailwind" ? "Tailwind" : "Plain"}
        </button>
      ))}
    </div>
  );
}
