<script lang="ts" setup>
import { computed } from 'vue';
import type { CommonBadgeProps } from './types';
import type { HTMLElementClass } from '@/types';
import {
  COMMON_GLOBAL_PROP_SIZE_DEFAULT,
  COMMON_GLOBAL_PROP_THEME_DEFAULT,
} from '@/constants';

const props = withDefaults(defineProps<CommonBadgeProps>(), {
  text: '',
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
  theme: COMMON_GLOBAL_PROP_THEME_DEFAULT,
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-badge--size-${props.size}`,
    `common-badge--theme-${props.theme}`,
  ];
});
</script>

<template>
  <span
    class="common-badge"
    :class="elementClass"
  >
    {{ props.text }}
  </span>
</template>

<style lang="scss">
.common-badge {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  border-radius: var(--common-border-radius);
  line-height: 1.2;
  user-select: none;

  &--size-xs {
    padding: .125rem .375rem;
    font-size: .625rem;
  }

  &--size-sm {
    padding: .125rem .5rem;
    font-size: .75rem;
  }

  &--size-md {
    padding: .25rem .625rem;
    font-size: .875rem;
  }

  &--size-lg {
    padding: .375rem .75rem;
    font-size: 1rem;
  }

  &--size-xl {
    padding: .5rem 1rem;
    font-size: 1.125rem;
  }

  &--theme-primary {
    color: var(--common-color-inverted);
    background: var(--common-color-primary-medium);
  }

  &--theme-secondary {
    color: var(--common-color-main);
    background: var(--common-color-secondary-light);
  }

  &--theme-tertiary {
    color: var(--common-color-main);
    background: var(--common-color-tertiary-light);
  }

  &--theme-unaccented {
    color: var(--common-color-main);
    background: var(--common-color-ui-tertiary);
  }

  &--theme-transparent {
    color: var(--common-color-main);
    background: transparent;
  }
}
</style>
