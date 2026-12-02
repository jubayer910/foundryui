<script setup lang="ts">
import { computed } from "vue";
import { mix, soft, type ChartIds } from "./chart-kit";

const props = withDefaults(
  defineProps<{ x: number; y: number; w: number; h: number; r?: number; color: string; ids: ChartIds; gradKey: string; tint?: boolean; hatch?: boolean; opacity?: number }>(),
  { r: 4, opacity: 1 },
);
const rr = computed(() => Math.min(props.r, props.w / 2, props.h / 2));
const stroke = computed(() => (props.tint ? mix(props.color, 0.05, "#000000") : mix(props.color, 0.22, "#000000")));
</script>

<!-- One finished bar / capsule / segment. -->
<template>
  <g v-if="h > 0 && w > 0" :filter="'url(#' + ids.shadow + ')'" :opacity="opacity">
    <rect :x="x" :y="y" :width="w" :height="h" :rx="rr" :fill="tint ? undefined : 'url(#' + ids.grad(gradKey) + ')'" :style="tint ? { fill: soft(color, 0.78) } : undefined" />
    <rect v-if="hatch" :x="x" :y="y" :width="w" :height="h" :rx="rr" :fill="'url(#' + ids.hatch + ')'" />
    <rect :x="x + 0.5" :y="y + 0.5" :width="w - 1" :height="h - 1" :rx="Math.max(rr - 0.5, 0)" fill="none" :stroke="stroke" :stroke-opacity="tint ? 0.2 : 0.38" />
    <line v-if="h > 3 && w > 2 * rr" :x1="x + rr" :x2="x + w - rr" :y1="y + 1.5" :y2="y + 1.5" :style="{ stroke: tint ? 'var(--fu-mix, #fff)' : '#fff' }" :stroke-opacity="tint ? 0.55 : 0.3" />
  </g>
</template>
