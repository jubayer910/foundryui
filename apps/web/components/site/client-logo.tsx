import type { ClientId } from "./connect-agent-config";

/**
 * The AI clients' own logos, shown next to their names so people recognise their tool at a glance.
 * Files in public/logos: Claude and Codex marks from the LobeHub AI brand icons, Cursor's cube,
 * and the VS Code mark from Microsoft's brand download (code.visualstudio.com/brand).
 */
const SRC: Record<ClientId, string> = {
  claude: "/logos/claude.svg",
  cursor: "/logos/cursor.svg",
  vscode: "/logos/vscode.svg",
  codex: "/logos/codex.svg",
};

/** Marks drawn in near-black, swapped for their white version when the site is in dark theme. */
const DARK_SRC: Partial<Record<ClientId, string>> = { cursor: "/logos/cursor-white.svg" };

export function ClientLogo({ id, size = 16, onDark = false, className = "" }: { id: ClientId; size?: number; onDark?: boolean; className?: string }) {
  const img = (src: string, cls = "") => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} width={size} height={size} alt="" aria-hidden="true" className={"shrink-0 " + cls + " " + className} style={{ width: size, height: size }} />
  );
  const dark = DARK_SRC[id];
  if (!dark) return img(SRC[id]);
  if (onDark) return img(dark);
  // both in the page; CSS shows the one that fits the site theme (no flash, works in server components)
  return (
    <>
      {img(SRC[id], "theme-light-only")}
      {img(dark, "theme-dark-only")}
    </>
  );
}
