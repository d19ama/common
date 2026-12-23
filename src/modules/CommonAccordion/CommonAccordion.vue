<script lang="ts" setup>
import {
  computed,
  provide,
} from 'vue';
import {
  commonAccordionContextKey,
  useCommonAccordion,
} from './composables';
import type {
  CommonAccordionProps,
  CommonAccordionSlots,
} from './types';

const props = withDefaults(defineProps<CommonAccordionProps>(), {
  multiple: false,
});

defineSlots<CommonAccordionSlots>();

const accordion = useCommonAccordion(computed(() => props.multiple));

provide(commonAccordionContextKey, accordion);
</script>

<template>
  <div class="common-accordion">
    <slot />
  </div>
</template>

<style lang="scss">
.common-accordion {
  display: flex;
  flex-flow: column nowrap;
}
</style>
