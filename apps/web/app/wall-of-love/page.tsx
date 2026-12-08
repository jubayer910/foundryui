import { ed, edv, sec } from "@/lib/content/edit";
import type { Metadata } from "next";
import { getSettings } from "@/lib/settings";
import { publicBuyers } from "@/lib/buyer-wall";
import { LoveCard } from "@/components/site/love-card";
import { pageMeta } from "@/lib/seo";
import { XMark, X_URL } from "@/components/site/follow-x";
import { PageHero } from "@/components/site/hero/page-hero";

export const metadata: Metadata = pageMeta({
  title: "Wall of love",
  description: "What builders say about Ingot UI on X. Real posts, word for word, each linked to the original.",
  path: "/wall-of-love",
});

// posts come from admin → Wall of love (settings.wall), so edits show without a deploy
export const dynamic = "force-dynamic";

export default async function WallOfLove() {
  const [{ wall }, buyers] = await Promise.all([getSettings(), publicBuyers(40)]);
  const featured = wall.posts.filter((p) => p.featured);
  const [lead, shot] = featured;
  // two quotes beside the highlights, so the top shows four voices, not two
  const side = wall.beside.map((id) => wall.posts.find((p) => p.id === id)).filter((p): p is NonNullable<typeof p> => !!p && p !== lead && p !== shot);
  // the top uses the first two highlighted posts; everything else, in admin order, goes to the columns
  const rest = wall.posts.filter((p) => p !== lead && p !== shot && !side.includes(p));

  return (
    <div className="max-w-[1100px]">
      <PageHero width={1100} edit="wall-of-love" art="ingot" title="Wall of love" sub="What builders say about Ingot UI on X, word for word." />

      {/* bento: the two highlights with the hero's gradient edge, two quotes filling the space beside them */}
      <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[auto_auto]" {...sec("wall-of-love.highlights", "Highlighted posts")}>
        {lead && <LoveCard p={lead} variant="feature" className="md:col-span-2" size="text-[20px] leading-[1.35] tracking-[-0.015em] sm:text-[24px] lg:text-[26px]" />}
        {shot && <LoveCard p={shot} variant="feature" className="md:row-span-2 lg:col-start-3 lg:row-start-1" />}
        {side.map((p) => (
          <LoveCard key={p.id} p={p} variant="tile" />
        ))}
      </div>

      <div className="mt-3 columns-1 gap-3 sm:columns-2 lg:columns-3" {...sec("wall-of-love.posts", "All posts")}>
        {rest.map((p) => (
          <LoveCard key={p.id} p={p} />
        ))}
      </div>

      {/* Lifetime buyers who chose to be shown (Account → Show me as a Lifetime buyer); hidden until someone opts in */}
      {buyers.length > 0 && (
        <section className="mt-12" aria-labelledby="buyers-h" {...sec("wall-of-love.buyers", "Lifetime buyers")}>
          <h2 id="buyers-h" className="text-[13px] font-medium" {...ed("wall-of-love.lifetime-buyers")}>Lifetime buyers</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {buyers.map((b) => (
              <li key={b.userId} className="card flex items-center gap-2 py-1.5 pl-1.5 pr-3">
                {b.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={b.image} alt="" width={28} height={28} className="size-7 rounded-full object-cover" />
                ) : (
                  <span className="flex size-7 items-center justify-center rounded-full bg-ink text-[11px] font-medium text-white">{b.name.slice(0, 1).toUpperCase()}</span>
                )}
                <span className="text-[13px] leading-tight">
                  <span className="font-medium" {...edv("wall-of-love", b.name)}>{b.name}</span>
                  {b.role && <span className="block text-[12px] text-mute" {...edv("wall-of-love", b.role)}>{b.role}</span>}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="mt-10 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[13px] text-mute">
        Built something with Ingot UI?
        <a href={X_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-1 font-medium text-ink hover:underline">
          Tag <XMark size={11} /> @ingotui
        </a>
      </p>
    </div>
  );
}
