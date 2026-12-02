<script setup lang="ts">
import { computed, ref } from "vue";
import { mix, soft, seededSeries, useChartIds } from "./chart-kit";
import ChartDefs from "./ChartDefs.vue";
import GridLines from "./GridLines.vue";
import TipCard from "./TipCard.vue";

const props = withDefaults(
  defineProps<{
    data?: number[];
    compare?: number[];
    color?: string;
    title?: string;
    /** index of the annotated event */
    event?: number;
    eventLabel?: string;
  }>(),
  { color: "#fd4b23", title: "Active users", event: 33, eventLabel: "Launch week +1,015" },
);

const ids = useChartIds();
const series = computed(() => props.data ?? seededSeries(7, 52, 4200, 120, 900));
const prev = computed(() => props.compare ?? seededSeries(19, 52, 3900, 70, 700));
const hover = ref<number | null>(null);
const W = 560;
const H = 200;
const min = computed(() => Math.min(...series.value, ...prev.value) * 0.9);
const max = computed(() => Math.max(...series.value, ...prev.value) * 1.08);
const x = (i: number) => (i / (series.value.length - 1)) * W;
const y = (v: number) => H - ((v - min.value) / (max.value - min.value)) * H;
const path = (s: number[]) => s.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1)).join(" ");
const area = computed(() => path(series.value) + " L" + W + " " + H + " L0 " + H + " Z");
const ev = computed(() => hover.value ?? props.event);

function onMove(e: MouseEvent) {
  const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
  const i = Math.round(((e.clientX - r.left) / r.width) * (series.value.length - 1));
  hover.value = Math.max(0, Math.min(series.value.length - 1, i));
}
</script>

<!-- Dense, almost-straight trend line + soft area, a dashed comparison, a dotted highlight band and one annotation. -->
<template>
  <div class="relative w-full">
    <svg
      :viewBox="'0 0 ' + W + ' ' + (H + 24)"
      class="w-full overflow-visible"
      role="img"
      :aria-label="title + ' over 52 weeks'"
      @mouseleave="hover = null"
      @mousemove="onMove"
    >
      <ChartDefs :ids="ids" :colors="{ a: color }" />
      <GridLines :width="W" :height="H" :rows="4" />
      <path :d="area" :fill="'url(#' + ids.area('a') + ')'" />
      <path :d="path(prev)" fill="none" :style="{ stroke: soft(color, 0.55) }" stroke-width="1.4" stroke-dasharray="4 4" />
      <path :d="path(series)" fill="none" :stroke="color" stroke-width="1.6" stroke-linejoin="round" :style="{ filter: 'drop-shadow(0 2px 3px ' + mix(color, 0.5) + '66)' }" />
      <rect :x="x(ev) - 10" :y="y(series[ev])" :width="20" :height="H - y(series[ev])" :fill="color" opacity="0.07" rx="4" />
      <line :x1="x(ev)" :x2="x(ev)" :y1="y(series[ev])" :y2="H" :stroke="color" stroke-dasharray="2 3" />
      <line :x1="x(ev) - 6" :x2="x(ev) + 6" :y1="H" :y2="H" :stroke="color" stroke-width="2" stroke-linecap="round" />
      <circle :cx="x(ev)" :cy="y(series[ev])" r="4.5" fill="#fff" :stroke="color" stroke-width="2" />
      <text v-for="(m, i) in ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov']" :key="m" :x="(i / 6) * W + 4" :y="H + 18" font-size="11" :style="{ fill: 'var(--fu-axis)' }">{{ m }}</text>
    </svg>
    <div
      v-if="hover === null"
      class="pointer-events-none absolute -translate-x-1/2 -translate-y-full rounded-full bg-fu-ink px-2.5 py-1 text-[11px] font-medium text-fu-surface"
      :style="{ left: (x(event) / W) * 100 + '%', top: (y(series[event]) / (H + 24)) * 100 - 3 + '%' }"
    >
      {{ eventLabel }}
    </div>
    <TipCard
      v-else
      class="absolute top-0"
      :title="'Week ' + (hover + 1)"
      :rows="[
        { label: 'This year', value: series[hover].toLocaleString(), color },
        { label: 'Last year', value: prev[hover].toLocaleString(), color: soft(color, 0.55) },
      ]"
    />
  </div>
</template>
