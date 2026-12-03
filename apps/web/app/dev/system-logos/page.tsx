import type { Metadata } from "next";
import { systems } from "@/lib/catalog";
import { SystemLogo } from "@/components/site/system-logo";

// Internal preview for the owner: not linked anywhere, not in the sitemap, noindex + nofollow.
export const metadata: Metadata = { title: "System logos", robots: { index: false, follow: false } };

export default function SystemLogosPage() {
  return (
    <div className="mx-auto max-w-[1100px] pb-24">
      <h1 className="page-title">System logos</h1>
      <p className="page-sub mt-1 max-w-[640px]">Nine glass app icons: each system's own mark (Loopo gets a letter, its mark stays private) as frosted glass over a blurred gradient in the system's colours.</p>

      <div className="mt-8 grid grid-cols-3 gap-x-6 gap-y-10 rounded-[16px] bg-[#1a1a1a] px-8 py-12 sm:grid-cols-5 lg:grid-cols-9">
        {systems.map((s) => (
          <div key={s.slug} className="flex flex-col items-center gap-3">
            <SystemLogo slug={s.slug} size={96} />
            <span className="text-[12px] text-[#bbb]">{s.name}</span>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-3 gap-x-6 gap-y-10 rounded-[16px] border border-hair bg-[#fff] px-8 py-12 sm:grid-cols-5 lg:grid-cols-9">
        {systems.map((s) => (
          <div key={s.slug} className="flex flex-col items-center gap-3">
            <SystemLogo slug={s.slug} size={96} />
            <span className="text-[12px] text-[#555]">{s.name}</span>
          </div>
        ))}
      </div>

      <h2 className="mt-12 text-[15px] font-semibold">Big</h2>
      <div className="mt-4 flex flex-wrap gap-8 rounded-[16px] bg-[#1a1a1a] p-10">
        {["veriq", "auton", "vantage", "abotix"].map((s) => <SystemLogo key={s} slug={s} size={200} />)}
      </div>

      <h2 className="mt-12 text-[15px] font-semibold">Small, as in the sidebar</h2>
      <ul className="mt-4 w-[232px] rounded-[12px] border border-hair p-3">
        {systems.map((s) => (
          <li key={s.slug} className="flex h-7 items-center gap-2 px-2 text-[13px] text-mute">
            <SystemLogo slug={s.slug} size={18} />
            {s.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
