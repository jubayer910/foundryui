import PRICING_ICONS from "@/components/site/pricing-icons.json";
import { CIcon } from "@/components/site/chrome-icon";
import { edv } from "@/lib/content/edit";

export type Point = { t: string; tip?: string };

/** The icon that says what a feature line is about (Hugeicons, stroke 1.5); picked from its words so admin edits keep one. */
const FEATURE_ICONS: [RegExp, keyof typeof PRICING_ICONS][] = [
  [/everything in (pro|lifetime)/i, "infinity-01"],
  [/everything in free/i, "plus-sign-circle"],
  [/future (one|system)/i, "rocket-01"],
  [/update/i, "refresh"],
  [/loopo/i, "paint-board"],
  [/design systems|\bsystems\b/i, "layers-01"],
  [/\bv0\b/i, "link-square-01"],
  [/login|key\b/i, "key-01"],
  [/react|components in/i, "react"],
  [/template/i, "layout-01"],
  [/figma/i, "figma"],
  [/icons/i, "shapes"],
  [/mcp for your|ai agent/i, "ai-brain-01"],
  [/mcp|cli/i, "command-line"],
  [/light and dark/i, "theme"],
  [/personal|learning/i, "book-open-02"],
  [/chart/i, "chart-line-data-01"],
  [/commercial/i, "briefcase-01"],
  [/every week|new components/i, "calendar-03"],
  [/support/i, "mail-01"],
  [/saved/i, "user-account"],
  [/refund/i, "money-receive-square"],
  [/seat|people/i, "user-multiple"],
];
/** Every shape gets pathLength="1", so CSS can draw the stroke on from 0 to 1 whatever its real length. */
const DRAWABLE = Object.fromEntries(Object.entries(PRICING_ICONS).map(([k, v]) => [k, (v as string).replace(/<(path|circle|rect|line|polyline|polygon|ellipse)\b/g, '<$1 pathLength="1"')])) as Record<keyof typeof PRICING_ICONS, string>;
function featureIcon(t: string) {
  const hit = FEATURE_ICONS.find(([re]) => re.test(t));
  return hit?.[1] ?? "sparkles";
}

/**
 * One feature line: the feature's own icon in a tinted tile (neutral on Free, indigo on Pro, coral on Lifetime,
 * white on the dark Lifetime card), the words (editable in admin → Pages), and an ⓘ that shows a short
 * explanation on hover, focus or tap. Hovering this one line plays its icon's own motion, acted out from what the
 * icon means (globals.css .ficon[data-icon]); the rest of the card stays still, and so does reduced motion.
 */
export function FeatureLi({ pt, tone, dark = false }: { pt: Point; tone: "free" | "pro" | "lifetime"; dark?: boolean }) {
  const tile = dark ? "bg-[#fff]/12 text-[#fff]" : tone === "lifetime" ? "bg-[#f2705a]/15 text-[#e0563d]" : tone === "pro" ? "bg-[#4b55e6]/12 text-[#4b55e6]" : "bg-chip text-ink-2";
  const n = featureIcon(pt.t);
  return (
    <li className={"fli relative flex items-center gap-3 text-[13px] leading-[1.4] " + (dark ? "text-[#fff]/85" : "")}>
      <span className={"ficon relative flex size-7 shrink-0 items-center justify-center rounded-[8px] " + tile} data-icon={n} data-dark={dark || undefined} aria-hidden="true">
        <svg viewBox="0 0 24 24" width={15} height={15} data-icon={n} dangerouslySetInnerHTML={{ __html: DRAWABLE[n] }} />
      </span>
      <span className="min-w-0">
        <span {...edv("pricing", pt.t)}>{pt.t}</span>
        {pt.tip && (
          <span className="group ml-1 inline-flex align-[-3px] sm:relative">
            <button type="button" aria-label={"About: " + pt.t} className={dark ? "text-[#fff]/45 hover:text-[#fff] focus-visible:text-[#fff]" : "text-faint hover:text-ink focus-visible:text-ink"}>
              <CIcon name="info-circle" size={14} />
            </button>
            <span role="tooltip" className={"pointer-events-none invisible absolute bottom-full left-0 right-0 z-20 mb-1.5 rounded-[8px] px-2.5 py-2 text-[12px] leading-snug opacity-0 shadow-lg transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 sm:left-1/2 sm:right-auto sm:w-[220px] sm:-translate-x-1/2 " + (dark ? "bg-[#fff] text-[#111]" : "bg-ink text-white")}>
              <span {...edv("pricing.tip", pt.tip)}>{pt.tip}</span>
            </span>
          </span>
        )}
      </span>
    </li>
  );
}

