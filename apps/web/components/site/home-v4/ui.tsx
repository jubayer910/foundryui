import Link from "next/link";
import type { ReactNode } from "react";
import { ed, edl, edv, sec } from "@/lib/content/edit";

/**
 * Shared pieces for the v4 home page (Figma efvgIldqsQLd6AtXUFGUJd, page "Home v4 · Sidebar").
 * Every section: full-bleed band inside the padded main column, content 1040px wide, 120px vertical padding,
 * a single centred title (no subtitle: the owner wants titles only, the quality explains the rest).
 */

// Theme tokens only: Tailwind `dark:` follows the OS, not the site's data-theme, and bg-white/text-white flip in dark mode.
const TONES = { white: "bg-paper", soft: "bg-[color-mix(in_srgb,var(--color-ink)_2%,var(--color-paper))]", grey: "bg-tile", ink: "bg-[#0a0a0a] text-[#fff]" } as const;
export type Tone = keyof typeof TONES;

/**
 * `label` names the section in admin → Pages (defaults to the title). A string title is editable there ("\n" breaks
 * the line), and the whole section can be hidden from the editor's Navigator.
 */
export function Section({ id, title, label, tone = "white", children, className = "", inner = "", titleClass = "" }: { id: string; title?: ReactNode; label?: string; tone?: Tone; children: ReactNode; className?: string; inner?: string; titleClass?: string }) {
  const name = label ?? (typeof title === "string" ? title.replace(/\n/g, " ") : id);
  return (
    <section id={id} aria-labelledby={title ? id + "-title" : undefined} {...sec("home." + id, name)} className={`-mx-4 sm:-mx-6 ${TONES[tone]} ${className}`}>
      <div className={`mx-auto w-full max-w-[1088px] px-4 py-16 sm:px-6 lg:py-[88px] ${inner}`}>
        {title && (
          <SectionTitle id={id + "-title"} className={titleClass} edit={typeof title === "string" ? `home.${id}.title` : undefined}>
            {title}
          </SectionTitle>
        )}
        {children}
      </div>
    </section>
  );
}

/** live/section: Inter Medium 32/36, -4% tracking. */
export function SectionTitle({ id, children, className = "", as: Tag = "h2", edit }: { id?: string; children: ReactNode; className?: string; as?: "h2" | "h3"; edit?: string }) {
  return (
    <Tag id={id} {...(edit ? ed(edit) : {})} className={`whitespace-pre-line text-balance text-center text-[28px] font-medium leading-[1.125] tracking-[-0.04em] sm:text-[32px] ${className}`}>
      {children}
    </Tag>
  );
}

/** jiggicons-sized buttons: 44px tall, 20px side padding, 15px medium, fully rounded. Secondary is a 6% grey fill. */
const BTN = {
  primary: "bg-ink text-on-ink hover:bg-ink-hover",
  secondary: "bg-chip text-ink hover:bg-chip-2",
  light: "bg-[#fff] text-[#0a0a0a] hover:bg-[#e8e8e8]",
  ghostDark: "bg-[rgb(255_255_255/0.1)] text-[#fff] hover:bg-[rgb(255_255_255/0.16)]",
} as const;
export type BtnKind = keyof typeof BTN;

export function Btn({ href, kind = "primary", children, arrow = true, lead, className = "", external = false }: { href: string; kind?: BtnKind; children: ReactNode; arrow?: boolean; lead?: ReactNode; className?: string; external?: boolean }) {
  const cls = `inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-medium leading-none transition-[background-color,transform] duration-150 active:translate-y-px ${BTN[kind]} ${className}`;
  // every string-labelled button is editable in admin → Pages: its words and where it goes
  const key = typeof children === "string" ? ((edv("btn", children) as { "data-edit"?: string })["data-edit"]) : undefined;
  const body = (
    <>
      {lead}
      <span {...(key ? ed(key) : {})}>{children}</span>
      {arrow && <ArrowRight />}
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener" className={cls} {...(key ? edl(key) : {})}>{body}</a>
  ) : (
    <Link href={href} className={cls} {...(key ? edl(key) : {})}>{body}</Link>
  );
}

/** Hugeicons arrow-right-02, 1.5px stroke. */
export function ArrowRight({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M20 12H4M15 17s5-3.682 5-5s-5-5-5-5" />
    </svg>
  );
}

/** The faded bottom edge used over grids ("more below"), with its button sitting on the fade. */
export function FadeEdge({ className = "", from = "from-paper" }: { className?: string; from?: string }) {
  return <div aria-hidden className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t ${from} via-paper/90 to-transparent ${className}`} />;
}
