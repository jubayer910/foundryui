"use client";
import { useEffect, useRef, useState } from "react";

/**
 * The MCP film: muted, looping, inline. Nothing downloads until it nears the screen (preload none + poster),
 * it plays only while at least a quarter is visible and pauses when scrolled away. With reduced motion it
 * never autoplays: the poster shows with the native controls, so people can still start it themselves.
 */
export function McpVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reduced = mq.matches;
    setStill(reduced);
    if (reduced) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div className="mt-10 overflow-hidden rounded-[16px] bg-tile shadow-[0_0_0_1px_var(--color-hair-2)]">
      <video
        ref={ref}
        className="block aspect-[1040/585] w-full object-cover"
        poster="/home/mcp-demo-poster.webp"
        muted
        loop
        playsInline
        preload="none"
        controls={still}
        aria-label="Ingot UI MCP demo: one prompt in Claude Code, and the agent builds a banking dashboard with the real system"
      >
        <source src="/home/mcp-demo.mp4" type="video/mp4" />
      </video>
    </div>
  );
}

/** Hugeicons copy-01 / tick-02 at 1.5px. */
const CopyIcon = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7.5 14.5c0-3.3 0-4.95 1.025-5.975S11.2 7.5 14.5 7.5s4.95 0 5.975 1.025S21.5 11.2 21.5 14.5s0 4.95-1.025 5.975S17.8 21.5 14.5 21.5s-4.95 0-5.975-1.025S7.5 17.8 7.5 14.5" />
    <path d="M7.5 16.5c-1.396 0-2.095 0-2.656-.196a3.5 3.5 0 0 1-2.148-2.148C2.5 13.595 2.5 12.896 2.5 11.5v-2c0-3.3 0-4.95 1.025-5.975S6.2 2.5 9.5 2.5h2c1.396 0 2.095 0 2.656.196a3.5 3.5 0 0 1 2.148 2.148c.196.561.196 1.26.196 2.656" />
  </svg>
);
const TickIcon = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 14l3.5 3.5L19 6.5" />
  </svg>
);

/** The connect command on a grey chip, broken before the server name for reading; Copy copies the one-line command. */
export function McpCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);
  const cut = command.indexOf(" ingot-ui ");
  const lines = cut > 0 ? [command.slice(0, cut), command.slice(cut + 1)] : [command];
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-[10px] bg-tile py-3 pl-3.5 pr-2 lg:max-w-[420px]">
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-pre font-mono text-[12px] leading-[18px] text-ink [scrollbar-width:none]">
        {lines.join("\n")}
      </code>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(command).then(() => setCopied(true), () => {});
        }}
        aria-label={copied ? "Command copied" : "Copy the connect command"}
        className="flex size-8 shrink-0 items-center justify-center rounded-full text-ink/60 transition-[background-color,color,transform] duration-150 hover:bg-chip hover:text-ink active:scale-95"
      >
        {copied ? <TickIcon /> : <CopyIcon />}
      </button>
      <span className="sr-only" aria-live="polite">{copied ? "Copied" : ""}</span>
    </div>
  );
}
