<script lang="ts">
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DEFAULT = [42, 55, 48, 63, 58, 71, 66, 79, 74, 88, 82, 94];
</script>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useChartIds } from "./chart-kit";
import Bar from "./Bar.vue";
import ChartDefs from "./ChartDefs.vue";
import TipCard from "./TipCard.vue";

const props = withDefaults(defineProps<{ data?: number[]; labels?: string[]; color?: string; title?: string; unit?: string }>(), {
  data: () => DEFAULT,
  labels: () => MONTHS,
  color: "#fd4b23",
  title: "Revenue",
  unit: "k",
});

const ids = useChartIds();
const focus = ref(props.data.length - 1);
const W = 560;
const H = 200;
const gap = 14;
const w = computed(() => (W - gap * (props.data.length - 1)) / props.data.length);
const max = computed(() => Math.max(...props.data) * 1.08);
</script>

<!-- Capsules in full-height pale tracks; the focused period is saturated, the rest tint + hatch. -->
<template>
  <div class="relative w-full pt-16">
    <TipCard class="absolute left-0 top-0" :title="labels[focus] + ' 2026'" :rows="[{ label: title, value: '$' + data[focus] + unit, color }]" />
    <svg :viewBox="'0 0 ' + W + ' ' + (H + 24)" class="w-full overflow-visible" role="img" :aria-label="title + ' by month'">
      <ChartDefs :ids="ids" :colors="{ a: color }" />
      <g v-for="(v, i) in data" :key="i" class="cursor-pointer" @mouseenter="focus = i">
        <rect :x="i * (w + gap)" :y="0" :width="w" :height="H" :rx="w / 2" :style="{ fill: 'var(--fu-track-soft)' }" />
        <Bar :x="i * (w + gap)" :y="H - (v / max) * H" :w="w" :h="(v / max) * H" :r="w / 2" :color="color" :ids="ids" grad-key="a" :tint="i !== focus" :hatch="i !== focus" />
        <text :x="i * (w + gap) + w / 2" :y="H + 18" text-anchor="middle" font-size="11" :style="{ fill: i === focus ? 'var(--fu-ink)' : 'var(--fu-axis)' }" :font-weight="i === focus ? 500 : 400">{{ labels[i] }}</text>
      </g>
    </svg>
  </div>
</template>
