import Link from "next/link";
import { PostCover } from "@/components/site/illo";
import { AUTHOR } from "@/lib/author";
import { edv } from "@/lib/content/edit";

export type CardPost = { slug: string; title: string; category: string; date: string; minutes: number; cover?: string | null };

const fmt = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

/** The author line every card ends with: photo, name, date and reading time. */
export function Byline({ date, minutes, light }: { date: string; minutes: number; light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={AUTHOR.photo} alt="" width={32} height={32} loading="lazy" className="size-8 shrink-0 rounded-full object-cover" />
      <div className="leading-tight">
        <p className={"text-[13px] font-medium " + (light ? "text-paper" : "text-ink")}>{AUTHOR.name}</p>
        <p className={"text-[12px] " + (light ? "text-paper/70" : "text-mute")}>
          <time dateTime={date}>{fmt(date)}</time> <span aria-hidden="true">/</span> {minutes} min read
        </p>
      </div>
    </div>
  );
}

/** Grid card: cover, category label, title and byline. The whole card is one link. */
export function PostCard({ p, headingLevel = "h3", edit }: { p: CardPost; headingLevel?: "h2" | "h3"; edit?: string }) {
  const H = headingLevel;
  return (
    <Link href={"/blog/" + p.slug} className="group flex h-full flex-col">
      <div className="overflow-hidden rounded-[10px] transition-transform duration-300 group-hover:-translate-y-0.5">
        <PostCover slug={p.slug} category={p.category} title={p.title} scene={p.cover ?? undefined} />
      </div>
      <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.06em] text-mute">{p.category}</p>
      <H className="mt-1.5 text-[18px] font-medium leading-[1.25] tracking-[-0.015em] text-balance group-hover:underline group-hover:underline-offset-4" {...(edit ? edv(edit, p.title) : {})}>{p.title}</H>
      <div className="mt-auto pt-4">
        <Byline date={p.date} minutes={p.minutes} />
      </div>
    </Link>
  );
}
