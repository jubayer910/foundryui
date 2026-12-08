import { NextResponse, type NextRequest } from "next/server";

/**
 * Home page split (owner 2026-12-08): signed-out visitors (and search engines) get the v4 marketing home at "/";
 * signed-in visitors keep the library home they had before. Optimistic check on the better-auth session cookie
 * only (no database call); both pages stay static. Runs on "/" alone.
 */
const SESSION = ["better-auth.session_token", "__Secure-better-auth.session_token"];

export function proxy(req: NextRequest) {
  // admin → Pages previews the visitor home while signed in: "/?view=visitor" skips the split
  if (req.nextUrl.searchParams.get("view") === "visitor") return NextResponse.next();
  if (SESSION.some((n) => req.cookies.has(n))) return NextResponse.rewrite(new URL("/home-signed-in", req.url));
  return NextResponse.next();
}

export const config = { matcher: "/" };
