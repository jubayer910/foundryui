"use client";
import { useState } from "react";
import { XMark } from "@/components/site/follow-x";
import { Icon } from "@/registry/components/icons";

const LinkedIn = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"><path d="M7 10v7m4-4v4m0-4a3 3 0 1 1 6 0v4m-6-4v-3M7.125 6.75H7m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0" /><path d="M3 12c0-4.243 0-6.364 1.318-7.682S7.758 3 12 3s6.364 0 7.682 1.318S21 7.758 21 12s0 6.364-1.318 7.682S16.242 21 12 21s-6.364 0-7.682-1.318S3 16.242 3 12" /></g></svg>
);
const LinkIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5"><path d="M10 13.229q.213.349.504.654a3.56 3.56 0 0 0 4.454.59q.391-.24.73-.59l3.239-3.372c1.43-1.49 1.43-3.904 0-5.394a3.564 3.564 0 0 0-5.183 0l-.714.743" /><path d="m10.97 18.14l-.713.743a3.564 3.564 0 0 1-5.184 0c-1.43-1.49-1.43-3.905 0-5.394l3.24-3.372a3.564 3.564 0 0 1 5.183 0q.291.305.504.654" /></g></svg>
);

const BTN = "inline-flex size-8 items-center justify-center rounded-full bg-chip text-ink transition-colors hover:bg-chip-2";

/** Share row under the post title: LinkedIn, X and copy link. Plain share URLs, no third-party scripts. */
export function SharePost({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  return (
    <div className="flex items-center gap-1.5">
      <span className="mr-1 rounded-full bg-chip px-3 py-1.5 text-[12px] text-ink">Share</span>
      <a className={BTN} href={"https://www.linkedin.com/sharing/share-offsite/?url=" + u} target="_blank" rel="noopener nofollow" aria-label="Share on LinkedIn"><LinkedIn /></a>
      <a className={BTN} href={"https://x.com/intent/post?url=" + u + "&text=" + encodeURIComponent(title)} target="_blank" rel="noopener nofollow" aria-label="Share on X"><XMark size={13} /></a>
      <button
        type="button"
        className={BTN}
        aria-label={copied ? "Link copied" : "Copy link"}
        title={copied ? "Copied" : "Copy link"}
        onClick={() => navigator.clipboard?.writeText(url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1600); }).catch(() => {})}
      >
        {copied ? <Icon name="check" size={15} /> : <LinkIcon />}
      </button>
    </div>
  );
}
