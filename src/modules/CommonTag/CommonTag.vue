<script lang="ts" setup>
import { computed } from 'vue';
import type {
  CommonTagEmits,
  CommonTagProps,
  CommonTagSlots,
} from './types';
import type { HTMLElementClass } from '@/types';
import {
  COMMON_GLOBAL_PROP_SIZE_DEFAULT,
  COMMON_GLOBAL_PROP_TEXT_STYLE_DEFAULT,
  COMMON_GLOBAL_PROP_THEME_DEFAULT,
  COMMON_GLOBAL_PROP_THEME_STYLE_DEFAULT,
} from '@/constants';

const props = withDefaults(defineProps<CommonTagProps>(), {
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
  theme: COMMON_GLOBAL_PROP_THEME_DEFAULT,
  themeStyle: COMMON_GLOBAL_PROP_THEME_STYLE_DEFAULT,
  textStyle: COMMON_GLOBAL_PROP_TEXT_STYLE_DEFAULT,
  clickable: false,
  removable: false,
});

const emit = defineEmits<CommonTagEmits>();

defineSlots<CommonTagSlots>();

const text = computed<string>(() => {
  if (!props.text) {
    return '';
  }

  return props.text.toLowerCase();
});

const hasCustomPaint = computed<boolean>(() => {
  return Boolean(props.backgroundColor || props.textColor);
});

const tagClass = computed<HTMLElementClass>(() => {
  const classes = [
    `common-tag--size-${props.size}`,
  ];

  if (props.clickable) {
    classes.push('common-tag--clickable');
  }

  if (hasCustomPaint.value) {
    classes.push('common-tag--custom');
    return classes;
  }

  classes.push(`common-tag--theme-${props.theme}`);
  classes.push(`common-tag--text-style-${props.textStyle}`);
  classes.push(`common-tag--theme-style-${props.themeStyle}`);

  return classes;
});

const tagStyle = computed<Record<string, string> | undefined>(() => {
  if (!hasCustomPaint.value) {
    return undefined;
  }

  const style: Record<string, string> = {};

  if (props.backgroundColor) {
    style['--common-tag-background'] = props.backgroundColor;
  }

  if (props.textColor) {
    style['--common-tag-color'] = props.textColor;
  }

  return style;
});

function handleClick(): void {
  if (!props.clickable) {
    return;
  }

  emit('click', props.id);
}

function handleRemove(): void {
  emit('remove:tag', props.id);
}
</script>

<template>
  <div
    class="common-tag"
    :class="tagClass"
    :style="tagStyle"
    @click="handleClick"
  >
    <span class="common-tag__text">
      <slot>
        {{ text }}
      </slot>
    </span>
    <div
      v-if="props.removable"
      class="common-tag__remove"
      @click.stop="handleRemove"
    >
      <slot name="remove-icon">
        <span class="common-tag__remove-icon icon icon-cross" />
      </slot>
    </div>
  </div>
</template>

<style lang="scss">
.common-tag {
  $parent: &;

  display: inline-flex;
  flex-flow: row nowrap;
  align-items: center;
  justify-content: flex-start;
  gap: .5rem;
  border-radius: 1.5rem;
  user-select: none;

  &--clickable {
    cursor: pointer;
  }

  &__text {
    display: inline-flex;
    align-items: center;
    line-height: 1;
  }

  &__remove {
    display: inline-flex;
    align-items: center;
    line-height: 0;
    color: currentColor;
    opacity: 1;
    cursor: pointer;
    transition: opacity var(--common-transition);

    &:hover {
      opacity: .5;
    }
  }

  &__remove-icon {
    display: block;
    font-size: .75em;
    color: currentColor;
  }

  .svg-icon {
    display: block;
  }

  // SIZES
  &--size-xs {
    padding: .125rem .5rem;
    font-size: .625rem;
  }

  &--size-sm {
    padding: .25rem .5rem;
    font-size: .75rem;
  }

  &--size-md {
    padding: .375rem 1rem;
    font-size: .875rem;
  }

  &--size-lg {
    padding: .5rem 1rem;
    font-size: 1rem;
  }

  &--size-xl {
    padding: .625rem 1rem;
    font-size: 1.125rem;
  }

  // Кастомный фон и текст сильнее темы.
  &--custom {
    background-color: var(--common-tag-background);
    color: var(--common-tag-color);

    #{$parent}__text {
      color: var(--common-tag-color);
    }
  }

  // THEMES
  &--theme-primary {
    #{$parent}__text {
      color: var(--common-color-primary-dark);
    }

    &#{$parent}--theme-style-fill {
      background-color: var(--common-color-primary-light);
    }

    &#{$parent}--theme-style-outline {
      border: 1px solid var(--common-color-primary-light);
      background-color: transparent;
    }
  }

  &--theme-secondary {
    #{$parent}__text {
      color: var(--common-color-secondary-dark);
    }

    &#{$parent}--theme-style-fill {
      background-color: var(--common-color-secondary-light);
    }

    &#{$parent}--theme-style-outline {
      border: 1px solid var(--common-color-secondary-light);
      background-color: transparent;
    }
  }

  &--theme-tertiary {
    #{$parent}__text {
      color: var(--common-color-tertiary-dark);
    }

    &#{$parent}--theme-style-fill {
      background-color: var(--common-color-tertiary-light);
    }

    &#{$parent}--theme-style-outline {
      border: 1px solid var(--common-color-tertiary-light);
      background-color: transparent;
    }
  }

  &--theme-unaccented {
    color: var(--common-color-black);

    #{$parent}__text {
      color: var(--common-color-black);
    }

    &#{$parent}--theme-style-fill {
      background-color: var(--common-color-black-10);
    }

    &#{$parent}--theme-style-outline {
      border: 1px solid var(--common-color-black-30);
      background-color: transparent;
    }
  }

  &--theme-transparent {
    background-color: transparent;

    #{$parent}__text {
      color: var(--common-color-main);
    }

    &#{$parent}--theme-style-outline {
      border: 1px solid var(--common-color-black-30);
      background-color: transparent;
    }
  }

  // TEXT STYLES
  &--text-style-text {
    #{$parent}__text {
      color: var(--common-color-main);
    }
  }

  &--text-style-inverted {
    #{$parent}__text {
      color: var(--common-color-inverted);
    }

    &#{$parent}--theme-transparent {
      border: 1px solid var(--common-color-inverted);
    }
  }
}
</style>
