<script lang="ts" setup>
import { computed } from 'vue';
import { CommonListItem } from './components';
import {
  formatOrderedMarker,
  normalizeListStart,
  orderedOrdinals,
} from './formatOrderedMarker';
import type {
  CommonListProps,
  CommonListSlots,
} from './types';

const props = withDefaults(defineProps<CommonListProps>(), {
  tag: 'ul',
  items: () => [],
  noMarkers: false,
  reversed: false,
  type: '1',
});

defineSlots<CommonListSlots>();

const isOrdered = computed<boolean>(() => {
  return props.tag === 'ol';
});

const ordinals = computed<number[]>(() => {
  if (!isOrdered.value) {
    return [];
  }

  return orderedOrdinals(
    props.items,
    props.start,
    props.reversed,
  );
});

const orderedStart = computed<number | undefined>(() => {
  if (!isOrdered.value) {
    return undefined;
  }

  if (props.start !== undefined) {
    return normalizeListStart(props.start, props.reversed
      ? props.items.length
      : 1);
  }

  if (props.reversed) {
    return props.items.length;
  }

  return undefined;
});

function marker(index: number): string | undefined {
  if (isOrdered.value) {
    const ordinal = ordinals.value[index] ?? index + 1;

    return formatOrderedMarker(ordinal, props.type);
  }

  return props.marker;
}
</script>

<template>
  <Component
    :is="tag"
    class="common-list"
    role="list"
    :start="orderedStart"
    :reversed="isOrdered && reversed ? true : undefined"
    :type="isOrdered ? type : undefined"
  >
    <CommonListItem
      v-for="(item, index) in items"
      :key="item.id"
      :tag="props.tag"
      :marker="marker(index)"
      :no-markers="props.noMarkers"
      :value="isOrdered ? ordinals[index] : undefined"
    >
      <slot
        :name="`list-item-${item.id}`"
        :data="item"
      >
        {{ item.label }}
      </slot>
    </CommonListItem>
  </Component>
</template>

<style lang="scss">
.common-list {
  margin: 0;
  padding: 0;
  list-style: none;
}
</style>
