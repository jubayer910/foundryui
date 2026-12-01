<script setup lang="ts">
import Icon from "./Icon.vue";
import type { IconName } from "./icons";
import { cx } from "./cx";

withDefaults(defineProps<{ icon: IconName; label: string; size?: "sm" | "md"; indicator?: boolean }>(), { size: "md" });
</script>

<template>
  <button
    :aria-label="label"
    :class="
      cx(
        'relative inline-flex items-center justify-center rounded-fu-sm border border-fu-line-strong bg-fu-surface text-fu-body transition-colors duration-150 hover:bg-fu-hover hover:text-fu-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fu-accent',
        size === 'sm' ? 'size-8' : 'size-9',
      )
    "
  >
    <Icon :name="icon" :size="size === 'sm' ? 16 : 18" />
    <span v-if="indicator" class="absolute right-2 top-2 size-1.5 rounded-full bg-fu-accent ring-2 ring-fu-surface" />
  </button>
</template>
