/**
 * Home v4 · "Real components" build-in loop (affectUI-style mini films).
 *
 * Works on any library preview without per-component code: once a card's shadow root holds the preview
 * markup (#c), it tags parts of the component by a few generic heuristics, then loops
 *   prime (parts at their start state) → build (~2s, staggered top-to-bottom / left-to-right) → hold 3.5s
 *   → quick reset (~0.3s) → build again …
 * only while the card is on screen. The start state lives entirely under `#c.la-on`, so removing that class
 * (stop, off-screen, teardown) always shows the untouched component. Numbers are restored to their exact text.
 *
 * What gets animated
 *  - SVG bars (tall filled shapes sharing a baseline) grow up from their bottom; wide ones grow from the left
 *  - SVG strokes of charts (lines, arcs) draw in (pathLength=1 + dashoffset); big fills (areas) fade in after
 *  - squarish charts with no bars (donuts, gauges, rings) sweep in with a conic mask
 *  - small chart marks (dots, markers) pop in last
 *  - HTML bars / progress fills (empty coloured divs) grow from the left or bottom
 *  - sibling groups of 3+ (rows, list items, table rows, tiles, chips) fade up 6px, staggered
 *  - the card's top-level blocks (header, body, footer) fade up in reading order
 *  - big numbers (≥ 20px, mostly digits) count up from 0
 * SVG shapes are wrapped in a bare <g> so the CSS transform never replaces their own transform attribute.
 */

import { claimCursorSlot, cursorDuration, findTouches, playCursor, type Touch, type Touches } from "./live-anim-cursor";

const EASE = "cubic-bezier(.22,1,.36,1)";
const HOLD = 3500;
const RESET = 300;

const STYLES = `
#c.la-on:not(.la-play) .la-f{opacity:0;transform:translateY(var(--la-y,6px))}
#c.la-on:not(.la-play) .la-o{opacity:0}
#c.la-on:not(.la-play) .la-p{opacity:0;transform:scale(.4)}
#c.la-on:not(.la-play) .la-by{transform:scaleY(0)}
#c.la-on:not(.la-play) .la-bx{transform:scaleX(0)}
#c.la-on:not(.la-play) .la-s{stroke-dashoffset:1}
#c.la-on:not(.la-play) .la-cn{--la-a:0deg}
#c.la-on:not(.la-play) :is(.la-f,.la-o,.la-p,.la-by,.la-bx){transition:opacity .26s ease,transform .26s ease}
#c.la-on:not(.la-play) .la-s{transition:stroke-dashoffset .26s ease}
#c.la-on:not(.la-play) .la-cn{transition:--la-a .26s ease}
#c.la-snap,#c.la-snap *{transition:none!important}
#c.la-on .la-s{stroke-dasharray:1 2}
#c.la-on .la-cn{-webkit-mask-image:conic-gradient(#000 var(--la-a),transparent 0);mask-image:conic-gradient(#000 var(--la-a),transparent 0)}
.la-p,.la-by,.la-bx{transform-box:fill-box}
.la-p{transform-origin:50% 50%}
svg .la-by{transform-origin:50% 100%}
svg .la-bx{transform-origin:0 50%}
#c.la-play .la-f{transition:opacity .55s ${EASE} var(--la-d,0ms),transform .7s ${EASE} var(--la-d,0ms)}
#c.la-play .la-o{transition:opacity .7s ${EASE} var(--la-d,0ms)}
#c.la-play .la-p{transition:opacity .4s ${EASE} var(--la-d,0ms),transform .5s ${EASE} var(--la-d,0ms)}
#c.la-play :is(.la-by,.la-bx){transition:transform .8s ${EASE} var(--la-d,0ms)}
#c.la-play .la-s{transition:stroke-dashoffset 1.1s cubic-bezier(.45,.05,.25,1) var(--la-d,0ms)}
#c.la-play .la-cn{transition:--la-a 1s cubic-bezier(.45,.05,.25,1) var(--la-d,0ms)}
`;

