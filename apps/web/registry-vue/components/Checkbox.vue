<script setup lang="ts">
import { CheckboxIndicator, CheckboxRoot } from "reka-ui";
import Icon from "./Icon.vue";

defineProps<{ label?: string; defaultChecked?: boolean }>();
/** v-model (boolean) is optional; without it the checkbox starts at defaultChecked. */
const model = defineModel<boolean>({ default: undefined });
</script>

<template>
  <label class="inline-flex cursor-pointer items-center gap-2.5 text-sm text-fu-body">
    <CheckboxRoot
      v-model="model"
      :default-value="defaultChecked"
      class="flex size-[18px] items-center justify-center rounded-[5px] border border-fu-line-strong bg-fu-surface transition-colors data-[state=checked]:border-fu-ink data-[state=checked]:bg-fu-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fu-accent"
    >
      <CheckboxIndicator class="text-fu-surface">
        <Icon name="check" :size="13" :stroke-width="2" />
      </CheckboxIndicator>
    </CheckboxRoot>
    {{ label }}
  </label>
</template>
