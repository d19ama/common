<script lang="ts" setup generic="T extends ItemId">
import {
  computed,
  ref,
  useAttrs,
} from 'vue';
import type {
  CommonRadioEmits,
  CommonRadioOption,
  CommonRadioProps,
  CommonRadioSlots,
} from './types';
import type { HTMLElementClass } from '@/types';
import { useComponentId } from '@/common/composables';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';
import type { ItemId } from '@/common/types/item-id';

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(defineProps<CommonRadioProps<T>>(), {
  theme: 'form',
  required: false,
  disabled: false,
  error: null,
  hint: '',
  label: '',
  errorText: '',
  options: () => [],
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
});

const emit = defineEmits<CommonRadioEmits<T>>();

const slots = defineSlots<CommonRadioSlots<T>>();

const attrs = useAttrs();

const rootRef = ref<HTMLFieldSetElement | null>(null);

const value = defineModel<T>('value', {
  required: true,
});

// Стабильный id для SSR: случайное имя ломает гидратацию и связь legend с группой.
const generatedId = useComponentId('common-radio');

const groupId = computed<string>(() => {
  return props.id || generatedId;
});

const fieldName = computed<string>(() => {
  return props.name || groupId.value;
});

const legendId = computed<string>(() => {
  return `${groupId.value}-legend`;
});

const errorId = computed<string>(() => {
  return `${groupId.value}-error`;
});

const hintId = computed<string>(() => {
  return `${groupId.value}-hint`;
});

const hasLabel = computed<boolean>(() => {
  return !!slots.label || !!props.label;
});

const hasHint = computed<boolean>(() => {
  return !!slots.hint || !!props.hint;
});

// null оставляет показ по errorText: у boolean-пропа Vue иначе подставляет false.
const isError = computed<boolean>(() => {
  if (props.error !== null) {
    return props.error;
  }

  return !!props.errorText;
});

const isErrorVisible = computed<boolean>(() => {
  return isError.value && (!!slots.error || !!props.errorText);
});

const describedBy = computed<string | undefined>(() => {
  if (isErrorVisible.value) {
    return errorId.value;
  }

  if (hasHint.value) {
    return hintId.value;
  }

  return undefined;
});

