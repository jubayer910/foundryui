import type { Metadata } from "next";
import { Preview } from "./preview";

// Internal preview for the owner: not linked anywhere, not in the sitemap, noindex + nofollow.
export const metadata: Metadata = { title: "Top bar preview", robots: { index: false, follow: false } };

export default function TopBarPreviewPage() {
  return (
    <div className="mx-auto max-w-[1180px] pb-24">
      <h1 className="page-title">Top bar: year-end deal</h1>
      <p className="page-sub mt-1 max-w-[640px]">The bar as it will look tomorrow, counting down to Dec 31, 23:59 UTC. Desktop first, then a narrow phone width.</p>
      <Preview />
    </div>
  );
}
