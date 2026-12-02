<script setup lang="ts">
withDefaults(defineProps<{ width: number; height: number; rows: number; left?: number }>(), { left: 0 });
</script>

<template>
  <g>
    <line
      v-for="i in rows + 1"
      :key="i"
      :x1="left"
      :x2="width"
      :y1="(height / rows) * (i - 1)"
      :y2="(height / rows) * (i - 1)"
      :style="{ stroke: i - 1 === rows ? 'var(--fu-grid-base)' : 'var(--fu-grid)' }"
      :stroke-dasharray="i - 1 === rows ? undefined : '3 3'"
    />
  </g>
</template>
