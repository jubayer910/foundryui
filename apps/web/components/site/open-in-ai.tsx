"use client";
import Link from "next/link";
import { useState } from "react";
import { CIcon } from "./chrome-icon";
import { ClientLogo } from "./client-logo";

/**
 * "Open in your AI tool" icons beside Preview / Code (owner 2026-12-20, from affectUI): one click copies a ready
 * prompt for this component and opens it in Claude, ChatGPT, Cursor or v0 with the prompt already filled in.
 * The prompt points the tool at the Ingot MCP (which checks the plan for Pro code) and at this page as a fallback.
 * MCP links to the setup page.
 */
const V0 = "M14.066 6.028v2.22h5.729q.075-.001.148.005l-5.853 5.752a2 2 0 0 1-.024-.309V8.247h-2.353v5.45c0 2.322 1.935 4.222 4.258 4.222h5.675v-2.22h-5.675q-.03 0-.059-.003l5.729-5.629q.006.082.006.166v5.465H24v-5.465a4.204 4.204 0 0 0-4.205-4.205zM0 8.245l8.28 9.266c.839.94 2.396.346 2.396-.914V8.245H8.19v5.44l-4.86-5.44Z";

type Tool = { id: string; name: string; url: (q: string) => string; logo: React.ReactNode };
const TOOLS: Tool[] = [
  { id: "claude", name: "Claude", url: (q) => "https://claude.ai/new?q=" + q, logo: <ClientLogo id="claude" size={15} /> },
  {
    id: "chatgpt",
    name: "ChatGPT",
    url: (q) => "https://chatgpt.com/?q=" + q,
    // eslint-disable-next-line @next/next/no-img-element
    logo: <img src="/logos/chatgpt.svg" width={15} height={15} alt="" aria-hidden="true" className="size-[15px] [:root[data-theme=dark]_&]:invert" />,
  },
  { id: "cursor", name: "Cursor", url: (q) => "https://cursor.com/link/prompt?text=" + q, logo: <ClientLogo id="cursor" size={15} /> },
  {
    id: "v0",
    name: "v0",
    url: (q) => "https://v0.app/chat?q=" + q,
    logo: (
      <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden="true" fill="currentColor">
        <path d={V0} />
      </svg>
    ),
  },
];

export function OpenInAi({ slug, name, systemName, category, url }: { slug: string; name: string; systemName: string; category: string; url: string }) {
  const [done, setDone] = useState<string | null>(null);
  const prompt = `Add the "${name}" component (${category.toLowerCase()}, ${systemName} design system) from Ingot UI to my React project.

Use the Ingot UI MCP (https://ingotui.com/mcp): call get_component_code with slug "${slug}" and write the file to the path it returns. Keep the code as it is, use the --fu-* tokens for anything new, and run audit_ui when you're done.

Component page: ${url}`;
  const open = (t: Tool) => {
    navigator.clipboard?.writeText(prompt).catch(() => {});
    window.open(t.url(encodeURIComponent(prompt)), "_blank", "noopener,noreferrer");
    setDone(t.id);
    setTimeout(() => setDone(null), 1600);
  };
  return (
    <div role="group" aria-label="Open in your AI tool" className="flex items-center gap-0.5 rounded-full bg-chip p-0.5">
      {TOOLS.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => open(t)}
          aria-label={`Copy prompt and open in ${t.name}`}
          title={done === t.id ? "Prompt copied" : `Open in ${t.name}`}
          className="grid size-7 place-items-center rounded-full text-ink transition-colors hover:bg-card"
        >
          {done === t.id ? <CIcon name="copy" size={14} /> : t.logo}
        </button>
      ))}
      <Link href="/mcp" title="Connect the Ingot UI MCP server" className="flex h-7 items-center rounded-full px-2 text-[12px] font-medium text-ink transition-colors hover:bg-card">
        MCP
      </Link>
    </div>
  );
}
