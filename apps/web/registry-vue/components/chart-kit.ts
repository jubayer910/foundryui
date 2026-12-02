/**
 * Ingot chart kit for Vue: the bar "finish" every chart shares:
 * vertical gradient (top ~13% lighter), barely-visible inside stroke, 1px top highlight,
 * tiny drop shadow, optional 45° hatch for tint / forecast bars.
 * Components: ChartDefs.vue, Bar.vue, GridLines.vue, TipCard.vue.
 */
import { useId } from "vue";

/** Soft tint of a colour as CSS: fades toward --fu-mix (white in light mode, the card in dark), so pale
 *  tracks and tint bars stay pale-on-light and dim-on-dark. Same result as mix(hex, amount) in light mode. */
export function soft(hex: string, amount: number) {
  return "color-mix(in srgb, " + hex + ", var(--fu-mix, #ffffff) " + Math.round(amount * 1000) / 10 + "%)";
}

export function mix(hex: string, amount: number, to = "#ffffff") {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const a = p(hex);
  const b = p(to);
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * amount).toString(16).padStart(2, "0")).join("");
}

export function useChartIds() {
  const id = (useId() ?? "c").replace(/[^a-zA-Z0-9]/g, "");
  return { grad: (k: string) => "g" + id + k, hatch: "h" + id, shadow: "s" + id, area: (k: string) => "a" + id + k };
}
export type ChartIds = ReturnType<typeof useChartIds>;

/** Deterministic pseudo-random walk so demo data looks real (dense, irregular). */
export function seededSeries(seed: number, n: number, start: number, drift: number, vol: number) {
  let s = seed;
  let v = start;
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    s = (s * 9301 + 49297) % 233280;
    const r = s / 233280 - 0.5;
    v = Math.max(start * 0.2, v + drift + r * vol);
    out.push(Math.round(v));
  }
  return out;
}
