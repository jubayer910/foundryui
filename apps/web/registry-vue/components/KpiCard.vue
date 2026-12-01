<script setup lang="ts">
import { computed, useId } from "vue";
import DeltaChip from "./DeltaChip.vue";
import Icon from "./Icon.vue";
import type { IconName } from "./icons";
import { mix, seededSeries } from "./chart-kit";

const props = withDefaults(defineProps<{ label: string; value: string; delta: number; icon?: IconName; series?: number[]; color?: string; caption?: string }>(), {
  icon: "chart-capsule",
  caption: "vs last month",
});

const id = (useId() ?? "k").replace(/[^a-zA-Z0-9]/g, "");
const W = 120;
const H = 36;
const data = computed(() => props.series ?? seededSeries(props.label.length * 13, 24, 100, props.delta >= 0 ? 2.2 : -1.6, 22));
const c = computed(() => props.color ?? (props.delta >= 0 ? "#18b170" : "#e5484d"));
const line = computed(() => {
  const min = Math.min(...data.value);
  const max = Math.max(...data.value);
  return data.value
    .map((v, i) => [(i / (data.value.length - 1)) * W, H - ((v - min) / (max - min || 1)) * (H - 4) - 2])
    .map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1))
    .join(" ");
});
</script>

<!-- KPI card: label + icon, value, delta pill, and an inner well holding an area sparkline. -->
<template>
  <div class="flex min-w-56 flex-col gap-3 rounded-fu-lg border border-fu-line bg-fu-surface p-3 shadow-fu-card">
    <div class="flex items-center gap-2 px-1 text-[13px] font-medium text-fu-body">
      <span class="flex size-6 items-center justify-center rounded-fu-xs bg-fu-hover text-fu-muted">
        <Icon :name="icon" :size="15" />
      </span>
      {{ label }}
    </div>
    <div class="flex items-end justify-between gap-3 rounded-fu-sm bg-white/90 p-3 shadow-[0_0_1px_rgb(0_0_0/0.25)]">
      <div class="flex flex-col gap-1.5">
        <span class="text-xl font-medium tracking-[-0.02em] tabular-nums text-fu-ink">{{ value }}</span>
        <span class="flex items-center gap-1.5 text-[11px] text-fu-muted">
          <DeltaChip :value="delta" />
          {{ caption }}
        </span>
      </div>
      <svg :viewBox="'0 0 ' + W + ' ' + H" class="h-9 w-28 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient :id="'k' + id" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" :stop-color="c" stop-opacity="0.22" />
            <stop offset="1" :stop-color="c" stop-opacity="0" />
          </linearGradient>
        </defs>
        <path :d="line + ' L' + W + ' ' + H + ' L0 ' + H + ' Z'" :fill="'url(#k' + id + ')'" />
        <path :d="line" fill="none" :stroke="c" stroke-width="1.5" stroke-linejoin="round" :style="{ filter: 'drop-shadow(0 1px 1.5px ' + mix(c, 0.4) + ')' }" />
      </svg>
    </div>
  </div>
</template>
