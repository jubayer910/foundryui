<script setup lang="ts">
import { computed, useAttrs } from "vue";
import Icon from "./Icon.vue";
import type { IconName } from "./icons";
import { cx } from "./cx";

defineOptions({ inheritAttrs: false });
const props = defineProps<{ label?: string; hint?: string; error?: string; leadingIcon?: IconName; id?: string }>();
const model = defineModel<string>();
const attrs = useAttrs();
const inputId = computed(() => props.id ?? (props.label ? `in-${props.label.toLowerCase().replace(/\s+/g, "-")}` : undefined));
// class/style go on the wrapper, everything else (placeholder, type, value…) on the <input>
const inputAttrs = computed(() => {
  const { class: _c, style: _s, ...rest } = attrs;
  return rest;
});
</script>

<template>
  <div :class="cx('flex flex-col gap-1.5', attrs.class as string)" :style="attrs.style as string">
    <label v-if="label" :for="inputId" class="text-[13px] font-medium text-fu-ink">{{ label }}</label>
    <div
      :class="
        cx(
          'flex h-9 items-center gap-2 rounded-fu-sm border bg-fu-surface px-2.5 transition-[border-color,box-shadow] duration-150 focus-within:shadow-[0_0_0_3px_color-mix(in_srgb,var(--fu-accent)_14%,transparent)]',
          error ? 'border-fu-negative' : 'border-fu-line-strong focus-within:border-fu-accent',
        )
      "
    >
      <Icon v-if="leadingIcon" :name="leadingIcon" :size="16" class="shrink-0 text-fu-muted" />
      <input
        :id="inputId"
        v-model="model"
        class="h-full w-full min-w-0 bg-transparent text-sm text-fu-ink outline-none placeholder:text-fu-faint"
        :aria-invalid="error ? true : undefined"
        v-bind="inputAttrs"
      />
      <slot name="trailing" />
    </div>
    <p v-if="error || hint" :class="cx('text-xs', error ? 'text-fu-negative-text' : 'text-fu-muted')">{{ error ?? hint }}</p>
  </div>
</template>
