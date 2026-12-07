/**
 * Home v4 · "Real components": a pretend visitor using each preview after it has built itself.
 *
 * `findTouches` picks clickable things inside a preview (segmented controls / tabs, toggles, checkboxes,
 * buttons and dropdown triggers, chart bars that have a tooltip) by generic heuristics and knows how to show
 * their hover and pressed / selected states. Every change is recorded and `restore()` puts back the exact
 * original attributes, classes and nodes, so a preview is never left modified.
 *
 * `playCursor` draws a small macOS-style arrow over the card (outside the shadow root, positioned from the
 * targets' measured rects), glides it to one or two targets, hovers, clicks (press + ripple), then leaves.
 * `claimCursorSlot` keeps one cursor on screen at a time across all cards, about 1.5s apart.
 */

export type TouchKind = "seg" | "toggle" | "check" | "button" | "bar";
export type Touch = { kind: TouchKind; el: Element; hover: (on: boolean) => void; press: () => void };
export type Touches = { targets: Touch[]; restore: () => void };

const HOVER_CSS = `
.la-hv{filter:brightness(var(--la-hb,.94));transition:filter .2s ease}
.la-dm{opacity:.4!important;transition:opacity .25s ease!important}
.la-pr{transform:scale(.96)!important;transition:transform .12s ease!important;transform-box:fill-box;transform-origin:50% 50%}
`;
let hoverSheet: CSSStyleSheet | null = null;
const getHoverSheet = () => {
  if (!hoverSheet) {
    hoverSheet = new CSSStyleSheet();
    hoverSheet.replaceSync(HOVER_CSS);
  }
  return hoverSheet;
};

const rgb = (s: string) => {
  const m = s.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const [r, g, b, a = 1] = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
  return { r, g, b, a };
};
const painted = (st: CSSStyleDeclaration) => {
  const c = rgb(st.backgroundColor);
  return (!!c && c.a > 0.04) || st.backgroundImage !== "none";
};
const outlined = (st: CSSStyleDeclaration) => (st.boxShadow !== "none" && st.boxShadow.includes("inset")) || parseFloat(st.borderTopWidth) > 0;
const lum = (s: string) => {
  const c = rgb(s);
  return c ? (0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b) / 255 : 1;
};
const saturated = (s: string) => {
  const c = rgb(s);
  if (!c || c.a < 0.5) return false;
  const mx = Math.max(c.r, c.g, c.b);
  const mn = Math.min(c.r, c.g, c.b);
  return mx - mn > 60;
};
/** Any hue at all, even faint (tinted icon tiles, coloured swatches). */
const colorful = (s: string) => {
  const c = rgb(s);
  if (!c || c.a < 0.04) return false;
  return Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b) > 40;
};
const shortText = (el: Element, max: number) => {
  const t = (el.textContent ?? "").trim();
  return t.length <= max ? t : null;
};

