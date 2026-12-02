<script setup lang="ts">
import { computed } from "vue";
import { mix, soft } from "./chart-kit";

const props = withDefaults(defineProps<{ value: number; max?: number; pills?: number; color?: string; label?: string }>(), {
  max: 100,
  pills: 24,
  color: "#fd4b23",
  label: "Execution capacity",
});
const on = computed(() => Math.round((props.value / props.max) * props.pills));
</script>

<!-- Capacity / quota as tall pills: filled pills carry the gradient, the remainder is a 16% tint. -->
<template>
  <div class="w-full">
    <div class="mb-2 flex items-baseline justify-between">
      <span class="text-[13px] text-fu-muted">{{ label }}</span>
      <span class="text-sm font-medium tabular-nums text-fu-ink">{{ value }}<span class="text-fu-faint"> / {{ max }}</span></span>
    </div>
    <div class="flex h-7 gap-[3px]" role="meter" :aria-valuenow="value" :aria-valuemin="0" :aria-valuemax="max" :aria-label="label">
      <span
        v-for="i in pills"
        :key="i"
        class="flex-1 rounded-full"
        :style="
          i - 1 < on
            ? { background: 'linear-gradient(' + mix(color, 0.13) + ',' + color + ')', boxShadow: 'inset 0 0 0 1px ' + mix(color, 0.22, '#000000') + '55, inset 0 1px 0 #ffffff4d' }
            : { background: soft(color, 0.84) }
        "
      />
    </div>
  </div>
</template>
