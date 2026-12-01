import type { ReactNode } from "react";

/** Specs and accessibility notes stay on the page for search and for people who want them, folded behind one quiet button. */
export function MoreDetails({ name, children }: { name: string; children: ReactNode }) {
  return (
    <details className="group mt-12">
      <summary className="mx-auto flex w-fit cursor-pointer list-none items-center gap-1.5 rounded-full bg-chip px-3.5 py-1.5 text-[13px] text-ink-2 transition-colors hover:bg-chip-2 [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">More details about {name}</span>
        <span className="hidden group-open:inline">Hide details</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform group-open:rotate-180">
          <path d="M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9" />
        </svg>
      </summary>
      <div className="mt-2">{children}</div>
    </details>
  );
}
