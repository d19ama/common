<script setup lang="ts">
import { computed } from 'vue';
import VueDatePicker, { type VueDatePickerProps } from '@vuepic/vue-datepicker';
import type {
  CommonDatePickerEmits,
  CommonDatePickerModel,
  CommonDatePickerProps,
  CommonDatePickerSlots,
} from './types';
import '@vuepic/vue-datepicker/dist/main.css';
import { InputBase } from '@/common/components/InputBase';
import { useComponentId } from '@/common/composables';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';
import type { HTMLElementClass } from '@/types';

const props = withDefaults(defineProps<CommonDatePickerProps>(), {
  hint: '',
  label: '',
  error: null,
  range: false,
  errorText: '',
  placeholder: '',
  autoApply: true,
  disabled: false,
  required: false,
  readonly: false,
  clearable: true,
  textInput: true,
  position: 'left',
  yearPicker: false,
  monthPicker: false,
  modelType: 'format',
  format: 'yyyy.MM.dd',
  locale: 'ru',
  autocomplete: 'off',
  selectText: 'Выбрать',
  cancelText: 'Отмена',
  enableTimePicker: false,
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
});

const emit = defineEmits<CommonDatePickerEmits>();

defineSlots<CommonDatePickerSlots>();

const date = defineModel<CommonDatePickerModel>('date', {
  required: false,
});

const DATE_PICKER_ARIA_LABELS: NonNullable<VueDatePickerProps['ariaLabels']> = {
  toggleOverlay: 'Переключить панель',
  menu: 'Календарь',
  input: 'Дата',
  openTimePicker: 'Открыть выбор времени',
  closeTimePicker: 'Закрыть выбор времени',
  incrementValue: (type) => `Увеличить ${type}`,
  decrementValue: (type) => `Уменьшить ${type}`,
  openTpOverlay: (type) => `Открыть выбор ${type}`,
  amPmButton: 'Переключить AM/PM',
  openYearsOverlay: 'Открыть выбор года',
  openMonthsOverlay: 'Открыть выбор месяца',
  nextMonth: 'Следующий месяц',
  prevMonth: 'Предыдущий месяц',
  nextYear: 'Следующий год',
  prevYear: 'Предыдущий год',
  clearInput: 'Очистить значение',
  calendarIcon: 'Открыть календарь',
  timePicker: 'Выбор времени',
  monthPicker: (overlay) => overlay
    ? 'Выбор месяца, панель'
    : 'Выбор месяца',
  yearPicker: (overlay) => overlay
    ? 'Выбор года, панель'
    : 'Выбор года',
  timeOverlay: (type) => `Панель выбора ${type}`,
};

// Стабильный id для SSR: случайное имя ломает гидратацию и связь с подписью.
const generatedId = useComponentId('common-date-picker');

const fieldId = computed<string>(() => {
  return props.id || generatedId;
});

// Календарь сам строит id инпута из `uid`, подпись должна указывать на него же.
const inputId = computed<string>(() => {
  return `dp-input-${fieldId.value}`;
});

