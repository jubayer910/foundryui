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
