"use client";
import { useActionState, useState } from "react";
import { savePpp, type PppState } from "@/app/admin/(panel)/pricing/actions";
import { input } from "@/components/admin/ui";
import type { PppPlan, PppSettings } from "@/lib/ppp";

const PLANS: [PppPlan, string][] = [["lifetimeAfter", "Lifetime"], ["proYearly", "Pro yearly"], ["teamLifetime", "Team Lifetime"]];

/** Admin: regional pricing tiers. Each tier is a percent, its Creem discount code and the countries it covers. */
export function PppForm({ initial, visitorShare }: { initial: PppSettings; visitorShare?: string }) {
  const [state, action, pending] = useActionState<PppState, FormData>(savePpp, {});
  const [enabled, setEnabled] = useState(initial.enabled);
  const rows = [0, 1, 2].map((i) => initial.tiers[i] ?? { discount: 0, code: "", countries: [] });
  return (
    <form action={action} className="card mt-6 flex flex-col gap-4 p-5">
      <div>
        <h2 className="text-[14px] font-medium">Regional pricing</h2>
        <p className="mt-1 text-[12.5px] text-mute">
          Visitors from these countries see a lower price on Pro and Lifetime, and the checkout applies the tier&rsquo;s Creem code. The deal and Team are never discounted.
          {visitorShare ? " " + visitorShare : ""}
        </p>
      </div>
      <label className="flex items-center gap-2 text-[13px]">
        <input type="checkbox" name="enabled" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} className="size-4 accent-[#0b0b0b]" />
        Show regional prices
      </label>
      {rows.map((t, i) => (
        <fieldset key={i} className="grid gap-3 rounded-[8px] bg-tile p-3 md:grid-cols-[110px_160px_1fr]">
          <legend className="sr-only">Tier {i + 1}</legend>
          <label className="text-[12px] text-mute">
            Discount %
            <input name={`t${i}_discount`} defaultValue={t.discount || ""} inputMode="numeric" placeholder={i === 2 ? "optional" : ""} className={input + " mt-1"} />
          </label>
          <label className="text-[12px] text-mute">
            Creem code
            <input name={`t${i}_code`} defaultValue={t.code} spellCheck={false} className={input + " mt-1 font-fu-mono text-[12px]"} />
          </label>
          <label className="text-[12px] text-mute">
            Countries (two-letter codes)
            <textarea name={`t${i}_countries`} defaultValue={t.countries.join(", ")} rows={2} spellCheck={false} className={input + " mt-1 !h-auto py-2 font-fu-mono text-[12px]"} />
          </label>
          <div className="grid gap-3 sm:grid-cols-3 md:col-span-3">
            {PLANS.map(([plan, label]) => (
              <label key={plan} className="text-[12px] text-mute">
                {label} fixed code
                <input name={`t${i}_${plan}`} defaultValue={t.codes?.[plan] ?? ""} placeholder="optional" spellCheck={false} className={input + " mt-1 font-fu-mono text-[12px]"} />
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <p className="text-[12px] text-faint">Make each code in Creem first, then paste it here. The percent code covers any plan without its own code. The fixed codes make the checkout charge the same whole-dollar price the page shows ($99 at 50% = $49): in Creem, Discounts → New discount, $ in USD, one product each, forever on Pro. A fixed code is tied to today&rsquo;s price, so after changing a plan&rsquo;s price make new fixed codes. Leave a tier empty to drop it.</p>
      <div className="flex flex-wrap items-center gap-3">
        <button disabled={pending} className="btn-ink">{pending ? "Saving" : "Save regional pricing"}</button>
        {state.ok && <span className="text-[12.5px] text-[#18794e]">{state.ok}</span>}
        {state.err && <span className="text-[12.5px] text-[#c0392b]">{state.err}</span>}
      </div>
    </form>
  );
}
