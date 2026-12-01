"use client";
import { useEffect, useRef } from "react";

/*
 * Page-hero art in the home hero's language: isometric blocks drawn as thin vertical streaks, indigo and violet on
 * the tops, coral and orange down the sides, with particles rising off the top faces and a coral glow underneath.
 * Each page gets its own arrangement of blocks (bars for Charts, a grid of tiles for Icons, two linked blocks for
 * MCP and so on). Same motion as the hero: streaks shimmer in 8 groups, particles rise and fade. Paused off-screen,
 * drawn once and left still under prefers-reduced-motion.
 */

export type ArtShape = "components" | "templates" | "categories" | "charts" | "icons" | "mcp" | "compare" | "saved" | "pricing";

/** A block in world units: footprint x0..x1 by y0..y1, from z0 up to z1; k bevels the top like an ingot. */
type Box = { x: number; y: number; w: number; d: number; z?: number; h: number; k?: number };

const C = { indigo: [75, 85, 230], violet: [138, 92, 240], coral: [242, 112, 90], orange: [247, 154, 75], navy: [31, 42, 138] } as const;
type RGB = readonly [number, number, number];
const rgba = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

const grid = (n: number, m: number, s: number, gap: number, h: (i: number, j: number) => number, k = 0): Box[] =>
  Array.from({ length: n * m }, (_, q) => {
    const i = q % n, j = Math.floor(q / n);
    return { x: i * (s + gap), y: j * (s + gap), w: s, d: s, h: h(i, j), k };
  });

const SHAPES: Record<ArtShape, () => Box[]> = {
  // a 3 by 3 set of blocks of different heights: many parts, one system
  components: () => grid(3, 3, 64, 14, (i, j) => [52, 96, 70, 118, 60, 88, 74, 104, 46][j * 3 + i], 6),
  // a screen: a flat base with a sidebar strip, a wide chart card and two small cards raised on it
  templates: () => [
    { x: 0, y: 0, w: 300, d: 220, h: 16 },
    { x: 14, y: 14, w: 46, d: 192, z: 16, h: 12 },
    { x: 74, y: 14, w: 212, d: 96, z: 16, h: 34, k: 4 },
    { x: 74, y: 124, w: 100, d: 82, z: 16, h: 22, k: 4 },
    { x: 186, y: 124, w: 100, d: 82, z: 16, h: 52, k: 4 },
  ],
  // four floating layers, one per group of components
  categories: () => [0, 1, 2, 3].map((i) => ({ x: i * 10, y: -i * 10, w: 230, d: 170, z: i * 40, h: 14, k: 3 })),
  // a bar chart: six bars rising left to right
  charts: () => [58, 96, 78, 132, 116, 176].map((h, i) => ({ x: i * 58, y: 0, w: 42, d: 42, h, k: 3 })),
  // a 4 by 4 grid of small even tiles, like an icon set
  icons: () => grid(4, 4, 44, 14, (i, j) => ((i * 7 + j * 3) % 5 === 0 ? 58 : 34), 4),
  // your agent and our server, linked by a bridge
  mcp: () => [
    { x: 0, y: 0, w: 120, d: 120, h: 120, k: 10 },
    { x: 120, y: 44, w: 110, d: 32, z: 52, h: 16 },
    { x: 230, y: 0, w: 120, d: 120, h: 84, k: 10 },
  ],
  // two towers side by side, one taller
  compare: () => [
    { x: 0, y: 0, w: 130, d: 130, h: 170, k: 10 },
    { x: 170, y: 0, w: 130, d: 130, h: 104, k: 10 },
  ],
  // a stack of cards, each one a little further along
  saved: () => [0, 1, 2].map((i) => ({ x: i * 26, y: -i * 26, w: 190, d: 140, z: i * 30, h: 10, k: 2 })),
  // three ingots: two on the bottom, one on top
  pricing: () => [
    { x: 0, y: 0, w: 170, d: 84, h: 52, k: 14 },
    { x: 0, y: 100, w: 170, d: 84, h: 52, k: 14 },
    { x: 0, y: 50, w: 170, d: 84, z: 52, h: 52, k: 14 },
  ],
};

type Pt = [number, number];
type Seg = { x: number; y1: number; y2: number; g: number };
type Face = { segs: Seg[]; y0: number; y1: number; poly: Pt[] };
type Part = { left: Face; right: Face; top: Face };
type Dot = { x: number; base: number; h0: number; range: number; speed: number; size: number };

