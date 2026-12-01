import { Fragment } from "react";
import { avatarOf, postUrl, type LovePost } from "@/lib/wall-of-love";
import { XMark } from "@/components/site/follow-x";

/** One real X post about Ingot UI, linked to the original (Wall of love, Pricing, home). */
const day = (iso: string) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

/**
 * grid: an item in the Wall of love masonry. tile: the same card in a plain grid (Pricing).
 * cover: the quote in a page cover, white with a soft shadow over the paper.
 * feature: a highlighted post, a step bigger, with the hero's indigo-to-coral edge.
 */
export type LoveVariant = "grid" | "tile" | "cover" | "feature";

const TEXT: Record<LoveVariant, string> = {
  grid: "text-[14px] leading-[1.5]",
  tile: "text-[14px] leading-[1.5]",
  cover: "text-[17px] leading-[1.45] tracking-[-0.01em]",
  feature: "text-[18px] leading-[1.4] tracking-[-0.012em] sm:text-[20px]",
};
const CARD: Record<LoveVariant, string> = {
  grid: "card mb-3 break-inside-avoid p-4 hover:bg-tile/60",
  tile: "card h-full p-4 hover:bg-tile/60",
  cover: "card bg-white p-5 shadow-[0_12px_32px_-16px_rgb(0_0_0/0.18)] hover:bg-tile/60",
  feature: "h-full rounded-[14px] bg-white p-5 shadow-[0_18px_40px_-24px_rgb(75_85_230/0.45)] sm:p-6",
};

/** @mentions in the post read like on X */
function Text({ text, variant, size }: { text: string; variant: LoveVariant; size?: string }) {
  return (
    <p className={"whitespace-pre-line text-pretty text-ink " + (size ?? TEXT[variant])}>
      {text.split(/(@[A-Za-z0-9_]+)/).map((part, i) =>
        part.startsWith("@") ? (
          <span key={i} className="text-[#4b55e6]">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </p>
  );
}

export function Who({ p }: { p: LovePost }) {
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={avatarOf(p)} alt="" width={36} height={36} loading="lazy" className="size-9 shrink-0 rounded-full bg-tile object-cover" />
      <span className="min-w-0 leading-tight">
        <span className="block truncate text-[13px] font-medium text-ink">{p.name}</span>
        <span className="block truncate text-[12px] text-mute">@{p.handle}</span>
      </span>
    </span>
  );
}

/** `size` overrides the text size, e.g. the lead quote on Wall of love. */
export function LoveCard({ p, variant = "grid", className = "", size }: { p: LovePost; variant?: LoveVariant; className?: string; size?: string }) {
  const card = (
    <a
      href={postUrl(p)}
      target="_blank"
      rel="noopener nofollow"
      aria-label={`${p.name} on X: ${p.text} (opens the post in a new tab)`}
      className={"group flex flex-col gap-4 transition-[background-color,box-shadow] " + CARD[variant] + (variant === "feature" ? "" : " " + className)}
    >
      <span className="flex items-start justify-between gap-3">
        <Who p={p} />
        <span className="mt-1 text-mute transition-colors group-hover:text-ink">
          <XMark size={13} />
        </span>
      </span>
      <Text text={p.text} variant={variant} size={size} />
      {p.media && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.media} alt={`Screenshot from ${p.name}'s post`} loading="lazy" className="aspect-[16/10] w-full rounded-[8px] border border-hair object-cover object-left-top" />
      )}
      <span className="mt-auto text-[12px] text-mute">{day(p.date)}</span>
    </a>
  );
  if (variant !== "feature") return card;
  // a 1px gradient edge in the hero's colours, so the highlighted posts stand out without getting huge
  return <div className={"rounded-[15px] bg-[linear-gradient(135deg,rgba(75,85,230,.55),rgba(138,92,240,.4)_45%,rgba(242,112,90,.55))] p-px " + className}>{card}</div>;
}
