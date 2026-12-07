"use client";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * Plays the CTA line art (cta-line-art.tsx groups .la-*) when it scrolls into view: the grid fades in, the seven
 * ingots drop onto the stack one by one, then the screen tiles keep floating, the top screen ships down its dashed
 * guide onto the stack on a loop and the connector nodes pulse. Paused off-screen; reduced motion = still drawing.
 */
const CSS = `
.la-art .la-grid,.la-art .la-ingot,.la-art .la-tile,.la-art .la-link,.la-art .la-node{transform-box:view-box}
.la-art[data-play] .la-grid{animation:la-fade .9s cubic-bezier(.22,1,.36,1) both}
.la-art[data-play] .la-ingot{animation:la-ingot .7s cubic-bezier(.22,1,.36,1) both;animation-delay:calc(.35s + var(--i) * .14s)}
.la-art[data-play] .la-tile{animation:la-fade .8s cubic-bezier(.22,1,.36,1) 1.2s both}
.la-art[data-play] .la-link,.la-art[data-play] .la-node{animation:la-fade .8s ease-out 1.5s both}
.la-art[data-play] .la-float{animation:la-fade .8s cubic-bezier(.22,1,.36,1) 1.2s both,la-float 4.8s ease-in-out calc(2s + var(--d)) infinite}
.la-art[data-play] .la-drop>:nth-child(1),.la-art[data-play] .la-drop>:nth-child(4){animation:la-ship 5.6s cubic-bezier(.65,0,.35,1) 2.4s infinite}
.la-art[data-play] .la-node>*{transform-box:fill-box;transform-origin:center;animation:la-node 2.8s ease-in-out 2s infinite}
.la-art[data-play] .la-node>:nth-child(2){animation-delay:2.7s}.la-art[data-play] .la-node>:nth-child(3){animation-delay:3.4s}.la-art[data-play] .la-node>:nth-child(4){animation-delay:4.1s}
.la-art[data-play] .la-link{animation:la-fade .8s ease-out 1.5s both,la-link 2.8s ease-in-out 2.3s infinite}
.la-art[data-paused] *{animation-play-state:paused!important}
@media (prefers-reduced-motion:no-preference){.la-art:not([data-play]) :is(.la-ingot,.la-tile,.la-link,.la-node){opacity:0}}
@keyframes la-fade{from{opacity:0}}
@keyframes la-ingot{from{opacity:0;transform:translateY(-34px)}}
@keyframes la-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
@keyframes la-ship{0%,12%{transform:translateY(0);opacity:1}55%{transform:translateY(64px);opacity:0}56%{transform:translateY(-18px);opacity:0}80%,100%{transform:translateY(0);opacity:1}}
@keyframes la-node{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(1.35)}}
@keyframes la-link{0%,100%{opacity:1}50%{opacity:.4}}
@media (prefers-reduced-motion:reduce){.la-art *{animation:none!important}}
`;

export function CtaArtPlayer({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.setAttribute("data-play", "");
          el.removeAttribute("data-paused");
        } else if (el.hasAttribute("data-play")) el.setAttribute("data-paused", "");
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`la-art ${className}`}>
      <style>{CSS}</style>
      {children}
    </div>
  );
}
