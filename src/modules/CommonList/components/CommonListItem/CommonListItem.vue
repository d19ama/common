<script lang="ts" setup>
import { computed } from 'vue';
import type {
  CommonListItemProps,
  CommonListItemSlots,
} from './types';
import type { HTMLElementClass } from '@/types';

const props = withDefaults(defineProps<CommonListItemProps>(), {
  tag: 'ul',
  marker: '//',
  noMarkers: false,
});

defineSlots<CommonListItemSlots>();

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-list-item--${props.tag}`,
  ];
});

const showMarker = computed<boolean>(() => {
  return !props.noMarkers && props.marker !== '';
});

const itemValue = computed<number | undefined>(() => {
  if (typeof props.value !== 'number' || !Number.isFinite(props.value)) {
    return undefined;
  }

  return Math.trunc(props.value);
});
</script>

<template>
  <li
    class="common-list-item"
    :class="elementClass"
    role="listitem"
    :value="itemValue"
  >
    <span
      v-if="showMarker"
      class="common-list-item__marker"
      aria-hidden="true"
    >
      {{ props.marker }}
    </span>
    <span class="common-list-item__content">
      <slot />
    </span>
  </li>
</template>

<style lang="scss">
.common-list-item {
  display: flex;
  flex-flow: row nowrap;
  align-items: flex-start;
  gap: .5rem;
  position: relative;
  min-width: 0;
  line-height: 1.5;
  font-size: .875rem;
  list-style: none;

  & + & {
    margin: .5rem 0 0;
  }

  &__marker {
    flex-shrink: 0;
    font-weight: 700;
    color: var(--common-color-ui-primary);
  }

  &__content {
    min-width: 0;
    overflow-wrap: break-word;
  }
}
</style>
