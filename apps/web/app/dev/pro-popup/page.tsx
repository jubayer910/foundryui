import type { Metadata } from "next";
import { NOINDEX } from "@/lib/seo";
import { PopupPicker } from "./picker";

// Owner 2026-12-20: three designs of the Get Pro popup (motion on the left, the offer on the right). Local review only.
export const metadata: Metadata = { title: "Pro popup options", robots: NOINDEX };

export default function Page() {
  return (
    <div className="max-w-[720px]">
      <h1 className="text-[28px] font-medium tracking-[-0.02em]">Get Pro popup, three versions</h1>
      <p className="mt-2 text-[14px] text-mute">Each button opens the real popup, with the live price and checkout, as if you clicked Copy on “Credit card widget”.</p>
      <PopupPicker />
    </div>
  );
}
