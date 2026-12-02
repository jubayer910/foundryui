<script lang="ts">
import type { IconName } from "./icons";

export interface NavItem {
  label: string;
  icon: IconName;
  badge?: number;
}

const DEFAULT: { group: string; items: NavItem[] }[] = [
  { group: "Workspace", items: [{ label: "Overview", icon: "home" }, { label: "Analytics", icon: "chart-capsule" }, { label: "Invoices", icon: "invoice", badge: 4 }, { label: "Customers", icon: "user" }] },
  { group: "Finance", items: [{ label: "Wallet", icon: "wallet" }, { label: "Cards", icon: "credit-card" }, { label: "Schedule", icon: "calendar" }] },
];
</script>

<script setup lang="ts">
import { ref } from "vue";
import Icon from "./Icon.vue";
import { cx } from "./cx";

withDefaults(defineProps<{ groups?: { group: string; items: NavItem[] }[]; brand?: string }>(), { groups: () => DEFAULT, brand: "Loopo" });
const active = ref("Overview");
</script>

<!-- Sidebar navigation: grouped items, active surface with hairline, count badges. -->
<template>
  <nav class="flex w-60 flex-col gap-5 rounded-fu-lg border border-fu-line bg-fu-page p-3" aria-label="Main">
    <div class="flex items-center gap-2 px-2 pt-1">
      <span class="flex size-7 items-center justify-center rounded-fu-sm text-white shadow-fu-button [background:var(--fu-accent-grad)]">
        <Icon name="layers" :size="15" />
      </span>
      <span class="text-[15px] font-medium tracking-[-0.02em] text-fu-ink">{{ brand }}</span>
    </div>
    <div v-for="g in groups" :key="g.group" class="flex flex-col gap-0.5">
      <p class="px-2.5 pb-1 text-[11px] font-medium uppercase tracking-[0.05em] text-fu-faint">{{ g.group }}</p>
      <button
        v-for="it in g.items"
        :key="it.label"
        :aria-current="it.label === active ? 'page' : undefined"
        :class="
          cx(
            'flex h-9 items-center gap-2.5 rounded-fu-md border px-2.5 text-[13px] font-medium transition-colors',
            it.label === active ? 'border-fu-line-strong bg-fu-selected text-fu-ink' : 'border-transparent text-fu-muted hover:bg-fu-hover hover:text-fu-body',
          )
        "
        @click="active = it.label"
      >
        <Icon :name="it.icon" :size="17" />
        <span class="flex-1 text-left">{{ it.label }}</span>
        <span v-if="it.badge !== undefined" class="rounded-full bg-fu-surface px-1.5 text-[11px] tabular-nums text-fu-muted ring-1 ring-fu-line">{{ it.badge }}</span>
      </button>
    </div>
  </nav>
</template>
