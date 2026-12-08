"use client";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { RAW_HEADER, hideKey, hrefKey, okHref, seoKey, type ContentMap } from "@/lib/content/edit";
import type { EditablePage } from "@/lib/content/pages";
import { savePageContent, undoContentEdit } from "@/app/admin/(panel)/pages/actions";
import { Tag, input, textarea } from "@/components/admin/ui";
import { AIcon } from "@/components/admin/admin-icons";

/*
 * Admin → Pages: a page editor in the spirit of Webflow's Navigator and Framer's CMS.
 *
 *   toolbar   page picker · Visitor / Signed in · Desktop / Tablet / Phone · unsaved count · Discard · Publish
 *   Navigator every section of the page in order, with an eye to hide the whole section and a count of its texts
 *   Content   the texts of the picked section: headings, paragraphs, buttons, list items, and where links go
 *   Preview   the real page in a frame; hover shows what is editable, click any text to edit it
 *
 * Sections are marked in the code with sec(), texts with ed()/edv(), link addresses with edl() (lib/content/edit.ts).
 * Nothing is deployed: the worker swaps saved text into the static HTML, live within a minute.
 */

type Kind = "text" | "link";
type Field = { key: string; kind: Kind; tag: string; text: string; long: boolean; section: string; label?: string };
type Sec = { key: string; label: string; hideable: boolean };
type Edit = { id: number; actor: string; path: string; keys: string[]; undo: number | null; at: string };
type View = "visitor" | "member";
type Device = "desktop" | "tablet" | "phone";

const KIND: Record<string, string> = { h1: "Page title", h2: "Heading", h3: "Heading", h4: "Small heading", h5: "Heading", h6: "Heading", p: "Paragraph", span: "Text", small: "Small text", a: "Link text", button: "Button", li: "List item", dt: "Term", dd: "Description", summary: "Question", label: "Label", strong: "Bold text", em: "Text", b: "Bold text", th: "Table heading", td: "Table cell", figcaption: "Caption" };
/** the width the page is rendered at; the frame is then scaled down to fit the pane, like a zoomed-out canvas */
const WIDTH: Record<Device, number> = { desktop: 1440, tablet: 820, phone: 390 };
const OTHER = "__other";
/** whitespace tidy that keeps deliberate line breaks (titles use "\n") */
const clean = (s: string) => s.replace(/[ \t\r\f\v]+/g, " ").replace(/ *\n */g, "\n").trim();
const flat = (s: string) => s.replace(/\s+/g, " ").trim();

/** Where the editor reads and previews a page. The home page is two pages: visitors get "/", members "/home-signed-in". */
function sourceOf(path: string, view: View) {
  if (path === "/") return view === "visitor" ? { read: "/", frame: "/?view=visitor" } : { read: "/home-signed-in", frame: "/home-signed-in" };
  return { read: path, frame: view === "visitor" ? `${path}${path.includes("?") ? "&" : "?"}view=visitor` : path };
}

