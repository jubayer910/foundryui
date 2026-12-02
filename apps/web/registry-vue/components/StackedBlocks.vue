<script lang="ts">
const LABELS = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"];
const A = [38, 44, 41, 52, 49, 57, 61, 55, 66, 63, 71, 76];
const B = [18, 22, 26, 21, 29, 27, 31, 36, 33, 39, 37, 42];
</script>

<script setup lang="ts">
import { computed, ref } from "vue";
import { soft, useChartIds } from "./chart-kit";
import Bar from "./Bar.vue";
import ChartDefs from "./ChartDefs.vue";
import GridLines from "./GridLines.vue";
import TipCard from "./TipCard.vue";

const props = withDefaults(defineProps<{ a?: number[]; b?: number[]; labels?: string[]; color?: string; nameA?: string; nameB?: string }>(), {
  a: () => A,
  b: () => B,
  labels: () => LABELS,
  color: "#fd4b23",
  nameA: "New",
  nameB: "Returning",
});

const ids = useChartIds();
const sel = ref(9);
const W = 560;
const H = 200;
const gap = 12;
const g = 3;
const w = computed(() => (W - gap * (props.a.length - 1)) / props.a.length);
const max = computed(() => Math.max(...props.a.map((v, i) => v + props.b[i])) * 1.12);
</script>

<!-- Parts of a total over time: separate rounded blocks, saturated base + tint top, 3px white gap. -->
<template>
  <div class="relative w-full">
    <svg :viewBox="'0 0 ' + W + ' ' + (H + 24)" class="w-full overflow-visible" role="img" aria-label="Stacked weekly totals">
      <ChartDefs :ids="ids" :colors="{ a: color }" />
      <GridLines :width="W" :height="H" :rows="4" />
      <g v-for="(va, i) in a" :key="i" class="cursor-pointer" @mouseenter="sel = i">
        <rect v-if="i === sel" :x="i * (w + gap) - gap / 2" :y="0" :width="w + gap" :height="H" :style="{ fill: 'var(--fu-band)' }" :opacity="0.035" :rx="6" />
        <Bar :x="i * (w + gap)" :y="H - (va / max) * H" :w="w" :h="(va / max) * H" :r="5" :color="color" :ids="ids" grad-key="a" />
        <Bar :x="i * (w + gap)" :y="H - (va / max) * H - g - (b[i] / max) * H" :w="w" :h="(b[i] / max) * H" :r="5" :color="color" :ids="ids" grad-key="a" tint />
        <text :x="i * (w + gap) + w / 2" :y="H + 18" text-anchor="middle" font-size="11" :style="{ fill: i === sel ? 'var(--fu-ink)' : 'var(--fu-axis)' }">{{ labels[i] }}</text>
      </g>
    </svg>
    <TipCard
      class="absolute left-2 top-2"
      :title="labels[sel] + ', total ' + (a[sel] + b[sel])"
      :rows="[
        { label: nameA, value: String(a[sel]), color },
        { label: nameB, value: String(b[sel]), color: soft(color, 0.7) },
      ]"
    />
  </div>
</template>
