"use client";
import { BarView } from "@/components/site/announcement-bar";

const END = "2026-12-31T23:59:59Z";

export function Preview() {
  const bar = (
    <BarView
      text="Year-end deal: Lifetime {price}, then {after}"
      href="/pricing"
      deal={null}
      tone="ink"
      prices={{ price: 59, after: 99 }}
      countdown={END}
      tail="Get Lifetime"
      onDismiss={() => {}}
    />
  );
  return (
    <div className="mt-8 flex flex-col gap-10">
      <section>
        <p className="mb-2 text-[12px] text-mute">Desktop</p>
        <div className="overflow-hidden rounded-[8px] border border-line">{bar}</div>
      </section>
      <section>
        <p className="mb-2 text-[12px] text-mute">Phone (390px)</p>
        <div className="w-[390px] overflow-hidden rounded-[8px] border border-line">{bar}</div>
      </section>
    </div>
  );
}
