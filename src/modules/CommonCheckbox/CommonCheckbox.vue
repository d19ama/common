<script lang="ts" setup>
import {
  computed,
  useAttrs,
} from 'vue';
import type {
  CommonCheckboxChecked,
  CommonCheckboxProps,
  CommonCheckboxSlots,
} from './types';
import type { HTMLElementClass } from '@/types';
import { useComponentId } from '@/common/composables';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(defineProps<CommonCheckboxProps>(), {
  theme: 'form',
  disabled: false,
  required: false,
  indeterminate: false,
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
});

defineSlots<CommonCheckboxSlots>();

const attrs = useAttrs();

const checked = defineModel<CommonCheckboxChecked>('checked', {
  required: true,
});

// Стабильный id для SSR: случайное имя ломает гидратацию и связь label/for.
const generatedId = useComponentId('common-checkbox');

const fieldId = computed<string>(() => {
  return props.id || props.name || generatedId;
});

const fieldName = computed<string>(() => {
  return props.name || fieldId.value;
});

/**
 * Приведённое к boolean значение для UI и CSS-классов.
 */
const isChecked = computed<boolean>(() => {
  return Boolean(checked.value);
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-checkbox--size-${props.size}`,
    `common-checkbox--theme-${props.theme}`,
    {
      'common-checkbox--checked': isChecked.value && !props.indeterminate,
      'common-checkbox--indeterminate': props.indeterminate,
      'common-checkbox--disabled': props.disabled,
      'common-checkbox--required': props.required,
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
    class="common-checkbox"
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
      :indeterminate="props.indeterminate"
      :name="fieldName"
      :value="props.value"
      :disabled="props.disabled"
      :required="props.required"
      type="checkbox"
      class="common-checkbox__field"
      @change="handleChange"
    >
    <span
      class="common-checkbox__box"
      aria-hidden="true"
    />
    <span class="common-checkbox__text">
      <slot>
        {{ props.text }}
      </slot>
      <sup
        v-if="props.required"
        class="common-checkbox__text-required"
        aria-hidden="true"
      >*</sup>
    </span>
  </label>
</template>

<style lang="scss">
.common-checkbox {
  $parent: &;

  display: flex;
  align-items: center;
  flex-flow: row nowrap;
  position: relative;
  width: 100%;
  user-select: none;
  cursor: pointer;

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

  &__box,
  &__text {
    font-weight: 400;
    line-height: 1.5;
    color: var(--common-color-main);
  }

  &__text {
    display: flex;
    flex-flow: row nowrap;
    align-items: flex-start;
    justify-content: flex-start;
    gap: .125rem;
  }

  &__text-required {
    color: var(--common-input-base-label-required-color);
  }

  &__box {
    display: block;
    flex-shrink: 0;
    position: relative;
    border: 0;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      z-index: 1;
      transition: box-shadow var(--common-transition), background-color var(--common-transition);
    }

    &::after {
      content: '';
      opacity: 0;
      position: absolute;
      top: 3px;
      left: 3px;
      transition: background-color var(--common-transition), opacity var(--common-transition);
    }
  }

  // SIZES
  &--size-xs {
    gap: .75rem;

    #{$parent}__box,
    #{$parent}__text {
      font-size: .625rem;
    }

    #{$parent}__box {
      width: 1.25rem;
      height: 1.25rem;

      &:before {
        width: 1.25rem;
        height: 1.25rem;
      }

      &:after {
        width: .875rem;
        height: .875rem;
      }
    }
  }

  &--size-sm {
    gap: .875rem;

    #{$parent}__box,
    #{$parent}__text {
      font-size: .75rem;
    }

    #{$parent}__box {
      width: 1.375rem;
      height: 1.375rem;

      &:before {
        width: 1.375rem;
        height: 1.375rem;
      }

      &:after {
        width: 1rem;
        height: 1rem;
      }
    }
  }

  &--size-md {
    gap: 1rem;

    #{$parent}__box,
    #{$parent}__text {
      font-size: .875rem;
    }

    #{$parent}__box {
      width: 1.5rem;
      height: 1.5rem;

      &:before {
        width: 1.5rem;
        height: 1.5rem;
      }

      &:after {
        width: 1.125rem;
        height: 1.125rem;
      }
    }
  }

  &--size-lg {
    gap: 1.125rem;

    #{$parent}__box,
    #{$parent}__text {
      font-size: 1rem;
    }

    #{$parent}__box {
      width: 1.625rem;
      height: 1.625rem;

      &:before {
        width: 1.625rem;
        height: 1.625rem;
      }

      &:after {
        width: 1.25rem;
        height: 1.25rem;
      }
    }
  }

  &--size-xl {
    gap: 1.25rem;

    #{$parent}__box,
    #{$parent}__text {
      font-size: 1.125rem;
    }

    #{$parent}__box {
      width: 1.75rem;
      height: 1.75rem;

      &:before {
        width: 1.75rem;
        height: 1.75rem;
      }

      &:after {
        width: 1.375rem;
        height: 1.375rem;
      }
    }
  }

  // THEMES
  &--theme-form {

    &:hover:not(#{$parent}--disabled) {

      #{$parent}__box {

        &::after {
          background-color: var(--common-color-ui-primary);
        }
      }
    }

    #{$parent}__box {

      &::before {
        background-color: transparent;
        box-shadow: inset 0 0 0 1px var(--common-color-ui-primary);
      }

      &::after {
        background-color: transparent;
      }
    }

    &#{$parent}--checked,
    &#{$parent}--indeterminate {

      #{$parent}__box {

        &::before {
          background-color: transparent;
          box-shadow: inset 0 0 0 1px var(--common-color-ui-primary);
        }

        &::after {
          background-color: var(--common-color-ui-primary);
        }
      }
    }
  }

  &--theme-primary {

    &:hover:not(#{$parent}--disabled) {

      #{$parent}__box {

        &::after {
          background-color: var(--common-color-primary-light);
        }
      }
    }

    #{$parent}__box {

      &::before {
        background-color: transparent;
        box-shadow: inset 0 0 0 1px var(--common-color-primary-light);
      }

      &::after {
        background-color: transparent;
      }
    }

    &#{$parent}--checked,
    &#{$parent}--indeterminate {

      #{$parent}__box {

        &::before {
          background-color: transparent;
          box-shadow: inset 0 0 0 1px var(--common-color-primary-light);
        }

        &::after {
          background-color: var(--common-color-primary-light);
        }
      }
    }
  }

  &--theme-secondary {

    &:hover:not(#{$parent}--disabled) {

      #{$parent}__box {

        &::after {
          background-color: var(--common-color-secondary-light);
        }
      }
    }

    #{$parent}__box {

      &::before {
        background-color: transparent;
        box-shadow: inset 0 0 0 1px var(--common-color-secondary-light);
      }

      &::after {
        background-color: transparent;
      }
    }

    &#{$parent}--checked,
    &#{$parent}--indeterminate {

      #{$parent}__box {

        &::before {
          background-color: transparent;
          box-shadow: inset 0 0 0 1px var(--common-color-secondary-light);
        }

        &::after {
          background-color: var(--common-color-secondary-light);
        }
      }
    }
  }

  &--theme-tertiary {

    &:hover:not(#{$parent}--disabled) {

      #{$parent}__box {

        &::after {
          background-color: var(--common-color-tertiary-light);
        }
      }
    }

    #{$parent}__box {

      &::before {
        background-color: transparent;
        box-shadow: inset 0 0 0 1px var(--common-color-tertiary-light);
      }

      &::after {
        background-color: transparent;
      }
    }

    &#{$parent}--checked,
    &#{$parent}--indeterminate {

      #{$parent}__box {

        &::before {
          background-color: transparent;
          box-shadow: inset 0 0 0 1px var(--common-color-tertiary-light);
        }

        &::after {
          background-color: var(--common-color-tertiary-light);
        }
      }
    }
  }

  &--theme-unaccented {

    &:hover:not(#{$parent}--disabled) {

      #{$parent}__box {

        &::after {
          background-color: var(--common-color-unaccented-light);
        }
      }
    }

    #{$parent}__box {

      &::before {
        background-color: transparent;
        box-shadow: inset 0 0 0 1px var(--common-color-unaccented-light);
      }

      &::after {
        background-color: transparent;
      }
    }

    &#{$parent}--checked,
    &#{$parent}--indeterminate {

      #{$parent}__box {

        &::before {
          background-color: transparent;
          box-shadow: inset 0 0 0 1px var(--common-color-unaccented-light);
        }

        &::after {
          background-color: var(--common-color-unaccented-light);
        }
      }
    }
  }

  // STATES
  &:hover:not(#{$parent}--disabled) {

    #{$parent}__box {

      &::after {
        opacity: 1;
      }
    }
  }

  #{$parent}__field:focus-visible + #{$parent}__box {

    &::before {
      outline: 2px solid var(--common-color-ui-primary);
      outline-offset: 2px;
    }
  }

  &--checked {

    #{$parent}__box {

      &::after {
        opacity: 1;
        background-position: center;
        background-repeat: no-repeat;
        background-image: url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTQiIGhlaWdodD0iMTEiIHZpZXdCb3g9IjAgMCAxNCAxMSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMSA1TDUgOUwxMyAxIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9zdmc+);
      }
    }
  }

  &--indeterminate {

    #{$parent}__box {

      &::after {
        opacity: 1;
        background-position: center;
        background-repeat: no-repeat;
        background-image: url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTQiIGhlaWdodD0iMiIgdmlld0JveD0iMCAwIDE0IDIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTEgMUgxMyIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjwvc3ZnPg==);
      }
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
</style>
