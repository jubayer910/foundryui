<script setup lang="ts">
import { computed } from "vue";
import { cx } from "./cx";

const props = withDefaults(defineProps<{ value: number; suffix?: string }>(), { suffix: "%" });
const up = computed(() => props.value >= 0);
</script>

<!-- Soft 10% pill with a filled triangle. Positive = up/green, negative = down/red. -->
<template>
  <span
    :class="
      cx(
        'inline-flex h-5 items-center gap-1 rounded-full px-1.5 text-[11px] font-medium tabular-nums',
        up ? 'bg-fu-positive-soft text-fu-positive-text' : 'bg-fu-negative-soft text-fu-negative-text',
      )
    "
  >
    <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true" :class="up ? '' : 'rotate-180'">
      <path d="M4 1.2 L7.2 6.4 H0.8 Z" fill="currentColor" />
    </svg>
    {{ Math.abs(value).toFixed(1) }}{{ suffix }}
  </span>
</template>