/** Find clickable things in a built preview. `k` is the preview's on-screen scale. */
export function findTouches(root: ShadowRoot, card: Element, k: number): Touches {
  const s = getHoverSheet();
  if (!root.adoptedStyleSheets.includes(s)) root.adoptedStyleSheets = [...root.adoptedStyleSheets, s];

  // ---- the change log: everything we touch goes back exactly
  const attrs = new Map<Element, string | null>();
  const added: Node[] = [];
  const classed: [Element, string][] = [];
  const keep = (el: Element) => {
    if (!attrs.has(el)) attrs.set(el, el.getAttribute("style"));
  };
  const addClass = (el: Element, cls: string) => {
    if (el.classList.contains(cls)) return;
    el.classList.add(cls);
    classed.push([el, cls]);
  };
  const dropClass = (el: Element, cls: string) => {
    el.classList.remove(cls);
  };
  const setStyle = (el: Element, props: Record<string, string>) => {
    keep(el);
    const st = (el as HTMLElement).style;
    for (const [p, v] of Object.entries(props)) st.setProperty(p, v);
  };
  const restore = () => {
    for (const [el, v] of attrs) {
      if (v === null) el.removeAttribute("style");
      else el.setAttribute("style", v);
    }
    attrs.clear();
    for (const [el, cls] of classed) el.classList.remove(cls);
    classed.length = 0;
    for (const n of added) n.parentNode?.removeChild(n);
    added.length = 0;
  };

  const cs = (el: Element) => getComputedStyle(el);
  const size = (el: Element) => {
    const r = el.getBoundingClientRect();
    return { w: r.width / k, h: r.height / k, r };
  };
  // the card's surface: the nearest painted background at or above the card frame
  let cardBg = "rgb(255, 255, 255)";
  for (let e: Element | null = card; e && e.id !== "c"; e = e.parentElement) {
    const bg = cs(e).backgroundColor;
    if ((rgb(bg)?.a ?? 0) > 0.5) {
      cardBg = bg;
      break;
    }
  }
  const dark = lum(cardBg) < 0.4;
  const hoverB = dark ? "1.35" : ".94";
  const transition = "background-color .2s ease,box-shadow .2s ease,color .2s ease,transform .25s cubic-bezier(.22,1,.36,1)";

  // brand colour of the card, for toggles and checkboxes that switch on
  let accent = "";
  // a toggle that is already on tells the colour best
  for (const el of card.querySelectorAll("div")) {
    const z = size(el);
    if (z.h >= 10 && z.h <= 30 && z.w / z.h >= 1.5 && z.w / z.h <= 2.6 && saturated(cs(el).backgroundColor)) {
      accent = cs(el).backgroundColor;
      break;
    }
  }
  if (!accent) for (const el of card.querySelectorAll("*")) {
    const st = cs(el);
    const c = el instanceof SVGElement ? st.fill : st.backgroundColor;
    if (saturated(c)) {
      accent = c;
      break;
    }
  }
  accent ||= "#3b82f6";

  const hoverTint = (el: Element) => (on: boolean) => {
    if (on) {
      keep(el);
      (el as HTMLElement).style.setProperty("--la-hb", hoverB);
      addClass(el, "la-hv");
    } else dropClass(el, "la-hv");
  };
  const pressFx = (el: Element) => {
    addClass(el, "la-pr");
    window.setTimeout(() => dropClass(el, "la-pr"), 140);
  };

  const targets: Touch[] = [];
  const used = new Set<Element>();
  const all = [...card.querySelectorAll<HTMLElement>("div,button,span,label,a,input,select")];

  // ---- segmented controls and tabs: 2-6 short-text siblings in a row, exactly one styled as active
  for (const p of new Set(all.map((e) => e.parentElement).filter((x): x is HTMLElement => !!x))) {
    const kids = [...p.children].filter((e): e is HTMLElement => e instanceof HTMLElement);
    if (kids.length < 2 || kids.length > 6) continue;
    const sz = kids.map(size);
    if (sz.some((z) => z.h < 16 || z.h > 46 || z.w > 220)) continue;
    if (!sz.every((z, i) => i === 0 || z.r.left >= sz[i - 1].r.right - 2)) continue;
    if (!kids.every((e) => shortText(e, 18) !== null && (e.textContent ?? "").trim().length > 0)) continue;
    const look = (e: Element) => {
      const st = cs(e);
      return st.backgroundColor + "|" + st.boxShadow + "|" + st.borderBottomColor;
    };
    const looks = kids.map(look);
    const odd = kids.filter((_, i) => looks.filter((l) => l === looks[i]).length === 1);
    if (odd.length !== 1 || kids.length - 1 < 1) continue;
    const active = odd[0];
    if (!painted(cs(active)) && cs(active).boxShadow === "none") continue;
    for (const t of kids) {
      if (t === active) continue;
      used.add(t);
      targets.push({
        kind: "seg",
        el: t,
        hover: hoverTint(t),
        press: () => {
          pressFx(t);
          // swap the visual style of the active segment onto the clicked one (text colours too)
          const a = cs(active);
          const b = cs(t);
          const vis = (st: CSSStyleDeclaration) => ({ "background-color": st.backgroundColor, "background-image": st.backgroundImage, "box-shadow": st.boxShadow, "border-color": st.borderColor, color: st.color });
          const va = vis(a);
          const vb = vis(b);
          setStyle(t, { ...va, transition });
          setStyle(active, { ...vb, transition });
          const ta = [...active.querySelectorAll("p,span")];
          const tb = [...t.querySelectorAll("p,span")];
          const ca = ta.map((e) => [cs(e).color, cs(e).fontWeight]);
          const cb = tb.map((e) => [cs(e).color, cs(e).fontWeight]);
          tb.forEach((e, i) => ca[Math.min(i, ca.length - 1)] && setStyle(e, { color: ca[Math.min(i, ca.length - 1)][0], "font-weight": ca[Math.min(i, ca.length - 1)][1], transition }));
          ta.forEach((e, i) => cb[Math.min(i, cb.length - 1)] && setStyle(e, { color: cb[Math.min(i, cb.length - 1)][0], "font-weight": cb[Math.min(i, cb.length - 1)][1], transition }));
          // svg icons inside follow currentColor
          for (const svg of t.querySelectorAll("svg")) setStyle(svg, { color: va.color });
        },
      });
    }
    kids.forEach((e) => used.add(e));
  }

  for (const el of all) {
    if (used.has(el) || [...used].some((u) => u.contains(el) || el.contains(u))) continue;
    const z = size(el);
    if (!z.w || !z.h) continue;
    const st = cs(el);
    const radius = parseFloat(st.borderTopLeftRadius) || 0;

    // toggles: a rounded track about twice as wide as tall, holding one round knob
    if (z.w / z.h >= 1.5 && z.w / z.h <= 2.6 && z.h >= 10 && z.h <= 30 && radius >= z.h * 0.4 && painted(st) && el.children.length === 1) {
      const knob = el.firstElementChild as HTMLElement;
      const kz = size(knob);
      const kst = cs(knob);
      // the knob is a round div or a small drawn circle (svg)
      if (kz.w > 0 && Math.abs(kz.w - kz.h) < 3 && kz.h < z.h && (knob instanceof SVGElement || parseFloat(kst.borderTopLeftRadius) >= kz.w * 0.4) && kst.transform === "none") {
        used.add(el);
        targets.push({
          kind: "toggle",
          el,
          hover: hoverTint(el),
          press: () => {
            pressFx(el);
            const kr = knob.getBoundingClientRect();
            const tr = el.getBoundingClientRect();
            const onRight = kr.left + kr.width / 2 > tr.left + tr.width / 2;
            const pad = Math.max(0, Math.min(kr.left - tr.left, tr.right - kr.right)) / k;
            const travel = (tr.width - kr.width) / k - 2 * pad;
            setStyle(knob, { transform: `translateX(${onRight ? -travel : travel}px)`, transition });
            setStyle(el, { "background-color": onRight ? (dark ? "#3f3f46" : "#d4d4d8") : accent, transition });
          },
        });
        continue;
      }
    }

    // checkboxes: small squares with a border or fill and no text
    // (not legend swatches or heatmap cells: an empty one is outlined on a neutral fill, a ticked one holds a mark,
    // and either sits next to a label)
    const hasMark = !!el.querySelector("svg");
    const labelled = !!(el.parentElement?.textContent ?? "").trim();
    if (
      z.w >= 10 && z.w <= 22 && Math.abs(z.w - z.h) <= 2.5 && radius < z.w * 0.4 && !(el.textContent ?? "").trim() && el.querySelectorAll("*").length <= 3 && labelled &&
      ((outlined(st) && !colorful(st.backgroundColor)) || (hasMark && painted(st)))
    ) {
      used.add(el);
      targets.push({
        kind: "check",
        el,
        hover: hoverTint(el),
        press: () => {
          pressFx(el);
          const wasOn = saturated(st.backgroundColor) || lum(st.backgroundColor) < 0.3;
          if (wasOn) {
            setStyle(el, { "background-color": dark ? "#27272a" : "#ffffff", transition });
            for (const c of el.children) setStyle(c, { opacity: "0", transition: "opacity .15s" });
          } else {
            setStyle(el, { "background-color": accent, "box-shadow": "none", transition });
            const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            svg.setAttribute("viewBox", "0 0 24 24");
            svg.setAttribute("style", "position:absolute;inset:12%;width:76%;height:76%;color:#fff");
            svg.innerHTML = '<path d="m5 13l4 4L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
            if (cs(el).position === "static") setStyle(el, { position: "relative" });
            el.appendChild(svg);
            added.push(svg);
          }
        },
      });
      continue;
    }

    // buttons and dropdown triggers: rounded painted / outlined boxes with a short label or an icon
    const role = el.getAttribute("role");
    const native = el.tagName === "BUTTON" || el.tagName === "SELECT" || role === "button" || role === "combobox" || role === "tab";
    const text = shortText(el, 24);
    const looksButton =
      z.h >= 24 && z.h <= 48 && z.w >= 24 && z.w <= 260 && radius >= 3 && (painted(st) || outlined(st)) && text !== null && (text.length > 0 || (!!el.querySelector("svg") && outlined(st) && !colorful(st.backgroundColor) && z.w <= 40)) && !/^[\d$€£%.,+\-\s]+$/.test(text ?? "") && el.querySelectorAll("p").length <= 2;
    // avatars, flags and initials (short text in a square or round box) are not buttons
    const badge = (text ?? "").length <= 3 && Math.abs(z.w - z.h) < z.h * 0.35;
    if ((native || st.cursor === "pointer" || (looksButton && !badge)) && z.w <= 260 && z.h <= 48) {
      // the card surface itself or a whole panel is not a button
      if (el === card || z.w * z.h > 260 * 48) continue;
      used.add(el);
      targets.push({ kind: "button", el, hover: hoverTint(el), press: () => pressFx(el) });
    }
  }

  // ---- chart bars with a tooltip: hover dims the other bars and moves the tooltip over the hovered one
  const bars = [...card.querySelectorAll(".la-by")];
  if (bars.length >= 4) {
    // a tooltip stands out from the card: dark on a light card, lighter than a dark one (never a control we click)
    const tip = all.find((el) => {
      if (used.has(el) || [...used].some((u) => u.contains(el) || el.contains(u))) return false;
      const st = cs(el);
      if (st.position !== "absolute" || !painted(st) || st.transform !== "none") return false;
      const L = lum(st.backgroundColor);
      if (dark ? L < lum(cardBg) + 0.06 : L > 0.35) return false;
      const z = size(el);
      const t = (el.textContent ?? "").trim();
      return z.h >= 12 && z.h <= 40 && z.w <= 220 && t.length > 0 && t.length <= 32;
    });
    if (tip) {
      // the tooltip's pointer (a small mark just under or over it) travels with it
      const tr0 = tip.getBoundingClientRect();
      const parts: Element[] = [tip];
      for (const el of card.querySelectorAll("div,svg")) {
        if (el === tip || tip.contains(el) || el.contains(tip)) continue;
        const r = el.getBoundingClientRect();
        if (r.width / k > 16 || r.height / k > 16 || !r.width) continue;
        if (r.left >= tr0.left && r.right <= tr0.right && (Math.abs(r.top - tr0.bottom) < 10 * k || Math.abs(r.bottom - tr0.top) < 10 * k) && cs(el).transform === "none") parts.push(el);
      }
      const pick = bars.filter((_, i) => i % 3 === 1).slice(0, 4);
      for (const b of pick) {
        targets.push({
          kind: "bar",
          el: b,
          hover: (on) => {
            if (on) {
              for (const o of bars) if (o !== b) addClass(o, "la-dm");
              const br = b.getBoundingClientRect();
              const tr = tip.getBoundingClientRect();
              const dx = (br.left + br.width / 2 - (tr.left + tr.width / 2)) / k;
              const dy = (br.top - 8 - tr.bottom) / k;
              for (const el of parts) setStyle(el, { transform: `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px)`, transition: "transform .35s cubic-bezier(.22,1,.36,1)" });
            } else {
              for (const o of bars) dropClass(o, "la-dm");
              for (const el of parts) setStyle(el, { transform: "translate(0px,0px)" });
            }
          },
          press: () => {},
        });
      }
    }
  }

  return { targets, restore };
}

