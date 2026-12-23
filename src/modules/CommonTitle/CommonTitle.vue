<script lang="ts" setup>
import { computed } from 'vue';
import type {
  CommonTitleProps,
  CommonTitleSlots,
  CommonTitleTags,
  CommonTitleWeight,
} from './types';
import type { HTMLElementClass } from '@/types';

const props = withDefaults(defineProps<CommonTitleProps>(), {
  text: '',
  tag: 'h1',
  weight: 'bold',
  comment: false,
  inverted: false,
  bordered: false,
  uppercase: false,
});

defineSlots<CommonTitleSlots>();

function resolveTitleTag(value: unknown): CommonTitleTags {
  if (
    value === 'h1'
    || value === 'h2'
    || value === 'h3'
    || value === 'h4'
    || value === 'h5'
    || value === 'h6'
  ) {
    return value;
  }

  return 'h1';
}

function resolveTitleWeight(value: unknown): CommonTitleWeight {
  if (value === 'bold' || value === 'normal' || value === 'thin') {
    return value;
  }

  return 'bold';
}

const resolvedTag = computed<CommonTitleTags>(() => {
  return resolveTitleTag(props.tag);
});

const resolvedSize = computed<CommonTitleTags>(() => {
  if (props.size === undefined) {
    return resolvedTag.value;
  }

  return resolveTitleTag(props.size);
});

const resolvedWeight = computed<CommonTitleWeight>(() => {
  return resolveTitleWeight(props.weight);
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-title--${resolvedSize.value}`,
    `common-title--${resolvedWeight.value}`,
    {
      'common-title--comment': props.comment,
      'common-title--inverted': props.inverted,
      'common-title--bordered': props.bordered,
      'common-title--uppercase': props.uppercase,
    },
  ];
});
</script>

<template>
  <component
    :is="resolvedTag"
    class="common-title"
    :class="elementClass"
  >
    <span
      v-if="props.comment"
      class="common-title__comment"
      aria-hidden="true"
    >
      //
    </span>
    <slot>
      {{ props.text }}
    </slot>
  </component>
</template>

<style lang="scss">
.common-title {
  margin: 0;
  min-width: 0;
  line-height: 1.25;
  font-family: inherit;
  color: var(--common-color-main);
  overflow-wrap: break-word;

  &__comment {
    position: absolute;
    top: 0;
    left: 0;
    color: var(--common-color-ui-secondary);
    user-select: none;
  }

  &--inverted {
    color: var(--common-color-inverted);
  }

  &--comment {
    padding-left: 2.5em;
    position: relative;
  }

  &--bordered {
    padding-bottom: 1rem;
    border-bottom: 3px solid var(--common-color-ui-secondary);
  }

  &--uppercase {
    text-transform: uppercase;
  }

  &--normal {
    font-weight: 400;
  }

  &--bold {
    font-weight: 700;
  }

  &--thin {
    font-weight: 300;
  }

  &--h1 {
    font-size: 2.5rem;
  }

  &--h2 {
    font-size: 2rem;
  }

  &--h3 {
    font-size: 1.75rem;
  }

  &--h4 {
    font-size: 1.5rem;
  }

  &--h5 {
    font-size: 1.25rem;
  }

  &--h6 {
    font-size: 1rem;
  }
}
</style>
