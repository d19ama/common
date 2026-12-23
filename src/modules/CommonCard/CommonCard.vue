<script lang="ts" setup>
import { computed } from 'vue';
import type {
  CommonCardProps,
  CommonCardSize,
  CommonCardSlots,
  CommonCardTag,
  CommonCardTheme,
  CommonCardThemeStyle,
} from './types';
import type { HTMLElementClass } from '@/types';
import {
  COMMON_GLOBAL_PROP_SIZE_DEFAULT,
  COMMON_GLOBAL_PROP_THEME_DEFAULT,
} from '@/constants';

const props = withDefaults(defineProps<CommonCardProps>(), {
  tag: 'article',
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
  theme: COMMON_GLOBAL_PROP_THEME_DEFAULT,
  themeStyle: 'shadow',
});

const slots = defineSlots<CommonCardSlots>();

function resolveCardTag(value: unknown): CommonCardTag {
  if (value === 'article' || value === 'div') {
    return value;
  }

  return 'article';
}

function resolveCardSize(value: unknown): CommonCardSize {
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

function resolveCardTheme(value: unknown): CommonCardTheme {
  if (
    value === 'primary'
    || value === 'secondary'
    || value === 'tertiary'
    || value === 'unaccented'
    || value === 'transparent'
  ) {
    return value;
  }

  return COMMON_GLOBAL_PROP_THEME_DEFAULT;
}

function resolveCardThemeStyle(value: unknown): CommonCardThemeStyle {
  if (value === 'shadow' || value === 'outline') {
    return value;
  }

  return 'shadow';
}

const resolvedTag = computed<CommonCardTag>(() => {
  return resolveCardTag(props.tag);
});

const resolvedSize = computed<CommonCardSize>(() => {
  return resolveCardSize(props.size);
});

const resolvedTheme = computed<CommonCardTheme>(() => {
  return resolveCardTheme(props.theme);
});

const resolvedThemeStyle = computed<CommonCardThemeStyle>(() => {
  return resolveCardThemeStyle(props.themeStyle);
});

const hasBody = computed<boolean>(() => {
  return Boolean(slots.header
    || slots.default
    || slots.footer
    || slots.actions);
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-card--size-${resolvedSize.value}`,
    `common-card--theme-${resolvedTheme.value}`,
    `common-card--theme-style-${resolvedThemeStyle.value}`,
  ];
});
</script>

<template>
  <component
    :is="resolvedTag"
    class="common-card"
    :class="elementClass"
  >
    <div
      v-if="slots.media"
      class="common-card__media"
    >
      <slot name="media" />
    </div>
    <div
      v-if="hasBody"
      class="common-card__body"
    >
      <div
        v-if="slots.header"
        class="common-card__header"
      >
        <slot name="header" />
      </div>
      <div
        v-if="slots.default"
        class="common-card__content"
      >
        <slot />
      </div>
      <div
        v-if="slots.footer"
        class="common-card__footer"
      >
        <slot name="footer" />
      </div>
      <div
        v-if="slots.actions"
        class="common-card__actions"
      >
        <slot name="actions" />
      </div>
    </div>
  </component>
</template>

<style lang="scss">
@import './assets/styles/index.scss';

.common-card {
  $parent: &;

  box-sizing: border-box;
  display: flex;
  flex-flow: column nowrap;
  width: 100%;
  overflow: visible;
  border: var(--common-card-border-width) solid var(--common-card-border);
  border-radius: var(--common-border-radius);
  background: var(--common-card-background);
  color: var(--common-card-color);
  box-shadow: var(--common-card-shadow);
  // Тот же стек, что у body: без запасных семейств браузер рисует свой шрифт, если jb не подключён.
  font-family: var(--common-font-family), Arial, Helvetica, sans-serif;
  transition:
    background-color var(--common-transition),
    border-color var(--common-transition),
    box-shadow var(--common-transition),
    color var(--common-transition);

  &__media {
    flex-shrink: 0;
    width: 100%;
    overflow: hidden;
    aspect-ratio: 16 / 9;
    background: var(--common-card-background-muted);
    // Тень живёт на корне: overflow hidden там её срезал бы, радиус держит сам слот.
    border-radius: calc(var(--common-border-radius) - var(--common-card-border-width)) calc(var(--common-border-radius) - var(--common-card-border-width)) 0 0;
  }

  &__body {
    display: flex;
    flex: 1 1 auto;
    flex-flow: column nowrap;
    min-width: 0;
  }

  &__header,
  &__content,
  &__footer,
  &__actions {
    min-width: 0;
  }

  &__content {
    font-weight: 400;
    line-height: 1.5;
  }

  &__actions {
    display: flex;
    flex-flow: row wrap;
    align-items: center;
  }

  // SIZES
  &--size-xs {
    font-size: .625rem;

    #{$parent}__body {
      gap: .5rem;
      padding: .5rem .75rem;
    }

    #{$parent}__actions {
      gap: .5rem;
    }
  }

  &--size-sm {
    font-size: .75rem;

    #{$parent}__body {
      gap: .75rem;
      padding: .75rem 1rem;
    }

    #{$parent}__actions {
      gap: .5rem;
    }
  }

  &--size-md {
    font-size: .875rem;

    #{$parent}__body {
      gap: 1rem;
      padding: 1rem;
    }

    #{$parent}__actions {
      gap: .75rem;
    }
  }

  &--size-lg {
    font-size: 1rem;

    #{$parent}__body {
      gap: 1.25rem;
      padding: 1.25rem;
    }

    #{$parent}__actions {
      gap: .75rem;
    }
  }

  &--size-xl {
    font-size: 1.125rem;

    #{$parent}__body {
      gap: 1.5rem;
      padding: 1.5rem;
    }

    #{$parent}__actions {
      gap: 1rem;
    }
  }

  // THEMES
  &--theme-primary {
    --common-card-theme-border: var(--common-color-primary-light);
  }

  &--theme-secondary {
    --common-card-theme-border: var(--common-color-secondary-light);
  }

  &--theme-tertiary {
    --common-card-theme-border: var(--common-color-tertiary-light);
  }

  &--theme-unaccented {
    --common-card-theme-border: var(--common-color-black-10);
    --common-card-background: var(--common-card-background-muted);
  }

  &--theme-transparent {
    --common-card-theme-border: transparent;
    --common-card-background: transparent;
    --common-card-shadow: none;
  }

  &--theme-style-shadow {
    border-color: var(--common-card-theme-border, var(--common-card-border));
    box-shadow: var(--common-card-shadow);
  }

  &--theme-style-outline {
    background: var(--common-card-background);
    border-color: var(--common-card-theme-border, var(--common-card-border));
    box-shadow: none;
  }

  &--theme-transparent#{$parent}--theme-style-outline {
    --common-card-theme-border: var(--common-color-black-10);

    background: transparent;
  }

  &--theme-unaccented#{$parent}--theme-style-outline {
    --common-card-background: var(--common-color-white);
  }
}

@media (forced-colors: active) {
  .common-card {
    border-color: CanvasText;
    background: Canvas;
    color: CanvasText;
    box-shadow: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .common-card {
    transition: none;
  }
}
</style>
