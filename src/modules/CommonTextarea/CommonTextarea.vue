<script lang="ts" setup>
import { computed } from 'vue';
import type {
  CommonTextareaEmits,
  CommonTextareaProps,
  CommonTextareaSlots,
} from './types';
import type { HTMLElementClass } from '@/types';
import { useComponentId } from '@/common/composables';
import { InputBase } from '@/common/components/InputBase';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';

const props = withDefaults(defineProps<CommonTextareaProps>(), {
  hint: '',
  label: '',
  error: null,
  resize: false,
  required: false,
  disabled: false,
  errorText: '',
  placeholder: '',
  maxLength: 999,
  enableCounter: true,
  rows: 10,
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
});

const emit = defineEmits<CommonTextareaEmits>();

defineSlots<CommonTextareaSlots>();

const value = defineModel<string>('value', {
  required: true,
});

// Стабильный id для SSR: случайное имя ломает гидратацию и связь label/for.
const generatedId = useComponentId('common-textarea');

const fieldId = computed<string>(() => {
  return props.id || generatedId;
});

const name = computed<string>(() => {
  return props.name || fieldId.value;
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-textarea--size-${props.size}`,
    {
      'common-textarea--resizable': props.resize,
    },
  ];
});

const counter = computed<number>(() => {
  return value.value.length;
});

const hasCounter = computed<boolean>(() => {
  return props.enableCounter;
});

const counterId = computed<string>(() => {
  return `${fieldId.value}-counter`;
});

const isInvalid = computed<boolean>(() => {
  if (props.error !== null) {
    return props.error;
  }

  return !!props.errorText || !!props.validation?.$error;
});

// Счётчик есть в DOM всегда, остальное подсказывает `InputBase`.
function describeBy(baseIds?: string): string | undefined {
  const ids: string[] = baseIds
    ? [
        baseIds,
      ]
    : [];

  if (hasCounter.value) {
    ids.push(counterId.value);
  }

  return ids.join(' ') || undefined;
}

function onInput(): void {
  emit('input', value.value);
}

function onChange(): void {
  emit('change', value.value);
}

function onFocus(): void {
  emit('focus');
}

function onBlur(): void {
  validate();
  emit('blur');
}

function validate(): void {
  props.validation?.$touch();
}
</script>

<template>
  <InputBase
    :id="fieldId"
    class="common-textarea"
    :class="elementClass"
    :size="props.size"
    :hint="props.hint"
    :label="props.label"
    :required="props.required"
    :disabled="props.disabled"
    :error="props.error"
    :error-text="props.errorText"
    :validation="props.validation"
    :placeholder="props.placeholder"
    :max-length="props.maxLength"
  >
    <template
      v-if="$slots.label"
      #label
    >
      <slot name="label" />
    </template>

    <template #default="{ describedBy }">
      <div class="common-textarea__wrapper">
        <textarea
          :id="fieldId"
          v-model="value"
          :rows="props.rows"
          :name="name"
          :maxlength="props.maxLength"
          :autocomplete="props.autocomplete"
          class="common-textarea__field"
          :disabled="props.disabled"
          :required="props.required"
          :placeholder="props.placeholder"
          :aria-invalid="isInvalid ? true : undefined"
          :aria-describedby="describeBy(describedBy)"
          @blur="onBlur"
          @focus="onFocus"
          @input="onInput"
          @change="onChange"
        />
        <span
          v-if="hasCounter"
          :id="counterId"
          class="common-textarea__counter"
        >
          {{ counter }} / {{ props.maxLength }}
        </span>
      </div>
    </template>

    <template
      v-if="$slots.error"
      #error
    >
      <slot name="error" />
    </template>

    <template
      v-if="$slots.hint"
      #hint
    >
      <slot name="hint" />
    </template>
  </InputBase>
</template>

<style lang="scss">
.common-textarea {
  $parent: &;

  &__wrapper {
    width: 100%;
    position: relative;
  }

  &__field {
    display: block;
    width: 100%;
    height: 100%;
    padding: 0;
    border: none;
    resize: none;
    font-weight: 400;
    line-height: 1.5;
    color: var(--common-color-main);
    background-color: transparent;

    &:hover {
      outline: 0 none;
    }

    &:focus-visible {
      outline: 2px solid var(--common-color-ui-primary);
      outline-offset: 2px;
    }

    &::placeholder {
      opacity: .5;
      color: var(--common-color-main);
    }
  }

  &__counter {
    font-size: 0.5rem;
    position: absolute;
    right: 4px;
    bottom: 6px;
    text-align: right;
    white-space: nowrap;
    color: var(--common-color-main);
  }

  // SIZES
  &--size-xs {
    #{$parent}__wrapper {
      height: 4rem;
      padding: .75rem 1.25rem .75rem .75rem;
    }

    #{$parent}__field {
      font-size: .625rem;
    }
  }

  &--size-sm {
    #{$parent}__wrapper {
      height: 5rem;
      padding: .875rem 1.375rem .875rem .875rem;
    }

    #{$parent}__field {
      font-size: .75rem;
    }
  }

  &--size-md {
    #{$parent}__wrapper {
      height: 6rem;
      padding: 1rem 1.5rem 1rem 1rem;
    }

    #{$parent}__field {
      font-size: .875rem;
    }
  }

  &--size-lg {
    #{$parent}__wrapper {
      height: 7rem;
      padding: 1.125rem 1.625rem 1.125rem 1.125rem;
    }

    #{$parent}__field {
      font-size: 1rem;
    }
  }

  &--size-xl {
    #{$parent}__wrapper {
      height: 8rem;
      padding: 1.25rem 1.75rem 1.25rem 1.25rem;
    }

    #{$parent}__field {
      font-size: 1.125rem;
    }
  }

  // STATES
  &--resizable {

    #{$parent}__field {
      resize: both;
    }
  }

  // iOS Safari увеличивает страницу, если поле мельче 16px. Кегль один у всех полей формы.
  @media (hover: none) and (pointer: coarse) {
    #{$parent}__field {
      font-size: 1rem;
    }
  }
}
</style>