// ---- one cursor at a time, across every card on the page
let nextFree = 0;
/**
 * Ask for a cursor turn of `dur` ms, wanted `after` ms from now. Returns the extra wait beyond `after`
 * before it may start, or -1 if the queue is too long (that card skips the cursor this loop).
 */
export function claimCursorSlot(dur: number, after: number, maxWait = 2500) {
  const want = performance.now() + after;
  const start = Math.max(want, nextFree);
  if (start - want > maxWait) return -1;
  nextFree = start + dur + 1500;
  return start - want;
}

const CURSOR_CSS = `
.la-cur-layer{position:absolute;pointer-events:none;overflow:hidden;z-index:4}
.la-cur{position:absolute;left:0;top:0;width:18px;height:22px;opacity:0;will-change:transform,opacity;transition:transform .6s cubic-bezier(.22,1,.36,1),opacity .25s ease}
.la-cur>svg{display:block;width:100%;height:100%;transform-origin:3px 2px;transition:transform .12s ease;filter:drop-shadow(0 1.5px 2px rgb(0 0 0/.28))}
.la-cur.la-down>svg{transform:scale(.9)}
.la-rip{position:absolute;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:999px;box-shadow:0 0 0 1.5px rgb(255 255 255/.9),0 0 0 3px rgb(0 0 0/.16);animation:la-rip .5s cubic-bezier(.22,1,.36,1) forwards}
@keyframes la-rip{from{transform:scale(.3);opacity:1}to{transform:scale(1.25);opacity:0}}
`;
const ARROW = '<svg viewBox="0 0 20 24" aria-hidden="true"><path d="M3 2v17.6l4.4-4.1 2.9 6.6 2.8-1.2-2.8-6.4h5.9z" style="fill:#fff;stroke:#111;stroke-width:1.3px;stroke-linejoin:round"/></svg>';

