<script lang="ts" setup>
import {
  computed,
  onMounted,
  onUnmounted,
  ref,
  watch,
} from 'vue';
import iMask, {
  type FactoryOpts,
  type InputMask,
} from 'imask';
import type {
  CommonInputEmits,
  CommonInputMaskValues,
  CommonInputProps,
  CommonInputSlots,
} from './types';
import { InputBase } from '@/common/components/InputBase';
import { useComponentId } from '@/common/composables';
import type { HTMLElementClass } from '@/types';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';

const props = withDefaults(defineProps<CommonInputProps>(), {
  hint: '',
  label: '',
  error: null,
  type: 'text',
  errorText: '',
  disabled: false,
  required: false,
  placeholder: '',
  position: 'left',
  maskVisibility: 'onFocus',
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
  step: 'any',
});

const emit = defineEmits<CommonInputEmits>();

defineSlots<CommonInputSlots>();

const [
  value,
  modifiers,
] = defineModel<string | number>('value', {
  required: false,
  default: '',
  set(value) {
    if (typeof value === 'number') {
      return value;
    }

    if (modifiers.trim) {
      return value.trim();
    }

    return value;
  },
});

// Значение без маски
const unmasked = defineModel<string>('unmasked', {
  required: false,
  default: '',
});

// значение по типу
const typed = defineModel<string>('typed', {
  required: false,
  default: '',
});

const NUMBER_ERROR_TEXT = 'Введите число';

const focus = ref<boolean>(false);

const inputRef = ref<HTMLInputElement | null>(null);
const maskRef = ref<InputMask<FactoryOpts> | undefined>(undefined);

// Стабильный id для SSR: случайное имя ломает гидратацию и связь label/for.
const generatedId = useComponentId('common-input');

const fieldId = computed<string>(() => {
  return props.id || generatedId;
});

