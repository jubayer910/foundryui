/* eslint-disable @next/next/no-img-element */
import { DEFAULT_WALL, avatarOf, facesFor, findPost, postUrl, type LovePost } from "@/lib/wall-of-love";
import { Btn, Section } from "./ui";

/**
 * "Loved by builders on X" (Figma s05): three masonry columns of the real X posts, clipped at 700px with the
 * paper rising from the bottom and, on the fade, five faces and a link to the full Wall of love.
 * The home page is static, so it reads the default wall (lib/wall-of-love.ts), the same source the hero faces use.
 */
const wall = DEFAULT_WALL;

/** The Figma columns, by X status id; the lead column opens with the highlighted quote, the middle with the screenshot. */
const COLUMNS: string[][] = [
  ["2127810554039570753", "2127360300106109329", "2125583554495336939", "2125313280788803901"],
  ["2125212248272674999", "2123688989857337371", "2125164364521234545", "2125604314399846569"],
  ["2127267409266712836", "2127603340444148041", "2126026436100141202", "2126489673338114545", "2127482949151101315"],
];
const columns = COLUMNS.map((ids) => ids.map((id) => findPost(wall, id)).filter((p): p is LovePost => !!p));
/** single column on small screens: read across the three columns row by row */
const stacked = Array.from({ length: Math.max(...columns.map((c) => c.length)) }).flatMap((_, i) => columns.map((c) => c[i]).filter((p): p is LovePost => !!p));
const lead = wall.posts.find((p) => p.featured);

const day = (iso: string) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

/** Hugeicons new-twitter, 1.5px stroke. */
function XIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="m3 21l7.548-7.548M21 3l-7.548 7.548m0 0L8 3H3l7.548 10.452m2.904-2.904L21 21h-5l-5.452-7.548" />
    </svg>
  );
}

function Post({ p }: { p: LovePost }) {
  const dark = p === lead;
  return (
    <a
      href={postUrl(p)}
      target="_blank"
      rel="noopener"
      aria-label={`${p.name} on X: ${p.text}`}
      className={`flex flex-col gap-[14px] rounded-[18px] p-5 transition-colors duration-150 ${
        dark ? "bg-ink text-on-ink hover:bg-ink-hover" : "bg-tile text-ink hover:bg-chip"
      }`}
    >
      <span className="flex items-center gap-[10px]">
        <img src={avatarOf(p)} alt="" width={36} height={36} loading="lazy" decoding="async" className="size-9 shrink-0 rounded-full bg-chip object-cover" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-medium leading-[18px]">{p.name}</span>
          <span className={`block truncate text-[12px] leading-[16.8px] ${dark ? "text-on-ink/55" : "text-mute"}`}>
            @{p.handle} · {day(p.date)}
          </span>
        </span>
        <XIcon className="shrink-0" />
      </span>
      {dark ? (
        <span className="whitespace-pre-line text-pretty text-[17px] font-medium leading-[22px] tracking-[-0.01em]">&ldquo;{p.text}&rdquo;</span>
      ) : (
        <span className="whitespace-pre-line text-pretty text-[15px] leading-6 text-ink/85">{p.text}</span>
      )}
      {p.media && (
        <img
          src={p.media}
          alt={`Screenshot from ${p.name}'s post`}
          width={296}
          height={167}
          loading="lazy"
          decoding="async"
          className="block aspect-[296/167] w-full rounded-[10px] border border-hair object-cover object-top"
        />
      )}
    </a>
  );
}

export function HomeWall() {
  const faces = facesFor(wall, wall.heroFaces).slice(0, 5);
  return (
    <Section id="wall" label="Wall of love" title="Loved by builders on X">
      <div className="relative mt-10 h-[700px] overflow-hidden">
        {/* desktop + tablet: the Figma columns */}
        <div className="hidden gap-4 md:grid md:grid-cols-3">
          {columns.map((col, i) => (
            <div key={i} className="flex min-w-0 flex-col gap-4">
              {col.map((p) => (
                <Post key={p.id} p={p} />
              ))}
            </div>
          ))}
        </div>
        {/* phones: one column */}
        <div className="flex flex-col gap-4 md:hidden">
          {stacked.map((p) => (
            <Post key={p.id} p={p} />
          ))}
        </div>

        {/* the paper rises from the bottom: clear to solid over 180px, then solid */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[240px] bg-[linear-gradient(to_bottom,transparent_0%,var(--color-paper)_75%,var(--color-paper)_100%)]" />

        <div className="absolute inset-x-0 bottom-8 flex flex-wrap items-center justify-center gap-4">
          <span className="flex" aria-hidden>
            {faces.map((f, i) => (
              <img
                key={f.handle}
                src={f.src}
                alt=""
                width={28}
                height={28}
                loading="lazy"
                decoding="async"
                className={`size-7 rounded-full bg-chip object-cover ring-2 ring-paper ${i ? "-ml-2" : ""}`}
              />
            ))}
          </span>
          <Btn href="/wall-of-love" kind="secondary">
            Read all posts
          </Btn>
        </div>
      </div>
    </Section>
  );
}
