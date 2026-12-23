<script lang="ts" setup>
import { computed } from 'vue';
import type {
  CommonSkeletonProps,
  CommonSkeletonSize,
  CommonSkeletonVariant,
} from './types';
import type { HTMLElementClass } from '@/types';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';

const props = withDefaults(defineProps<CommonSkeletonProps>(), {
  variant: 'text',
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
  width: '',
  height: '',
  animated: true,
  lines: 1,
});

function resolveSkeletonVariant(value: unknown): CommonSkeletonVariant {
  if (value === 'text' || value === 'rect' || value === 'circle') {
    return value;
  }

  return 'text';
}

function resolveSkeletonSize(value: unknown): CommonSkeletonSize {
  if (
    value === 'xs'
    || value === 'sm'
    || value === 'md'
    || value === 'lg'
    || value === 'xl'
  ) {
    return value;
  }

  return COMMON_GLOBAL_PROP_SIZE_DEFAULT;
}

function resolveSkeletonLines(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return 1;
  }

  const lines = Math.floor(value);

  if (lines < 1) {
    return 1;
  }

  return lines;
}

function resolveCssSize(value: unknown): string | undefined {
  if (typeof value === 'string' && value) {
    return value;
  }

  return undefined;
}

const resolvedVariant = computed<CommonSkeletonVariant>(() => {
  return resolveSkeletonVariant(props.variant);
});

const resolvedSize = computed<CommonSkeletonSize>(() => {
  return resolveSkeletonSize(props.size);
});

const resolvedLines = computed<number>(() => {
  // Несколько полос нужны только абзацу: круг и прямоугольник остаются одной плашкой.
  if (resolvedVariant.value !== 'text') {
    return 1;
  }

  return resolveSkeletonLines(props.lines);
});

const isMultiline = computed<boolean>(() => {
  return resolvedLines.value > 1;
});

