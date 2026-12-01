<script setup lang="ts">
import { computed, ref } from "vue";
import { cx } from "./cx";

const props = defineProps<{ options: string[]; defaultValue?: string }>();
const emit = defineEmits<{ change: [value: string] }>();
const value = ref(props.defaultValue ?? props.options[0]);
const index = computed(() => Math.max(0, props.options.indexOf(value.value)));
function pick(o: string) {
  value.value = o;
  emit("change", o);
}
</script>

<template>
  <div role="radiogroup" class="relative inline-grid h-8 rounded-fu-sm bg-fu-hover p-0.5" :style="{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }">
    <span
      aria-hidden="true"
      class="absolute inset-y-0.5 left-0.5 rounded-[calc(var(--fu-radius-sm)-2px)] border border-fu-line bg-fu-surface shadow-fu-card transition-transform duration-200 ease-out"
      :style="{ width: `calc((100% - 4px) / ${options.length})`, transform: `translateX(${index * 100}%)` }"
    />
    <button
      v-for="o in options"
      :key="o"
      role="radio"
      :aria-checked="o === value"
      :class="cx('relative z-10 px-3 text-[13px] font-medium transition-colors', o === value ? 'text-fu-ink' : 'text-fu-muted hover:text-fu-body')"
      @click="pick(o)"
    >
      {{ o }}
    </button>
  </div>
</template>
