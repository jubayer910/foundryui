"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { pushRecent } from "@/lib/local-library";
import { Icon } from "@/registry/components/icons";

/**
 * Opens a free component in v0 (v0.dev) through its registry item at /r/v0/<slug>.json.
 * Goes through /api/actions like every copy, so it counts as one action and records usage.
 * The tab opens on click (before the await) so popup blockers let it through.
 */
export function OpenInV0({ slug, href, className }: { slug: string; href: string; className?: string }) {
  const router = useRouter();
  const [note, setNote] = useState<string | null>(null);
  async function open() {
    const tab = window.open("about:blank", "_blank");
    try {
      const res = await fetch("/api/actions", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ slug, action: "open_v0" }) });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (data.error === "login_required") {
        tab?.close();
        return router.push("/sign-up?next=/components/" + slug);
      }
      if (!res.ok) {
        tab?.close();
        setNote("Couldn’t open v0");
        setTimeout(() => setNote(null), 2000);
        return;
      }
      pushRecent(slug);
      window.dispatchEvent(new Event("fu-usage"));
      if (tab) {
        tab.opener = null;
        tab.location.href = href;
      } else window.location.href = href;
    } catch {
      tab?.close();
    }
  }
  return (
    <button type="button" onClick={open} className={className ?? "flex h-8 w-full items-center gap-2 rounded-full bg-chip px-3 text-[13px] transition-colors hover:bg-chip-2"} aria-label="Open in v0 (opens a new tab)">
      <Icon name="arrow-up-right" size={15} /> {note ?? "Open in v0"}
      {!className && <span className="ml-auto text-[11px] text-mute">v0.dev</span>}
    </button>
  );
}
