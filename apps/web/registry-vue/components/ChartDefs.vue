<script setup lang="ts">
import { mix, type ChartIds } from "./chart-kit";

defineProps<{ ids: ChartIds; colors: Record<string, string> }>();
</script>

<template>
  <defs>
    <linearGradient v-for="(c, k) in colors" :key="k" :id="ids.grad(String(k))" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" :stop-color="mix(c, 0.13)" />
      <stop offset="1" :stop-color="c" />
    </linearGradient>
    <linearGradient v-for="(c, k) in colors" :key="'a' + k" :id="ids.area(String(k))" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" :stop-color="c" stop-opacity="0.16" />
      <stop offset="1" :stop-color="c" stop-opacity="0" />
    </linearGradient>
    <pattern :id="ids.hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="1.3" height="5" :style="{ fill: 'var(--fu-mix, #fff)' }" opacity="0.6" />
    </pattern>
    <filter :id="ids.shadow" x="-20%" y="-20%" width="140%" height="160%">
      <feDropShadow dx="0" dy="1" stdDeviation="0.7" flood-color="#0d0d12" flood-opacity="0.09" />
    </filter>
  </defs>
</template>