function build(shape: ArtShape) {
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const P = (x: number, y: number, z: number): Pt => [(x - y) * 0.866, (x + y) * 0.5 - z];
  // back to front, then bottom to top, so nearer blocks cover farther ones
  const boxes = SHAPES[shape]().sort((a, b) => a.x + a.y + a.w + a.d - (b.x + b.y + b.w + b.d) || (a.z ?? 0) - (b.z ?? 0));

  const fill = (poly: Pt[], step: number, len: [number, number], gap: number, keep: number): Face => {
    const xs = poly.map((p) => p[0]), ys = poly.map((p) => p[1]);
    const segs: Seg[] = [];
    for (let x = Math.min(...xs) + 0.6; x < Math.max(...xs); x += step) {
      // the polygon's vertical extent at this x (convex quads)
      const hits: number[] = [];
      for (let i = 0; i < poly.length; i++) {
        const a = poly[i], b = poly[(i + 1) % poly.length];
        if ((x >= a[0] && x <= b[0]) || (x >= b[0] && x <= a[0])) {
          if (a[0] === b[0]) hits.push(a[1], b[1]);
          else hits.push(a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]));
        }
      }
      if (hits.length < 2) continue;
      const lo = Math.max(...hits), hi = Math.min(...hits);
      let y = lo - rnd() * 3;
      while (y > hi + 1) {
        const y2 = Math.max(hi, y - (len[0] + rnd() * len[1]));
        if (rnd() < keep) segs.push({ x, y1: y, y2, g: Math.floor(rnd() * 8) });
        y = y2 - (1 + rnd() * gap);
      }
    }
    return { segs, y0: Math.min(...ys), y1: Math.max(...ys), poly };
  };

  const parts: Part[] = [];
  const dots: Dot[] = [];
  for (const b of boxes) {
    const z0 = b.z ?? 0, z1 = z0 + b.h, k = b.k ?? 0;
    const x0 = b.x, x1 = b.x + b.w, y0 = b.y, y1 = b.y + b.d;
    const top: Pt[] = [P(x0 + k, y0 + k, z1), P(x1 - k, y0 + k, z1), P(x1 - k, y1 - k, z1), P(x0 + k, y1 - k, z1)];
    const left: Pt[] = [P(x0, y1, z0), P(x1, y1, z0), P(x1 - k, y1 - k, z1), P(x0 + k, y1 - k, z1)];
    const right: Pt[] = [P(x1, y0, z0), P(x1, y1, z0), P(x1 - k, y1 - k, z1), P(x1 - k, y0 + k, z1)];
    parts.push({ left: fill(left, 2.1, [5, 24], 4, 1), right: fill(right, 2.1, [5, 24], 4, 0.92), top: fill(top, 2.1, [3, 12], 3, 0.85) });
    // particles rise off the top faces, more off bigger tops
    const n = Math.round((b.w * b.d) / 900);
    for (let i = 0; i < n; i++) {
      const u = x0 + k + (b.w - 2 * k) * rnd(), v = y0 + k + (b.d - 2 * k) * rnd();
      const [px, py] = P(u, v, z1);
      dots.push({ x: px, base: py, h0: -Math.log(1 - rnd() * 0.97) * 18, range: 16 + rnd() * 30, speed: 1 / (4 + rnd() * 4), size: rnd() > 0.85 ? 2 : 1.3 });
    }
  }
  // bounds of the drawing (particles add headroom above)
  const all = parts.flatMap((p) => [...p.left.poly, ...p.right.poly, ...p.top.poly]);
  const bx0 = Math.min(...all.map((p) => p[0])), bx1 = Math.max(...all.map((p) => p[0]));
  const by0 = Math.min(...all.map((p) => p[1])) - 30, by1 = Math.max(...all.map((p) => p[1]));
  return { parts, dots, bounds: { x0: bx0, x1: bx1, y0: by0, y1: by1 } };
}

