<script setup lang="ts">
import { TabsContent, TabsIndicator, TabsList, TabsRoot, TabsTrigger } from "reka-ui";

/** Each item's panel is the slot named after its value, e.g. <template #overview>…</template>; `content` is the plain-text fallback. */
const props = defineProps<{ items: { value: string; label: string; content?: string }[]; defaultValue?: string }>();
</script>

<template>
  <TabsRoot :default-value="props.defaultValue ?? props.items[0]?.value">
    <TabsList class="relative flex gap-5 border-b border-fu-line">
      <TabsTrigger
        v-for="i in items"
        :key="i.value"
        :value="i.value"
        class="h-9 text-[13px] font-medium text-fu-muted outline-none transition-colors hover:text-fu-body data-[active]:text-fu-ink focus-visible:text-fu-ink"
      >
        {{ i.label }}
      </TabsTrigger>
      <TabsIndicator class="absolute bottom-[-1px] left-0 h-0.5 w-[var(--reka-tabs-indicator-size)] translate-x-[var(--reka-tabs-indicator-position)] rounded-full bg-fu-ink transition-[transform,width] duration-200 ease-out" />
    </TabsList>
    <TabsContent v-for="i in items" :key="i.value" :value="i.value" class="pt-4 text-sm text-fu-body outline-none">
      <slot :name="i.value">{{ i.content }}</slot>
    </TabsContent>
  </TabsRoot>
</template>