const name = computed<string>(() => {
  return props.name || fieldId.value;
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-input--size-${props.size}`,
    `common-input--position-${props.position}`,
  ];
});

const isNumberType = computed<boolean>(() => {
  return props.type === 'number';
});

const autocompleteValue = computed<string>(() => {
  if (props.autocomplete !== undefined) {
    return props.autocomplete;
  }

  if (props.type === 'email') {
    return 'email';
  }

  if (props.type === 'tel') {
    return 'tel';
  }

  if (props.type === 'password') {
    return 'current-password';
  }

  return 'off';
});

const inputMode = computed<'email' | 'tel' | 'decimal' | undefined>(() => {
  if (props.type === 'email') {
    return 'email';
  }

  if (props.type === 'tel') {
    return 'tel';
  }

  if (props.type === 'number') {
    return 'decimal';
  }

  return undefined;
});

// Браузер у `type="number"` отдаёт `''` на ввод вроде `1e`, и правила Vuelidate приняли бы его за пустое поле.
const badInput = ref<boolean>(false);

const isInvalid = computed<boolean>(() => {
  if (badInput.value) {
    return true;
  }

  if (props.error !== null) {
    return props.error;
  }

  return !!props.errorText || !!props.validation?.$error;
});

const fieldError = computed<boolean | null>(() => {
  if (badInput.value) {
    return true;
  }

  return props.error;
});

const fieldErrorText = computed<string>(() => {
  if (badInput.value) {
    return props.errorText || NUMBER_ERROR_TEXT;
  }

  return props.errorText;
});

const maskParams = computed<FactoryOpts | undefined>(() => {
  if (isNumberType.value) {
    return undefined;
  }

  if (props.mask) {
    return {
      ...props.mask,
      lazy: props.maskVisibility === 'onFocus',
      eager: props.maskVisibility === 'onFocus',
    };
  }

  return undefined;
});

/**
 * Парсит строку в число. Возвращает undefined, если парсинг невозможен.
 * Поддерживает int и float (с точкой и с запятой).
 */
function parseNumber(raw: string): number | undefined {
  if (raw === '') {
    return undefined;
  }

  // Приводим запятую к точке — пользователи часто вводят '12,34'
  const normalized = raw.replace(',', '.');
  const parsed = Number(normalized);

  return Number.isFinite(parsed)
    ? parsed
    : undefined;
}

/**
 * Ограничивает число диапазоном [min, max], если границы заданы.
 */
function clampNumber(value: number): number {
  let result = value;

  if (typeof props.min === 'number' && result < props.min) {
    result = props.min;
  }

  if (typeof props.max === 'number' && result > props.max) {
    result = props.max;
  }

  return result;
}

/**
 * Применяет ограничения min/max к текущему значению.
 * Вызывается на blur и при изменении границ.
 */
function applyNumberBounds(): void {
  const parsed = parseNumber(String(value.value));

  if (parsed === undefined) {
    return;
  }

  const clamped = clampNumber(parsed);

  if (clamped === parsed) {
    return;
  }

  value.value = clamped;
  typed.value = String(clamped);
  unmasked.value = String(clamped);
  emit('input', value.value);
}

function onChange(): void {
  emit('change', value.value);
}

function onStringInput(): void {
  emit('input', value.value);
}

function onNumberInput(event: Event): void {
  const target = event.target as HTMLInputElement;
  const stringValue = target.value;

  badInput.value = target.validity?.badInput ?? false;

  // Сохраняем как введено — иначе нельзя набрать '12.', '-', '1e'
  typed.value = stringValue;
  unmasked.value = stringValue;
  value.value = stringValue;
  emit('input', value.value);
}

function onFieldInput(event: Event): void {
  if (isNumberType.value) {
    onNumberInput(event);
    return;
  }

  // Маска сама пишет значение в accept: иначе input уйдёт дважды.
  if (maskRef.value) {
    return;
  }

  const target = event.target as HTMLInputElement;
  let nextValue = target.value;

  if (modifiers.trim) {
    nextValue = nextValue.trim();
  }

  value.value = nextValue;
  onStringInput();
}

function onFocus(): void {
  focus.value = true;
  emit('focus');
}

function onBlur(): void {
  if (isNumberType.value) {
    applyNumberBounds();
  }

  validate();
  focus.value = false;
  emit('blur');
}

function validate(): void {
  props.validation?.$touch();
}

function initMask(): void {
  if (!maskParams.value || !inputRef.value) {
    return;
  }

  const mask: InputMask<FactoryOpts> = iMask(inputRef.value, maskParams.value)
    .on('accept', onMaskAccept);

  maskRef.value = mask;

  if (typed.value) {
    mask.typedValue = typed.value;
  }

  if (unmasked.value) {
    mask.unmaskedValue = unmasked.value;
  }

  syncMaskValues();
}

function updateMask(): void {
  if (!maskParams.value) {
    return;
  }

  maskRef.value?.updateOptions(maskParams.value);
}

function destroyMask(): void {
  maskRef.value?.destroy();
  maskRef.value = undefined;
}

function getValues(): CommonInputMaskValues | undefined {
  if (!maskRef.value) {
    return undefined;
  }

  return {
    typedValue: String(maskRef.value.typedValue ?? ''),
    unmaskedValue: String(maskRef.value.unmaskedValue ?? ''),
    maskedValue: maskRef.value.value,
  };
}

function syncMaskValues(): void {
  const values = getValues();

  if (!values) {
    return;
  }

  value.value = values.maskedValue;
  typed.value = values.typedValue;
  unmasked.value = values.unmaskedValue;
}

function onMaskAccept(): void {
  syncMaskValues();
  emit('input', value.value);
}

onMounted(() => {
  if (isNumberType.value) {
    return;
  }

  initMask();
});

onUnmounted(() => {
  if (isNumberType.value) {
    return;
  }

  destroyMask();
});

watch(unmasked, (nextUnmasked) => {
  if (isNumberType.value) {
    return;
  }

  if (maskRef.value) {
    maskRef.value.unmaskedValue = nextUnmasked || '';
  }
});

watch(
  maskParams,
  (params) => {
    if (isNumberType.value) {
      return;
    }

    if (params) {
      if (!maskRef.value) {
        initMask();
      } else {
        updateMask();
      }
    } else {
      destroyMask();
    }
  },
  {
    deep: true,
  },
);

// При изменении границ подрезаем текущее значение, если оно вне диапазона
watch(() => [
  props.min,
  props.max,
], () => {
  if (isNumberType.value) {
    applyNumberBounds();
  }
});
</script>

<template>
  <InputBase
    :id="fieldId"
    class="common-input"
    :size="props.size"
    :hint="props.hint"
    :label="props.label"
    :class="elementClass"
    :required="props.required"
    :disabled="props.disabled"
    :max-length="props.maxLength"
    :error="fieldError"
    :error-text="fieldErrorText"
    :validation="props.validation"
    :placeholder="props.placeholder"
  >
    <template
      v-if="$slots.label"
      #label
    >
      <slot name="label" />
    </template>

    <template #default="{ describedBy }">
      <div
        v-if="$slots.prepend"
        class="common-input__prepend"
        @click="emit('click:prepend')"
      >
        <slot name="prepend" />
      </div>
      <input
        :id="fieldId"
        ref="inputRef"
        :value="value"
        :name="name"
        :autocomplete="autocompleteValue"
        :inputmode="inputMode"
        class="common-input__field"
        :type="props.type"
        :disabled="props.disabled"
        :required="props.required"
        :maxlength="props.maxLength"
        :min="isNumberType ? props.min : undefined"
        :max="isNumberType ? props.max : undefined"
        :step="isNumberType ? props.step : undefined"
        :placeholder="props.placeholder"
        :aria-invalid="isInvalid ? true : undefined"
        :aria-describedby="describedBy"
        @blur="onBlur"
        @focus="onFocus"
        @change="onChange"
        @keyup.enter="onChange"
        @input="onFieldInput"
      >
      <div
        v-if="$slots.append"
        class="common-input__append"
        @click="emit('click:append')"
      >
        <slot name="append" />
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
.common-input {
  $parent: &;

  &__field {
    width: 100%;
    border: none;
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

    &:invalid {
      box-shadow: none;
    }

    &::-ms-clear {
      display: none;
    }

    &::placeholder {
      opacity: .5;
      color: var(--common-color-main);
    }
  }

  &__prepend,
  &__append {
    display: flex;
    max-width: 2rem;
    color: var(--common-color-main);
  }

  &__prepend {
    padding: 0 0 0 1rem;
  }

  &__append {
    padding: 0 1rem 0 0;
  }

  // POSITION
  &--position-center {
    #{$parent}__field {
      text-align: center;
    }
  }

  &--position-right {
    #{$parent}__field {
      text-align: right;
    }
  }

  // SIZES
  &--size-xs {
    #{$parent}__field {
      height: 2rem;
      padding: 0 .625rem;
      font-size: .625rem;
    }
  }

  &--size-sm {
    #{$parent}__field {
      height: 2.5rem;
      padding: 0 .75rem;
      font-size: .75rem;
    }
  }

  &--size-md {
    #{$parent}__field {
      height: 3rem;
      padding: 0 .875rem;
      font-size: .875rem;
    }
  }

  &--size-lg {
    #{$parent}__field {
      height: 3.5rem;
      padding: 0 1rem;
      font-size: 1rem;
    }
  }

  &--size-xl {
    #{$parent}__field {
      height: 4rem;
      padding: 0 1.125rem;
      font-size: 1.125rem;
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
