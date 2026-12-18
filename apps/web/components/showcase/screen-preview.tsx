"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { Geist, JetBrains_Mono } from "next/font/google";
import type { ShowcaseScreen } from "./data";
import generated from "./generated.json";
import dark from "@/lib/dark-previews.json";
import { useSiteTheme } from "@/lib/preview-mode";
import { staticHtml } from "@/lib/static-html";
import { ensureFonts, loadMarkup } from "@/components/site/card-live";

// The generated screens use Geist (the systems' typeface); the site itself runs on Inter.
const geist = Geist({ subsets: ["latin"], variable: "--font-showcase-geist", preload: false, display: "swap" });
// Hue sets its numbers and ids in JetBrains Mono.
const jbMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-showcase-jbmono", preload: false, display: "swap" });

// One chunk per screen, fetched only when its preview comes near the viewport.
const LOADERS: Record<string, () => Promise<{ default: ComponentType }>> = {
  "loopo-analytics": () => import("./loopo-analytics"),
  "loopo-overview": () => import("./loopo-overview"),
  "veriq-secrets": () => import("./veriq-secrets"),
  "veriq-team-access": () => import("./veriq-team-access"),
  "mailpulse-analytics": () => import("./mailpulse-analytics"),
  "mailpulse-campaigns": () => import("./mailpulse-campaigns"),
  "auton-agents": () => import("./auton-agents"),
  "axon-analytics": () => import("./axon-analytics"),
  "vantage-home": () => import("./vantage-home"),
  "vantage-customers": () => import("./vantage-customers"),
  "montra-dashboard": () => import("./montra-dashboard"),
  "montra-spending": () => import("./montra-spending"),
  "spendix-team-spending": () => import("./spendix-team-spending"),
  "spendix-subscriptions": () => import("./spendix-subscriptions"),
  "abotix-overview": () => import("./abotix-overview"),
  "vigil-overview": () => import("./vigil-overview"),
  "hue-overview": () => import("./hue-overview"),
  "vigil-alerts": () => import("./vigil-alerts"),
  "vigil-live-cameras": () => import("./vigil-live-cameras"),
  "vigil-analytics": () => import("./vigil-analytics"),
  "hue-agents": () => import("./hue-agents"),
  "hue-simulations": () => import("./hue-simulations"),
  "hue-model-comparison": () => import("./hue-model-comparison"),
  "nuvio-campaigns": () => import("./nuvio-campaigns"),
};
const cache = new Map<string, ComponentType>();

// Dark mode: the screens are Figma hex values, so instead of recolouring them we show the screen's own dark
// version, the Figma template rendered in its Dark mode (public/library-preview/<sys>/<item>.dark.html).
const DARK_KEYS = Object.keys(dark as Record<string, boolean>).filter((k) => (dark as Record<string, boolean>)[k]);
function darkItem(screen: ShowcaseScreen): string | null {
  if (DARK_KEYS.includes(screen.slug)) return screen.slug;
  const g = generated.find((x) => x.slug === screen.slug);
  if (!g) return null;
  const tail = "-" + g.source.replace(":", "");
  return DARK_KEYS.find((k) => k.startsWith(g.system + "-") && k.endsWith(tail)) ?? null;
}

/** A full dashboard at its native size (e.g. 1440 px wide), scaled down to the width it gets.
 *  Fixed aspect ratio, so nothing moves when the screen arrives. Decorative: hidden from assistive tech. */
export function ScreenPreview({ screen, eager = false }: { screen: ShowcaseScreen; eager?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [near, setNear] = useState(eager);
  const [Screen, setScreen] = useState<ComponentType | null>(() => cache.get(screen.slug) ?? null);
  const theme = useSiteTheme();
  const darkSlug = theme === "dark" ? darkItem(screen) : null;
  const host = useRef<HTMLDivElement>(null);
  const sized = scale > 0;
  const [darkReady, setDarkReady] = useState<string | null>(null);

  // scale = available width / native width
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / screen.w));
    ro.observe(el);
    return () => ro.disconnect();
  }, [screen.w]);

  // load the code only when the preview is about to be seen
  useEffect(() => {
    if (near) return;
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "600px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [near]);

  // dark: copy the dark preview page's styles and markup into a shadow root (same as the library cards)
  useEffect(() => {
    if (!darkSlug || !near || !sized) return;
    let live = true;
    ensureFonts();
    loadMarkup(staticHtml(`/library-preview/${screen.system}/${darkSlug}.dark.html`))
      .then((markup) => {
        const h = host.current;
        if (!live || !h) return;
        const root = h.shadowRoot ?? h.attachShadow({ mode: "open" });
        root.innerHTML = markup + "<style>#c{padding:0!important;display:block!important}</style>";
        setDarkReady(darkSlug);
      })
      .catch(() => live && setDarkReady(null));
    return () => {
      live = false;
    };
  }, [darkSlug, near, sized, screen.system]);
  const showDark = !!darkSlug && darkReady === darkSlug;

  useEffect(() => {
    if (screen.kind !== "code" || !near) return;
    const hit = cache.get(screen.slug);
    if (hit) return setScreen(() => hit);
    setScreen(null);
    let live = true;
    LOADERS[screen.slug]?.().then((m) => {
      cache.set(screen.slug, m.default);
      if (live) setScreen(() => m.default);
    });
    return () => {
      live = false;
    };
  }, [screen.slug, screen.kind, near]);

  return (
    <div ref={box} className="relative w-full overflow-hidden bg-tile" style={{ aspectRatio: `${screen.w} / ${screen.h}` }} aria-hidden="true" inert>
      {darkSlug && scale > 0 && (
        <div
          ref={host}
          className="absolute left-0 top-0 z-[1] origin-top-left"
          style={{ width: screen.w, height: screen.h, transform: `scale(${scale})`, opacity: showDark ? 1 : 0, transition: "opacity .2s" }}
        />
      )}
      {showDark ? null : screen.kind === "image" && screen.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={screen.src} alt="" loading={eager ? "eager" : "lazy"} decoding="async" className="absolute inset-0 size-full object-cover object-top" />
      ) : (
        Screen &&
        scale > 0 && (
          <div
            data-system={screen.system}
            className={geist.variable + " " + jbMono.variable + " absolute left-0 top-0 origin-top-left"}
            style={{ width: screen.w, height: screen.h, transform: `scale(${scale})` }}
          >
            <Screen />
          </div>
        )
      )}
    </div>
  );
}
