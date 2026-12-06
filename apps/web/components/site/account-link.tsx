"use client";
import { HoverLink as Link } from "./hover-link";
import { useEffect, useState } from "react";
import { sharedJson } from "@/lib/shared-fetch";

type State = { name: string; image?: string | null } | null | undefined;

/**
 * Account button in the rail. Reads the session in the browser so the shared layout
 * never touches cookies on the server, which keeps public pages static and cacheable.
 */
export function AccountLink() {
  const [user, setUser] = useState<State>(undefined);
  const [admin, setAdmin] = useState(false);
  useEffect(() => {
    if (user) sharedJson<{ admin?: boolean }>("/admin/me").then((d) => setAdmin(!!d?.admin));
  }, [user]);
  useEffect(() => {
    // same /api/usage call as useViewer (shared), so the rail adds no session request of its own
    sharedJson<{ user?: { name?: string; image?: string | null } | null }>("/api/usage").then((d) => setUser(d?.user ? { name: d.user.name || "?", image: d.user.image ?? null } : null));
  }, []);
  if (user === undefined) return <span className="h-7 w-16" aria-hidden="true" />;
  if (user)
    return (
      <span className="flex items-center gap-1.5">
        {admin && (
          <Link href="/admin" className="pill !h-7 !px-2.5 !text-[12px]">
            Admin
          </Link>
        )}
        <Link href="/account" aria-label="Your account" className="flex size-7 items-center justify-center overflow-hidden rounded-full bg-ink text-[12px] font-medium text-white">
          {user.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={user.image} alt="" width={28} height={28} className="size-7 object-cover" />
          ) : (
            user.name.slice(0, 1).toUpperCase()
          )}
        </Link>
      </span>
    );
  return (
    <Link href="/sign-in" className="btn-line !h-7 !px-3 !font-normal">
      Log in
    </Link>
  );
}
