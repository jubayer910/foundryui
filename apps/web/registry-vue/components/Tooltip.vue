<script setup lang="ts">
import { TooltipContent, TooltipPortal, TooltipProvider, TooltipRoot, TooltipTrigger } from "reka-ui";

/** The trigger is the default slot; the tip is `content` or the #content slot. */
withDefaults(defineProps<{ content?: string; side?: "top" | "bottom" | "left" | "right" }>(), { side: "top" });
</script>

<template>
  <TooltipProvider :delay-duration="250">
    <TooltipRoot>
      <TooltipTrigger as-child><slot /></TooltipTrigger>
      <TooltipPortal>
        <TooltipContent
          :side="side"
          :side-offset="8"
          class="z-50 origin-[var(--reka-tooltip-content-transform-origin)] rounded-fu-sm border border-fu-line bg-fu-surface px-2.5 py-1.5 text-xs font-medium text-fu-ink shadow-fu-overlay transition-[opacity,transform] duration-150 starting:scale-95 starting:opacity-0"
        >
          <slot name="content">{{ content }}</slot>
        </TooltipContent>
      </TooltipPortal>
    </TooltipRoot>
  </TooltipProvider>
</template>
