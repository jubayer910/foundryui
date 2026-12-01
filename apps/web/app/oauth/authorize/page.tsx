import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { NOINDEX } from "@/lib/seo";
import { getSessionUser } from "@/lib/auth";
import { checkAuthorize } from "@/lib/oauth";
import { isPaid, planLabel } from "@/lib/plans";
import { IlloTile } from "@/components/site/illo";
import { ClientLogo } from "@/components/site/client-logo";
import { clientFromKeyName } from "@/components/site/connect-agent-config";
import { Icon } from "@/registry/components/icons";

export const metadata: Metadata = { title: "Connect your agent", robots: NOINDEX };

const flat = (sp: Record<string, string | string[] | undefined>) =>
  Object.fromEntries(Object.entries(sp).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v])) as Record<string, string | undefined>;

/** Where the agent will send the browser back to, in words a person can check. */
function returnsTo(uri: string) {
  try {
    const u = new URL(uri);
    if (u.protocol === "http:" || u.protocol === "https:") return u.host;
    return u.protocol.replace(":", "") + " app";
  } catch {
    return uri.slice(0, 60);
  }
}

/**
 * MCP OAuth approve screen (lib/oauth.ts). The agent opens this page in the browser; the person logs in if
 * needed (email code, Google or GitHub, then back here via ?next=) and presses Approve or Cancel.
 * The form posts to /api/oauth/authorize, which answers with a redirect to the agent.
 */
export default async function Authorize({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const q = flat(await searchParams);
  const check = await checkAuthorize(q);
  if (!check.ok && "redirect" in check) redirect(check.redirect);
  if (!check.ok) {
    return (
      <div className="mx-auto max-w-[380px] pt-12 lg:pt-20">
        <h1 className="page-title">This connection can’t go ahead</h1>
        <p className="page-sub mt-1">{check.fatal}</p>
        <p className="mt-6 text-[13px] text-mute">
          You can also connect with an API key instead: <Link href="/mcp#connect" className="font-medium text-ink underline underline-offset-2">Connect your agent</Link>.
        </p>
      </div>
    );
  }
  const { req } = check;
  const user = await getSessionUser();
  const here = "/oauth/authorize?" + new URLSearchParams(Object.entries(q).filter((e): e is [string, string] => typeof e[1] === "string")).toString();
  if (!user) redirect("/sign-in?next=" + encodeURIComponent(here));

  const client = clientFromKeyName(req.client.name);
  const paid = isPaid(user.plan);
  const hidden: [string, string][] = [
    ["client_id", req.client.id],
    ["redirect_uri", req.redirectUri],
    ["state", req.state],
    ["code_challenge", req.challenge],
    ["code_challenge_method", "S256"],
    ["response_type", "code"],
    ["resource", req.resource ?? ""],
  ];
  return (
    <div className="mx-auto max-w-[380px] pt-12 lg:pt-20">
      <IlloTile scene="plug" label="An AI agent plugged into the Ingot UI library" className="mb-6 h-[130px]" />
      <h1 className="page-title flex items-center gap-2">
        {client && <ClientLogo id={client} size={22} />}
        Connect {req.client.name}?
      </h1>
      <p className="page-sub mt-1">It will use the Ingot UI library as <span className="font-medium text-ink">{user.email}</span>.</p>

      <ul className="mt-5 flex flex-col gap-2.5 rounded-[10px] bg-tile p-4 text-[13px]">
        <li className="flex gap-2.5">
          <Icon name="layers" size={16} className="mt-0.5 shrink-0" />
          <span>Search and add components, charts, tokens and icons from every system on your plan.</span>
        </li>
        <li className="flex gap-2.5">
          <Icon name="chart-capsule" size={16} className="mt-0.5 shrink-0" />
          <span>
            Count its calls on your {planLabel(user.plan)} plan{paid ? " (unlimited)" : ": 50 MCP calls a day, shared with your API keys"}.
          </span>
        </li>
        <li className="flex gap-2.5">
          <Icon name="lock" size={16} className="mt-0.5 shrink-0" />
          <span>It can’t change your account, see your code or make payments.</span>
        </li>
      </ul>

      <form method="post" action="/api/oauth/authorize" className="mt-5 flex flex-col gap-2">
        {hidden.map(([k, v]) => (
          <input key={k} type="hidden" name={k} value={v} />
        ))}
        <button type="submit" name="decision" value="approve" className="btn-ink w-full justify-center">
          Approve
        </button>
        <button type="submit" name="decision" value="deny" className="btn-line w-full justify-center">
          Cancel
        </button>
      </form>

      <p className="mt-5 text-[12px] leading-relaxed text-mute">
        After you approve, the browser goes back to <span className="font-fu-mono text-ink-2">{returnsTo(req.redirectUri)}</span>. You can disconnect it any time in{" "}
        <Link href="/account?tab=keys" className="underline underline-offset-2">Account</Link>. Not you?{" "}
        <Link href={"/sign-in?next=" + encodeURIComponent(here)} className="underline underline-offset-2">Use another account</Link>
      </p>
    </div>
  );
}