/** Reads the page as built (no saved edits): sections in order, and every text and link address inside them. */
async function readPage(path: string): Promise<{ sections: Sec[]; fields: Field[]; title: string; description: string }> {
  const res = await fetch(path, { headers: { [RAW_HEADER]: "1" }, cache: "no-store", credentials: "omit" });
  if (!res.ok) throw new Error(String(res.status));
  const doc = new DOMParser().parseFromString(await res.text(), "text/html");
  const main = doc.querySelector("main") ?? doc.body;
  const sections: Sec[] = [];
  const known = new Set<string>();
  const addSec = (s: Sec) => {
    if (known.has(s.key)) return;
    known.add(s.key);
    sections.push(s);
  };
  // pages without sec() markers still get sensible groups from their landmarks and headings
  const autoSec = (el: Element): Sec => {
    const box = el.closest("section, header, nav, footer, aside, form, details, article");
    if (!box) return { key: OTHER, label: "Page", hideable: false };
    const t = flat(box.getAttribute("aria-label") || box.querySelector("h1, h2, h3, summary")?.textContent || "");
    return t ? { key: "auto:" + t.slice(0, 60).toLowerCase(), label: t.slice(0, 60), hideable: false } : { key: OTHER, label: "Page", hideable: false };
  };
  const secOf = (el: Element): Sec => {
    const box = el.closest<HTMLElement>("[data-section]");
    if (box) return { key: box.dataset.section!, label: box.dataset.sectionLabel || box.dataset.section!, hideable: true };
    return autoSec(el);
  };
  for (const el of main.querySelectorAll<HTMLElement>("[data-section]")) addSec({ key: el.dataset.section!, label: el.dataset.sectionLabel || el.dataset.section!, hideable: true });

  const seen = new Set<string>();
  const fields: Field[] = [];
  for (const el of main.querySelectorAll<HTMLElement>("[data-edit], [data-edit-href]")) {
    if (el.closest("aside[aria-label], nav[aria-label='Primary']")) continue; // the site sidebar is not this page
    const s = secOf(el);
    if (el.dataset.edit && !seen.has("t:" + el.dataset.edit)) {
      seen.add("t:" + el.dataset.edit);
      const text = clean(el.textContent || "");
      const tag = el.tagName.toLowerCase();
      addSec(s);
      fields.push({ key: el.dataset.edit, kind: "text", tag, text, long: text.length > 60 || text.includes("\n") || tag === "p" || tag === "dd", section: s.key });
    }
    if (el.dataset.editHref && !seen.has("h:" + el.dataset.editHref)) {
      seen.add("h:" + el.dataset.editHref);
      addSec(s);
      fields.push({ key: hrefKey(el.dataset.editHref), kind: "link", tag: "a", text: el.getAttribute("href") || "", long: false, section: s.key, label: flat(el.textContent || el.getAttribute("aria-label") || "").slice(0, 40) });
    }
  }
  // keep a stable order: sections as they appear, fields inside them in page order
  const order = new Map(sections.map((s, i) => [s.key, i]));
  fields.sort((a, b) => (order.get(a.section) ?? 0) - (order.get(b.section) ?? 0));
  return { sections: sections.filter((s) => fields.some((f) => f.section === s.key) || s.hideable), fields, title: flat(doc.title), description: flat(doc.querySelector('meta[name="description"]')?.getAttribute("content") || "") };
}

type Props = { pages: EditablePage[]; page: EditablePage; content: ContentMap; history: Edit[] };

/** Keyed by page, so switching pages starts clean. */
export function PagesEditor(props: Props) {
  return <Editor key={props.page.path} {...props} />;
}

const PREVIEW_CSS = `
[data-edit],[data-edit-href]{cursor:pointer}
[data-edit]{outline:1px dashed transparent;outline-offset:2px;transition:outline-color .12s}
html.__cms-hints [data-edit]{outline-color:rgba(75,85,230,.18)}
[data-edit]:hover{outline-color:#4b55e6!important}
[data-edit].__cms-sel{outline:2px solid #4b55e6!important}
[data-section].__cms-sec{box-shadow:inset 0 0 0 2px #4b55e6!important}
[data-edit][data-cms-hidden]{opacity:.28;text-decoration:line-through}
[data-section][data-cms-hidden]{opacity:.32;filter:grayscale(1);background-image:repeating-linear-gradient(135deg,rgba(0,0,0,.05) 0 8px,transparent 8px 16px)!important}
`;