const fieldsetAttrs = computed(() => {
  const rest = {
    ...attrs,
  };

  delete rest.class;
  delete rest.style;

  return rest;
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-radio--size-${props.size}`,
    `common-radio--theme-${props.theme}`,
    {
      'common-radio--disabled': props.disabled,
      'common-radio--required': props.required,
      'common-radio--error': isError.value,
    },
  ];
});

function optionInputId(index: number): string {
  return `${groupId.value}-${index}`;
}

function isOptionDisabled(option: CommonRadioOption<T>): boolean {
  return props.disabled || Boolean(option.disabled);
}

function isOptionChecked(option: CommonRadioOption<T>): boolean {
  return value.value === option.id;
}

function optionClass(option: CommonRadioOption<T>): HTMLElementClass {
  return {
    'common-radio__option--disabled': isOptionDisabled(option),
    'common-radio__option--checked': isOptionChecked(option),
  };
}

// Нативный radio меняет checked до обработчика: если пункт недоступен, возвращаем DOM к модели.
function syncNativeChecked(): void {
  const root = rootRef.value;

  if (!root) {
    return;
  }

  const inputs = [
    ...root.querySelectorAll<HTMLInputElement>('input[type="radio"]'),
  ];

  props.options.forEach((option, index) => {
    const input = inputs[index];

    if (!input) {
      return;
    }

    input.checked = isOptionChecked(option);
  });
}

function onInput(option: CommonRadioOption<T>): void {
  if (isOptionDisabled(option)) {
    syncNativeChecked();
    return;
  }

  value.value = option.id;
  emit('input', option.id);
}

function onChange(option: CommonRadioOption<T>): void {
  if (isOptionDisabled(option)) {
    syncNativeChecked();
    return;
  }

  emit('change', option.id);
}
</script>

<template>
  <fieldset
    v-bind="fieldsetAttrs"
    :id="groupId"
    ref="rootRef"
    class="common-radio"
    :class="[
      elementClass,
      attrs.class,
    ]"
    :style="attrs.style"
    :disabled="props.disabled"
    :aria-labelledby="hasLabel ? legendId : undefined"
    :aria-describedby="describedBy"
    :aria-invalid="isError ? 'true' : undefined"
    :aria-required="props.required ? 'true' : undefined"
  >
    <legend
      v-if="hasLabel"
      :id="legendId"
      class="common-radio__legend"
    >
      <slot name="label">
        {{ props.label }}
      </slot>
      <sup
        v-if="props.required"
        class="common-radio__legend-required"
        aria-hidden="true"
      >*</sup>
    </legend>

    <div class="common-radio__options">
      <div
        v-for="(item, index) in props.options"
        :key="String(item.id)"
        class="common-radio__option"
        :class="optionClass(item)"
      >
        <input
          :id="optionInputId(index)"
          :name="fieldName"
          :value="String(item.id)"
          :checked="isOptionChecked(item)"
          :disabled="isOptionDisabled(item)"
          :required="props.required"
          type="radio"
          class="common-radio__field"
          @input="onInput(item)"
          @change="onChange(item)"
        >
        <label
          class="common-radio__label"
          :for="optionInputId(index)"
        >
          <span
            class="common-radio__box"
            aria-hidden="true"
          />
          <span class="common-radio__text">
            <slot
              :name="`radio-${String(item.id)}`"
              :text="item.text"
            >
              {{ item.text }}
            </slot>
          </span>
        </label>
      </div>
    </div>

    <span
      v-if="isErrorVisible"
      :id="errorId"
      class="common-radio__error"
    >
      <slot name="error">
        {{ props.errorText }}
      </slot>
    </span>
    <span
      v-else-if="hasHint"
      :id="hintId"
      class="common-radio__hint"
    >
      <slot name="hint">
        {{ props.hint }}
      </slot>
    </span>
  </fieldset>
</template>

<style lang="scss">
.common-radio {
  $parent: &;

  display: flex;
  flex-flow: column nowrap;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;

  &__legend {
    display: flex;
    flex-flow: row nowrap;
    align-items: flex-start;
    gap: .125rem;
    width: 100%;
    margin: 0 0 .5rem;
    padding: 0;
    font-weight: 400;
    line-height: 1.4;
    color: var(--common-color-ui-primary);
    user-select: none;
  }

  &__legend-required {
    font-size: inherit;
    font-weight: 400;
    line-height: .5;
    color: var(--common-color-required);
  }

  &__options {
    display: flex;
    flex-flow: column nowrap;
  }

  &__option {
    position: relative;
    user-select: none;
  }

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

  &__text {
    font-weight: 400;
    line-height: 1.5;
    color: var(--common-color-main);
  }

  &__label {
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    justify-content: flex-start;
    position: relative;
    color: var(--common-color-main);
    transition: color var(--common-transition);
    cursor: pointer;
  }

  &__box {
    flex-shrink: 0;
    border-radius: 100%;
    transition: border-color var(--common-transition), background-color var(--common-transition), opacity var(--common-transition);
  }

  &__hint,
  &__error {
    margin-top: .25rem;
    font-weight: 400;
    line-height: 1.4;
  }

  &__hint {
    color: var(--common-color-ui-secondary);
  }

  &__error {
    color: var(--common-color-error);
  }

  // SIZES
  &--size-xs {
    #{$parent}__options {
      gap: .25rem;
    }

    #{$parent}__legend,
    #{$parent}__hint,
    #{$parent}__error,
    #{$parent}__text {
      font-size: .625rem;
    }

    #{$parent}__box {
      width: 1.125rem;
      height: 1.125rem;
    }

    #{$parent}__label {
      gap: .75rem;
    }
  }

  &--size-sm {
    #{$parent}__options {
      gap: .375rem;
    }

    #{$parent}__legend,
    #{$parent}__hint,
    #{$parent}__error,
    #{$parent}__text {
      font-size: .75rem;
    }

    #{$parent}__box {
      width: 1.25rem;
      height: 1.25rem;
    }

    #{$parent}__label {
      gap: .875rem;
    }
  }

  &--size-md {
    #{$parent}__options {
      gap: .5rem;
    }

    #{$parent}__legend,
    #{$parent}__hint,
    #{$parent}__error,
    #{$parent}__text {
      font-size: .875rem;
    }

    #{$parent}__box {
      width: 1.375rem;
      height: 1.375rem;
    }

    #{$parent}__label {
      gap: 1rem;
    }
  }

  &--size-lg {
    #{$parent}__options {
      gap: .625rem;
    }

    #{$parent}__legend,
    #{$parent}__hint,
    #{$parent}__error,
    #{$parent}__text {
      font-size: 1rem;
    }

    #{$parent}__box {
      width: 1.625rem;
      height: 1.625rem;
    }

    #{$parent}__label {
      gap: 1.125rem;
    }
  }

  &--size-xl {
    #{$parent}__options {
      gap: .75rem;
    }

    #{$parent}__legend,
    #{$parent}__hint,
    #{$parent}__error,
    #{$parent}__text {
      font-size: 1.125rem;
    }

    #{$parent}__box {
      width: 1.75rem;
      height: 1.75rem;
    }

    #{$parent}__label {
      gap: 1.25rem;
    }
  }

  // THEMES
  &--theme-form {
    #{$parent}__box {
      border: 1px solid var(--common-color-ui-primary);
      background-color: var(--common-color-white);
    }

    &:not(#{$parent}--disabled) {
      #{$parent}__option:hover:not(#{$parent}__option--disabled),
      #{$parent}__option:active:not(#{$parent}__option--disabled) {
        #{$parent}__box {
          border-color: var(--common-color-ui-primary);
          background-color: var(--common-color-ui-primary);
          box-shadow: inset 0 0 0 4px var(--common-color-white);
        }
      }
    }

    #{$parent}__field:checked + #{$parent}__label {
      #{$parent}__box {
        border-color: var(--common-color-ui-primary);
        background-color: var(--common-color-ui-primary);
        box-shadow: inset 0 0 0 4px var(--common-color-white);
      }
    }
  }

  &--theme-primary {
    #{$parent}__box {
      border: 1px solid var(--common-color-primary-light);
      background-color: var(--common-color-white);
    }

    &:not(#{$parent}--disabled) {
      #{$parent}__option:hover:not(#{$parent}__option--disabled),
      #{$parent}__option:active:not(#{$parent}__option--disabled) {
        #{$parent}__box {
          border-color: var(--common-color-primary-light);
          background-color: var(--common-color-primary-light);
          box-shadow: inset 0 0 0 4px var(--common-color-white);
        }
      }
    }

    #{$parent}__field:checked + #{$parent}__label {
      #{$parent}__box {
        border-color: var(--common-color-primary-light);
        background-color: var(--common-color-primary-light);
        box-shadow: inset 0 0 0 4px var(--common-color-white);
      }
    }
  }

  &--theme-secondary {
    #{$parent}__box {
      border: 1px solid var(--common-color-secondary-light);
      background-color: var(--common-color-white);
    }

    &:not(#{$parent}--disabled) {
      #{$parent}__option:hover:not(#{$parent}__option--disabled),
      #{$parent}__option:active:not(#{$parent}__option--disabled) {
        #{$parent}__box {
          border-color: var(--common-color-secondary-light);
          background-color: var(--common-color-secondary-light);
          box-shadow: inset 0 0 0 4px var(--common-color-white);
        }
      }
    }

    #{$parent}__field:checked + #{$parent}__label {
      #{$parent}__box {
        border-color: var(--common-color-secondary-light);
        background-color: var(--common-color-secondary-light);
        box-shadow: inset 0 0 0 4px var(--common-color-white);
      }
    }
  }

  &--theme-tertiary {
    #{$parent}__box {
      border: 1px solid var(--common-color-tertiary-light);
      background-color: var(--common-color-white);
    }

    &:not(#{$parent}--disabled) {
      #{$parent}__option:hover:not(#{$parent}__option--disabled),
      #{$parent}__option:active:not(#{$parent}__option--disabled) {
        #{$parent}__box {
          border-color: var(--common-color-tertiary-light);
          background-color: var(--common-color-tertiary-light);
          box-shadow: inset 0 0 0 4px var(--common-color-white);
        }
      }
    }

    #{$parent}__field:checked + #{$parent}__label {
      #{$parent}__box {
        border-color: var(--common-color-tertiary-light);
        background-color: var(--common-color-tertiary-light);
        box-shadow: inset 0 0 0 4px var(--common-color-white);
      }
    }
  }

  &--theme-unaccented {
    #{$parent}__box {
      border: 1px solid var(--common-color-unaccented-light);
      background-color: var(--common-color-white);
    }

    &:not(#{$parent}--disabled) {
      #{$parent}__option:hover:not(#{$parent}__option--disabled),
      #{$parent}__option:active:not(#{$parent}__option--disabled) {
        #{$parent}__box {
          border-color: var(--common-color-unaccented-light);
          background-color: var(--common-color-unaccented-light);
          box-shadow: inset 0 0 0 4px var(--common-color-white);
        }
      }
    }

    #{$parent}__field:checked + #{$parent}__label {
      #{$parent}__box {
        border-color: var(--common-color-unaccented-light);
        background-color: var(--common-color-unaccented-light);
        box-shadow: inset 0 0 0 4px var(--common-color-white);
      }
    }
  }

  // STATES
  #{$parent}__field:focus-visible + #{$parent}__label {
    #{$parent}__box {
      outline: 2px solid var(--common-color-ui-primary);
      outline-offset: 2px;
    }
  }

  &--error {
    #{$parent}__box {
      border-color: var(--common-color-error);
    }
  }

  &__option--disabled {
    opacity: .5;

    #{$parent}__field,
    #{$parent}__label {
      cursor: not-allowed;
    }
  }

  &--disabled {
    opacity: .5;

    #{$parent}__field,
    #{$parent}__label {
      cursor: not-allowed;
    }
  }
}
</style>
