"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { pushRecent } from "@/lib/local-library";
import { openProGate } from "@/lib/pro-gate";
import { Icon } from "@/registry/components/icons";
import { useCodeStyle, useFramework } from "./framework-switch";

/** Copy and view the generated React code of a Figma component that passed visual QA. */
export function FigmaCodePanel({ slug, compact = false, hasVue = false, hasTailwind = false }: { slug: string; score?: number; compact?: boolean; hasVue?: boolean; hasTailwind?: boolean }) {
  const [fw] = useFramework(hasVue);
  const [style] = useCodeStyle(hasTailwind);
  const router = useRouter();
  const [code, setCode] = useState<string | null>(null);
  const [locked, setLocked] = useState<null | "login_required" | "upgrade_required">(null);
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  useEffect(() => {
    if (!note) return;
    const t = setTimeout(() => setNote(null), 2000);
    return () => clearTimeout(t);
  }, [note]);
  useEffect(() => {
    if (!open || code !== null || locked) return;
    // Ask the server first: Pro-system code is only shown to paid plans.
    fetch("/api/code?slug=" + encodeURIComponent(slug) + (style === "tailwind" ? "&style=tailwind" : ""))
      .then((r) => r.json() as Promise<{ codeUrl?: string; locked?: boolean; reason?: "login_required" | "upgrade_required" }>)
      .then(async (d) => {
        if (d.locked) return setLocked(d.reason ?? "upgrade_required");
        if (!d.codeUrl) throw new Error("no code");
        setCode(await (await fetch(d.codeUrl)).text());
      })
      .catch(() => setCode("// Couldn’t load the code."));
  }, [open, code, locked, slug, style]);

  async function copy() {
    const res = await fetch("/api/actions", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ slug, action: "copy_code", framework: fw, style: fw === "react" ? style : undefined }) });
    const data = (await res.json().catch(() => ({}))) as { error?: string; codeUrl?: string };
    if (data.error === "login_required") return router.push("/sign-up?next=/components/" + slug);
    if (data.error === "upgrade_required") return openProGate();
    if (!res.ok || !data.codeUrl) return setNote("Couldn’t copy");
    await navigator.clipboard.writeText(await (await fetch(data.codeUrl)).text()).catch(() => {});
    pushRecent(slug);
    window.dispatchEvent(new Event("fu-usage"));
    setNote("Code copied");
  }

  return (
    <div className="flex flex-col gap-1.5">
      <button onClick={copy} className="btn-ink w-full !justify-start !px-3">
        <Icon name="code" size={15} /> {note ?? (fw === "vue" ? "Copy Vue code" : style === "tailwind" ? "Copy React code (Tailwind)" : "Copy React code")}
      </button>
      {!compact && (
        <button onClick={() => setOpen((o) => !o)} className="flex h-8 w-full items-center gap-2 rounded-full bg-chip px-3 text-[13px] hover:bg-chip-2" aria-expanded={open}>
          <Icon name="code" size={15} /> {open ? "Hide code" : "View code"}
        </button>
      )}
      {!compact && (
        <p className="mt-1 text-[12px] leading-snug text-mute">
          Uses <Link href="/icons" className="underline underline-offset-2">Ingot Icons</Link>.
        </p>
      )}
      {open && locked && (
        <div className="card mt-2 p-3 text-[13px] leading-snug">
          <p className="font-medium">This component is in a Pro system</p>
          <p className="mt-1 text-mute">Its code is included in Pro, Team and Lifetime. The live preview above is free to explore.</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => openProGate()} className="btn-ink">
              Get Pro
            </button>
            {locked === "login_required" && (
              <Link href={"/sign-in?next=/components/" + slug} className="text-mute underline underline-offset-2 hover:text-ink">
                Already bought? Log in
              </Link>
            )}
          </div>
        </div>
      )}
      {open && !locked && (
        <pre className="card mt-2 max-h-[420px] overflow-auto p-3 font-fu-mono text-[11.5px] leading-relaxed">
          <code>{code ?? "Loading…"}</code>
        </pre>
      )}
    </div>
  );
}
