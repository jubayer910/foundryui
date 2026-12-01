<script lang="ts">
export interface Txn {
  id: string;
  customer: string;
  date: string;
  amount: number;
  status: "Paid" | "Pending" | "Failed" | "Refunded";
}

const DEFAULT: Txn[] = [
  { id: "INV-2041", customer: "Northwind Labs", date: "Nov 06, 2026", amount: 4280.0, status: "Paid" },
  { id: "INV-2040", customer: "Acme Robotics", date: "Nov 05, 2026", amount: 1199.5, status: "Pending" },
  { id: "INV-2039", customer: "Lumen Health", date: "Nov 05, 2026", amount: 860.0, status: "Paid" },
  { id: "INV-2038", customer: "Orbit Freight", date: "Nov 04, 2026", amount: 2310.75, status: "Failed" },
  { id: "INV-2037", customer: "Kestrel Studio", date: "Nov 03, 2026", amount: 640.0, status: "Refunded" },
  { id: "INV-2036", customer: "Halcyon Bank", date: "Nov 02, 2026", amount: 9875.0, status: "Paid" },
];
const TONE = { Paid: "positive", Pending: "warning", Failed: "negative", Refunded: "neutral" } as const;
</script>

<script setup lang="ts">
import { computed, ref } from "vue";
import Badge from "./Badge.vue";
import Checkbox from "./Checkbox.vue";
import Icon from "./Icon.vue";
import { cx } from "./cx";

const props = withDefaults(defineProps<{ rows?: Txn[] }>(), { rows: () => DEFAULT });
const desc = ref(true);
const sel = ref<string[]>([]);
const sorted = computed(() => [...props.rows].sort((a, b) => (desc.value ? b.amount - a.amount : a.amount - b.amount)));
const toggle = (id: string) => (sel.value = sel.value.includes(id) ? sel.value.filter((x) => x !== id) : [...sel.value, id]);
</script>

<!-- Transactions table: sortable amount, row selection with bulk bar, status pills, tabular numbers. -->
<template>
  <div class="w-full overflow-hidden rounded-fu-lg border border-fu-line bg-fu-surface">
    <div v-if="sel.length > 0" class="flex items-center justify-between border-b border-fu-line bg-fu-sunken px-4 py-2 text-[13px]">
      <span class="text-fu-body">{{ sel.length }} selected</span>
      <button class="font-medium text-fu-accent-text" @click="sel = []">Clear</button>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full min-w-[560px] text-left text-[13px]">
        <thead class="bg-fu-sunken text-[11px] font-medium uppercase tracking-[0.04em] text-fu-muted">
          <tr>
            <th class="w-10 py-2.5 pl-4" />
            <th class="py-2.5 font-medium">Invoice</th>
            <th class="py-2.5 font-medium">Customer</th>
            <th class="py-2.5 font-medium">Date</th>
            <th class="py-2.5 pr-4 text-right font-medium">
              <button class="inline-flex items-center gap-1 uppercase hover:text-fu-ink" @click="desc = !desc">
                Amount
                <Icon name="chevron-down" :size="12" :class="cx('transition-transform', !desc && 'rotate-180')" />
              </button>
            </th>
            <th class="py-2.5 pr-4 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in sorted" :key="r.id" :class="cx('border-t border-fu-line transition-colors hover:bg-fu-sunken', sel.includes(r.id) && 'bg-fu-accent-soft/50')">
            <td class="py-3 pl-4">
              <Checkbox :default-checked="sel.includes(r.id)" @update:model-value="toggle(r.id)" />
            </td>
            <td class="py-3 font-fu-mono text-xs text-fu-muted">{{ r.id }}</td>
            <td class="py-3 font-medium text-fu-ink">{{ r.customer }}</td>
            <td class="py-3 text-fu-muted">{{ r.date }}</td>
            <td class="py-3 pr-4 text-right font-medium tabular-nums text-fu-ink">${{ r.amount.toLocaleString(undefined, { minimumFractionDigits: 2 }) }}</td>
            <td class="py-3 pr-4">
              <Badge :tone="TONE[r.status]">{{ r.status }}</Badge>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