let sheet: CSSStyleSheet | null = null;
function getSheet() {
  if (!sheet) {
    sheet = new CSSStyleSheet();
    sheet.replaceSync(STYLES);
    try {
      // the conic sweep animates a typed angle; registration is document-wide (shadow trees ignore @property)
      (globalThis as unknown as { CSS: typeof window.CSS }).CSS.registerProperty({ name: "--la-a", syntax: "<angle>", inherits: false, initialValue: "360deg" });
    } catch {
      /* already registered */
    }
  }
  return sheet;
}

const SHAPES = "path,rect,circle,ellipse,polygon,polyline,line";
const NUM = /^(\s*[$€£¥+\-−]{0,2}\s*)(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?(\s*(?:%|[kKMB]|x|pts?)?\s*)$/;

type Box = { x: number; y: number; w: number; h: number };
type Count = { node: Text; text: string; pre: string; int: number; dec: number; comma: boolean; post: string; delay: number };

export type LiveAnim = { play: () => number; reset: () => void; prime: () => void; stop: () => void; touches: Touches };

/** Tag the component inside `c` and return a controller, or null when there is nothing to animate. */
export function setupLiveAnim(root: ShadowRoot, c: HTMLElement): LiveAnim | null {
  const s = getSheet();
  if (!root.adoptedStyleSheets.includes(s)) root.adoptedStyleSheets = [...root.adoptedStyleSheets, s];

  const cr = c.getBoundingClientRect();
  if (!cr.width || !c.offsetWidth) return null;
  const k = cr.width / c.offsetWidth; // the card's scale on screen
  c.style.setProperty("--la-y", (6 / Math.max(k, 0.2)).toFixed(1) + "px");

  // the card itself: skip single-child wrappers (the surface div, fixed-size inner frames)
  let card: Element = c;
  while (card.children.length === 1 && card.firstElementChild instanceof HTMLElement) card = card.firstElementChild;
  const CR = card.getBoundingClientRect();
  const H = CR.height || 1;
  const W = CR.width || 1;
  const box = (el: Element): Box => {
    const r = el.getBoundingClientRect();
    return { x: (r.left - CR.left) / k, y: (r.top - CR.top) / k, w: r.width / k, h: r.height / k };
  };
  const yDelay = (el: Element) => {
    const r = el.getBoundingClientRect();
    return 60 + Math.max(0, Math.min(1, (r.top - CR.top) / H)) * 650;
  };
  const xNorm = (el: Element) => Math.max(0, Math.min(1, (el.getBoundingClientRect().left - CR.left) / W));
  const ownTransform = (el: Element) => {
    const t = getComputedStyle(el).transform;
    return !!t && t !== "none";
  };

  let end = 0;
  const tag = (el: Element, cls: string, delay: number, dur: number) => {
    el.classList.add(cls);
    (el as HTMLElement).style.setProperty("--la-d", Math.round(delay) + "ms");
    end = Math.max(end, delay + dur);
  };
  /** SVG shapes keep their own transform attribute; animate a bare wrapper instead. */
  const wrap = (shape: Element) => {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    shape.parentNode?.insertBefore(g, shape);
    g.appendChild(shape);
    return g;
  };

  // ---- 1. top-level blocks and sibling groups (fade up)
  const faded = new Set<Element>();
  const blocks = [...card.children].filter((e) => !ownTransform(e));
  blocks.forEach((b) => {
    tag(b, "la-f", yDelay(b), 700);
    faded.add(b);
  });
  const groups = (el: Element) => {
    const kids = [...el.children].filter((e) => !(e instanceof SVGElement) && e.getBoundingClientRect().height > 0);
    if (kids.length >= 3) {
      const tagName = kids[0].tagName;
      const same = kids.filter((e) => e.tagName === tagName).length >= kids.length * 0.8;
      const rs = kids.map((e) => e.getBoundingClientRect());
      const vertical = rs.every((r, i) => i === 0 || r.top >= rs[i - 1].bottom - 2);
      const horizontal = rs.every((r, i) => i === 0 || r.left >= rs[i - 1].right - 2);
      if (same && (vertical || horizontal)) {
        const base = yDelay(kids[0]);
        let fresh = 0;
        kids.forEach((e, i) => {
          if (ownTransform(e) || faded.has(e)) return;
          tag(e, "la-f", base + Math.min(i, 8) * 55 + (vertical ? 0 : 40), 700);
          faded.add(e);
          fresh++;
        });
        if (fresh) return; // rows themselves don't stagger their cells again
      }
    }
    for (const e of el.children) if (!(e instanceof SVGElement)) groups(e);
  };
  groups(card);

  // ---- 2. HTML bars and progress fills: empty coloured divs
  const hBarParents = new Set<Element>();
  for (const el of card.querySelectorAll("div")) {
    if (el.childElementCount || el.textContent?.trim() || ownTransform(el)) continue;
    const st = getComputedStyle(el);
    const painted = (st.backgroundColor && st.backgroundColor !== "rgba(0, 0, 0, 0)" && st.backgroundColor !== "transparent") || st.backgroundImage !== "none";
    if (!painted) continue;
    const b = box(el);
    if (Math.min(b.w, b.h) < 2.5 || b.w > W / k * 0.98) continue;
    if (b.h / b.w >= 1.4 && b.w >= 3) {
      (el as HTMLElement).style.transformOrigin = "50% 100%";
      tag(el, "la-by", yDelay(el) + 120 + xNorm(el) * 450, 800);
    } else if (b.w / b.h >= 2.2 && b.h <= 24) {
      const p = el.parentElement;
      // a segmented bar (all children are bars) grows as one piece
      if (p && p !== card && p.childElementCount >= 2 && [...p.children].every((x) => !x.childElementCount && !x.textContent?.trim())) {
        if (!hBarParents.has(p) && !ownTransform(p)) {
          hBarParents.add(p);
          p.style.transformOrigin = "0 50%";
          tag(p, "la-bx", yDelay(p) + 150, 800);
        }
        continue;
      }
      (el as HTMLElement).style.transformOrigin = "0 50%";
      tag(el, "la-bx", yDelay(el) + 150, 800);
    }
  }

  // ---- 3. SVG charts
  const svgs = [...card.querySelectorAll("svg")].filter((svg) => {
    if (svg.parentElement?.closest("svg")) return false;
    const vb = svg.getAttribute("viewBox");
    if (vb === "0 0 24 24") return false; // icons
    const b = box(svg);
    return !(b.w < 14 && b.h < 14);
  });
  type Mark = { el: SVGGraphicsElement; svg: SVGSVGElement; b: Box; fill: boolean; stroke: boolean; dashed: boolean };
  const marks: Mark[] = [];
  for (const svg of svgs) {
    for (const el of svg.querySelectorAll<SVGGraphicsElement>(SHAPES)) {
      if (el.closest("defs,clipPath,mask,pattern,linearGradient,radialGradient")) continue;
      const st = getComputedStyle(el);
      if (st.display === "none" || st.visibility === "hidden" || st.opacity === "0") continue;
      const fill = st.fill !== "none" && st.fill !== "transparent" && st.fillOpacity !== "0";
      const stroke = st.stroke !== "none" && st.stroke !== "transparent" && parseFloat(st.strokeWidth) > 0 && st.strokeOpacity !== "0";
      marks.push({ el, svg, b: box(el), fill, stroke, dashed: st.strokeDasharray !== "none" && st.strokeDasharray !== "" });
    }
  }
  const svgStart = new Map<SVGSVGElement, number>();
  const startOf = (svg: SVGSVGElement) => {
    let d = svgStart.get(svg);
    if (d === undefined) {
      // a chart starts with the block it sits in
      const host = svg.closest(".la-f");
      d = (host ? parseFloat((host as HTMLElement).style.getPropertyValue("--la-d")) || 0 : yDelay(svg)) + 120;
      svgStart.set(svg, d);
    }
    return d;
  };

  // vertical bars: tall fills that share a bottom edge with 2+ others (across separate svgs too)
  const tall = marks.filter((m) => m.fill && m.b.w >= 2 && m.b.h >= 3 && m.b.h / m.b.w >= 1.15);
  const bars = new Set<Mark>();
  for (const m of tall) {
    const peers = tall.filter((o) => Math.abs(o.b.y + o.b.h - (m.b.y + m.b.h)) < 2.5);
    if (peers.length >= 3) peers.forEach((p) => bars.add(p));
  }
  // short bars of the same row (low values) join their taller neighbours
  if (bars.size) {
    const ref = [...bars];
    for (const m of marks) {
      if (bars.has(m) || !m.fill || m.b.h < 1.5) continue;
      if (ref.some((r) => Math.abs(r.b.y + r.b.h - (m.b.y + m.b.h)) < 2.5 && Math.abs(r.b.w - m.b.w) < r.b.w * 0.25)) bars.add(m);
    }
  }
  // stacked segments sitting on top of a bar grow right after it
  const stacked = new Set<Mark>();
  for (let pass = 0; pass < 3 && bars.size; pass++) {
    const ref = [...bars];
    for (const m of marks) {
      if (bars.has(m) || !m.fill || m.b.h < 1.5 || m.b.w < 2) continue;
      if (ref.some((r) => Math.abs(m.b.y + m.b.h - r.b.y) < 2.5 && Math.abs(m.b.x - r.b.x) < r.b.w * 0.3 && Math.abs(m.b.w - r.b.w) < r.b.w * 0.3)) {
        bars.add(m);
        stacked.add(m);
      }
    }
  }
  // horizontal bars: wide fills that share a left edge with 1+ others
  const wide = marks.filter((m) => !bars.has(m) && m.fill && m.b.h >= 2 && m.b.w / m.b.h >= 2.5 && m.b.h <= 40);
  const hbars = new Set<Mark>();
  for (const m of wide) {
    const peers = wide.filter((o) => Math.abs(o.b.x - m.b.x) < 2.5);
    if (peers.length >= 2) peers.forEach((p) => hbars.add(p));
  }

  // donuts / rings / gauges: squarish chart svgs with no bars get one conic sweep
  const swept = new Set<SVGSVGElement>();
  for (const svg of svgs) {
    const b = box(svg);
    const ratio = b.w / (b.h || 1);
    // (not decorative backdrops: a sweep only suits a chart-sized element)
    if (b.w < 48 || ratio < 0.7 || ratio > 1.45 || b.w > (W / k) * 0.6) continue;
    const own = marks.filter((m) => m.svg === svg);
    if (own.length < 1 || own.some((m) => bars.has(m) || hbars.has(m))) continue;
    if (ownTransform(svg)) continue;
    swept.add(svg);
    tag(svg, "la-cn", startOf(svg), 1000);
  }

  for (const m of marks) {
    if (swept.has(m.svg)) continue;
    const sb = box(m.svg);
    const xin = sb.w > 0 ? Math.max(0, Math.min(1, (m.b.x - sb.x) / sb.w)) : 0;
    const d0 = startOf(m.svg);
    if (bars.has(m)) {
      tag(wrap(m.el), "la-by", d0 + 60 + xNorm(m.el) * 520 + (stacked.has(m) ? 260 : 0), 800);
    } else if (hbars.has(m)) {
      tag(wrap(m.el), "la-bx", d0 + 60 + (m.b.y - sb.y) / Math.max(sb.h, 1) * 300, 800);
    } else if (m.stroke && !m.fill && !m.dashed && Math.max(m.b.w, m.b.h) >= 24 && Math.min(m.b.w, m.b.h) >= 1.5) {
      // chart lines and arcs draw in
      if (!(m.el instanceof SVGGeometryElement)) continue;
      m.el.setAttribute("pathLength", "1");
      tag(m.el, "la-s", d0 + 80, 1100);
    } else if (m.fill && m.b.w * m.b.h >= sb.w * sb.h * 0.12 && Math.min(m.b.w, m.b.h) >= 6) {
      // areas fill in once their line is on the way
      tag(wrap(m.el), "la-o", d0 + 450, 700);
    } else if (m.fill && Math.max(m.b.w, m.b.h) <= 16 && Math.min(m.b.w, m.b.h) >= 2 && sb.w >= 40) {
      // dots and markers of a chart pop in last, left to right
      tag(wrap(m.el), "la-p", d0 + 700 + xin * 400, 500);
    }
  }

  // ---- 4. big numbers count up
  const counts: Count[] = [];
  const walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const t = n as Text;
    const text = t.data;
    const m = NUM.exec(text);
    const parent = t.parentElement;
    if (!m || !parent || parent.closest("svg")) continue;
    if (parseFloat(getComputedStyle(parent).fontSize) < 20) continue;
    const int = parseInt(m[2].replace(/,/g, ""), 10);
    if (!isFinite(int) || (int === 0 && !m[3])) continue;
    const host = parent.closest(".la-f");
    const delay = (host ? parseFloat((host as HTMLElement).style.getPropertyValue("--la-d")) || 0 : yDelay(parent)) + 80;
    counts.push({ node: t, text, pre: m[1], int, dec: m[3] ? m[3].length - 1 : 0, comma: m[2].includes(","), post: m[4], delay });
    end = Math.max(end, delay + 900);
  }
  const fmt = (cn: Count, v: number) => {
    const fixed = v.toFixed(cn.dec);
    const [i, d] = fixed.split(".");
    const ii = cn.comma ? i.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : i;
    return cn.pre + ii + (d ? "." + d : "") + cn.post;
  };
  const total = (cn: Count) => cn.int + (cn.dec ? parseFloat(NUM.exec(cn.text)?.[3] ?? "0") : 0);

  if (!c.querySelector(".la-f,.la-o,.la-p,.la-by,.la-bx,.la-s,.la-cn") && !counts.length) return null;

  // clickable things for the pretend visitor (measured now, while the component is in its finished layout)
  const touches = findTouches(root, card, k);

  let raf = 0;
  const restore = () => {
    touches.restore();
    cancelAnimationFrame(raf);
    raf = 0;
    for (const cn of counts) if (cn.node.data !== cn.text) cn.node.data = cn.text;
  };

  return {
    touches,
    prime() {
      restore();
      const cold = !c.classList.contains("la-on");
      c.classList.remove("la-play");
      if (cold) {
        // from the finished component straight to the start state, without a fade-out on the way
        c.classList.add("la-snap", "la-on");
        void c.offsetWidth;
        c.classList.remove("la-snap");
      } else c.classList.add("la-on");
      for (const cn of counts) cn.node.data = fmt(cn, 0);
    },
    play() {
      void c.offsetWidth; // commit the start state once, so the transitions run
      c.classList.add("la-play");
      if (counts.length) {
        const t0 = performance.now();
        const tick = (now: number) => {
          let busy = false;
          for (const cn of counts) {
            const p = Math.max(0, Math.min(1, (now - t0 - cn.delay) / 900));
            if (p < 1) busy = true;
            const e = 1 - Math.pow(1 - p, 3);
            const next = p >= 1 ? cn.text : fmt(cn, total(cn) * e);
            if (cn.node.data !== next) cn.node.data = next;
          }
          raf = busy ? requestAnimationFrame(tick) : 0;
        };
        raf = requestAnimationFrame(tick);
      }
      return Math.min(end, 2400);
    },
    reset() {
      c.classList.remove("la-play");
    },
    stop() {
      restore();
      c.classList.remove("la-on", "la-play");
    },
  };
}

