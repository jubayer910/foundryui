import type { ReactNode } from "react";
import { Section } from "./ui";
import { ed, edl } from "@/lib/content/edit";
import { DISCORD_URL } from "../join-discord";

/** Figma s12 "Community · X + Discord": two 512x260 link cards, the whole card is the link. */

const X_URL = "https://x.com/ingotui";

/** Hugeicons new-twitter, 1.5px stroke at any size. */
export function XIcon({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path vectorEffect="non-scaling-stroke" d="m3 21l7.548-7.548M21 3l-7.548 7.548m0 0L8 3H3l7.548 10.452m2.904-2.904L21 21h-5l-5.452-7.548" />
    </svg>
  );
}

/** Hugeicons discord, 1.5px stroke at any size. */
function DiscordIcon({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path vectorEffect="non-scaling-stroke" d="M15.5 17.5c1 1.5 1.833 2.167 2.5 2.5c1.333-.333 4-1.8 4-5s-1.333-7.667-2-9.5C18 4.3 15.833 4 15 4l-.802 1.604c-.784-.317-1.792-.35-2.198-.326c-.406-.024-1.414.01-2.198.326L9 4c-.833 0-3 .3-5 1.5c-.667 1.833-2 6.3-2 9.5s2.667 4.667 4 5c.667-.333 1.5-1 2.5-2.5" />
      <path vectorEffect="non-scaling-stroke" d="M17.365 11.5c0 1.105-.783 2-1.75 2c-.966 0-1.75-.895-1.75-2s.784-2 1.75-2c.967 0 1.75.895 1.75 2M10 11.5c0 1.105-.784 2-1.75 2s-1.75-.895-1.75-2s.784-2 1.75-2s1.75.895 1.75 2m7.5 5c-1.098.897-3.15 1.5-5.5 1.5s-4.402-.603-5.5-1.5" />
    </svg>
  );
}

/** Hugeicons arrow-up-right-01, 1.5px stroke. */
export function ArrowUpRight({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M9 6.65s6.938-.542 7.915.435S17.35 15 17.35 15m-.85-7.5l-10 10" />
    </svg>
  );
}

function CommunityCard({ ek, href, label, className, tile, title, sub, subClass, watermark }: { ek: string; href: string; label: string; className: string; tile: ReactNode; title: string; sub: string; subClass: string; watermark: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      aria-label={label}
      {...edl(ek)}
      className={`group relative isolate flex h-[220px] flex-col justify-between overflow-hidden rounded-[20px] p-6 outline-offset-4 sm:h-[260px] sm:p-8 ${className}`}
    >
      <div className="flex items-start justify-between">
        {tile}
        <ArrowUpRight className="transition-transform duration-200 ease-out motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-[24px] font-medium leading-[28px] tracking-[-0.02em]" {...ed(ek + ".title")}>{title}</span>
        <span className={`text-[15px] leading-6 ${subClass}`} {...ed(ek + ".sub")}>{sub}</span>
      </div>
      <span aria-hidden="true" className="pointer-events-none absolute block leading-[0] -bottom-[50px] -right-[30px] -z-10 origin-bottom-right transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]">
        {watermark}
      </span>
    </a>
  );
}

export function HomeCommunity() {
  return (
    <Section id="community" label="Community" title="Build it with us">
      <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2">
        <CommunityCard
          ek="home.community.x"
          href={X_URL}
          label="Follow Ingot UI on X, @ingotui (opens in a new tab)"
          className="bg-[#0a0a0a] text-[#fff] [:root[data-theme=dark]_&]:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]"
          tile={
            <span className="flex size-12 items-center justify-center rounded-[12px] bg-[#fff] text-[#0a0a0a]">
              <XIcon />
            </span>
          }
          title="Follow on X"
          sub="@ingotui"
          subClass="text-[#fff]/55"
          watermark={<XIcon size={200} className="text-[#fff]/[.09]" />}
        />
        <CommunityCard
          ek="home.community.discord"
          href={DISCORD_URL}
          label="Join the Ingot UI Discord community (opens in a new tab)"
          className="bg-[#f4f4f5] text-ink [:root[data-theme=dark]_&]:bg-tile"
          tile={
            <span className="flex size-12 items-center justify-center rounded-[12px] bg-[#5865f2] text-[#fff]">
              <DiscordIcon />
            </span>
          }
          title="Join the Discord"
          sub="Ingot UI community"
          subClass="text-mute"
          watermark={<DiscordIcon size={200} className="text-[#5865f2]/15" />}
        />
      </div>
    </Section>
  );
}
