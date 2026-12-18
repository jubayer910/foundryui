import { useId } from "react";

/**
 * Glass app-icon logos for every system (owner brief, 2026-12-04): a blurred mesh gradient in the system's
 * colours, the system's own mark (or its first letter when it has none) as frosted glass on top, with a soft
 * shadow under the mark and a light rim. Pure SVG, so it scales from the sidebar to a 1200px card.
 */

type Spec = { base: string; blobs: [string, number, number, number][]; shade: string; mark: (g: string) => React.ReactNode };

// blobs: [colour, cx, cy, r] on a 100 x 100 tile
const SPECS: Record<string, Spec> = {
  loopo: {
    base: "#ff5a2c",
    blobs: [["#ffc152", 22, 18, 34], ["#ff3b5c", 82, 30, 30], ["#ff7ab8", 70, 92, 34], ["#ff6a1f", 18, 86, 30]],
    shade: "#b3261a",
    // Loopo's mark is kept private: a stylish L from two rounded bars
    mark: (g) => (
      <>
        <rect x="31" y="24" width="15" height="52" rx="7.5" fill={g} />
        <rect x="31" y="61" width="38" height="15" rx="7.5" fill={g} opacity=".85" />
      </>
    ),
  },
  mailpulse: {
    base: "#7c53f9",
    blobs: [["#d06bff", 20, 20, 32], ["#5b7cff", 86, 24, 32], ["#ff79c6", 76, 90, 32], ["#9b6bff", 14, 84, 30]],
    shade: "#3d1fa3",
    // MailPulse: the soft cloud mark
    mark: (g) => <path d="M27 62c-5.5 0-9-4-9-8.5 0-4.2 3.2-7.6 7.3-8.2C26.6 37 32.5 31 40 31c3.7 0 7 1.5 9.4 3.8C51.6 31.9 55 30 59 30c6.6 0 12 5 12.6 11.5C77.6 42.4 82 47.2 82 53c0 5-3.6 9-9 9H27z" fill={g} />,
  },
  auton: {
    base: "#2563eb",
    blobs: [["#38c8ff", 18, 20, 32], ["#7a5cff", 86, 22, 30], ["#59a2ff", 76, 92, 34], ["#2fe0d0", 12, 86, 26]],
    shade: "#0f2f8f",
    // Auton: two overlapping discs, the front one solid, the back one a ring
    mark: (g) => (
      <>
        <circle cx="38" cy="50" r="15" fill="none" stroke={g} strokeWidth="6" />
        <circle cx="61" cy="50" r="18" fill={g} opacity=".9" />
      </>
    ),
  },
  axon: {
    base: "#10a38f",
    blobs: [["#3ee08a", 18, 18, 32], ["#1fb7d6", 86, 26, 30], ["#0f766e", 74, 92, 34], ["#b4f06a", 12, 88, 24]],
    shade: "#064d47",
    // Axon: the open A chevron with its cross bar
    mark: (g) => (
      <>
        <path d="M50 24c2.4 0 4.6 1.3 5.8 3.4l18 31.2c2.6 4.5-.6 10.1-5.8 10.1h-2.8L50 41.6 34.8 68.7H32c-5.2 0-8.4-5.6-5.8-10.1l18-31.2C45.4 25.3 47.6 24 50 24z" fill={g} />
        <rect x="40" y="62" width="27" height="10" rx="5" fill={g} opacity=".8" />
      </>
    ),
  },
  veriq: {
    base: "#4f46e5",
    blobs: [["#8b5cf6", 20, 20, 32], ["#38bdf8", 86, 22, 30], ["#f472b6", 78, 90, 30], ["#6366f1", 14, 86, 30]],
    shade: "#25207a",
    // Veriq: the round shield with its keyhole notch
    mark: (g) => <path d="M50 22c15.5 0 27 11.7 27 26.6 0 10.9-6.3 19.6-15.3 24.1-2.6 1.3-5.4-.8-5.4-3.7V56.5c4.2-2 7-5.6 7-9.8 0-5.9-5.9-10.2-13.3-10.2S36.7 40.8 36.7 46.7c0 4.2 2.8 7.8 7 9.8V69c0 2.9-2.8 5-5.4 3.7C29.3 68.2 23 59.5 23 48.6 23 33.7 34.5 22 50 22z" fill={g} />,
  },
  vantage: {
    base: "#e11d48",
    blobs: [["#ff7a45", 18, 20, 32], ["#c026d3", 86, 24, 30], ["#ff5c8a", 76, 92, 34], ["#8b5cf6", 12, 84, 26]],
    shade: "#7a0d26",
    // Vantage: three rising bars
    mark: (g) => (
      <>
        <rect x="26" y="52" width="13" height="24" rx="6.5" fill={g} opacity=".75" />
        <rect x="43.5" y="39" width="13" height="37" rx="6.5" fill={g} opacity=".88" />
        <rect x="61" y="24" width="13" height="52" rx="6.5" fill={g} />
      </>
    ),
  },
  montra: {
    base: "#4996fe",
    blobs: [["#7dd3fc", 20, 18, 32], ["#818cf8", 86, 26, 30], ["#5eead4", 74, 92, 32], ["#3b82f6", 12, 86, 28]],
    shade: "#14438f",
    // Montra: a ring holding a half disc
    mark: (g) => (
      <>
        <circle cx="50" cy="50" r="22" fill="none" stroke={g} strokeWidth="7" />
        <path d="M50 37a13 13 0 0 1 0 26z" fill={g} />
      </>
    ),
  },
  spendix: {
    base: "#2563eb",
    blobs: [["#22d3ee", 18, 20, 32], ["#34d399", 84, 86, 30], ["#6366f1", 86, 18, 28], ["#3b82f6", 14, 86, 30]],
    shade: "#0e2d84",
    // Spendix: the folded S of three offset pills
    mark: (g) => (
      <>
        <rect x="27" y="25" width="38" height="14" rx="7" fill={g} />
        <rect x="35" y="43" width="38" height="14" rx="7" fill={g} opacity=".82" />
        <rect x="27" y="61" width="38" height="14" rx="7" fill={g} opacity=".92" />
      </>
    ),
  },
  abotix: {
    base: "#1666f4",
    blobs: [["#8b5cf6", 20, 20, 32], ["#22d3ee", 86, 22, 28], ["#f0abfc", 78, 90, 32], ["#2563eb", 12, 86, 28]],
    shade: "#0b2f86",
    // Abotix: the starburst
    mark: (g) => (
      <g stroke={g} strokeWidth="4.2" strokeLinecap="round">
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI) / 6;
          const r1 = 9;
          const r2 = i % 2 ? 22 : 27;
          // rounded so the server and the browser print the same numbers
          const p = (n: number) => Math.round(n * 100) / 100;
          return <line key={i} x1={p(50 + r1 * Math.cos(a))} y1={p(50 + r1 * Math.sin(a))} x2={p(50 + r2 * Math.cos(a))} y2={p(50 + r2 * Math.sin(a))} />;
        })}
      </g>
    ),
  },
  vigil: {
    base: "#6742d5",
    blobs: [["#a78bfa", 20, 18, 32], ["#38bdf8", 86, 24, 28], ["#f472b6", 78, 90, 30], ["#4c1d95", 14, 86, 28]],
    shade: "#2e1a78",
    // Vigil: its own mark, three stacked discs
    mark: (g) => (
      <>
        <ellipse cx="50" cy="37" rx="27.5" ry="11" fill={g} opacity=".95" />
        <ellipse cx="50" cy="50" rx="27.5" ry="11" fill={g} opacity=".75" />
        <ellipse cx="50" cy="63" rx="27.5" ry="11" fill={g} opacity=".55" />
      </>
    ),
  },
  hue: {
    base: "#20b65a",
    blobs: [["#80d849", 22, 20, 32], ["#2aba58", 84, 26, 28], ["#a3e635", 76, 88, 30], ["#14532d", 16, 84, 28]],
    shade: "#0f5a2c",
    // Hue: its own mark, two discs side by side, the second one fainter
    mark: (g) => (
      <>
        <circle cx="37" cy="50" r="15" fill={g} />
        <circle cx="63" cy="50" r="15" fill={g} opacity=".55" />
      </>
    ),
  },
  nuvio: {
    base: "#232326",
    blobs: [["#7a5af5", 20, 18, 30], ["#4a6cf7", 86, 24, 28], ["#5c5b61", 78, 90, 32], ["#000000", 14, 86, 30]],
    shade: "#000000",
    // Nuvio: its own mark, an arrow leaving a rounded tile toward the top right
    mark: (g) => (
      <>
        <rect x="25" y="25" width="50" height="50" rx="13" fill={g} opacity=".55" />
        <path d="M40 60 L60 40 M45 40 H60 V55" fill="none" stroke={g} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
};

export const SYSTEM_LOGO_SLUGS = Object.keys(SPECS);

/** Decorative by default (the system's name is always written next to it); ids are per instance so two logos on a page never share defs. */
export function SystemLogo({ slug, size = 64, className }: { slug: string; size?: number; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const s = SPECS[slug];
  if (!s) return null;
  const id = "sl-" + slug + uid;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden="true">
      <defs>
        <clipPath id={id + "-c"}>
          <rect width="100" height="100" rx="26" />
        </clipPath>
        <filter id={id + "-b"} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="13" />
        </filter>
        <linearGradient id={id + "-g"} gradientUnits="userSpaceOnUse" x1="0" y1="22" x2="0" y2="78">
          <stop offset="0" stopColor="#fff" stopOpacity=".9" />
          <stop offset="1" stopColor="#fff" stopOpacity=".48" />
        </linearGradient>
        <linearGradient id={id + "-sheen"} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".28" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id={id + "-m"} x="-30%" y="-30%" width="160%" height="170%">
          {/* the soft shadow under the glass mark, tinted with the tile's own dark colour */}
          <feDropShadow dx="0" dy="3" stdDeviation="3.2" floodColor={s.shade} floodOpacity=".45" result="sh" />
          {/* a thin bright rim on the glass */}
          <feMorphology in="SourceAlpha" operator="erode" radius=".9" result="in" />
          <feComposite in="SourceAlpha" in2="in" operator="out" result="rim" />
          <feFlood floodColor="#fff" floodOpacity=".9" />
          <feComposite in2="rim" operator="in" result="rimc" />
          <feMerge>
            <feMergeNode in="sh" />
            <feMergeNode in="rimc" />
          </feMerge>
        </filter>
      </defs>
      <g clipPath={`url(#${id}-c)`}>
        <rect width="100" height="100" fill={s.base} />
        <g filter={`url(#${id}-b)`}>
          {s.blobs.map(([c, x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={c} />
          ))}
        </g>
        <rect width="100" height="100" fill={`url(#${id}-sheen)`} />
        <rect x=".5" y=".5" width="99" height="99" rx="25.5" fill="none" stroke="#fff" strokeOpacity=".22" />
      </g>
      <g filter={`url(#${id}-m)`}>{s.mark(`url(#${id}-g)`)}</g>
    </svg>
  );
}
