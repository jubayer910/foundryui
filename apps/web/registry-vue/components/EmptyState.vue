<script setup lang="ts">
import Icon from "./Icon.vue";
import type { IconName } from "./icons";

withDefaults(defineProps<{ icon?: IconName; title: string; description: string }>(), { icon: "folder" });
</script>

<!-- Empty state: icon tile, one-line title, helpful description, one primary action (#action slot). -->
<template>
  <div class="flex w-full flex-col items-center rounded-fu-lg border border-dashed border-fu-line-strong bg-fu-sunken px-6 py-10 text-center">
    <span class="relative mb-4 flex size-12 items-center justify-center rounded-fu-md border border-fu-line bg-fu-surface text-fu-ink shadow-fu-card">
      <Icon :name="icon" :size="22" />
    </span>
    <h3 class="text-[15px] font-medium tracking-[-0.01em] text-fu-ink">{{ title }}</h3>
    <p class="mt-1 max-w-72 text-[13px] leading-relaxed text-fu-muted">{{ description }}</p>
    <div v-if="$slots.action" class="mt-5"><slot name="action" /></div>
  </div>
</template>
