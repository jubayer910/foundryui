"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { RAW_HEADER, hideKey, seoKey, type ContentMap } from "@/lib/content/edit";
import type { EditablePage } from "@/lib/content/pages";
import { savePageContent, undoContentEdit } from "@/app/admin/(panel)/pages/actions";
import { Tag, input, textarea } from "@/components/admin/ui";

/*
 * Admin → Pages, a small CMS in the spirit of Webflow and Framer: pages on the left, every piece of text on the
 * page grouped by section in the middle, the page itself on the right. Click any text in the preview to jump to
 * it, type and watch the preview change, use the eye to hide a piece, then save once. Saved text is live within
 * a minute (worker.ts swaps it into the static HTML); nothing is deployed.
 */

type Field = { key: string; tag: string; text: string; long: boolean; section: string };
type Edit = { id: number; actor: string; path: string; keys: string[]; undo: number | null; at: string };

const KIND: Record<string, string> = { h1: "Page title", h2: "Heading", h3: "Heading", h4: "Heading", h5: "Heading", h6: "Heading", p: "Text", span: "Text", small: "Small text", a: "Link", button: "Button", li: "List item", dt: "Term", dd: "Description", summary: "Question", label: "Label", strong: "Bold text", em: "Text", b: "Bold text", th: "Table heading", td: "Table cell", figcaption: "Caption" };
const clean = (s: string) => s.replace(/\s+/g, " ").trim();

/** Reads the page as built (no saved edits) and lists every editable text in page order, with the section it sits in. */
async function readPage(path: string): Promise<{ fields: Field[]; title: string; description: string }> {
  const res = await fetch(path, { headers: { [RAW_HEADER]: "1" }, cache: "no-store", credentials: "omit" });
  if (!res.ok) throw new Error(String(res.status));
  const doc = new DOMParser().parseFromString(await res.text(), "text/html");
  const seen = new Set<string>();
  const fields: Field[] = [];
  const sectionOf = (el: Element) => {
    const box = el.closest("section, header, nav, footer, aside, form, details, article, [id]:not(main):not(body)");
    if (!box) return "Page";
    const label = box.getAttribute("aria-label");
    const h = box.querySelector("h1, h2, h3, summary");
    const id = box.id && !/^[_:]|^\d/.test(box.id) ? box.id.replace(/[-_]+/g, " ") : "";
    const t = clean(label || h?.textContent || id);
    return t ? t.slice(0, 60) : "Page";
  };
  for (const el of doc.querySelectorAll<HTMLElement>("main [data-edit], [data-edit]")) {
    if (el.closest("aside[aria-label], nav[aria-label='Primary']")) continue; // the site sidebar is not this page
    const key = el.dataset.edit || "";
    if (!key || seen.has(key)) continue;
    seen.add(key);
    const text = clean(el.textContent || "");
    const tag = el.tagName.toLowerCase();
    fields.push({ key, tag, text, long: text.length > 60 || tag === "p" || tag === "dd", section: sectionOf(el) });
  }
  return { fields, title: clean(doc.title), description: clean(doc.querySelector('meta[name="description"]')?.getAttribute("content") || "") };
}

type Props = { pages: EditablePage[]; page: EditablePage; content: ContentMap; history: Edit[] };

/** Keyed by page, so switching pages starts clean. */
export function PagesEditor(props: Props) {
  return <Editor key={props.page.path} {...props} />;
}

const PREVIEW_CSS = `
[data-edit]{cursor:pointer;outline:1px dashed rgba(75,85,230,.16);outline-offset:2px;transition:outline-color .12s}
[data-edit]:hover{outline-color:#4b55e6}
[data-edit].__cms-sel{outline:2px solid #4b55e6!important}
[data-edit][data-cms-hidden]{display:revert!important;opacity:.28;text-decoration:line-through}
`;

