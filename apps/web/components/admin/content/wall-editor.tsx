"use client";
import { useActionState, useEffect, useMemo, useRef, useState } from "react";
import { saveWall, type WallState } from "@/app/admin/(panel)/wall/actions";
import { input } from "@/components/admin/ui";
import { avatarOf, postUrl, type LovePost, type WallConfig } from "@/lib/wall-of-love";

/** Shrinks any image to a 96 px square JPEG data URL (about 5 KB), so a pasted photo can live in settings. */
function toAvatar(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const s = Math.min(img.naturalWidth, img.naturalHeight);
      const c = document.createElement("canvas");
      c.width = c.height = 96;
      c.getContext("2d")!.drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, 96, 96);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("bad image"));
    };
    img.src = url;
  });
}

/** x.com/<handle>/status/<id> (or twitter.com) → handle and id */
const parseLink = (s: string) => {
  const m = s.trim().match(/(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d{5,25})/);
  return m ? { handle: m[1], id: m[2] } : null;
};
const today = () => new Date().toISOString().slice(0, 10);

/** Click to pick a file, or focus and paste an image: the person's X profile picture. */
function Face({ p, onChange }: { p: LovePost; onChange: (v: string) => void }) {
  const pick = async (f?: Blob | null) => f && onChange(await toAvatar(f).catch(() => ""));
  return (
    <label
      tabIndex={0}
      title="Click to pick a photo, or focus and paste one"
      onPaste={(e) => {
        const f = [...e.clipboardData.items].find((i) => i.type.startsWith("image/"))?.getAsFile();
        if (f) {
          e.preventDefault();
          pick(f);
        }
      }}
      className="relative block size-11 shrink-0 cursor-pointer overflow-hidden rounded-full bg-tile outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={avatarOf(p)} alt={p.name} className="size-full object-cover" />
      <input type="file" accept="image/*" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
    </label>
  );
}

/**
 * Admin → Wall of love. Every post on /wall-of-love in its order, word for word, with where else it appears:
 * highlighted at the top, beside the highlights, the home hero faces, the Pricing cover and the three quotes
 * under the plans. Saving replaces settings.wall in one go.
 */
