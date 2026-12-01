<script setup lang="ts">
import { SwitchRoot, SwitchThumb } from "reka-ui";

defineProps<{ label?: string; defaultChecked?: boolean }>();
/** v-model (boolean) is optional; without it the switch starts at defaultChecked. */
const model = defineModel<boolean>({ default: undefined });
</script>

<template>
  <label class="inline-flex cursor-pointer items-center gap-2.5 text-sm text-fu-body">
    <SwitchRoot
      v-model="model"
      :default-value="defaultChecked"
      class="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-fu-line-strong transition-colors duration-200 data-[state=checked]:bg-fu-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fu-accent"
    >
      <SwitchThumb class="block size-4 translate-x-0.5 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.2)] transition-transform duration-200 ease-out data-[state=checked]:translate-x-[18px]" />
    </SwitchRoot>
    {{ label }}
  </label>
</template>
