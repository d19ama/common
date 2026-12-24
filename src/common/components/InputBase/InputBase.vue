<script setup lang="ts">
import { computed } from 'vue';
import type {
  InputBaseProps,
  InputBaseSlots,
} from './types';
import type { HTMLElementClass } from '@/types';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';

const props = withDefaults(defineProps<InputBaseProps & {
  id?: string;
  // Подпись становится `label` только у поля, которое браузер умеет связывать через `for`.
  labelable?: boolean;
}>(), {
  error: null,
  labelable: true,
  maxLength: 50,
  required: false,
  disabled: false,
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
});

const slots = defineSlots<InputBaseSlots>();

const hasLabel = computed<boolean>(() => {
  return !!slots.label! || props.label;
});

const hasHint = computed<boolean>(() => {
  return !!slots.hint! || props.hint;
});

const validationMessage = computed<string | undefined>(() => {
  if (!props.validation) {
    return undefined;
  }

  const [
    first,
  ] = props.validation.$errors.map(({
    $message,
  }) => $message.toString());

  return first || undefined;
});

// null оставляет показ по тексту и валидации: у boolean-пропа Vue иначе подставляет false.
const isError = computed<boolean>(() => {
  if (props.error !== null) {
    return props.error;
  }

  return !!props.errorText || !!validationMessage.value;
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `input-base--size-${props.size}`,
    {
      'input-base--disabled': props.disabled,
      'input-base--error': isError.value,
    },
  ];
});

const errorMessage = computed<string | undefined>(() => {
  if (!isError.value) {
    return undefined;
  }

  if (props.errorText) {
    return props.errorText;
  }

  return validationMessage.value;
});

const isErrorVisible = computed<boolean>(() => {
  return !!errorMessage.value;
});

const labelTag = computed<'label' | 'div'>(() => {
  return props.id && props.labelable
    ? 'label'
    : 'div';
});

const labelId = computed<string | undefined>(() => {
  return props.id
    ? `${props.id}-label`
    : undefined;
});

const errorId = computed<string | undefined>(() => {
  return props.id
    ? `${props.id}-error`
    : undefined;
});

const hintId = computed<string | undefined>(() => {
  return props.id
    ? `${props.id}-hint`
    : undefined;
});

// Только те блоки, которые сейчас есть в DOM: `aria-describedby` на пустой id читалки не любят.
const describedBy = computed<string | undefined>(() => {
  const ids: string[] = [];

  if (isErrorVisible.value && errorId.value) {
    ids.push(errorId.value);
  }

  if (hasHint.value && !isErrorVisible.value && hintId.value) {
    ids.push(hintId.value);
  }

  return ids.join(' ') || undefined;
});
</script>

<template>
  <div
    class="input-base"
    :class="elementClass"
  >
    <component
      :is="labelTag"
      v-if="hasLabel"
      :id="labelId"
      class="input-base__label"
      :for="labelTag === 'label' ? props.id : undefined"
    >
      <slot name="label">
        {{ props.label }}
      </slot>
      <sup
        v-if="props.required"
        class="input-base__label-required"
        aria-hidden="true"
      >*</sup>
    </component>

    <div class="input-base__wrapper">
      <slot :described-by="describedBy" />
    </div>

    <span
      v-if="isErrorVisible"
      :id="errorId"
      class="input-base__error"
      role="alert"
    >
      <slot name="error">
        {{ errorMessage }}
      </slot>
    </span>
    <span
      v-if="hasHint && !isErrorVisible"
      :id="hintId"
      class="input-base__hint"
    >
      <slot name="hint">
        {{ props.hint }}
      </slot>
    </span>
  </div>
</template>

<style lang="scss">
@import './assets/styles/index.scss';

.input-base {
  // RESET
  input {
    overflow: visible;
  }

  textarea {
    overflow: auto;
  }

  [type='search']::-webkit-search-decoration {
    -webkit-appearance: none;
  }

  [type='search'] {
    -webkit-appearance: textfield;
    outline-offset: -2px;
  }

  [type='number']::-webkit-inner-spin-button,
  [type='number']::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  // COMPONENT STYLES
  $parent: &;
  $padding: 1rem;

  display: flex;
  align-items: flex-start;
  flex-flow: column nowrap;
  gap: .25rem;
  position: relative;

  &__wrapper {
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    justify-content: flex-start;
    gap: .25rem;
    width: 100%;
    position: relative;
    border-radius: var(--common-input-base-wrapper-border-radius);
    border: var(--common-input-base-wrapper-border);
    background-color: var(--common-input-base-wrapper-bg);
  }

  &__label,
  &__error,
  &__hint {
    font-weight: 400;
    line-height: 1.4;
  }

  &__label {
    display: flex;
    flex-flow: row nowrap;
    align-items: flex-start;
    justify-content: flex-start;
    gap: .125rem;
    width: 100%;
    color: var(--common-input-base-label-color);
    user-select: none;
  }

  label#{&}__label {
    cursor: pointer;
  }

  &__label-required {
    font-size: inherit;
    font-weight: 400;
    line-height: .5;
    position: relative;
    top: 0;
    vertical-align: baseline;
    color: var(--common-input-base-label-required-color);
  }

  &__hint {
    color: var(--common-input-base-hint-color);
  }

  &__error {
    color: var(--common-input-base-error-color);
  }

  &--size-xs {
    gap: .125rem;

    #{$parent}__label,
    #{$parent}__error,
    #{$parent}__hint {
      font-size: .5rem;
    }
  }

  &--size-sm {
    gap: .125rem;

    #{$parent}__label,
    #{$parent}__error,
    #{$parent}__hint {
      font-size: .625rem;
    }
  }

  &--size-md {

    #{$parent}__label,
    #{$parent}__error,
    #{$parent}__hint {
      font-size: .75rem;
    }
  }

  &--size-lg {

    #{$parent}__label,
    #{$parent}__error,
    #{$parent}__hint {
      font-size: .875rem;
    }
  }

  &--size-xl {

    #{$parent}__label,
    #{$parent}__error,
    #{$parent}__hint {
      font-size: 1rem;
      font-weight: 400;
      line-height: 1.4;
    }
  }

  &--disabled {
    opacity: .4;
    pointer-events: none;
  }

  &--error {
    #{$parent}__wrapper {
      border: 1px solid var(--common-color-error);
    }
  }
}
</style>
