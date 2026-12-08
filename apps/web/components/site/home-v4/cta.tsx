import Link from "next/link";
import { ArrowRight } from "./ui";
import { CtaLineArt } from "./cta-line-art";
import { CtaStartButton } from "./cta-start-button";
import { CtaArtPlayer } from "./cta-art-player";
import { ed, edl, sec } from "@/lib/content/edit";

/**
 * Figma s14 "Final CTA · line-art ingots": a 720px grey band, the isometric ingot line art from y=250 under a
 * radial edge fade, the title at the top centre and two buttons. The band colour is --la-bg so the drawing's
 * face fills (cta-line-art.tsx) mix from the same colour in light and dark themes.
 */
/*
 * Buttons match ui.tsx Btn in size, but switch on the site theme (data-theme) rather than the OS colour scheme,
 * and use literal white: the dark theme flips Tailwind's white to a grey.
 */
const BTN = "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-medium leading-none transition-[background-color,transform] duration-150 active:translate-y-px";
const PRIMARY = "bg-[#111] text-[#fff] hover:bg-[#2a2a2a] [:root[data-theme=dark]_&]:bg-[#ededed] [:root[data-theme=dark]_&]:text-[#101010] [:root[data-theme=dark]_&]:hover:bg-[#fff]";
const SECONDARY = "bg-[#000]/[.06] text-ink hover:bg-[#000]/[.1] [:root[data-theme=dark]_&]:bg-[#fff]/[.08] [:root[data-theme=dark]_&]:hover:bg-[#fff]/[.12]";

export function HomeCta() {
  return (
    <section
      id="cta"
      aria-labelledby="cta-title"
      {...sec("home.cta", "Final call to action")}
      className="relative -mx-4 h-[560px] overflow-hidden bg-(--la-bg) text-ink [--la-bg:#f4f4f5] sm:-mx-6 sm:h-[580px] lg:h-[620px] [:root[data-theme=dark]_&]:[--la-bg:var(--color-tile)]"
    >
      <CtaArtPlayer className="pointer-events-none absolute left-1/2 top-[230px] w-[1207px] max-w-none -translate-x-1/2 max-sm:top-[250px] max-sm:w-[860px] lg:top-[250px]">
        <CtaLineArt className="block w-full" />
      </CtaArtPlayer>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side,transparent_35%,var(--la-bg)_100%)]" />
      <div className="relative mx-auto flex max-w-[1040px] flex-col items-center px-4 pt-16 sm:px-6 lg:pt-20">
        <h2 id="cta-title" {...ed("home.cta.title")} className="whitespace-pre-line text-balance text-center text-[36px] font-medium leading-[1.06] tracking-[-0.04em] sm:text-[44px]">
          {"Ship the screen\ntoday"}
        </h2>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          <CtaStartButton className={`${BTN} ${PRIMARY}`} />
          <Link href="/pricing" {...edl("home.cta.secondary")} className={`${BTN} ${SECONDARY}`}>
            <span {...ed("home.cta.secondary")}>Get Lifetime</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