const lineIndexes = computed<number[]>(() => {
  const indexes: number[] = [];

  for (let line = 1; line <= resolvedLines.value; line += 1) {
    indexes.push(line);
  }

  return indexes;
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-skeleton--variant-${resolvedVariant.value}`,
    `common-skeleton--size-${resolvedSize.value}`,
    {
      'common-skeleton--animated': props.animated,
      'common-skeleton--multiline': isMultiline.value,
    },
  ];
});

const elementStyle = computed<Record<string, string>>(() => {
  const style: Record<string, string> = {};
  const width = resolveCssSize(props.width);
  const height = resolveCssSize(props.height);

  if (width) {
    style.width = width;
  }

  // Высота стопки строк задаётся самими полосами, иначе абзац схлопнется в одну плашку.
  if (height && !isMultiline.value) {
    style.height = height;
  }

  if (resolvedVariant.value === 'circle' && width && !height) {
    style.height = width;
  }

  return style;
});
</script>

<template>
  <div
    class="common-skeleton"
    :class="elementClass"
    :style="elementStyle"
    aria-hidden="true"
  >
    <template v-if="isMultiline">
      <span
        v-for="line in lineIndexes"
        :key="line"
        class="common-skeleton__line"
        :class="{ 'common-skeleton__line--short': line === resolvedLines }"
      />
    </template>
  </div>
</template>

<style lang="scss">
@import './assets/styles/index.scss';

.common-skeleton {
  $parent: &;

  box-sizing: border-box;
  display: block;
  flex-shrink: 0;
  overflow: hidden;
  max-width: 100%;
  pointer-events: none;
  user-select: none;
  background-color: var(--common-skeleton-background);

  &__line {
    display: block;
    width: 100%;
    background-color: var(--common-skeleton-background);
    border-radius: var(--common-skeleton-text-radius);
  }

  &__line--short {
    width: 60%;
  }

  &--multiline {
    display: flex;
    flex-flow: column nowrap;
    overflow: visible;
    background-color: transparent;
    background-image: none;
  }

  &--variant-text {
    width: 100%;
    border-radius: var(--common-skeleton-text-radius);
  }

  &--variant-rect {
    width: 100%;
    border-radius: var(--common-border-radius);
  }

  &--variant-circle {
    border-radius: 50%;
  }

  &--animated:not(#{$parent}--multiline) {
    background-image: linear-gradient(
      90deg,
      var(--common-skeleton-background) 0%,
      var(--common-skeleton-highlight) 50%,
      var(--common-skeleton-background) 100%
    );
    background-size: 200% 100%;
    animation: common-skeleton-shimmer var(--common-skeleton-duration) ease-in-out infinite;
  }

  &--multiline#{$parent}--animated #{$parent}__line {
    background-image: linear-gradient(
      90deg,
      var(--common-skeleton-background) 0%,
      var(--common-skeleton-highlight) 50%,
      var(--common-skeleton-background) 100%
    );
    background-size: 200% 100%;
    animation: common-skeleton-shimmer var(--common-skeleton-duration) ease-in-out infinite;
  }

  // SIZES: text
  &--variant-text#{$parent}--size-xs {
    height: .75rem;
    gap: .375rem;

    #{$parent}__line {
      height: .75rem;
    }
  }

  &--variant-text#{$parent}--size-sm {
    height: .875rem;
    gap: .5rem;

    #{$parent}__line {
      height: .875rem;
    }
  }

  &--variant-text#{$parent}--size-md {
    height: 1rem;
    gap: .5rem;

    #{$parent}__line {
      height: 1rem;
    }
  }

  &--variant-text#{$parent}--size-lg {
    height: 1.125rem;
    gap: .625rem;

    #{$parent}__line {
      height: 1.125rem;
    }
  }

  &--variant-text#{$parent}--size-xl {
    height: 1.25rem;
    gap: .75rem;

    #{$parent}__line {
      height: 1.25rem;
    }
  }

  &--variant-text#{$parent}--multiline {
    height: auto;
  }

  // SIZES: rect
  &--variant-rect#{$parent}--size-xs {
    height: 2.5rem;
  }

  &--variant-rect#{$parent}--size-sm {
    height: 3rem;
  }

  &--variant-rect#{$parent}--size-md {
    height: 4rem;
  }

  &--variant-rect#{$parent}--size-lg {
    height: 6rem;
  }

  &--variant-rect#{$parent}--size-xl {
    height: 8rem;
  }

  // SIZES: circle совпадает с CommonAvatar той же ступени
  &--variant-circle#{$parent}--size-xs {
    width: 1.5rem;
    height: 1.5rem;
  }

  &--variant-circle#{$parent}--size-sm {
    width: 2rem;
    height: 2rem;
  }

  &--variant-circle#{$parent}--size-md {
    width: 2.5rem;
    height: 2.5rem;
  }

  &--variant-circle#{$parent}--size-lg {
    width: 3rem;
    height: 3rem;
  }

  &--variant-circle#{$parent}--size-xl {
    width: 4rem;
    height: 4rem;
  }
}

@keyframes common-skeleton-shimmer {
  0% {
    background-position: 100% 0;
  }

  100% {
    background-position: -100% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  // Селектор анимации специфичнее одиночного класса: без этого блик продолжается.
  .common-skeleton.common-skeleton--animated:not(.common-skeleton--multiline),
  .common-skeleton--multiline.common-skeleton--animated .common-skeleton__line {
    animation: none;
    background-image: none;
    background-color: var(--common-skeleton-background);
  }

  // Корень абзаца не должен краситься: иначе короткая последняя строка ляжет на полную плашку.
  .common-skeleton.common-skeleton--multiline {
    background-color: transparent;
    background-image: none;
  }
}

@media (forced-colors: active) {
  .common-skeleton.common-skeleton--animated:not(.common-skeleton--multiline),
  .common-skeleton:not(.common-skeleton--multiline),
  .common-skeleton--multiline .common-skeleton__line,
  .common-skeleton__line {
    border: .0625rem solid CanvasText;
    background: Canvas;
    background-image: none;
    animation: none;
  }

  .common-skeleton.common-skeleton--multiline {
    border: none;
    background: transparent;
    background-image: none;
  }
}
</style>
