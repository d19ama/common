<script lang="ts" setup>
import {
  computed,
  useAttrs,
} from 'vue';
import type {
  CommonSwitchProps,
  CommonSwitchSlots,
} from './types';
import type { HTMLElementClass } from '@/types';
import { useComponentId } from '@/common/composables';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(defineProps<CommonSwitchProps>(), {
  theme: 'form',
  disabled: false,
  required: false,
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
});

defineSlots<CommonSwitchSlots>();

const attrs = useAttrs();

const checked = defineModel<boolean>('checked', {
  required: true,
});

// Стабильный id для SSR: случайное имя ломает гидратацию и связь label/for.
const generatedId = useComponentId('common-switch');

const fieldId = computed<string>(() => {
  return props.id || props.name || generatedId;
});

const fieldName = computed<string>(() => {
  return props.name || fieldId.value;
});

const isChecked = computed<boolean>(() => {
  return Boolean(checked.value);
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-switch--size-${props.size}`,
    `common-switch--theme-${props.theme}`,
    {
      'common-switch--checked': isChecked.value,
      'common-switch--disabled': props.disabled,
      'common-switch--required': props.required,
    },
  ];
});

const inputAttrs = computed(() => {
  const rest = {
    ...attrs,
  };

  delete rest.class;
  delete rest.style;

  return rest;
});

function handleChange(event: Event): void {
  const target = event.target as HTMLInputElement;

  checked.value = target.checked;
}
</script>

<template>
  <label
    :for="fieldId"
    class="common-switch"
    :class="[
      elementClass,
      attrs.class,
    ]"
    :style="attrs.style"
  >
    <input
      v-bind="inputAttrs"
      :id="fieldId"
      :checked="isChecked"
      :aria-checked="isChecked ? 'true' : 'false'"
      :name="fieldName"
      :disabled="props.disabled"
      :required="props.required"
      type="checkbox"
      role="switch"
      class="common-switch__field"
      @change="handleChange"
    >
    <span
      class="common-switch__track"
      aria-hidden="true"
    >
      <span class="common-switch__thumb" />
    </span>
    <span class="common-switch__text">
      <slot>
        {{ props.text }}
      </slot>
      <sup
        v-if="props.required"
        class="common-switch__text-required"
        aria-hidden="true"
      >*</sup>
    </span>
  </label>
</template>

<style lang="scss">
@import './assets/styles/index.scss';

.common-switch {
  $parent: &;

  display: flex;
  align-items: center;
  flex-flow: row nowrap;
  position: relative;
  width: 100%;
  user-select: none;
  cursor: pointer;
  font-family: var(--common-font-family), Arial, Helvetica, sans-serif;

  &__field {
    box-sizing: border-box;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    opacity: 0;
    cursor: pointer;
  }

  &__track {
    display: block;
    flex-shrink: 0;
    position: relative;
    box-sizing: border-box;
    border: 1px solid var(--common-switch-track-border);
    border-radius: 999px;
    background-color: var(--common-switch-track-background);
    // Светлый тон темы: цвет трека просвечивает через белую вуаль.
    background-image: linear-gradient(var(--common-switch-track-veil), var(--common-switch-track-veil));
    transition:
      background-color var(--common-transition),
      border-color var(--common-transition);
  }

  &__thumb {
    position: absolute;
    top: 50%;
    left: var(--common-switch-thumb-inset);
    width: var(--common-switch-thumb-size);
    height: var(--common-switch-thumb-size);
    border: 1px solid var(--common-switch-thumb-border);
    border-radius: 50%;
    background-color: var(--common-switch-thumb-background);
    transform: translateY(-50%);
    transition:
      left var(--common-transition),
      background-color var(--common-transition),
      border-color var(--common-transition);
  }

  &__text {
    display: flex;
    flex-flow: row nowrap;
    align-items: flex-start;
    justify-content: flex-start;
    gap: .125rem;
    font-weight: 400;
    line-height: 1.5;
    color: var(--common-color-main);
  }

  &__text-required {
    color: var(--common-color-required);
  }

  // SIZES
  &--size-xs {
    --common-switch-track-width: 2.25rem;
    --common-switch-track-height: 1.25rem;
    --common-switch-thumb-size: .75rem;
    --common-switch-thumb-inset: .1875rem;

    gap: .75rem;

    #{$parent}__text {
      font-size: .625rem;
    }
  }

  &--size-sm {
    --common-switch-track-width: 2.5rem;
    --common-switch-track-height: 1.375rem;
    --common-switch-thumb-size: .875rem;
    --common-switch-thumb-inset: .1875rem;

    gap: .875rem;

    #{$parent}__text {
      font-size: .75rem;
    }
  }

  &--size-md {
    --common-switch-track-width: 2.75rem;
    --common-switch-track-height: 1.5rem;
    --common-switch-thumb-size: 1rem;
    --common-switch-thumb-inset: .1875rem;

    gap: 1rem;

    #{$parent}__text {
      font-size: .875rem;
    }
  }

  &--size-lg {
    --common-switch-track-width: 3rem;
    --common-switch-track-height: 1.625rem;
    --common-switch-thumb-size: 1.125rem;
    --common-switch-thumb-inset: .1875rem;

    gap: 1.125rem;

    #{$parent}__text {
      font-size: 1rem;
    }
  }

  &--size-xl {
    --common-switch-track-width: 3.25rem;
    --common-switch-track-height: 1.75rem;
    --common-switch-thumb-size: 1.25rem;
    --common-switch-thumb-inset: .1875rem;

    gap: 1.25rem;

    #{$parent}__text {
      font-size: 1.125rem;
    }
  }

  &__track {
    width: var(--common-switch-track-width);
    height: var(--common-switch-track-height);
  }

  // THEMES
  &--theme-form {
    --common-switch-track-background: var(--common-color-ui-primary);
    --common-switch-track-border: var(--common-color-ui-primary);
    --common-switch-track-checked-background: var(--common-color-ui-primary);
    --common-switch-thumb-border: var(--common-color-ui-primary);
  }

  &--theme-primary {
    --common-switch-track-background: var(--common-color-primary-light);
    --common-switch-track-border: var(--common-color-primary-light);
    --common-switch-track-checked-background: var(--common-color-primary-light);
    --common-switch-thumb-border: var(--common-color-primary-light);
  }

  &--theme-secondary {
    --common-switch-track-background: var(--common-color-secondary-light);
    --common-switch-track-border: var(--common-color-secondary-light);
    --common-switch-track-checked-background: var(--common-color-secondary-light);
    --common-switch-thumb-border: var(--common-color-secondary-light);
  }

  &--theme-tertiary {
    --common-switch-track-background: var(--common-color-tertiary-light);
    --common-switch-track-border: var(--common-color-tertiary-light);
    --common-switch-track-checked-background: var(--common-color-tertiary-light);
    --common-switch-thumb-border: var(--common-color-tertiary-light);
  }

  &--theme-unaccented {
    --common-switch-track-background: var(--common-color-unaccented-medium);
    --common-switch-track-border: var(--common-color-unaccented-medium);
    --common-switch-track-checked-background: var(--common-color-unaccented-medium);
    --common-switch-thumb-border: var(--common-color-unaccented-medium);
  }

  // STATES
  &:hover:not(#{$parent}--disabled) {
    #{$parent}__track {
      border-color: var(--common-switch-track-checked-background);
    }
  }

  #{$parent}__field:focus-visible + #{$parent}__track {
    outline: 2px solid var(--common-color-ui-primary);
    outline-offset: 2px;
  }

  &--checked {
    #{$parent}__track {
      border-color: var(--common-switch-track-checked-background);
      background-color: var(--common-switch-track-checked-background);
      background-image: none;
    }

    #{$parent}__thumb {
      left: calc(100% - var(--common-switch-thumb-size) - var(--common-switch-thumb-inset));
      border-color: var(--common-color-white);
    }
  }

  &--disabled {
    opacity: .4;
    cursor: not-allowed;

    #{$parent}__field {
      cursor: not-allowed;
    }
  }
}

@media (forced-colors: active) {
  .common-switch {
    &__track {
      border-color: CanvasText;
      background: Canvas;
    }

    &__thumb {
      border-color: CanvasText;
      background: CanvasText;
    }

    &--checked {
      .common-switch__track {
        background: Highlight;
        border-color: Highlight;
      }

      .common-switch__thumb {
        background: HighlightText;
        border-color: HighlightText;
      }
    }

    &__field:focus-visible + .common-switch__track {
      outline-color: Highlight;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .common-switch {
    &__track,
    &__thumb {
      transition: none;
    }
  }
}
</style>