function Editor({ pages, page, content, history }: Props) {
  const router = useRouter();
  const [view, setView] = useState<View>("visitor");
  const [device, setDevice] = useState<Device>("desktop");
  const [hints, setHints] = useState(true);
  const [data, setData] = useState<Awaited<ReturnType<typeof readPage>> | null>(null);
  const [loadErr, setLoadErr] = useState("");
  // only what the owner changed since the last save; everything else shows the saved edit or the original
  const [typed, setTyped] = useState<Record<string, string | null>>({});
  const [msg, setMsg] = useState<{ ok?: string; err?: string }>({});
  const [pending, start] = useTransition();
  const [q, setQ] = useState("");
  const [secSel, setSecSel] = useState<string | null>(null);
  const [sel, setSel] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [frameReady, setFrameReady] = useState(0);
  const frame = useRef<HTMLIFrameElement>(null);
  const list = useRef<HTMLDivElement>(null);
  // the preview pane's size, so the page renders at its real width and is scaled to fit
  const [box, setBox] = useState({ w: 0, h: 0 });
  const stage = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const src = sourceOf(page.path, view);
  const tKey = seoKey(page.path, "title");
  const dKey = seoKey(page.path, "description");
  const hasMemberView = page.path === "/";

  useEffect(() => {
    let alive = true;
    setData(null);
    setLoadErr("");
    readPage(src.read)
      .then((d) => {
        if (!alive) return;
        setData(d);
        setSecSel((s) => (s && d.sections.some((x) => x.key === s) ? s : d.sections[0]?.key ?? null));
      })
      .catch(() => alive && setLoadErr("Couldn't read this page. Open it once in a new tab, then reload this one."));
    return () => {
      alive = false;
    };
  }, [src.read]);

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
  const badLinks = Object.entries(changes).filter(([k, v]) => k.startsWith("href:") && v && !okHref(v)).map(([k]) => k);
  const dirty = Object.keys(changes).length;

  const save = useCallback(
    () =>
      start(async () => {
        if (badLinks.length) {
          setMsg({ err: "A link address isn't valid. Use a site path like /pricing, a #section, or a full https:// address." });
          return;
        }
        const r = await savePageContent(page.path, changes);
        setMsg(r);
        if (r.ok) {
          setTyped({});
          router.refresh();
        }
      }),
    [badLinks.length, changes, page.path, router],
  );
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

  // Cmd/Ctrl+S saves; leaving with unsaved changes asks first
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (dirty && !pending) save();
      }
    };
    const leave = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault();
    };
    window.addEventListener("keydown", k);
    window.addEventListener("beforeunload", leave);
    return () => {
      window.removeEventListener("keydown", k);
      window.removeEventListener("beforeunload", leave);
    };
  }, [dirty, pending, save]);

  const needle = q.trim().toLowerCase();
  const matches = (f: Field) => !needle || f.text.toLowerCase().includes(needle) || valOf(f.key).toLowerCase().includes(needle) || (f.label ?? "").toLowerCase().includes(needle);
  const fieldsOf = (s: string) => (data?.fields ?? []).filter((f) => f.section === s);
  const isEdited = (f: Field) => content[f.key] !== undefined || (f.kind === "text" && !!content[hideKey(f.key)]);
  const isUnsaved = (f: Field) => f.key in changes || hideKey(f.key) in changes;
  const shownFields = needle ? (data?.fields ?? []).filter(matches) : secSel ? fieldsOf(secSel) : [];

  /* ---- live preview: the real page in a frame, kept in step with the fields ---- */
  const doc = () => frame.current?.contentDocument ?? null;
  useEffect(() => {
    const d = doc();
    if (!d || !data) return;
    const probe = d.querySelector("[data-section], [data-edit], main") ?? d.body;
    if (!probe || !Object.keys(probe).some((k) => k.startsWith("__reactFiber"))) return; // not hydrated yet
    d.documentElement.classList.toggle("__cms-hints", hints);
    for (const f of data.fields) {
      if (f.kind === "link") {
        const k = f.key.slice(5);
        const v = valOf(f.key);
        for (const el of d.querySelectorAll<HTMLElement>(`[data-edit-href="${CSS.escape(k)}"]`)) if (v) el.setAttribute("href", v);
        continue;
      }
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
    for (const el of d.querySelectorAll<HTMLElement>("[data-section]")) {
      const k = el.dataset.section!;
      el.hidden = false;
      if (hiddenOf(k)) el.setAttribute("data-cms-hidden", "");
      else el.removeAttribute("data-cms-hidden");
      el.classList.toggle("__cms-sec", k === secSel && !sel);
    }
  }, [data, valOf, hiddenOf, sel, secSel, hints, frameReady]);

  const onFrameLoad = () => {
    const d = doc();
    if (!d) return;
    const st = d.createElement("style");
    st.textContent = PREVIEW_CSS;
    d.head.appendChild(st);
    // a click picks the text (or its section) instead of following links or opening things
    d.addEventListener(
      "click",
      (e) => {
        const t = e.target as HTMLElement | null;
        e.preventDefault();
        e.stopPropagation();
        const text = t?.closest?.("[data-edit]") as HTMLElement | null;
        const link = t?.closest?.("[data-edit-href]") as HTMLElement | null;
        const box = t?.closest?.("[data-section]") as HTMLElement | null;
        if (text?.dataset.edit) pick(text.dataset.edit, false);
        else if (link?.dataset.editHref) pick(hrefKey(link.dataset.editHref), false);
        else if (box?.dataset.section) pickSection(box.dataset.section, false);
      },
      true,
    );
    // touch the page only after React has hydrated it (changing classes before that breaks hydration),
    // then once more after ContentPatch re-applies saved text a moment later
    const el = d.querySelector("[data-section], [data-edit], main") ?? d.body;
    const hydrated = () => Object.keys(el).some((k) => k.startsWith("__reactFiber"));
    let tries = 0;
    const wait = () => {
      if (hydrated() || ++tries > 50) {
        setFrameReady((n) => n + 1);
        setTimeout(() => setFrameReady((n) => n + 1), 700);
      } else setTimeout(wait, 100);
    };
    wait();
  };

  const scrollPreviewTo = (selector: string) => doc()?.querySelector(selector)?.scrollIntoView({ block: "center", behavior: "smooth" });
  const pickSection = (key: string, fromNav: boolean) => {
    setSecSel(key);
    setSel(null);
    setQ("");
    if (fromNav) scrollPreviewTo(`[data-section="${CSS.escape(key)}"]`);
  };
  const pick = (key: string, fromList: boolean) => {
    setSel(key);
    const f = data?.fields.find((x) => x.key === key);
    if (fromList) {
      scrollPreviewTo(key.startsWith("href:") ? `[data-edit-href="${CSS.escape(key.slice(5))}"]` : `[data-edit="${CSS.escape(key)}"]`);
      return;
    }
    if (f) setSecSel(f.section);
    setQ("");
    requestAnimationFrame(() => {
      const row = list.current?.querySelector<HTMLElement>(`[data-row="${CSS.escape(key)}"]`);
      row?.scrollIntoView({ block: "center", behavior: "smooth" });
      row?.querySelector<HTMLElement>("textarea, input")?.focus({ preventScroll: true });
    });
  };

  const byGroup = pages.reduce<Record<string, EditablePage[]>>((m, p) => ((m[p.group] ??= []).push(p), m), {});
  const labelOf = (path: string) => pages.find((p) => p.path === path)?.label ?? path;
  const curSec = data?.sections.find((s) => s.key === secSel);
  const pageHistory = history.filter((h) => h.path === page.path);

  const resetSection = (s: string) =>
    setTyped((t) => {
      const n = { ...t };
      for (const f of fieldsOf(s)) {
        n[f.key] = f.text;
        if (f.kind === "text") n[hideKey(f.key)] = null;
      }
      return n;
    });

  /* ---------------------------------- rows ---------------------------------- */

  const fieldRow = (f: Field) => {
    const v = valOf(f.key);
    const on = sel === f.key;
    const unsaved = isUnsaved(f);
    const changed = clean(v) !== f.text;
    if (f.kind === "link") {
      const bad = !!v && !okHref(v.trim());
      return (
        <div key={f.key} data-row={f.key} onFocus={() => pick(f.key, true)} className={"flex flex-col gap-1.5 border-b border-hair px-3.5 py-3 last:border-0 " + (on ? "bg-[#4b55e6]/[.05]" : "")}>
          <div className="flex items-center gap-1.5">
            <AIcon name="link" size={14} className="text-mute" />
            <span className="truncate text-[12px] font-medium text-ink-2">Link{f.label ? `: ${f.label}` : ""}</span>
            {content[f.key] !== undefined && <Tag tone="ink">Edited</Tag>}
            {unsaved && <Tag tone="warn">Not saved</Tag>}
            {changed && (
              <button type="button" onClick={() => setVal(f.key, f.text)} className="ml-auto text-[12px] text-mute underline underline-offset-2 hover:text-ink">
                Original
              </button>
            )}
          </div>
          <input value={v} maxLength={400} spellCheck={false} onChange={(e) => setVal(f.key, e.target.value)} aria-invalid={bad} className={input + " font-mono !text-[12px]" + (bad ? " !shadow-[inset_0_0_0_1px_#c0392b]" : "")} />
          {bad ? <p className="text-[11.5px] text-[#c0392b]">Use a site path (/pricing), a #section, or a full https:// address.</p> : changed && <p className="text-[11.5px] text-faint">Original: {f.text}</p>}
        </div>
      );
    }
    const hidden = hiddenOf(f.key);
    return (
      <div key={f.key} data-row={f.key} onFocus={() => pick(f.key, true)} className={"flex flex-col gap-1.5 border-b border-hair px-3.5 py-3 last:border-0 " + (on ? "bg-[#4b55e6]/[.05]" : "") + (hidden ? " opacity-60" : "")}>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[12px] font-medium text-ink-2">{KIND[f.tag] ?? "Text"}</span>
          {content[f.key] !== undefined && <Tag tone="ink">Edited</Tag>}
          {hidden && <Tag>Hidden</Tag>}
          {unsaved && <Tag tone="warn">Not saved</Tag>}
          <span className="ml-auto flex items-center gap-2.5">
            {changed && (
              <button type="button" onClick={() => setVal(f.key, f.text)} className="text-[12px] text-mute underline underline-offset-2 hover:text-ink">
                Original
              </button>
            )}
            <button type="button" onClick={() => toggleHide(f.key)} aria-pressed={hidden} aria-label={hidden ? "Show this text" : "Hide this text"} title={hidden ? "Show" : "Hide"} className="grid size-6 place-items-center rounded-[5px] text-mute hover:bg-tile hover:text-ink">
              <AIcon name={hidden ? "eye-off" : "eye"} size={15} />
            </button>
          </span>
        </div>
        {f.long ? (
          <textarea value={v} maxLength={2000} rows={Math.min(8, Math.max(2, Math.ceil(v.length / 48) + (v.match(/\n/g)?.length ?? 0)))} onChange={(e) => setVal(f.key, e.target.value)} className={textarea} />
        ) : (
          <input value={v} maxLength={2000} onChange={(e) => setVal(f.key, e.target.value)} className={input} />
        )}
        {content[f.key] !== undefined && changed && <p className="text-[11.5px] leading-snug text-faint">Original: {f.text || "(empty)"}</p>}
      </div>
    );
  };

  const seoRow = (key: string, label: string, long: boolean, max: number, ideal: number) => {
    const v = valOf(key);
    return (
      <label key={key} className="flex flex-col gap-1.5 border-b border-hair px-3.5 py-3 text-[12px] font-medium text-ink-2 last:border-0">
        {label}
        {long ? <textarea value={v} maxLength={max} rows={3} onChange={(e) => setVal(key, e.target.value)} className={textarea} /> : <input value={v} maxLength={max} onChange={(e) => setVal(key, e.target.value)} className={input} />}
        <span className={"text-[11.5px] font-normal tabular-nums " + (v.length > ideal ? "text-[#b26b00]" : "text-faint")}>
          {v.length} of about {ideal} characters
        </span>
      </label>
    );
  };

  const seg = <T extends string>(value: T, set: (v: T) => void, opts: [T, string][], label: string) => (
    <span role="group" aria-label={label} className="flex rounded-[7px] bg-tile p-0.5">
      {opts.map(([v, l]) => (
        <button key={v} type="button" onClick={() => set(v)} aria-pressed={value === v} className={"h-7 rounded-[6px] px-2.5 text-[12px] " + (value === v ? "bg-white font-medium text-ink shadow-sm" : "text-mute hover:text-ink")}>
          {l}
        </button>
      ))}
    </span>
  );

  /* --------------------------------- layout --------------------------------- */

  return (
    <div className="mt-4 flex flex-col gap-3">
      {/* toolbar */}
      <div className="flex flex-wrap items-center gap-2 rounded-[10px] border border-hair bg-white px-2.5 py-2">
        <label className="flex items-center gap-2">
          <span className="sr-only">Page</span>
          <select value={page.path} onChange={(e) => (!dirty || confirm("You have unsaved changes on this page. Leave without saving?")) && router.push(`/admin/pages?p=${encodeURIComponent(e.target.value)}`)} className={input + " !w-[220px] font-medium"}>
            {Object.entries(byGroup).map(([g, ps]) => (
              <optgroup key={g} label={g}>
                {ps.map((p) => (
                  <option key={p.path} value={p.path}>
                    {p.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        {seg(view, (v) => { setView(v); setSel(null); }, [["visitor", "Visitor"], ["member", "Signed in"]], "Show the page as")}
        {seg(device, setDevice, [["desktop", "Desktop"], ["tablet", "Tablet"], ["phone", "Phone"]], "Screen size")}
        <button type="button" onClick={() => setHints((h) => !h)} aria-pressed={hints} className="btn-line !h-8 !text-[12px]">
          {hints ? "Hide outlines" : "Show outlines"}
        </button>
        <a href={src.frame} target="_blank" rel="noreferrer" className="btn-line !h-8 !text-[12px]">
          <AIcon name="external-link" size={14} /> Open
        </a>
        <button type="button" onClick={() => setShowHistory((s) => !s)} aria-pressed={showHistory} className="btn-line !h-8 !text-[12px]">
          <AIcon name="history" size={14} /> History
        </button>
        <span className="ml-auto flex items-center gap-2">
          {dirty > 0 && (
            <button type="button" onClick={() => setTyped({})} className="btn-line !h-8 !text-[12px]">
              Discard
            </button>
          )}
          <button type="button" onClick={save} disabled={!dirty || pending} title="Cmd/Ctrl + S" className="btn-ink !h-8 !text-[12px] disabled:opacity-50">
            {pending ? "Publishing…" : dirty ? `Publish ${dirty} ${dirty === 1 ? "change" : "changes"}` : "All published"}
          </button>
        </span>
      </div>
      <p className="-mt-1 flex flex-wrap gap-x-3 px-1 text-[12px] text-mute">
        <span>
          {hasMemberView
            ? view === "visitor"
              ? "Home as signed-out visitors and search engines see it."
              : "Home as signed-in members see it (the library home). It has its own sections and texts."
            : view === "visitor"
              ? "This page as a signed-out visitor sees it."
              : "This page as a signed-in member sees it."}
        </span>
        {msg.err && <span className="text-[#c0392b]">{msg.err}</span>}
        {msg.ok && !dirty && <span className="text-[#18794e]">{msg.ok}</span>}
      </p>

      <div className="grid gap-3 lg:grid-cols-[248px_minmax(320px,400px)_minmax(0,1fr)]">
        {/* Navigator */}
        <nav aria-label="Sections" className="flex min-w-0 flex-col rounded-[10px] border border-hair bg-white lg:sticky lg:top-3 lg:h-[calc(100dvh-190px)]">
          <div className="border-b border-hair p-2">
            <label className="relative block">
              <span className="sr-only">Find text on this page</span>
              <AIcon name="search" size={14} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-faint" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find any text" className={input + " !pl-8"} />
            </label>
          </div>
          <p className="px-3 pb-1 pt-2.5 text-[11px] font-medium uppercase tracking-[0.02em] text-faint">
            Sections {data ? <span className="tabular-nums">· {data.sections.length}</span> : null}
          </p>
          <ul className="min-h-0 flex-1 overflow-y-auto px-1.5 pb-2">
            {(data?.sections ?? []).map((s) => {
              const fs = fieldsOf(s.key);
              const edited = fs.filter(isEdited).length;
              const unsaved = fs.some(isUnsaved) || hideKey(s.key) in changes;
              const hidden = s.hideable && hiddenOf(s.key);
              const on = secSel === s.key && !needle;
              return (
                <li key={s.key}>
                  <div className={"group flex h-8 items-center gap-1 rounded-[6px] pl-2 pr-1 " + (on ? "bg-tile" : "hover:bg-tile")}>
                    <button type="button" onClick={() => pickSection(s.key, true)} aria-current={on ? "true" : undefined} className={"flex min-w-0 flex-1 items-center gap-1.5 text-left text-[13px] " + (hidden ? "text-faint line-through" : on ? "font-medium text-ink" : "text-ink-2")}>
                      <span className="truncate">{s.label}</span>
                      {unsaved && <span className="shrink-0 rounded-full bg-[#b26b00]/12 px-1.5 text-[10.5px] font-medium text-[#b26b00]">edit</span>}
                      <span className="ml-auto shrink-0 text-[11.5px] tabular-nums text-faint">{edited ? `${edited}/` : ""}{fs.length}</span>
                    </button>
                    {s.hideable && (
                      <button type="button" onClick={() => toggleHide(s.key)} aria-pressed={hidden} aria-label={hidden ? `Show the ${s.label} section` : `Hide the ${s.label} section`} title={hidden ? "Show section" : "Hide section"} className={"grid size-6 shrink-0 place-items-center rounded-[5px] hover:bg-white hover:text-ink " + (hidden ? "text-ink" : "text-faint opacity-0 group-hover:opacity-100 focus-visible:opacity-100")}>
                        <AIcon name={hidden ? "eye-off" : "eye"} size={14} />
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
            {data && (
              <li>
                <button type="button" onClick={() => pickSection("__seo", false)} className={"flex h-8 w-full items-center gap-1.5 rounded-[6px] px-2 text-left text-[13px] " + (secSel === "__seo" && !needle ? "bg-tile font-medium text-ink" : "text-ink-2 hover:bg-tile")}>
                  <AIcon name="search" size={13} className="text-faint" /> Google and sharing
                </button>
              </li>
            )}
          </ul>
        </nav>

        {/* Content */}
        <div className="flex min-w-0 flex-col rounded-[10px] border border-hair bg-white lg:sticky lg:top-3 lg:h-[calc(100dvh-190px)]">
          <div className="flex items-center gap-2 border-b border-hair px-3.5 py-2.5">
            <h2 className="min-w-0 truncate text-[14px] font-medium">{needle ? `Text matching “${q.trim()}”` : secSel === "__seo" ? "Google and sharing" : curSec?.label ?? "Pick a section"}</h2>
            {!needle && curSec?.hideable && (
              <button type="button" onClick={() => toggleHide(curSec.key)} className="ml-auto inline-flex h-7 shrink-0 items-center gap-1 rounded-[6px] px-2 text-[12px] text-mute hover:bg-tile hover:text-ink">
                <AIcon name={hiddenOf(curSec.key) ? "eye" : "eye-off"} size={14} />
                {hiddenOf(curSec.key) ? "Show section" : "Hide section"}
              </button>
            )}
            {!needle && curSec && fieldsOf(curSec.key).some((f) => isEdited(f) || isUnsaved(f)) && (
              <button type="button" onClick={() => resetSection(curSec.key)} className={"inline-flex h-7 shrink-0 items-center rounded-[6px] px-2 text-[12px] text-mute hover:bg-tile hover:text-ink " + (curSec.hideable ? "" : "ml-auto")}>
                Reset section
              </button>
            )}
          </div>
          <div ref={list} className="min-h-0 flex-1 overflow-y-auto">
            {loadErr && <p className="p-4 text-[13px] text-[#c0392b]">{loadErr}</p>}
            {!data && !loadErr && <p className="p-4 text-[13px] text-mute">Reading the page…</p>}
            {data && curSec?.hideable && hiddenOf(curSec.key) && !needle && (
              <p className="border-b border-hair bg-tile px-3.5 py-2.5 text-[12.5px] text-ink-2">This whole section is hidden. Visitors don&rsquo;t see it; its texts stay here for when you show it again.</p>
            )}
            {data && secSel === "__seo" && !needle ? (
              <>
                {seoRow(tKey, "Title in Google and on shared links", false, 120, 60)}
                {seoRow(dKey, "Description in Google and on shared links", true, 300, 155)}
              </>
            ) : (
              data && (shownFields.length ? shownFields.map(fieldRow) : <p className="p-4 text-[13px] text-mute">{needle ? "No text matches that." : "Nothing to edit in this section."}</p>)
            )}
          </div>
          <p className="border-t border-hair px-3.5 py-2 text-[11.5px] leading-snug text-faint">
            Changes go live within a minute of publishing, no deploy. Bigger changes (new sections, layouts, images) still go through a request.
          </p>
        </div>

        {/* Preview */}
        <div className="hidden min-w-0 flex-col lg:sticky lg:top-3 lg:flex lg:h-[calc(100dvh-190px)]">
          <div ref={stage} className="relative min-h-0 flex-1 overflow-hidden rounded-[10px] border border-hair bg-tile">
            {(() => {
              const w = WIDTH[device];
              const scale = box.w ? Math.min(1, (box.w - (device === "desktop" ? 0 : 24)) / w) : 1;
              return (
                <iframe
                  key={src.frame}
                  ref={frame}
                  src={src.frame}
                  title={`Preview of ${page.label}`}
                  onLoad={onFrameLoad}
                  className="absolute left-1/2 top-0 block border-0 bg-white"
                  style={{ width: w, height: box.h / scale, transform: `translateX(-50%) scale(${scale})`, transformOrigin: "top center" }}
                />
              );
            })()}
            <span className="pointer-events-none absolute bottom-2 right-2 rounded-full bg-ink/70 px-2 py-0.5 text-[11px] tabular-nums text-white">
              {WIDTH[device]}px{box.w && box.w < WIDTH[device] ? ` · ${Math.round((Math.min(1, box.w / WIDTH[device])) * 100)}%` : ""}
            </span>
            {showHistory && (
              <aside aria-label="History" className="absolute inset-y-0 right-0 flex w-[320px] max-w-full flex-col border-l border-hair bg-white shadow-[-8px_0_24px_rgba(0,0,0,0.06)]">
                <div className="flex items-center border-b border-hair px-3.5 py-2.5">
                  <h3 className="text-[13px] font-medium">History · {page.label}</h3>
                  <button type="button" onClick={() => setShowHistory(false)} aria-label="Close history" className="ml-auto grid size-7 place-items-center rounded-[6px] text-mute hover:bg-tile hover:text-ink">
                    <AIcon name="x" size={15} />
                  </button>
                </div>
                <div className="min-h-0 flex-1 overflow-y-auto">
                  {pageHistory.length === 0 ? (
                    <p className="p-3.5 text-[12.5px] text-mute">Nothing published on this page yet.</p>
                  ) : (
                    pageHistory.map((h) => (
                      <div key={h.id} className="flex flex-col gap-0.5 border-b border-hair px-3.5 py-2.5 text-[12.5px]">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">
                            {h.undo ? "Undo · " : ""}
                            {h.keys.length} {h.keys.length === 1 ? "change" : "changes"}
                          </span>
                          <button type="button" disabled={pending} onClick={() => undo(h.id)} className="ml-auto text-[12px] text-mute underline underline-offset-2 hover:text-ink">
                            Undo
                          </button>
                        </div>
                        <span className="text-[11.5px] text-faint">
                          {h.actor} · {new Date(h.at).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                        </span>
                      </div>
                    ))
                  )}
                  {history.length > pageHistory.length && (
                    <p className="px-3.5 py-2.5 text-[11.5px] text-faint">
                      Other pages: {[...new Set(history.filter((h) => h.path !== page.path).map((h) => labelOf(h.path)))].slice(0, 6).join(", ")}
                    </p>
                  )}
                </div>
              </aside>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
