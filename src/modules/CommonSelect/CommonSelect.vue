<script lang="ts" setup generic="ID extends ItemId">
import {
  computed,
  ref,
} from 'vue';
import type {
  CommonSelectOption,
  CommonSelectProps,
  CommonSelectSlots,
} from './types';
import { InputBase } from '@/common/components/InputBase';
import { SelectBase } from '@/common/components/SelectBase';
import { CommonSpinner } from '@/modules/CommonSpinner';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';
import type { ItemId } from '@/common/types/item-id';

const props = withDefaults(defineProps<CommonSelectProps<ID>>(), {
  hint: '',
  label: '',
  error: null,
  errorText: '',
  placeholder: '',
  loading: false,
  multiple: false,
  disabled: false,
  required: false,
  dropdownVisible: true,
  options: () => [],
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
});

defineSlots<CommonSelectSlots>();

const value = defineModel<string | string[]>('value', {
  required: false,
  default: '',
});

const options = defineModel<CommonSelectOption<ID>[]>('options', {
  required: false,
  default: () => [],
});

const opened = ref<boolean>(false);

const isInvalid = computed<boolean>(() => {
  return props.error === true || !!props.errorText;
});

const isEmpty = computed<boolean>(() => {
  return !props.loading && options.value.length === 0;
});
</script>

<template>
  <InputBase
    class="common-select"
    :hint="props.hint"
    :size="props.size"
    :label="props.label"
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
      <SelectBase
        v-model:options="options"
        v-model:value="value"
        v-model:opened="opened"
        :size="props.size"
        :loading="props.loading"
        :multiple="props.multiple"
        :disabled="props.disabled"
        :placeholder="props.placeholder"
        :validation="props.validation"
        :dropdown-visible="props.dropdownVisible"
        :label="props.label"
        :required="props.required"
        :invalid="isInvalid"
      >
        <template #icon>
          <slot name="icon" />
        </template>

        <template
          v-for="item in options"
          #[`select-item-${String(item.id)}`]
        >
          <slot
            :name="`select-item-${String(item.id)}`"
            :text="item.text"
          />
        </template>

        <template #option-text>
          <slot name="option-text" />
        </template>

        <template #option-icon>
          <slot name="option-icon" />
        </template>

        <template #append-dropdown>
          <slot name="append-dropdown">
            <CommonSpinner
              v-if="props.loading"
              :active="props.loading"
              class="common-select__loading"
              auto-width
            />
            <div
              v-else-if="isEmpty"
              class="common-select__empty"
            >
              Нет вариантов
            </div>
          </slot>
        </template>
      </SelectBase>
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
.common-select {
  &__empty {
    font-weight: 400;
    line-height: 1.5;
    opacity: .4;
    color: var(--common-color-main);
    padding: 1rem;
  }

  &__loading {
    display: flex;
    align-self: center;
    width: 2rem;
    height: 2rem;
    margin: 1rem auto;
    color: var(--common-color-ui-primary);
  }
}
</style>
