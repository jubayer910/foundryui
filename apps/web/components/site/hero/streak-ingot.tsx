"use client";
import { useEffect, useRef } from "react";

/*
 * Home hero background: an isometric ingot made of thin vertical streaks, indigo at the top dissolving into
 * particles, coral at the base. Same geometry and colours as the Figma frame "Hero · 2 · Ingot of streaks"
 * (UwaYzhrLo0wwH61PauTGSw, node 18:12432), drawn on one canvas in a 1440 × 709 design space.
 * Motion: streaks shimmer in 8 groups, particles rise and fade, the base glow breathes (CSS); it does not follow the cursor. Paused off-screen, 30 fps, paths built once; drawn once and left still under prefers-reduced-motion.
 */

const DW = 1440;
const DH = 709;
const C = { indigo: [75, 85, 230], violet: [138, 92, 240], coral: [242, 112, 90], orange: [247, 154, 75], navy: [31, 42, 138] } as const;
// Dark theme: same hues lifted so the streaks and particles read on the near-black hero (navy particles turn periwinkle)
const C_DARK = { indigo: [128, 138, 255], violet: [168, 132, 255], coral: [255, 128, 104], orange: [255, 172, 96], navy: [176, 186, 255] } as const;
const isDark = () => typeof document !== "undefined" && document.documentElement.dataset.theme === "dark";
type RGB = readonly [number, number, number];
const rgba = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

type Seg = { x: number; y1: number; y2: number; g: number };
type Dot = { x: number; base: number; h0: number; range: number; speed: number; size: number };

function build() {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const W = 200, D = 110, H = 100, K = 20, CX = 720, CY = 722;
  const P = ([x, y, z]: [number, number, number]): [number, number] => [CX + (x - y) * 0.866, CY + (x + y) * 0.5 - z];
  const L = P([-W, D, 0]), F = P([W, D, 0]), R = P([W, -D, 0]);
  const TL = P([-W + K, D - K, H]), TB = P([-W + K, -D + K, H]), TR = P([W - K, -D + K, H]), TF = P([W - K, D - K, H]);
  const interp = (pts: [number, number][], x: number) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      if (x >= a[0] && x <= b[0]) return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]);
    }
    return null;
  };
  const lower = [L, F, R], upper = [L, TL, TB, TR, R], front = [L, TL, TF, TR, R];
  const faces: Seg[] = [], tops: Seg[] = [];
  for (let x = L[0] + 1; x < R[0]; x += 2.1) {
    const yb = interp(lower, x)!, yf = interp(front, x)!, yt = interp(upper, x)!;
    let y = yb - rnd() * 4;
    while (y > yf + 2) {
      const y2 = Math.max(yf, y - (6 + rnd() * 34));
      faces.push({ x, y1: y, y2, g: Math.floor(rnd() * 8) });
      y = y2 - (1 + rnd() * 5);
    }
    y = yf - 1;
    while (y > yt + 1) {
      const y2 = Math.max(yt, y - (4 + rnd() * 16));
      if (rnd() > 0.15) tops.push({ x, y1: y, y2, g: Math.floor(rnd() * 8) });
      y = y2 - (1 + rnd() * 4);
    }
  }
  const dots: Dot[] = [];
  for (let i = 0; i < 300; i++) {
    const x = L[0] + 20 + (R[0] - L[0] - 40) * rnd();
    const base = interp(upper, Math.min(Math.max(x, L[0] + 1), R[0] - 1)) ?? TB[1];
    dots.push({ x, base, h0: -Math.log(1 - rnd() * 0.97) * 26, range: 20 + rnd() * 40, speed: 1 / (4 + rnd() * 4), size: rnd() > 0.85 ? 2 : 1.3 });
  }
  return { faces, tops, dots };
}

/**
 * `size` fixes the drawing scale (e.g. 0.5) and puts the ingot on the right instead of the centre, for short bands
 * such as the signed-in welcome strip. The hero leaves it unset.
 */
