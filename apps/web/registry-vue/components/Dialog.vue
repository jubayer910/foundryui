<script setup lang="ts">
import { DialogClose, DialogContent, DialogDescription, DialogOverlay, DialogPortal, DialogRoot, DialogTitle, DialogTrigger } from "reka-ui";
import Icon from "./Icon.vue";

/** Slots: #trigger (one element), default (body), #footer (actions). v-model:open is optional. */
defineProps<{ title: string; description?: string }>();
const open = defineModel<boolean>("open", { default: undefined });
</script>

<template>
  <DialogRoot v-model:open="open">
    <DialogTrigger as-child><slot name="trigger" /></DialogTrigger>
    <DialogPortal>
      <DialogOverlay class="fixed inset-0 z-40 bg-[rgb(13_13_18/0.32)] transition-opacity duration-200 starting:opacity-0" />
      <DialogContent
        class="fixed left-1/2 top-1/2 z-50 w-[min(440px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 rounded-fu-lg border border-fu-line bg-fu-surface p-5 shadow-fu-overlay outline-none transition-[opacity,scale] duration-200 starting:scale-[0.97] starting:opacity-0"
      >
        <div class="flex items-start justify-between gap-4">
          <div>
            <DialogTitle class="text-base font-medium tracking-[-0.01em] text-fu-ink">{{ title }}</DialogTitle>
            <DialogDescription v-if="description" class="mt-1 text-[13px] leading-relaxed text-fu-muted">{{ description }}</DialogDescription>
          </div>
          <DialogClose aria-label="Close" class="-mr-1 -mt-1 rounded-fu-xs p-1 text-fu-muted hover:bg-fu-hover hover:text-fu-ink">
            <Icon name="x" :size="16" />
          </DialogClose>
        </div>
        <div v-if="$slots.default" class="mt-4"><slot /></div>
        <div v-if="$slots.footer" class="mt-5 flex justify-end gap-2"><slot name="footer" /></div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
