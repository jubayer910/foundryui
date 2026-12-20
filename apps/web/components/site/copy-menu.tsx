"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CIcon } from "./chrome-icon";

/**
 * One "Copy" button above the preview (owner 2026-12-20, affectUI style) that opens the two ways to take the
 * component: React code and Figma layers. The options are the real copy buttons, so their own rules still apply:
 * free items copy at once, Pro items open the Get Pro popup. The panel stays open after a click so the
 * "Code copied" note on the button can be read; it closes on Escape or a click outside.
 */
export function CopyMenu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const out = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", out);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", out);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  return (
    <div ref={box} className="relative">
      <button type="button" aria-haspopup="true" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex h-8 items-center gap-1.5 rounded-full bg-ink pl-3 pr-2.5 text-[13px] text-on-ink transition-opacity hover:opacity-90">
        <CIcon name="copy" size={15} />
        Copy
        <CIcon name="chevron-down" size={14} className={"transition-transform duration-150 " + (open ? "rotate-180" : "")} />
      </button>
      {open && (
        <div role="group" aria-label="Copy this component" className="absolute right-0 top-[calc(100%+6px)] z-30 flex w-[248px] origin-top-right animate-[fade-up_140ms_ease-out] flex-col gap-1.5 rounded-[12px] border border-hair-2 bg-card p-1.5 shadow-[0_12px_32px_-12px_rgb(0_0_0/0.25)]">
          {children}
        </div>
      )}
    </div>
  );
}