function ensureCursorCss() {
  if (document.getElementById("la-cursor-css")) return;
  const s = document.createElement("style");
  s.id = "la-cursor-css";
  s.textContent = CURSOR_CSS;
  document.head.appendChild(s);
}

/** Total time of a cursor run over `n` targets (keep in sync with playCursor). */
export const cursorDuration = (n: number) => 250 + n * 2050 + 650;

/**
 * Run the cursor over `targets` on the card stage inside `wrap`. `later` schedules a cancellable timer.
 * Returns a cleanup that removes the overlay.
 */
export function playCursor(wrap: HTMLElement, targets: Touch[], later: (fn: () => void, ms: number) => void) {
  ensureCursorCss();
  const stage = (wrap.querySelector("a") as HTMLElement | null) ?? wrap;
  const wr = wrap.getBoundingClientRect();
  const sr = stage.getBoundingClientRect();
  if (getComputedStyle(wrap).position === "static") wrap.style.position = "relative";
  const layer = document.createElement("div");
  layer.className = "la-cur-layer";
  layer.setAttribute("aria-hidden", "true");
  Object.assign(layer.style, { left: sr.left - wr.left + "px", top: sr.top - wr.top + "px", width: sr.width + "px", height: sr.height + "px", borderRadius: getComputedStyle(stage).borderRadius });
  const cur = document.createElement("div");
  cur.className = "la-cur";
  cur.innerHTML = ARROW;
  layer.appendChild(cur);
  wrap.appendChild(layer);

  const place = (x: number, y: number) => {
    cur.style.transform = `translate(${(x - 3).toFixed(1)}px,${(y - 2).toFixed(1)}px)`;
  };
  const point = (el: Element) => {
    const r = el.getBoundingClientRect();
    const L = layer.getBoundingClientRect();
    // a person aims a little below and right of the centre
    return { x: r.left - L.left + r.width * 0.55, y: r.top - L.top + r.height * 0.58 };
  };

  // enter from the bottom-right corner
  cur.style.transition = "none";
  place(sr.width * 0.92, sr.height + 6);
  void cur.offsetWidth;
  cur.style.transition = "";
  let t = 30;
  later(() => (cur.style.opacity = "1"), t);
  t += 220;
  for (const tg of targets) {
    later(() => {
      const p = point(tg.el);
      place(p.x, p.y);
    }, t);
    t += 650; // glide
    later(() => tg.hover(true), t);
    t += 520; // hover dwell
    later(() => {
      cur.classList.add("la-down");
      const p = point(tg.el);
      const rip = document.createElement("div");
      rip.className = "la-rip";
      rip.style.left = p.x + "px";
      rip.style.top = p.y + "px";
      layer.appendChild(rip);
      window.setTimeout(() => rip.remove(), 600);
      tg.press();
    }, t);
    t += 130;
    later(() => cur.classList.remove("la-down"), t);
    t += 700; // see the result
    later(() => tg.hover(false), t);
    t += 50;
  }
  // leave, out of the right edge
  later(() => {
    place(sr.width + 12, sr.height * 0.55);
    cur.style.opacity = "0";
  }, t);
  t += 650;
  later(() => layer.remove(), t);
  return () => layer.remove();
}