const fieldName = computed<string>(() => {
  return props.name || fieldId.value;
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-date-picker--size-${props.size}`,
  ];
});

const isInvalid = computed<boolean>(() => {
  if (props.error !== null) {
    return props.error;
  }

  return !!props.errorText || !!props.validation?.$error;
});

const pickerState = computed<boolean | undefined>(() => {
  if (!isInvalid.value) {
    return undefined;
  }

  return false;
});

const ariaLabels = computed<NonNullable<VueDatePickerProps['ariaLabels']>>(() => {
  return {
    ...DATE_PICKER_ARIA_LABELS,
    ...props.ariaLabels,
    input: props.ariaLabels?.input || props.label || DATE_PICKER_ARIA_LABELS.input,
  };
});

const offset = computed<number>(() => {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return 24;
  }

  const fontSize = Number.parseFloat(window.getComputedStyle(document.documentElement).fontSize);

  if (!Number.isFinite(fontSize)) {
    return 24;
  }

  return fontSize * 1.5;
});

function onFocus(): void {
  emit('focus');
}

function onBlur(): void {
  validate();
  emit('blur');
}

function onCleared(): void {
  validate();
  emit('cleared');
}

function validate(): void {
  props.validation?.$touch();
}
</script>

<template>
  <InputBase
    :id="inputId"
    class="common-date-picker"
    :hint="props.hint"
    :size="props.size"
    :label="props.label"
    :class="elementClass"
    :required="props.required"
    :disabled="props.disabled"
    :error="props.error"
    :error-text="props.errorText"
    :validation="props.validation"
    :placeholder="props.placeholder"
  >
    <template
      v-if="$slots.label"
      #label
    >
      <slot name="label" />
    </template>

    <template #default>
      <div class="common-date-picker__field">
        <VueDatePicker
          v-model="date"
          :uid="fieldId"
          :name="fieldName"
          :range="props.range"
          :format="props.format"
          :locale="props.locale"
          :min-date="props.minDate"
          :max-date="props.maxDate"
          :position="props.position"
          :auto-apply="props.autoApply"
          :model-type="props.modelType"
          :year-picker="props.yearPicker"
          :placeholder="props.placeholder"
          :month-picker="props.monthPicker"
          :enable-time-picker="props.enableTimePicker"
          :text-input="props.textInput"
          :clearable="props.clearable"
          :disabled="props.disabled"
          :readonly="props.readonly"
          :required="props.required"
          :autocomplete="props.autocomplete"
          :select-text="props.selectText"
          :cancel-text="props.cancelText"
          :aria-labels="ariaLabels"
          :state="pickerState"
          :offset="offset"
          arrow-navigation
          auto-position
          @focus="onFocus"
          @blur="onBlur"
          @cleared="onCleared"
        />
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
.common-date-picker {
  &__field {
    display: block;
    width: 100%;

    .dp__input {
      border: none;
    }

    .dp__input:focus-visible {
      outline: 2px solid var(--common-color-ui-primary);
      outline-offset: 2px;
    }
  }

  .dp__theme_light {
    --dp-background-color: var(--common-input-base-wrapper-bg);
    --dp-text-color: var(--common-color-main);
    --dp-border-color: var(--common-input-base-wrapper-border-color);
    --dp-menu-border-color: var(--common-input-base-wrapper-border-color);
    --dp-border-color-hover: transparent;
    --dp-border-color-focus: transparent;
    --dp-icon-color: var(--common-color-ui-primary);

    --dp-border-radius: var(--common-input-base-wrapper-border-radius);

    --dp-primary-color: var(--common-color-main);

    --dp-font-family: var(--common-font-family), Arial, Helvetica, sans-serif;

    .dp__input::placeholder {
      opacity: .5;
      color: var(--common-color-main);
    }

    .dp__input_icons {
      padding: 0 1rem;
    }
  }

  // SIZES
  &--size-xs {
    .dp__main {
      --dp-font-size: .625rem;
      --dp-preview-font-size: .625rem;
      --dp-time-font-size: .625rem;
      --dp-input-padding: 0 .75rem;
      --dp-input-icon-padding: 2.25rem;
    }

    .dp__input {
      height: 2rem;
    }
  }

  &--size-sm {
    .dp__main {
      --dp-font-size: .75rem;
      --dp-preview-font-size: .75rem;
      --dp-time-font-size: .75rem;
      --dp-input-padding: 0 .875rem;
      --dp-input-icon-padding: 2.375rem;
    }

    .dp__input {
      height: 2.5rem;
    }
  }

  &--size-md {
    .dp__main {
      --dp-font-size: .875rem;
      --dp-preview-font-size: .875rem;
      --dp-time-font-size: .875rem;
      --dp-input-padding: 0 1rem;
      --dp-input-icon-padding: 2.5rem;
    }

    .dp__input {
      height: 3rem;
    }
  }

  &--size-lg {
    .dp__main {
      --dp-font-size: 1rem;
      --dp-preview-font-size: 1rem;
      --dp-time-font-size: 1rem;
      --dp-input-padding: 0 1.125rem;
      --dp-input-icon-padding: 2.625rem;
    }

    .dp__input {
      height: 3.5rem;
    }
  }

  &--size-xl {
    .dp__main {
      --dp-font-size: 1.125rem;
      --dp-preview-font-size: 1.125rem;
      --dp-time-font-size: 1.125rem;
      --dp-input-padding: 0 1.25rem;
      --dp-input-icon-padding: 2.75rem;
    }

    .dp__input {
      height: 4rem;
    }
  }
}
</style>
