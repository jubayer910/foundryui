<script setup lang="ts">
import { cx } from "./cx";

type Tone = "neutral" | "accent" | "positive" | "negative" | "warning";

withDefaults(defineProps<{ tone?: Tone }>(), { tone: "neutral" });

const tones: Record<Tone, string> = {
  neutral: "bg-fu-hover text-fu-body border-fu-line",
  accent: "bg-fu-accent-soft text-fu-accent-text border-[color-mix(in_srgb,var(--fu-accent)_18%,transparent)]",
  positive: "bg-fu-positive-soft text-fu-positive-text border-[color-mix(in_srgb,var(--fu-positive)_18%,transparent)]",
  negative: "bg-fu-negative-soft text-fu-negative-text border-[color-mix(in_srgb,var(--fu-negative)_18%,transparent)]",
  warning: "bg-fu-warning-soft text-fu-warning-text border-[color-mix(in_srgb,var(--fu-warning)_20%,transparent)]",
};
</script>

<!-- Status pill. No leading dot by design: use an icon if a glyph is needed. -->
<template>
  <span :class="cx('inline-flex h-6 items-center gap-1 rounded-full border px-2.5 text-xs font-medium', tones[tone])"><slot /></span>
</template>
