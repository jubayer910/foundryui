import type { Metadata } from "next";
import Link from "next/link";
import { NOINDEX } from "@/lib/seo";
import { AuthPanel } from "@/components/site/auth-panel";
import { Icon } from "@/registry/components/icons";
import { IlloTile } from "@/components/site/illo";
import { ed } from "@/lib/content/edit";
import { turnstileSiteKey } from "@/lib/auth-guard";
import { authProviders } from "@/lib/auth";

export const metadata: Metadata = { title: "Create account", robots: NOINDEX };

const GETS = ["Unlimited copies of every free component", "Saved items that follow you", "An API key for the MCP server and CLI", "The full Loopo system in Figma"];

export default async function SignUp({ searchParams }: PageProps<"/sign-up">) {
  const sp = await searchParams;
  const after = typeof sp.next === "string" && sp.next.startsWith("/") && !sp.next.startsWith("//") ? sp.next : "/";
  const [siteKey, providers] = await Promise.all([turnstileSiteKey(), authProviders()]);
  // Coming from "connect your agent" (MCP): say that, so the account has a reason.
  const agent = after.startsWith("/mcp");
  return (
    <div className="mx-auto grid max-w-[780px] gap-8 pt-10 md:grid-cols-[1fr_360px] lg:pt-20">
      <div className="order-2 md:order-1">
        <h1 className="page-title hidden md:block" {...(agent ? {} : ed("signup.head.title"))}>{agent ? "Connect your AI agent" : "Create your free account"}</h1>
        <p className="page-sub mt-1 hidden md:block" {...(agent ? {} : ed("signup.head.sub"))}>
          {agent ? "A free account gives your agent its API key. Takes 20 seconds, no card." : "Takes 20 seconds. No card, no password."}
        </p>
        <ul className="mt-5 flex flex-col gap-2.5">
          {GETS.map((g) => (
            <li key={g} className="flex items-start gap-2 text-[13px]">
              <Icon name="check" size={15} className="mt-0.5 shrink-0" />
              {g}
            </li>
          ))}
        </ul>
        <IlloTile scene="stack" label="The Loopo system, layer by layer" className="mt-8 hidden h-[170px] md:block" />
        <p className="mt-6 text-[13px] text-mute">
          Want to look around first?{" "}
          <Link href="/templates" className="font-medium text-ink underline underline-offset-2" {...ed("sign-up.browse-free-templates")}>
            Browse free templates
          </Link>
          , no account needed.
        </p>
      </div>
      <div className="order-1 md:order-2">
        <h1 className="page-title mb-1 md:hidden">{agent ? "Connect your AI agent" : "Create your free account"}</h1>
        <p className="page-sub mb-5 md:hidden" {...ed("sign-up.takes-20-seconds-no-card")}>Takes 20 seconds. No card, no password.</p>
        {sp.error === "social" && (
          <p role="alert" className="mb-4 rounded-[8px] bg-[#fdecea] px-3 py-2 text-[13px] text-[#a3261a]" {...ed("sign-up.that-sign-in-was-cancelled")}>
            That sign-in was cancelled or failed. Try again, or use your email.
          </p>
        )}
        <AuthPanel intent="sign-up" next={after} providers={providers} siteKey={siteKey} email={typeof sp.email === "string" ? sp.email.slice(0, 200) : undefined} />
        <p className="mt-5 text-center text-[13px] text-mute" {...ed("sign-up.already-have-an-account-use")}>
          Already have an account? Use the same email, the code logs you in.
        </p>
      </div>
    </div>
  );
}
