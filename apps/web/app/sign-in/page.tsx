import type { Metadata } from "next";
import Link from "next/link";
import { NOINDEX } from "@/lib/seo";
import { AuthPanel } from "@/components/site/auth-panel";
import { IlloTile } from "@/components/site/illo";
import { ed } from "@/lib/content/edit";
import { authProviders } from "@/lib/auth";
import { turnstileSiteKey } from "@/lib/auth-guard";

export const metadata: Metadata = { title: "Log in", robots: NOINDEX };

export default async function SignIn({ searchParams }: PageProps<"/sign-in">) {
  const sp = await searchParams;
  const next = typeof sp.next === "string" && sp.next.startsWith("/") && !sp.next.startsWith("//") ? sp.next : "/";
  const [providers, siteKey] = await Promise.all([authProviders(), turnstileSiteKey()]);
  return (
    <div className="mx-auto max-w-[360px] pt-12 lg:pt-20">
      <IlloTile scene="key" label="Your API key" className="mb-6 h-[130px]" />
      <h1 className="page-title" {...ed("signin.head.title")}>Log in to Ingot UI</h1>
      <p className="page-sub mb-6 mt-1" {...ed("signin.head.sub")}>Enter your email and we’ll send you a code. No password needed.</p>
      {sp.error === "social" && (
        <p role="alert" className="mb-4 rounded-[8px] bg-[#fdecea] px-3 py-2 text-[13px] text-[#a3261a]" {...ed("sign-in.that-sign-in-was-cancelled")}>
          That sign-in was cancelled or failed. Try again, or use your email.
        </p>
      )}
      <AuthPanel intent="sign-in" next={next} providers={providers} siteKey={siteKey} email={typeof sp.email === "string" ? sp.email.slice(0, 200) : undefined} />
      <p className="mt-6 text-center text-[13px] text-mute">
        New here? The same code creates your free account.{" "}
        <Link href={"/sign-up" + (next !== "/" ? "?next=" + encodeURIComponent(next) : "")} className="font-medium text-ink underline underline-offset-2" {...ed("sign-in.see-what-you-get")}>
          See what you get
        </Link>
      </p>
    </div>
  );
}
