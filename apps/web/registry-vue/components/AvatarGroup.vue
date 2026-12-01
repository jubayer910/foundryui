<script setup lang="ts">
import { computed } from "vue";

const TINTS = ["#ffe3d9", "#dce9ff", "#ffe1ee", "#fdf1c9", "#dff5ea"];

const props = withDefaults(defineProps<{ names: string[]; max?: number; size?: number }>(), { max: 4, size: 28 });
const shown = computed(() => props.names.slice(0, props.max));
const rest = computed(() => props.names.length - shown.value.length);
const initials = (n: string) => n.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
</script>

<template>
  <div class="flex items-center">
    <span
      v-for="(n, i) in shown"
      :key="n"
      :title="n"
      class="-ml-2 flex items-center justify-center rounded-full font-medium text-fu-body ring-2 ring-fu-surface first:ml-0"
      :style="{ width: size + 'px', height: size + 'px', fontSize: size * 0.38 + 'px', background: TINTS[i % TINTS.length] }"
    >
      {{ initials(n) }}
    </span>
    <span
      v-if="rest > 0"
      class="-ml-2 flex items-center justify-center rounded-full bg-fu-hover font-medium text-fu-muted ring-2 ring-fu-surface"
      :style="{ width: size + 'px', height: size + 'px', fontSize: size * 0.36 + 'px' }"
    >
      +{{ rest }}
    </span>
  </div>
</template>
