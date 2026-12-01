import type { Metadata } from "next";
import { requireStaff } from "@/lib/admin";
import { getSettings } from "@/lib/settings";
import { allBuyers } from "@/lib/buyer-wall";
import { AdminHead, Empty, Section, Tag } from "@/components/admin/ui";
import { WallEditor } from "@/components/admin/content/wall-editor";
import { buyerAction } from "./actions";

export const metadata: Metadata = { title: "Wall of love" };
export const dynamic = "force-dynamic";

/** Content > Wall of love: the X posts and where they appear, plus the Lifetime buyers who chose to be shown. */
export default async function AdminWall() {
  await requireStaff("content", "/admin/wall");
  const [{ wall }, buyers] = await Promise.all([getSettings(), allBuyers()]);
  const shown = buyers.filter((b) => !b.hidden).length;
  return (
    <div className="max-w-[980px]">
      <AdminHead title="Wall of love" sub="Real X posts about Ingot UI, word for word. They show on /wall-of-love, under the home hero and on Pricing.">
        <a href="/wall-of-love" target="_blank" rel="noopener" className="btn-line">Open the page</a>
      </AdminHead>

      <WallEditor initial={wall} />

      <Section title="Lifetime buyers shown on the Wall of love" sub="Only buyers who ticked “Show me as a Lifetime buyer” on their account appear here. Hide takes them off the site; they can untick themselves any time.">
        {buyers.length ? (
          <ul className="divide-y divide-hair">
            {buyers.map((b) => (
              <li key={b.userId} className="flex flex-wrap items-center gap-3 py-2.5">
                {b.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={b.image} alt="" className="size-8 rounded-full object-cover" />
                ) : (
                  <span className="flex size-8 items-center justify-center rounded-full bg-ink text-[12px] text-white">{b.name.slice(0, 1).toUpperCase()}</span>
                )}
                <span className="min-w-0 flex-1 text-[13px]">
                  <span className="font-medium">{b.name}</span>
                  {b.role && <span className="text-mute">, {b.role}</span>}
                  <span className="block text-[12px] text-faint">Opted in {new Date(b.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                </span>
                <Tag tone={b.hidden ? "plain" : "good"}>{b.hidden ? "Hidden" : "Shown"}</Tag>
                <form action={buyerAction} className="flex gap-1.5">
                  <input type="hidden" name="userId" value={b.userId} />
                  <button name="op" value={b.hidden ? "show" : "hide"} className="btn-line !h-7 !text-[12px]">{b.hidden ? "Show" : "Hide"}</button>
                  <button name="op" value="remove" className="btn-line !h-7 !text-[12px]">Remove</button>
                </form>
              </li>
            ))}
          </ul>
        ) : (
          <Empty>No buyer has opted in yet. Lifetime buyers see the option on their account and right after checkout.</Empty>
        )}
        {buyers.length > 0 && <p className="mt-2 text-[12px] text-mute">{shown} of {buyers.length} shown.</p>}
      </Section>
    </div>
  );
}
