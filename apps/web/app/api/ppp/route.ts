import { getSettings } from "@/lib/settings";
import { countryFrom, pppOffer } from "@/lib/ppp";

// The visitor's regional pricing offer (lib/ppp.ts) for client parts like the top bar. Per visitor: never cached
// by a shared cache, and it says only the country and percent, never the Creem code.
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const devPpp = process.env.NODE_ENV !== "production" ? new URL(req.url).searchParams.get("ppp") : null;
  const offer = pppOffer((await getSettings()).ppp, countryFrom(req.headers, devPpp));
  return Response.json({ offer }, { headers: { "cache-control": "private, no-store" } });
}
