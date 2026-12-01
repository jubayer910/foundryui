<script setup lang="ts">
import { DropdownMenuContent, DropdownMenuItem, DropdownMenuPortal, DropdownMenuRoot, DropdownMenuSeparator, DropdownMenuTrigger } from "reka-ui";
import Icon from "./Icon.vue";
import type { IconName } from "./icons";
import { cx } from "./cx";

export type MenuEntry = { label: string; icon?: IconName; shortcut?: string; danger?: boolean; onSelect?: () => void } | "separator";

/** The trigger is the #trigger slot (one element, e.g. a Button). */
withDefaults(defineProps<{ items: MenuEntry[]; align?: "start" | "center" | "end" }>(), { align: "end" });
</script>

<template>
  <DropdownMenuRoot :modal="false">
    <DropdownMenuTrigger as-child><slot name="trigger" /></DropdownMenuTrigger>
    <DropdownMenuPortal>
      <DropdownMenuContent
        :align="align"
        :side-offset="6"
        class="z-50 min-w-48 origin-[var(--reka-dropdown-menu-content-transform-origin)] rounded-fu-md border border-fu-line bg-fu-surface p-1 shadow-fu-overlay outline-none transition-[opacity,transform] duration-150 starting:scale-[0.97] starting:opacity-0"
      >
        <template v-for="(it, i) in items" :key="i">
          <DropdownMenuSeparator v-if="it === 'separator'" class="mx-1 my-1 h-px bg-fu-line" />
          <DropdownMenuItem
            v-else
            :class="
              cx(
                'flex cursor-default select-none items-center gap-2 rounded-fu-xs px-2.5 py-2 text-[13px] outline-none data-[highlighted]:bg-fu-hover',
                it.danger ? 'text-fu-negative-text' : 'text-fu-body data-[highlighted]:text-fu-ink',
              )
            "
            @select="it.onSelect?.()"
          >
            <Icon v-if="it.icon" :name="it.icon" :size="16" :class="it.danger ? '' : 'text-fu-muted'" />
            <span class="flex-1">{{ it.label }}</span>
            <kbd v-if="it.shortcut" class="font-fu-mono text-[11px] text-fu-faint">{{ it.shortcut }}</kbd>
          </DropdownMenuItem>
        </template>
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenuRoot>
</template>
