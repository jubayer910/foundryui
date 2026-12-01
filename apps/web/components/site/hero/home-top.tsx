"use client";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { useViewer } from "@/lib/viewer";
import { useLibrary } from "@/lib/local-library";
import { StreakIngot } from "./streak-ingot";
import { ClientLogo } from "../client-logo";
import { CLIENTS } from "../connect-agent-config";

/**
 * Top of the home page. Signed-out visitors (and Google, since the page is prerendered) get the full marketing hero
 * passed in as children. Someone who already has an account gets a short "Welcome back" strip with the links they
 * actually use, so the library starts right under it.
 */
export function HomeTop({ children }: { children: ReactNode }) {
  const { me, signedIn } = useViewer();
  if (!signedIn) return <>{children}</>;
  return <WelcomeStrip name={me?.name ?? ""} paid={me?.paid} agent={me?.agent} />;
}

function WelcomeStrip({ name, paid, agent }: { name: string; paid?: boolean; agent?: boolean }) {
  const saved = useLibrary("saved").length;
  const recent = useLibrary("recent").length;
  const first = name.trim().split(/\s+/)[0] || "";
  const [deal, setDeal] = useState<number | null>(null);
  useEffect(() => {
    if (paid !== false) return;
    let alive = true;
    fetch("/api/site")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { deal?: { price: number } | null } | null) => alive && setDeal(d?.deal?.price ?? null))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [paid]);
  const kept = saved + recent;

  return (
    // same warm paper, grain and streak ingot as the full hero, cut down to one short band
    <section aria-labelledby="home-title" className="hero-paper relative isolate -mx-4 -mt-4 overflow-hidden border-b border-black/[.06] sm:-mx-6 lg:-mt-5">
      <StreakIngot size={0.5} className="-z-10" />

      <div className="relative px-4 py-7 sm:px-6 sm:py-8">
        {deal ? (
          <Link href="/pricing#lifetime-h" className="hero-eyebrow">
            Lifetime deal, every system for life <span className="pr-2 text-[#4b55e6]">${deal}</span>
          </Link>
        ) : agent === false ? (
          // only until their agent has reached our MCP once; after that the invite is noise
          <Link href="/mcp" className="hero-eyebrow">
            <span>Connect your AI agent</span>
            <span className="hero-eyebrow-logos">
              {CLIENTS.map((c) => (
                <span key={c.id} className="hero-eyebrow-logo" title={c.name}>
                  <ClientLogo id={c.id} size={13} />
                </span>
              ))}
            </span>
          </Link>
        ) : null}

        <h1 id="home-title" className={"hero-title !text-[30px] sm:!text-[34px] " + (deal || agent === false ? "mt-3" : "")}>
          {first ? `Welcome back, ${first}` : "Welcome back"}
        </h1>
        <p className="mt-2 max-w-[460px] text-pretty text-[15px] leading-[1.5] text-black/[.66]">
          {agent
            ? "Your agent is connected. Ask it for a screen, or pick a component below."
            : kept
              ? "Pick up where you left off, or find the next component."
              : "Find a component, copy it, or let your agent build the screen."}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-1.5">
          <Link href="#library" className="hero-btn hero-btn-ink !h-10">
            Browse components
          </Link>
          {kept > 0 && (
            <Link href="/saved" className="hero-btn hero-btn-line !h-10">
              Saved and recent <span className="font-medium text-black/45 tabular-nums">{kept}</span>
            </Link>
          )}
          {deal && agent === false ? (
            <Link href="/mcp" className="hero-btn hero-btn-line !h-10">
              Connect your agent
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
