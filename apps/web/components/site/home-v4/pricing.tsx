import Link from "next/link";
import { Section, SectionTitle } from "./ui";
import { Hi, type HiName } from "./pricing-icons";
import { PricingCards } from "./pricing-cards";
import { getPriceBook } from "@/lib/plans";

/**
 * Home v4 · pricing: title + two chips over the shared plan cards (pricing-cards.tsx, also on /pricing).
 * The home page is prerendered, so the cards refresh their prices in the browser (`live`).
 */

export function Chip({ href, icon, children }: { href: string; icon: HiName; children: string }) {
  return (
    <Link href={href} className="inline-flex h-[34px] items-center gap-1.5 rounded-full bg-chip pl-3 pr-3.5 text-[13px] font-medium leading-[18px] text-ink transition-colors duration-150 hover:bg-chip-2">
      <Hi name={icon} size={16} />
      {children}
    </Link>
  );
}

export async function HomePricing() {
  const pb = await getPriceBook();
  return (
    <Section id="pricing" tone="white" className="scroll-mt-6">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <SectionTitle id="pricing-title" className="!text-left">
          One price, every system
        </SectionTitle>
        <div className="flex flex-wrap gap-2">
          <Chip href="/refund" icon="money-receive-02">
            7-day refund
          </Chip>
          <Chip href="/pricing#team" icon="user">
            Team plans
          </Chip>
        </div>
      </div>

      <PricingCards pb={pb} opts={{ live: true }} team className="mt-10" />
    </Section>
  );
}
