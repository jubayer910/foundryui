"use client";
import { useEffect, useRef, useState } from "react";
import { ed } from "@/lib/content/edit";

const SRC = "/video/ingot-showreel.mp4";
const POSTER = "/video/ingot-showreel-poster.jpg";

/**
 * Showreel in the hero's right corner (owner, 2026-12-19). Signed-out visitors only, because HomeTop swaps the whole
 * hero for the welcome strip once someone is signed in. The corner copy always plays muted and on a loop, with no
 * click needed. A click opens it in a full-screen popup with sound and the browser's own controls (scrub, pause,
 * volume, full screen); Esc, the close button or a click outside closes it and the corner copy carries on muted.
 */
export function HeroReel({ className = "" }: { className?: string }) {
  const mini = useRef<HTMLVideoElement>(null);
  const big = useRef<HTMLVideoElement>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // autoplay must hold: some browsers ignore the attribute until the element is muted from script, so start it here too
  useEffect(() => {
    const v = mini.current;
    if (!v || open) return; // the popup is playing: keep the corner copy paused behind it
    v.muted = true;
    const go = () => v.play().catch(() => {});
    go();
    // a tab opened in the background starts paused in some browsers: start again when it becomes visible
    const vis = () => document.visibilityState === "visible" && go();
    document.addEventListener("visibilitychange", vis);
    return () => document.removeEventListener("visibilitychange", vis);
  }, [open]);

  const show = () => {
    const d = dlg.current, v = big.current;
    if (!d || !v) return;
    mini.current?.pause();
    d.showModal();
    setOpen(true);
    v.currentTime = 0;
    v.muted = false;
    v.play().catch(() => {
      v.muted = true;
      v.play().catch(() => {});
    });
  };
  const hide = () => dlg.current?.open && dlg.current.close();
  const onClose = () => {
    big.current?.pause();
    setOpen(false);
    mini.current?.play().catch(() => {});
  };

  return (
    <>
      <button type="button" onClick={show} aria-label="Play the Ingot UI showreel with sound" className={"hero-reel group " + className}>
        <span className="hero-reel-frame">
          <video ref={mini} src={SRC} poster={POSTER} autoPlay muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} />
          <span className="hero-reel-play" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.8v14.4a1 1 0 0 0 1.5.86l12-7.2a1 1 0 0 0 0-1.72l-12-7.2A1 1 0 0 0 7 4.8Z" /></svg>
          </span>
        </span>
        <span className="hero-reel-label">
          <span {...ed("home.hero.reel")}>Watch the reel</span>
          <span className="hero-reel-time">0:47</span>
        </span>
      </button>

      <dialog ref={dlg} onClose={onClose} onClick={(e) => e.target === e.currentTarget && hide()} className="hero-reel-dialog" aria-label="Ingot UI showreel">
        <div className="hero-reel-stage">
          <video ref={big} src={SRC} poster={POSTER} controls playsInline preload="none" />
          <button type="button" onClick={hide} aria-label="Close the showreel" className="hero-reel-close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
        </div>
      </dialog>
    </>
  );
}