function Editor({ pages, page, content, history }: Props) {
  const router = useRouter();
  const [data, setData] = useState<{ fields: Field[]; title: string; description: string } | null>(null);
  const [loadErr, setLoadErr] = useState("");
  // only what the owner changed since the last save; everything else shows the saved edit or the original
  const [typed, setTyped] = useState<Record<string, string | null>>({});
  const [msg, setMsg] = useState<{ ok?: string; err?: string }>({});
  const [pending, start] = useTransition();
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<string | null>(null);
  const [device, setDevice] = useState<"desktop" | "phone">("desktop");
  const [frameReady, setFrameReady] = useState(0);
  const frame = useRef<HTMLIFrameElement>(null);
  const list = useRef<HTMLDivElement>(null);

  const tKey = seoKey(page.path, "title");
  const dKey = seoKey(page.path, "description");

  useEffect(() => {
    let alive = true;
    readPage(page.path)
      .then((d) => alive && setData(d))
      .catch(() => alive && setLoadErr("Couldn't read this page. Open it once in a new tab, then reload this one."));
    return () => {
      alive = false;
    };
  }, [page.path]);

  const defaults = useMemo(() => {
    const m: Record<string, string> = {};
    if (!data) return m;
    for (const f of data.fields) m[f.key] = f.text;
    m[tKey] = data.title;
    m[dKey] = data.description;
    return m;
  }, [data, tKey, dKey]);

  const valOf = useCallback((k: string) => (k in typed ? (typed[k] ?? "") : (content[k] ?? defaults[k] ?? "")), [typed, content, defaults]);
  const hiddenOf = useCallback((k: string) => (hideKey(k) in typed ? !!typed[hideKey(k)] : !!content[hideKey(k)]), [typed, content]);
  const setVal = (k: string, v: string) => setTyped((t) => ({ ...t, [k]: v }));
  const toggleHide = (k: string) => setTyped((t) => ({ ...t, [hideKey(k)]: hiddenOf(k) ? null : "1" }));

  const changes = useMemo(() => {
    const c: Record<string, string | null> = {};
    for (const [k, raw] of Object.entries(typed)) {
      if (k.startsWith("hide:")) {
        const want = raw ? "1" : null;
        if (want !== (content[k] ?? null)) c[k] = want;
        continue;
      }
      const v = clean(raw ?? "");
      const want = !v || v === defaults[k] ? null : v;
      if (want !== (content[k] ?? null)) c[k] = want;
    }
    return c;
  }, [typed, defaults, content]);
  const dirty = Object.keys(changes).length;

  const save = () =>
    start(async () => {
      const r = await savePageContent(page.path, changes);
      setMsg(r);
      if (r.ok) {
        setTyped({});
        router.refresh();
      }
    });
  const undo = (id: number) =>
    start(async () => {
      const r = await undoContentEdit(id);
      setMsg(r);
      if (r.ok) {
        setTyped({});
        router.refresh();
        frame.current?.contentWindow?.location.reload();
      }
    });

  // fields in page order, grouped by the section they sit in, filtered by the search box
  const groups = useMemo(() => {
    const out: { section: string; fields: Field[] }[] = [];
    const needle = q.trim().toLowerCase();
    for (const f of data?.fields ?? []) {
      if (needle && !(f.text.toLowerCase().includes(needle) || valOf(f.key).toLowerCase().includes(needle))) continue;
      const last = out[out.length - 1];
      if (last && last.section === f.section) last.fields.push(f);
      else out.push({ section: f.section, fields: [f] });
    }
    return out;
  }, [data, q, valOf]);

  /* ---- live preview: the real page in a frame, kept in step with the fields ---- */
  const doc = () => frame.current?.contentDocument ?? null;
  useEffect(() => {
    const d = doc();
    if (!d || !data) return;
    for (const f of data.fields) {
      const v = valOf(f.key);
      const h = hiddenOf(f.key);
      for (const el of d.querySelectorAll<HTMLElement>(`[data-edit="${CSS.escape(f.key)}"]`)) {
        if (v && el.textContent !== v) el.textContent = v;
        el.hidden = false;
        if (h) el.setAttribute("data-cms-hidden", "");
        else el.removeAttribute("data-cms-hidden");
        el.classList.toggle("__cms-sel", f.key === sel);
      }
    }
  }, [data, valOf, hiddenOf, sel, frameReady]);

  const onFrameLoad = () => {
    const d = doc();
    if (!d) return;
    const st = d.createElement("style");
    st.textContent = PREVIEW_CSS;
    d.head.appendChild(st);
    // a click picks the text instead of following links or opening things
    d.addEventListener(
      "click",
      (e) => {
        const t = (e.target as HTMLElement | null)?.closest?.("[data-edit]") as HTMLElement | null;
        e.preventDefault();
        e.stopPropagation();
        if (t?.dataset.edit) pick(t.dataset.edit, false);
      },
      true,
    );
    setFrameReady((n) => n + 1);
    // ContentPatch on the page re-applies saved text a moment after load; sync again after it
    setTimeout(() => setFrameReady((n) => n + 1), 700);
  };

  const pick = (key: string, fromList: boolean) => {
    setSel(key);
    if (fromList) {
      doc()?.querySelector(`[data-edit="${CSS.escape(key)}"]`)?.scrollIntoView({ block: "center", behavior: "smooth" });
    } else {
      setQ("");
      requestAnimationFrame(() => {
        const row = list.current?.querySelector<HTMLElement>(`[data-row="${CSS.escape(key)}"]`);
        row?.scrollIntoView({ block: "center", behavior: "smooth" });
        row?.querySelector<HTMLElement>("textarea, input")?.focus({ preventScroll: true });
      });
    }
  };

  const byGroup = pages.reduce<Record<string, EditablePage[]>>((m, p) => ((m[p.group] ??= []).push(p), m), {});
  const labelOf = (path: string) => pages.find((p) => p.path === path)?.label ?? path;
  const editedCount = (data?.fields ?? []).filter((f) => content[f.key] !== undefined || content[hideKey(f.key)]).length;

  const fieldRow = (f: Field) => {
    const v = valOf(f.key);
    const hidden = hiddenOf(f.key);
    const saved = content[f.key] !== undefined;
    const unsaved = f.key in changes || hideKey(f.key) in changes;
    const changedFromOriginal = clean(v) !== f.text;
    const on = sel === f.key;
    return (
      <div
        key={f.key}
        data-row={f.key}
        onFocus={() => pick(f.key, true)}
        className={"flex flex-col gap-1.5 border-b border-hair px-3.5 py-3 last:border-0 " + (on ? "bg-[#4b55e6]/[.05]" : "") + (hidden ? " opacity-60" : "")}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[12px] font-medium text-ink-2">{KIND[f.tag] ?? "Text"}</span>
          {saved && <Tag tone="ink">Edited</Tag>}
          {hidden && <Tag>Hidden</Tag>}
          {unsaved && <Tag tone="warn">Not saved</Tag>}
          <span className="ml-auto flex items-center gap-2">
            {changedFromOriginal && (
              <button type="button" onClick={() => setVal(f.key, f.text)} className="text-[12px] text-mute underline underline-offset-2 hover:text-ink">
                Original
              </button>
            )}
            <button type="button" onClick={() => toggleHide(f.key)} aria-pressed={hidden} className="text-[12px] text-mute underline underline-offset-2 hover:text-ink">
              {hidden ? "Show" : "Hide"}
            </button>
          </span>
        </div>
        {f.long ? (
          <textarea value={v} maxLength={2000} rows={Math.min(8, Math.max(2, Math.ceil(v.length / 52)))} onChange={(e) => setVal(f.key, e.target.value)} className={textarea} />
        ) : (
          <input value={v} maxLength={2000} onChange={(e) => setVal(f.key, e.target.value)} className={input} />
        )}
        {saved && changedFromOriginal && <p className="text-[11.5px] leading-snug text-faint">Original: {f.text || "(empty)"}</p>}
      </div>
    );
  };

  const seoRow = (key: string, label: string, long: boolean, max: number) => {
    const v = valOf(key);
    return (
      <label key={key} className="flex flex-col gap-1.5 border-b border-hair px-3.5 py-3 text-[12px] font-medium text-ink-2 last:border-0">
        {label}
        {long ? <textarea value={v} maxLength={max} rows={3} onChange={(e) => setVal(key, e.target.value)} className={textarea} /> : <input value={v} maxLength={max} onChange={(e) => setVal(key, e.target.value)} className={input} />}
        <span className="text-[11.5px] font-normal text-faint tabular-nums">{v.length} characters</span>
      </label>
    );
  };

  return (
    <div className="mt-4 grid gap-4 lg:grid-cols-[176px_minmax(340px,420px)_minmax(0,1fr)]">
      {/* pages */}
      <nav aria-label="Pages" className="hidden lg:block">
        {Object.entries(byGroup).map(([g, list]) => (
          <div key={g} className="mb-3">
            <p className="mb-1 px-2 text-[11px] font-medium tracking-[0.02em] text-faint uppercase">{g}</p>
            <ul>
              {list.map((p) => (
                <li key={p.path}>
                  <Link href={`/admin/pages?p=${encodeURIComponent(p.path)}`} aria-current={p.path === page.path ? "page" : undefined} className={"flex h-7 items-center rounded-[6px] px-2 text-[13px] " + (p.path === page.path ? "bg-tile font-medium text-ink" : "text-ink-2 hover:bg-tile")}>
                    <span className="truncate">{p.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* fields */}
      <div className="flex min-w-0 flex-col lg:sticky lg:top-3 lg:h-[calc(100dvh-140px)]">
        <label className="mb-3 block lg:hidden">
          <span className="sr-only">Page</span>
          <select value={page.path} onChange={(e) => router.push(`/admin/pages?p=${encodeURIComponent(e.target.value)}`)} className={input}>
            {pages.map((p) => (
              <option key={p.path} value={p.path}>
                {p.group}: {p.label}
              </option>
            ))}
          </select>
        </label>
        <div className="flex items-baseline gap-2">
          <h2 className="text-[15px] font-medium">{page.label}</h2>
          <span className="text-[12px] text-mute tabular-nums">
            {data ? `${data.fields.length} texts` : ""}
            {editedCount ? `, ${editedCount} edited` : ""}
          </span>
          <a href={page.path} target="_blank" rel="noreferrer" className="ml-auto text-[12px] text-mute underline underline-offset-2 hover:text-ink">
            Open page
          </a>
        </div>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find text on this page" aria-label="Find text on this page" className={input + " mt-2"} />

        <div ref={list} className="mt-3 min-h-0 flex-1 overflow-y-auto pr-1">
          {loadErr && <p className="text-[13px] text-[#c0392b]">{loadErr}</p>}
          {!data && !loadErr && <p className="text-[13px] text-mute">Reading the page…</p>}
          {data && groups.length === 0 && <p className="text-[13px] text-mute">{q ? "No text matches that." : "This page has no editable text yet."}</p>}
          {groups.map((g, i) => (
            <section key={g.section + i} className="mb-4">
              <h3 className="mb-1.5 truncate text-[11.5px] font-medium text-mute">{g.section}</h3>
              <div className="card bg-white">{g.fields.map(fieldRow)}</div>
            </section>
          ))}
          {data && !q && (
            <section className="mb-4">
              <h3 className="mb-1.5 text-[11.5px] font-medium text-mute">Search and sharing</h3>
              <div className="card bg-white">
                {seoRow(tKey, "Title in Google and on shared links", false, 120)}
                {seoRow(dKey, "Description in Google and on shared links", true, 300)}
              </div>
              <p className="mt-1.5 text-[11.5px] text-faint">Keep the title under about 60 characters and the description under about 155.</p>
            </section>
          )}

          <section className="mb-4">
            <h3 className="mb-1.5 text-[11.5px] font-medium text-mute">Recent changes</h3>
            {history.length === 0 ? (
              <p className="text-[12.5px] text-mute">No text changed yet.</p>
            ) : (
              <div className="card bg-white">
                {history.slice(0, 12).map((h) => (
                  <div key={h.id} className="flex flex-wrap items-center gap-x-2 gap-y-0.5 border-b border-hair px-3.5 py-2 text-[12.5px] last:border-0">
                    <span className="font-medium">{labelOf(h.path)}</span>
                    <span className="text-mute">
                      {h.undo ? "Undo, " : ""}
                      {h.keys.length} {h.keys.length === 1 ? "change" : "changes"}
                    </span>
                    <span className="ml-auto text-[11.5px] text-faint">{new Date(h.at).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</span>
                    <button type="button" disabled={pending} onClick={() => undo(h.id)} className="text-[12px] text-mute underline underline-offset-2 hover:text-ink">
                      Undo
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-hair bg-[var(--color-page,#fff)] py-3">
          <button type="button" onClick={save} disabled={!dirty || pending} className="btn-ink disabled:opacity-50">
            {pending ? "Saving…" : dirty ? `Save ${dirty} ${dirty === 1 ? "change" : "changes"}` : "Saved"}
          </button>
          {dirty > 0 && (
            <button type="button" onClick={() => setTyped({})} className="btn-line">
              Discard
            </button>
          )}
          {msg.ok && !dirty && <span className="text-[12px] text-[#18794e]">{msg.ok}</span>}
          {msg.err && <span className="text-[12px] text-[#c0392b]">{msg.err}</span>}
        </div>
      </div>

      {/* live preview */}
      <div className="hidden min-w-0 flex-col lg:sticky lg:top-3 lg:flex lg:h-[calc(100dvh-140px)]">
        <div className="mb-2 flex items-center gap-2">
          <span className="text-[12px] text-mute">Preview. Click any text to edit it.</span>
          <span className="ml-auto flex rounded-full bg-tile p-0.5">
            {(["desktop", "phone"] as const).map((d) => (
              <button key={d} type="button" onClick={() => setDevice(d)} aria-pressed={device === d} className={"h-7 rounded-full px-3 text-[12px] capitalize " + (device === d ? "bg-white text-ink shadow-sm" : "text-mute")}>
                {d}
              </button>
            ))}
          </span>
          <button type="button" onClick={() => frame.current?.contentWindow?.location.reload()} className="btn-line !h-7 !text-[12px]">
            Reload
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden rounded-[10px] border border-hair bg-tile">
          <iframe
            ref={frame}
            src={page.path}
            title={`Preview of ${page.label}`}
            onLoad={onFrameLoad}
            className="mx-auto block h-full border-0 bg-white transition-[width]"
            style={{ width: device === "phone" ? 390 : "100%" }}
          />
        </div>
      </div>
    </div>
  );
}
