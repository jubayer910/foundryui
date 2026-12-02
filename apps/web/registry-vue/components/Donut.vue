<script lang="ts">
export interface DonutSlice {
  label: string;
  value: number;
  color: string;
}

const DEFAULT: DonutSlice[] = [
  { label: "Direct", value: 4820, color: "#fd4b23" },
  { label: "Organic search", value: 3140, color: "#4d98fe" },
  { label: "Referral", value: 1760, color: "#ff72ab" },
  { label: "Social", value: 980, color: "#f3c83d" },
];
</script>

<script setup lang="ts">
import { computed, ref } from "vue";
import { mix } from "./chart-kit";

const props = withDefaults(defineProps<{ data?: DonutSlice[]; caption?: string }>(), { data: () => DEFAULT, caption: "Total visits" });

const active = ref<number | null>(null);
const R = 70;
const T = 18;
const gapDeg = 6;
const total = computed(() => props.data.reduce((s, d) => s + d.value, 0));
const arcs = computed(() => {
  let start = -90;
  return props.data.map((d, i) => {
    const sweep = (d.value / total.value) * 360 - gapDeg;
    const a0 = ((start + gapDeg / 2) * Math.PI) / 180;
    const a1 = ((start + gapDeg / 2 + sweep) * Math.PI) / 180;
    start += (d.value / total.value) * 360;
    const p = (a: number) => (90 + R * Math.cos(a)).toFixed(2) + " " + (90 + R * Math.sin(a)).toFixed(2);
    return { d: "M" + p(a0) + " A" + R + " " + R + " 0 " + (sweep > 180 ? 1 : 0) + " 1 " + p(a1), color: d.color, i };
  });
});
const shown = computed(() => (active.value === null ? null : props.data[active.value]));
</script>

<!-- Thick ring with rounded ends and 6° gaps, centre value, legend list with values and shares. -->
<template>
  <div class="flex w-full flex-wrap items-center gap-6">
    <svg viewBox="0 0 180 180" class="w-40 shrink-0" role="img" :aria-label="caption">
      <circle cx="90" cy="90" :r="R" fill="none" :style="{ stroke: 'var(--fu-track)' }" :stroke-width="T" />
      <path
        v-for="a in arcs"
        :key="a.i"
        :d="a.d"
        fill="none"
        :stroke="a.color"
        :stroke-width="active === a.i ? T + 4 : T"
        stroke-linecap="round"
        :opacity="active === null || active === a.i ? 1 : 0.35"
        class="cursor-pointer transition-[opacity,stroke-width] duration-150"
        @mouseenter="active = a.i"
        @mouseleave="active = null"
      />
      <text x="90" y="86" text-anchor="middle" font-size="22" font-weight="500" :style="{ fill: 'var(--fu-ink)' }">{{ (shown ? shown.value : total).toLocaleString() }}</text>
      <text x="90" y="106" text-anchor="middle" font-size="11" :style="{ fill: 'var(--fu-muted)' }">{{ shown ? shown.label : caption }}</text>
    </svg>
    <ul class="flex min-w-48 flex-1 flex-col gap-2.5">
      <li v-for="(d, i) in data" :key="d.label" class="flex items-center gap-2.5 text-[13px]" @mouseenter="active = i" @mouseleave="active = null">
        <span class="size-2.5 rounded-[3px]" :style="{ background: 'linear-gradient(' + mix(d.color, 0.13) + ',' + d.color + ')' }" />
        <span class="flex-1 text-fu-body">{{ d.label }}</span>
        <span class="tabular-nums text-fu-muted">{{ Math.round((d.value / total) * 100) }}%</span>
        <span class="w-14 text-right font-medium tabular-nums text-fu-ink">{{ d.value.toLocaleString() }}</span>
      </li>
    </ul>
  </div>
</template>
