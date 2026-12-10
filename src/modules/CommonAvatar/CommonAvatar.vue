<script lang="ts" setup>
import {
  computed,
  ref,
  watch,
} from 'vue';
import type { CommonAvatarProps } from './types';
import type { HTMLElementClass } from '@/types';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';

const props = withDefaults(defineProps<CommonAvatarProps>(), {
  src: '',
  alt: '',
  name: '',
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
});

const imageFailed = ref<boolean>(false);

watch(() => props.src, () => {
  imageFailed.value = false;
});

const letters = computed<string>(() => {
  return initials(props.name);
});

const showImage = computed<boolean>(() => {
  return !!props.src && !imageFailed.value;
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-avatar--size-${props.size}`,
  ];
});

function onError(): void {
  imageFailed.value = true;
}

function initials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter((part) => part.length > 0);

  if (parts.length === 0) {
    return '';
  }

  const [
    first,
  ] = parts;

  if (parts.length === 1) {
    return first.slice(0, 2).toUpperCase();
  }

  const second = parts[1];

  return `${first[0]}${second[0]}`.toUpperCase();
}
</script>

<template>
  <span
    class="common-avatar"
    :class="elementClass"
  >
    <img
      v-if="showImage"
      class="common-avatar__image"
      :src="props.src"
      :alt="props.alt || props.name"
      @error="onError"
    >
    <span
      v-else
      class="common-avatar__letters"
    >
      {{ letters }}
    </span>
  </span>
</template>

<style lang="scss">
.common-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex: 0 0 auto;
  border-radius: 50%;
  background: var(--common-color-ui-tertiary);
  color: var(--common-color-main);
  user-select: none;

  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__letters {
    line-height: 1;
    font-weight: 600;
  }

  &--size-xs {
    width: 1.5rem;
    height: 1.5rem;
    font-size: .5rem;
  }

  &--size-sm {
    width: 2rem;
    height: 2rem;
    font-size: .625rem;
  }

  &--size-md {
    width: 2.5rem;
    height: 2.5rem;
    font-size: .75rem;
  }

  &--size-lg {
    width: 3rem;
    height: 3rem;
    font-size: .875rem;
  }

  &--size-xl {
    width: 4rem;
    height: 4rem;
    font-size: 1rem;
  }
}
</style>
