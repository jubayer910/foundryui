<script setup lang="ts">
import { computed, useAttrs } from "vue";
import Icon from "./Icon.vue";
import { cx } from "./cx";

defineOptions({ inheritAttrs: false });
withDefaults(defineProps<{ shortcut?: string; placeholder?: string }>(), { shortcut: "⌘K", placeholder: "Search" });
const model = defineModel<string>();
const attrs = useAttrs();
const inputAttrs = computed(() => {
  const { class: _c, style: _s, ...rest } = attrs;
  return rest;
});
</script>

<template>
  <label
    :class="
      cx(
        'flex h-9 w-full max-w-72 items-center gap-2 rounded-fu-sm border border-fu-line-strong bg-fu-surface pl-2.5 pr-1.5 text-sm transition-[border-color] focus-within:border-fu-accent',
        attrs.class as string,
      )
    "
    :style="attrs.style as string"
  >
    <Icon name="search" :size="16" class="shrink-0 text-fu-muted" />
    <input v-model="model" type="search" :placeholder="placeholder" class="w-full min-w-0 bg-transparent text-fu-ink outline-none placeholder:text-fu-faint" v-bind="inputAttrs" />
    <kbd v-if="shortcut" class="rounded-fu-xs border border-fu-line bg-fu-sunken px-1.5 py-0.5 font-fu-mono text-[11px] text-fu-muted">{{ shortcut }}</kbd>
  </label>
</template>