/**
 * Watch a card wrapper for its live preview (a shadow host inside it) and loop the build-in while the card
 * is on screen. Replays whenever the preview markup is replaced (theme switch). Returns a cleanup.
 */
export function attachLiveAnim(wrapEl: HTMLElement, startDelay = 0): () => void {
  if (typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  let ctrl: LiveAnim | null = null;
  let root: ShadowRoot | null = null;
  let visible = false;
  let running = false;
  let timers: number[] = [];
  let first = true;
  const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
  const clear = () => {
    timers.forEach(clearTimeout);
    timers = [];
  };

  let cursorOff: (() => void) | null = null;
  /** One or two targets per loop: a control first (tab, toggle, checkbox, chart bar), maybe a button after. */
  const pickTargets = (all: Touch[]) => {
    const shuffled = [...all].sort(() => Math.random() - 0.5);
    const first = shuffled.find((t) => t.kind !== "button") ?? shuffled[0];
    if (!first) return [];
    const second = shuffled.find((t) => t !== first && t.kind !== first.kind && !t.el.contains(first.el) && !first.el.contains(t.el));
    return second && Math.random() < 0.6 ? [first, second] : [first];
  };
  const cycle = () => {
    if (!ctrl || !visible) return;
    const c = ctrl;
    requestAnimationFrame(() => {
      if (ctrl !== c || !visible) return;
      const enter = c.play();
      let hold = HOLD;
      const picks = pickTargets(c.touches.targets);
      if (picks.length) {
        const dur = cursorDuration(picks.length);
        const wait = claimCursorSlot(dur, enter + 300);
        if (wait >= 0) {
          later(() => {
            if (ctrl === c && visible) cursorOff = playCursor(wrapEl, picks, later);
          }, enter + 300 + wait);
          hold = Math.max(HOLD, 300 + wait + dur + 600);
        }
      }
      later(() => {
        cursorOff?.();
        cursorOff = null;
        c.reset();
        later(() => {
          c.prime();
          cycle();
        }, RESET);
      }, enter + hold);
    });
  };
  const start = () => {
    clear();
    if (!ctrl || !visible) return;
    running = true;
    ctrl.prime();
    const wait = first ? startDelay : 0;
    first = false;
    later(cycle, wait);
  };
  const stop = () => {
    clear();
    cursorOff?.();
    cursorOff = null;
    running = false;
    ctrl?.stop();
  };

  const build = () => {
    if (!root) return;
    const c = root.getElementById("c");
    stop();
    ctrl = null;
    if (!c) return;
    // set up at once (positions are measured relative to the card, so the host's final scale doesn't matter)
    // and prime straight away, so the finished component never flashes before its first build
    ctrl = setupLiveAnim(root, c);
    if (ctrl && visible) start();
  };

  const rootMo = new MutationObserver(() => build());
  const findHost = () => {
    if (root) return;
    for (const el of wrapEl.querySelectorAll("div")) {
      if (el.shadowRoot && el.shadowRoot.getElementById("c")) {
        root = el.shadowRoot;
        rootMo.observe(root, { childList: true });
        hostMo.disconnect();
        build();
        return;
      }
    }
  };
  const hostMo = new MutationObserver(findHost);
  hostMo.observe(wrapEl, { subtree: true, childList: true, attributes: true, attributeFilter: ["style"] });
  findHost();

  const io = new IntersectionObserver(
    (es) => {
      const v = es.some((e) => e.isIntersecting);
      if (v === visible) return;
      visible = v;
      if (v && !running) start();
      else if (!v) stop();
    },
    { threshold: 0.25 },
  );
  io.observe(wrapEl);

  return () => {
    io.disconnect();
    hostMo.disconnect();
    rootMo.disconnect();
    stop();
  };
}