export function StreakIngot({ className = "", size }: { className?: string; size?: number }) {
  const wrap = useRef<HTMLDivElement>(null);
  const glows = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvas.current, box = wrap.current;
    if (!cv || !box) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const { faces, tops, dots } = build();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, visible = true, scale = 1, ox = 0, oy = 0;

    const fit = () => {
      const w = box.clientWidth, h = box.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      cv.style.width = w + "px";
      cv.style.height = h + "px";
      // keep the ingot readable on phones; anchor the design's bottom edge to the hero's bottom edge
      // phones get a smaller ingot tucked into the bottom-right corner of the band
      const band = size ? (w < 640 ? size * 0.6 : size) : 0;
      scale = band || Math.max(w / DW, Math.min(1, 0.62));
      // centred in the hero; in a band, the ingot's centre sits near the right edge and the glows follow it
      const cx = band ? (w < 640 ? w - 95 : w - Math.max(190, w * 0.18)) : w / 2;
      ox = cx - (DW / 2) * scale;
      if (glows.current && band) glows.current.style.transform = `translateX(${cx - w / 2}px) scale(${band / 0.62})`;
      oy = h - DH * scale;
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * ox, dpr * oy);
    };

    const grad = (y0: number, y1: number, stops: [number, RGB, number][]) => {
      const g = ctx.createLinearGradient(0, y0, 0, y1);
      for (const [p, c, a] of stops) g.addColorStop(p, rgba(c, a));
      return g;
    };
    const facesGrad = (P: typeof C | typeof C_DARK) => grad(578, 875, [[0, P.indigo, 0.05], [0.12, P.indigo, 0.45], [0.26, P.violet, 0.9], [0.42, P.coral, 1], [1, P.orange, 1]]);
    const topsGrad = (P: typeof C | typeof C_DARK) => grad(489, 756, [[0, P.indigo, 0.1], [0.5, P.indigo, 0.6], [1, P.violet, 0.9]]);
    const dotsGrad = (P: typeof C | typeof C_DARK) => grad(403, 692, [[0, P.indigo, 0], [0.55, P.indigo, 0.45], [1, P.navy, 0.9]]);

    // one Path2D per shimmer group, built once: the loop then strokes 16 paths instead of walking ~thousands of segments 8× a frame
    const paths = (segs: Seg[]) => {
      const ps = Array.from({ length: 8 }, () => new Path2D());
      for (const s of segs) { ps[s.g].moveTo(s.x, s.y1); ps[s.g].lineTo(s.x, s.y2); }
      return ps;
    };
    const facePaths = paths(faces), topPaths = paths(tops);
    let grads: { dark: boolean; f: CanvasGradient; t: CanvasGradient; d: CanvasGradient } | null = null;
    const gradsFor = (dark: boolean) => {
      if (!grads || grads.dark !== dark) { const P = dark ? C_DARK : C; grads = { dark, f: facesGrad(P), t: topsGrad(P), d: dotsGrad(P) }; }
      return grads;
    };

    const strokeGroups = (ps: Path2D[], style: CanvasGradient, base: number, t: number) => {
      ctx.strokeStyle = style;
      ctx.lineWidth = 1;
      ctx.lineCap = "round";
      for (let g = 0; g < 8; g++) {
        ctx.globalAlpha = base * (still ? 1 : 0.78 + 0.22 * Math.sin(t * 0.0011 + g * 0.9));
        ctx.stroke(ps[g]);
      }
      ctx.globalAlpha = 1;
    };

    const draw = (t: number) => {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.restore();
      ctx.save();
      const dark = isDark();
      const G = gradsFor(dark);
      strokeGroups(facePaths, G.f, dark ? 0.9 : 0.7, t);
      strokeGroups(topPaths, G.t, dark ? 0.8 : 0.55, t + 400);
      ctx.fillStyle = G.d;
      for (const d of dots) {
        const rise = still ? 0 : ((t * 0.001 * d.speed + d.h0 / 60) % 1) * d.range;
        const y = d.base - d.h0 - rise;
        ctx.globalAlpha = still ? 1 : Math.max(0, 1 - rise / d.range);
        ctx.fillRect(d.x, y, d.size, d.size);
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    };

    // the shimmer is slow, so 30 fps looks the same and halves the main-thread time
    let last = -1e9;
    const loop = (t: number) => {
      if (t - last >= 32) { last = t; draw(t); }
      if (visible) raf = requestAnimationFrame(loop);
    };

    fit();
    if (still) {
      draw(0);
    } else {
      raf = requestAnimationFrame(loop);
    }

    const ro = new ResizeObserver(() => { fit(); if (still) draw(0); });
    const onTheme = () => { grads = null; if (still) draw(0); };
    window.addEventListener("ingot-theme", onTheme);
    ro.observe(box);
    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (!still && visible && !was) raf = requestAnimationFrame(loop);
    });
    io.observe(box);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("ingot-theme", onTheme);
      ro.disconnect();
      io.disconnect();
    };
  }, [size]);

  return (
    <div ref={wrap} aria-hidden="true" className={"pointer-events-none absolute inset-0 overflow-hidden " + className}>
      {/* base shadow and coral glow, same placement as the Figma ellipses (design space 1440 × 709) */}
      <div ref={glows} className="absolute inset-0" style={size ? { transformOrigin: "50% 100%" } : undefined}>
      <div className="hero-glow absolute bottom-0 left-1/2 h-[130px] w-[min(680px,90%)] -translate-x-1/2 translate-y-[38%] rounded-[50%] blur-[40px]" style={{ background: "radial-gradient(closest-side, rgba(242,112,90,.75), rgba(247,154,75,.35) 60%, rgba(247,154,75,0))", ...(size ? { translate: "none" } : null) }} />
      <div className="streak-shadow absolute bottom-0 left-1/2 h-[60px] w-[min(760px,95%)] -translate-x-1/2 translate-y-[60%] rounded-[50%] blur-[24px]" style={{ background: "radial-gradient(closest-side, rgba(31,42,138,.22), rgba(31,42,138,0))" }} />
      </div>
      <canvas ref={canvas} className="absolute inset-0" />
    </div>
  );
}
