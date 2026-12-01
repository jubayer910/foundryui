<script setup lang="ts">
import { useId } from "vue";
import { ICONS, type IconName } from "./icons";

const props = withDefaults(defineProps<{ name: IconName; size?: number; strokeWidth?: number }>(), { size: 20, strokeWidth: 1.5 });
const maskId = useId();
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" :stroke-width="strokeWidth" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <template v-if="ICONS[props.name].badge">
      <mask :id="maskId">
        <rect width="24" height="24" fill="#fff" />
        <circle cx="18" cy="18" r="5" fill="#000" />
      </mask>
      <g :mask="`url(#${maskId})`" v-html="ICONS[props.name].body" />
      <template v-if="ICONS[props.name].badge === 'plus'">
        <path d="M18 15.5 V20.5" />
        <path d="M15.5 18 H20.5" />
      </template>
      <path v-else d="M15.75 18.25 L17.25 19.75 L20.25 16.5" />
    </template>
    <g v-else v-html="ICONS[props.name].body" />
  </svg>
</template>
