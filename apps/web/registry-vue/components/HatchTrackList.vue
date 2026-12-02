<script lang="ts">
export interface HatchTrackRow {
  label: string;
  value: number;
  meta?: string;
}

const DEFAULT: HatchTrackRow[] = [
  { label: "Stripe", value: 64, meta: "$42,180" },
  { label: "PayPal", value: 21, meta: "$13,840" },
  { label: "Bank transfer", value: 11, meta: "$7,260" },
  { label: "Crypto", value: 4, meta: "$2,640" },
];
</script>

<script setup lang="ts">
import { computed } from "vue";
import { mix, soft } from "./chart-kit";

const props = withDefaults(defineProps<{ rows?: HatchTrackRow[]; color?: string }>(), { rows: () => DEFAULT, color: "#fd4b23" });
const hatch = computed(() => "repeating-linear-gradient(135deg, " + soft(props.color, 0.86) + " 0 1.3px, " + soft(props.color, 0.94) + " 1.3px 5px)");
</script>

<!-- Share of total in a list: gradient fill on a hatched pale track, value at the end. -->
<template>
  <ul class="flex w-full flex-col gap-4">
    <li v-for="r in rows" :key="r.label" class="flex flex-col gap-1.5">
      <div class="flex items-baseline justify-between text-[13px]">
        <span class="text-fu-body">{{ r.label }}</span>
        <span class="tabular-nums text-fu-muted"><span v-if="r.meta" class="mr-2 font-medium text-fu-ink">{{ r.meta }}</span>{{ r.value }}%</span>
      </div>
      <div class="h-2 rounded-full" :style="{ background: hatch }">
        <div
          class="h-full rounded-full"
          :style="{ width: r.value + '%', background: 'linear-gradient(90deg,' + mix(color, 0.13) + ',' + color + ')', boxShadow: 'inset 0 0 0 1px ' + mix(color, 0.22, '#000000') + '40' }"
        />
      </div>
    </li>
  </ul>
</template>
