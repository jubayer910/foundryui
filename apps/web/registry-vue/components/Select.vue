<script setup lang="ts">
import { SelectContent, SelectIcon, SelectItem, SelectItemIndicator, SelectItemText, SelectPortal, SelectRoot, SelectTrigger, SelectValue, SelectViewport } from "reka-ui";
import Icon from "./Icon.vue";

export interface SelectOption { value: string; label: string }

const props = defineProps<{ options: SelectOption[]; defaultValue?: string; ariaLabel?: string }>();
/** v-model is optional: without it the select keeps its own value (defaultValue, else the first option). */
const model = defineModel<string>();
</script>

<!-- Accessible select built on Reka UI with a scale-in popup and check indicator. -->
<template>
  <SelectRoot v-model="model" :default-value="props.defaultValue ?? props.options[0]?.value">
    <SelectTrigger
      :aria-label="ariaLabel"
      class="group inline-flex h-8 items-center gap-1.5 rounded-fu-sm border border-fu-line-strong bg-fu-surface pl-2.5 pr-2 text-[13px] font-medium text-fu-ink outline-none transition-colors hover:bg-fu-hover data-[state=open]:bg-fu-hover focus-visible:outline-2 focus-visible:outline-fu-accent"
    >
      <SelectValue />
      <SelectIcon class="text-fu-muted transition-transform duration-150 group-data-[state=open]:rotate-180">
        <Icon name="chevron-down" :size="14" />
      </SelectIcon>
    </SelectTrigger>
    <SelectPortal>
      <SelectContent
        position="popper"
        align="center"
        :side-offset="6"
        class="z-50 min-w-[var(--reka-select-trigger-width)] origin-[var(--reka-select-content-transform-origin)] rounded-fu-md border border-fu-line bg-fu-surface p-1 shadow-fu-overlay outline-none transition-[opacity,transform] duration-150 starting:scale-[0.97] starting:opacity-0"
      >
        <SelectViewport>
          <SelectItem
            v-for="o in options"
            :key="o.value"
            :value="o.value"
            class="flex cursor-default select-none items-center justify-between gap-6 rounded-fu-xs px-2.5 py-2 text-[13px] text-fu-body outline-none data-[highlighted]:bg-fu-hover data-[highlighted]:text-fu-ink"
          >
            <SelectItemText>{{ o.label }}</SelectItemText>
            <SelectItemIndicator class="text-fu-accent-text">
              <Icon name="check" :size="14" />
            </SelectItemIndicator>
          </SelectItem>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>
