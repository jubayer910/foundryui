<script setup lang="ts">
defineProps<{ title: string; rows: { label: string; value: string; color: string }[] }>();
</script>

<!-- Tooltip card used by the charts. Extra classes (position) fall through to the root. -->
<template>
  <div class="pointer-events-none min-w-40 rounded-[10px] border border-fu-tooltip-line bg-fu-tooltip px-3 py-2.5 shadow-[0_8px_20px_-4px_rgb(13_13_18/0.08),0_1px_2px_rgb(13_13_18/0.05)]">
    <p class="text-[11px] text-fu-muted">{{ title }}</p>
    <div class="mt-1.5 flex flex-col gap-1">
      <div v-for="r in rows" :key="r.label" class="flex items-center gap-2 text-xs">
        <span class="size-2 rounded-[3px]" :style="{ background: r.color }" />
        <span class="flex-1 text-fu-muted">{{ r.label }}</span>
        <span class="font-medium tabular-nums text-fu-ink">{{ r.value }}</span>
      </div>
    </div>
  </div>
</template>