export function StreakArt({ shape, className = "" }: { shape: ArtShape; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cv = canvas.current, box = wrap.current;
    if (!cv || !box) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const { parts, dots, bounds } = build(shape);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, visible = true;

    const fit = () => {
      const w = box.clientWidth, h = box.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      cv.style.width = w + "px";
      cv.style.height = h + "px";
      // fill most of the band's height, at most ~300px wide (170px on phones), centred near the right edge
      const phone = w < 640;
      const bw = bounds.x1 - bounds.x0, bh = bounds.y1 - bounds.y0;
      // never taller than ~200px, so tall bands (MCP) keep the art the same size as on the short ones
      const s = Math.min(Math.min(h * (phone ? 0.5 : 0.8), phone ? 130 : 200) / bh, (phone ? 170 : 300) / bw);
      const cx = phone ? w - 100 : w - Math.max(200, w * 0.18);
      const ox = cx - ((bounds.x0 + bounds.x1) / 2) * s;
      const oy = h - (phone ? 14 : h * 0.09) - bounds.y1 * s;
      ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * ox, dpr * oy);
      if (glow.current) {
        glow.current.style.left = cx + "px";
        glow.current.style.top = oy + bounds.y1 * s + "px";
        glow.current.style.width = bw * s * 1.5 + "px";
      }
    };

    const grad = (y0: number, y1: number, stops: [number, RGB, number][]) => {
      const g = ctx.createLinearGradient(0, y0, 0, y1);
      for (const [p, c, a] of stops) g.addColorStop(p, rgba(c, a));
      return g;
    };
    const sideStops: [number, RGB, number][] = [[0, C.indigo, 0.35], [0.3, C.violet, 0.85], [0.6, C.coral, 1], [1, C.orange, 1]];
    const topStops: [number, RGB, number][] = [[0, C.indigo, 0.2], [0.55, C.indigo, 0.6], [1, C.violet, 0.9]];

    const strokeFace = (f: Face, stops: [number, RGB, number][], base: number, t: number) => {
      ctx.strokeStyle = grad(f.y0, f.y1, stops);
      ctx.lineWidth = 1;
      ctx.lineCap = "round";
      for (let g = 0; g < 8; g++) {
        ctx.globalAlpha = base * (still ? 1 : 0.78 + 0.22 * Math.sin(t * 0.0011 + g * 0.9));
        ctx.beginPath();
        for (const s of f.segs) if (s.g === g) { ctx.moveTo(s.x, s.y1); ctx.lineTo(s.x, s.y2); }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };
    const cover = (f: Face) => {
      // paper behind each face so nearer blocks hide the streaks of the ones behind
      ctx.beginPath();
      f.poly.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.fill();
    };

    const draw = (t: number) => {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.restore();
      for (const p of parts) {
        ctx.fillStyle = "rgba(252,251,248,0.9)";
        cover(p.left);
        cover(p.right);
        cover(p.top);
        strokeFace(p.left, sideStops, 0.72, t);
        strokeFace(p.right, sideStops, 0.55, t + 200);
        strokeFace(p.top, topStops, 0.6, t + 400);
      }
      ctx.fillStyle = rgba(C.indigo, 0.75);
      for (const d of dots) {
        const rise = still ? 0 : ((t * 0.001 * d.speed + d.h0 / 60) % 1) * d.range;
        ctx.globalAlpha = still ? 0.8 : Math.max(0, 1 - rise / d.range) * 0.8;
        ctx.fillRect(d.x, d.base - d.h0 - rise, d.size, d.size);
      }
      ctx.globalAlpha = 1;
    };

    const loop = (t: number) => {
      draw(t);
      if (visible) raf = requestAnimationFrame(loop);
    };
    fit();
    if (still) draw(0);
    else raf = requestAnimationFrame(loop);

    const ro = new ResizeObserver(() => { fit(); if (still) draw(0); });
    ro.observe(box);
    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (!still && visible && !was) raf = requestAnimationFrame(loop);
    });
    io.observe(box);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [shape]);

  return (
    <div ref={wrap} aria-hidden="true" className={"pointer-events-none absolute inset-0 overflow-hidden " + className}>
      {/* coral glow and a soft navy shadow under the blocks, placed by fit() */}
      <div ref={glow} className="absolute h-[90px] -translate-x-1/2 -translate-y-1/2">
        <div className="hero-glow-soft absolute inset-0 rounded-[50%] blur-[34px]" style={{ background: "radial-gradient(closest-side, rgba(242,112,90,.6), rgba(247,154,75,.28) 60%, rgba(247,154,75,0))" }} />
        <div className="absolute inset-x-[8%] top-1/2 h-[40px] rounded-[50%] blur-[20px]" style={{ background: "radial-gradient(closest-side, rgba(31,42,138,.16), rgba(31,42,138,0))" }} />
      </div>
      <canvas ref={canvas} className="absolute inset-0" />
    </div>
  );
}
