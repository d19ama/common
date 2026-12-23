<script setup lang="ts">
import { computed } from 'vue';
import type {
  CommonModalActionsProps,
  CommonModalActionsSlots,
} from './types';
import type { HTMLElementClass } from '@/types';

const props = withDefaults(defineProps<CommonModalActionsProps>(), {
  layout: 'row',
});

defineSlots<CommonModalActionsSlots>();

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-modal-actions--${props.layout}`,
  ];
});
</script>

<template>
  <div
    class="common-modal-actions"
    :class="elementClass"
  >
    <slot />
  </div>
</template>

<style lang="scss">
.common-modal-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;

  &--row {
    flex-direction: row;
  }

  &--row-reverse {
    flex-direction: row-reverse;
  }

  &--column {
    flex-direction: column;
  }

  &--column-reverse {
    flex-direction: column-reverse;
  }
}
</style>
