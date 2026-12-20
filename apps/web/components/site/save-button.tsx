"use client";
import { toggleSaved, useLibrary } from "@/lib/local-library";
import { CIcon } from "./chrome-icon";

export function SaveButton({ slug, quiet = false, iconOnly = false, compact = false }: { slug: string; quiet?: boolean; iconOnly?: boolean; compact?: boolean }) {
  const saved = useLibrary("saved").includes(slug);
  // a square bookmark button for tight action rows (detail page header); the name goes to screen readers and the tooltip
  if (iconOnly)
    return (
      <button onClick={() => toggleSaved(slug)} aria-pressed={saved} aria-label={saved ? "Saved to your library" : "Save to your library"} title={saved ? "Saved" : "Save to your library"} className="btn-line !w-8 !px-0">
        <CIcon name="bookmark" size={15} className={saved ? "fill-ink" : ""} />
      </button>
    );
  // a round icon button for the preview bar, same height as the other bar controls
  if (compact)
    return (
      <button onClick={() => toggleSaved(slug)} aria-pressed={saved} aria-label={saved ? "Saved to your library" : "Save to your library"} title={saved ? "Saved" : "Save to your library"} className="grid size-8 place-items-center rounded-full bg-chip text-ink transition-colors hover:bg-chip-2">
        <CIcon name="bookmark" size={15} className={saved ? "fill-ink" : ""} />
      </button>
    );
  return (
    <button onClick={() => toggleSaved(slug)} aria-pressed={saved} className={(quiet ? "btn-line" : "btn-ink") + " w-full"}>
      <CIcon name="bookmark" size={15} className={saved ? (quiet ? "fill-ink" : "fill-white") : ""} /> {saved ? "Saved" : "Save to your library"}
    </button>
  );
}