export function WallEditor({ initial }: { initial: WallConfig }) {
  const [w, setW] = useState<WallConfig>(initial);
  const [link, setLink] = useState("");
  const [state, action, pending] = useActionState<WallState, FormData>(saveWall, {});
  const json = useMemo(() => JSON.stringify(w), [w]);
  // what the server has now: the page's data, then whatever this form last saved
  const [saved, setSaved] = useState(() => JSON.stringify(initial));
  const sent = useRef(json);
  useEffect(() => {
    if (state.ok) setSaved(sent.current);
  }, [state.at, state.ok]);
  const dirty = json !== saved;

  const patch = (i: number, v: Partial<LovePost>) => setW({ ...w, posts: w.posts.map((p, j) => (j === i ? { ...p, ...v } : p)) });
  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= w.posts.length) return;
    const posts = [...w.posts];
    [posts[i], posts[j]] = [posts[j], posts[i]];
    setW({ ...w, posts });
  };
  const remove = (i: number) => {
    const p = w.posts[i];
    if (!confirm(`Remove ${p.name}'s post from the Wall of love?`)) return;
    setW({
      ...w,
      posts: w.posts.filter((_, j) => j !== i),
      beside: w.beside.filter((x) => x !== p.id),
      pricingStrip: w.pricingStrip.filter((x) => x !== p.id),
      pricingQuote: w.pricingQuote === p.id ? "" : w.pricingQuote,
      heroFaces: w.posts.some((q, j) => j !== i && q.handle === p.handle) ? w.heroFaces : w.heroFaces.filter((h) => h !== p.handle),
    });
  };
  const toggle = (list: string[], v: string, max: number) => (list.includes(v) ? list.filter((x) => x !== v) : list.length < max ? [...list, v] : list);
  const add = () => {
    const l = parseLink(link);
    if (!l || w.posts.some((p) => p.id === l.id)) return;
    setW({ ...w, posts: [{ handle: l.handle, id: l.id, name: l.handle, date: today(), text: "" }, ...w.posts] });
    setLink("");
  };
  const parsed = parseLink(link);

  const chip = (on: boolean) => "rounded-full px-2.5 py-1 text-[12px] transition-colors " + (on ? "bg-ink text-white" : "bg-tile text-ink-2 hover:bg-chip");

  return (
    <form action={action} onSubmit={() => (sent.current = json)} className="flex flex-col gap-4">
      <input type="hidden" name="wall" value={json} />

      <div className="card flex flex-wrap items-end gap-2 p-4">
        <label className="min-w-[260px] flex-1 text-[12px] text-mute">
          Add a post: paste its X link
          <input value={link} onChange={(e) => setLink(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), add())} placeholder="https://x.com/handle/status/123…" className={input + " mt-1 w-full"} />
        </label>
        <button type="button" onClick={add} disabled={!parsed || w.posts.some((p) => p.id === parsed.id)} className="btn-line disabled:opacity-40">
          Add to the top
        </button>
        <p className="basis-full text-[12px] text-faint">Then copy the post&apos;s text word for word, set the name and date, and paste their profile photo into the circle. Never edit what someone wrote.</p>
      </div>

      <p className="text-[12px] text-mute">
        {w.posts.length} posts, shown in this order. Home hero faces: {w.heroFaces.length}/5. Beside the highlights: {w.beside.length}/2. Under the Pricing plans: {w.pricingStrip.length}/3.
      </p>

      <ol className="flex flex-col gap-3">
        {w.posts.map((p, i) => (
          <li key={p.id} className="card p-4">
            <div className="flex gap-3">
              <Face p={p} onChange={(v) => patch(i, { avatar: v })} />
              <div className="grid min-w-0 flex-1 gap-2 sm:grid-cols-[1fr_1fr_140px]">
                <label className="text-[12px] text-mute">Name<input value={p.name} onChange={(e) => patch(i, { name: e.target.value })} maxLength={60} className={input + " mt-1 w-full"} /></label>
                <label className="text-[12px] text-mute">X handle<input value={p.handle} onChange={(e) => patch(i, { handle: e.target.value.replace(/^@/, "") })} maxLength={15} className={input + " mt-1 w-full"} /></label>
                <label className="text-[12px] text-mute">Date<input type="date" value={p.date} onChange={(e) => patch(i, { date: e.target.value })} className={input + " mt-1 w-full"} /></label>
                <label className="text-[12px] text-mute sm:col-span-3">
                  Post text, word for word
                  <textarea value={p.text} onChange={(e) => patch(i, { text: e.target.value })} rows={2} maxLength={600} className={input + " mt-1 !h-auto w-full py-2"} />
                </label>
                <label className="text-[12px] text-mute sm:col-span-3">
                  Picture from the post (optional: a link that starts with https:// or /wall/)
                  <input value={p.media ?? ""} onChange={(e) => patch(i, { media: e.target.value })} className={input + " mt-1 w-full"} />
                </label>
              </div>
              <div className="flex shrink-0 flex-col gap-1">
                <button type="button" onClick={() => move(i, -1)} disabled={!i} aria-label="Move up" className="btn-line !h-7 !px-2 disabled:opacity-30">↑</button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === w.posts.length - 1} aria-label="Move down" className="btn-line !h-7 !px-2 disabled:opacity-30">↓</button>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-1.5 pl-14">
              <button type="button" onClick={() => patch(i, { featured: !p.featured })} className={chip(!!p.featured)}>Highlight at the top</button>
              <button type="button" onClick={() => setW({ ...w, beside: toggle(w.beside, p.id, 2) })} className={chip(w.beside.includes(p.id))}>Beside the highlights</button>
              <button type="button" onClick={() => setW({ ...w, heroFaces: toggle(w.heroFaces, p.handle, 5) })} className={chip(w.heroFaces.includes(p.handle))}>Face on the home hero</button>
              <button type="button" onClick={() => setW({ ...w, pricingQuote: w.pricingQuote === p.id ? "" : p.id })} className={chip(w.pricingQuote === p.id)}>Pricing cover quote</button>
              <button type="button" onClick={() => setW({ ...w, pricingStrip: toggle(w.pricingStrip, p.id, 3) })} className={chip(w.pricingStrip.includes(p.id))}>Under the Pricing plans</button>
              <a href={postUrl(p)} target="_blank" rel="noopener" className="ml-auto text-[12px] text-mute hover:text-ink">Open on X</a>
              <button type="button" onClick={() => remove(i)} className="text-[12px] text-[#c2410c] hover:underline">Remove</button>
            </div>
          </li>
        ))}
      </ol>

      <div className="sticky bottom-0 -mx-1 flex items-center gap-3 border-t border-hair bg-white/95 px-1 py-3 backdrop-blur">
        <button type="submit" disabled={pending || !dirty} className="btn-ink disabled:opacity-40">
          {pending ? "Saving…" : "Save changes"}
        </button>
        {dirty && !pending && <button type="button" onClick={() => setW(JSON.parse(saved))} className="btn-line">Undo changes</button>}
        {state.err && <p role="alert" className="text-[13px] text-[#c2410c]">{state.err}</p>}
        {state.ok && !dirty && <p role="status" className="text-[13px] text-mute">{state.ok}</p>}
      </div>
    </form>
  );
}
