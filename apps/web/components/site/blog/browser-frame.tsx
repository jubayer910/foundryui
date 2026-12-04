import type { ReactNode } from "react";

const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
export { host };

/** Lock icon (Hugeicons square-lock-02, stroke 1.5) for the address bar. */
const LOCK = <svg aria-hidden="true" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 13.5c0-2.828 0-4.243.879-5.121C6.257 7.5 7.672 7.5 10.5 7.5h3c2.828 0 4.243 0 5.121.879.879.878.879 2.293.879 5.121v1c0 2.828 0 4.243-.879 5.121-.878.879-2.293.879-5.121.879h-3c-2.828 0-4.243 0-5.121-.879C4.5 18.743 4.5 17.328 4.5 14.5z" /><path d="M8 7.5V6a4 4 0 0 1 8 0v1.5" /></svg>;

/** A plain browser frame (address bar only), linked to the site. Used by SiteShot and ThemePair. */
export function BrowserFrame({ url, children }: { url: string; children: ReactNode }) {
  return (
    <a href={url} target="_blank" rel="noopener" className="block overflow-hidden rounded-[12px] border border-hair bg-paper transition-shadow hover:shadow-[0_8px_28px_-12px_rgba(0,0,0,.18)]">
      <span className="flex h-9 items-center justify-center border-b border-hair bg-tile px-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-0.5 text-[11px] text-mute">{LOCK}{host(url)}</span>
      </span>
      {children}
    </a>
  );
}
