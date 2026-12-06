"use client";
import { useEffect, useState, createContext, useContext } from "react";
import dark from "./dark-previews.json";
import darkThumbs from "./dark-thumbs.json";
import { staticHtml } from "./static-html";

export type PreviewMode = "light" | "dark";
const DARK = dark as Record<string, boolean>;

/** True when the component has a QA-passed dark preview (<slug>.dark.html, listed in lib/dark-previews.json). */
export const hasDarkPreview = (slug: string) => DARK[slug] === true;

const THUMBS = darkThumbs as Record<string, string>;
/** Dark picture for components that have no code yet (their light card is a picture too). */
export const darkThumb = (slug: string) => THUMBS[slug] as string | undefined;

/** Preview page for a slug in a mode; falls back to the light page when no dark one exists yet. */
export const previewSrc = (system: string, slug: string, mode: PreviewMode) =>
  staticHtml(`/library-preview/${system}/${slug}${mode === "dark" && hasDarkPreview(slug) ? ".dark" : ""}.html`);

/** The site theme (light | dark), kept in sync with the theme switch. */
export function useSiteTheme(): PreviewMode {
  const [t, setT] = useState<PreviewMode>("light");
  useEffect(() => {
    const read = () => setT(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    read();
    const on = () => read();
    window.addEventListener("ingot-theme", on);
    return () => window.removeEventListener("ingot-theme", on);
  }, []);
  return t;
}

/** Optional override for a group of previews (the library's Light / Dark filter). null = follow the site theme. */
export const PreviewModeContext = createContext<PreviewMode | null>(null);

/** The mode previews should render in: the nearest override, else the site theme. */
export function usePreviewMode(): PreviewMode {
  const site = useSiteTheme();
  return useContext(PreviewModeContext) ?? site;
}
