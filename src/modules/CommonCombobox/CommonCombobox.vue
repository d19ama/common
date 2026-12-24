<script lang="ts" setup generic="ID extends ItemId">
import {
  type ComponentInternalInstance,
  computed,
  getCurrentInstance,
  nextTick,
  ref,
  watch,
} from 'vue';
import { useDebounceFn } from '@vueuse/core';
import type {
  CommonComboboxEmits,
  CommonComboboxOption,
  CommonComboboxProps,
  CommonComboboxSlots,
} from './types';
import { InputBase } from '@/common/components/InputBase';
import { componentNameByInstance } from '@/helpers/component-name';
import { SelectBase } from '@/common/components/SelectBase';
import { CommonSpinner } from '@/modules/CommonSpinner';
import {
  COMMON_DEFAULT_DELAY,
  COMMON_DEFAULT_SEARCH_LENGTH,
  COMMON_GLOBAL_PROP_SIZE_DEFAULT,
} from '@/constants';
import type { HTMLElementClass } from '@/types';
import type { ItemId } from '@/common/types/item-id';
import { useComponentId } from '@/common/composables';

const props = withDefaults(defineProps<CommonComboboxProps>(), {
  hint: '',
  label: '',
  error: null,
  errorText: '',
  loading: false,
  placeholder: '',
  disabled: false,
  required: false,
  searchError: false,
  filter: true,
  dropdownVisible: true,
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
});

const emit = defineEmits<CommonComboboxEmits>();

defineSlots<CommonComboboxSlots>();

const value = defineModel<string>('value', {
  required: false,
  default: '',
});

const search = defineModel<string>('search', {
  required: false,
  default: '',
});

const options = defineModel<CommonComboboxOption<ID>[]>('options', {
  required: false,
  default: () => [],
});

const opened = ref<boolean>(false);
const focused = ref<boolean>(false);
const localSearch = ref<string>('');
const activeId = ref<ID | undefined>(undefined);
const ignoreSearchWatch = ref<boolean>(false);

const instance: ComponentInternalInstance | null = getCurrentInstance();
const fieldId = useComponentId('combobox');
const listboxId = `${fieldId}-listbox`;

const name = computed<string>(() => {
  return props.name || componentNameByInstance(instance);
});

const visibleOptions = computed<CommonComboboxOption<ID>[]>({
  get() {
    if (!props.filter) {
      return options.value;
    }

    const query = localSearch.value.trim().toLowerCase();

    return options.value.filter((item) => {
      return item.text.trim().toLowerCase().includes(query);
    });
  },
  set(nextOptions) {
    const nextById = new Map(nextOptions.map((item) => {
      return [
        item.id,
        item,
      ];
    }));

    options.value = options.value.map((item) => {
      return nextById.get(item.id) ?? item;
    });
  },
});

// Тот же порядок, что у `InputBase`: `error` важнее текста и Vuelidate.
const isInvalid = computed<boolean>(() => {
  if (props.error !== null) {
    return props.error;
  }

  return !!props.errorText || !!props.validation?.$error;
});

const isSearchable = computed<boolean>(() => {
  return localSearch.value.length > COMMON_DEFAULT_SEARCH_LENGTH;
});

const isDropdownVisible = computed<boolean>(() => {
  return opened.value
    && props.dropdownVisible
    && isSearchable.value;
});

const activeDescendant = computed<string | undefined>(() => {
  if (!isDropdownVisible.value || activeId.value === undefined) {
    return undefined;
  }

  return `${listboxId}-option-${String(activeId.value)}`;
});

const showEmpty = computed<boolean>(() => {
  return isDropdownVisible.value
    && !props.loading
    && !props.searchError
    && visibleOptions.value.length === 0;
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-combobox--size-${props.size}`,
  ];
});

const updateSearch = useDebounceFn((nextValue: string) => {
  search.value = nextValue;
}, COMMON_DEFAULT_DELAY);

function enabledOptions(): CommonComboboxOption<ID>[] {
  return visibleOptions.value.filter((item) => {
    return !item.disabled;
  });
}

function setActiveByOffset(offset: number): void {
  const enabled = enabledOptions();

  if (!enabled.length) {
    activeId.value = undefined;
    return;
  }

  const currentIndex = enabled.findIndex((item) => {
    return item.id === activeId.value;
  });
  const nextIndex = currentIndex === -1
    ? (offset > 0
        ? 0
        : enabled.length - 1)
    : (currentIndex + offset + enabled.length) % enabled.length;

  activeId.value = enabled[nextIndex]?.id;
}

function openDropdown(): void {
  if (props.disabled || !props.dropdownVisible || !isSearchable.value) {
    return;
  }

  opened.value = true;

  if (activeId.value === undefined) {
    const selected = enabledOptions().find((item) => {
      return item.selected;
    });
    activeId.value = selected?.id ?? enabledOptions()[0]?.id;
  }
}

function closeDropdown(): void {
  opened.value = false;
  activeId.value = undefined;
}

function onFocus(): void {
  focused.value = true;
  openDropdown();
  emit('focus');
}

function onBlur(): void {
  focused.value = false;
  emit('blur');

  window.setTimeout(() => {
    if (!focused.value) {
      closeDropdown();
    }
  }, 0);
}

function changeSelected(option: CommonComboboxOption<ID>): void {
  ignoreSearchWatch.value = true;
  localSearch.value = option.text;
  search.value = option.text;
  closeDropdown();

  void nextTick(() => {
    ignoreSearchWatch.value = false;
  });
}

function selectActive(): void {
  const option = visibleOptions.value.find((item) => {
    return item.id === activeId.value && !item.disabled;
  });

  if (!option) {
    return;
  }

  const nextOptions = visibleOptions.value.map((item) => {
    return {
      ...item,
      selected: item.id === option.id,
    };
  });

  visibleOptions.value = nextOptions;
  value.value = String(option.id);
  changeSelected(option);
}

function onKeydown(event: KeyboardEvent): void {
  if (props.disabled) {
    return;
  }

  if (event.key === 'ArrowDown') {
    event.preventDefault();
    openDropdown();
    setActiveByOffset(1);
    return;
  }

  if (event.key === 'ArrowUp') {
    event.preventDefault();
    openDropdown();
    setActiveByOffset(-1);
    return;
  }

  if (event.key === 'Home' && isDropdownVisible.value) {
    event.preventDefault();
    activeId.value = enabledOptions()[0]?.id;
    return;
  }

  if (event.key === 'End' && isDropdownVisible.value) {
    event.preventDefault();
    const enabled = enabledOptions();
    activeId.value = enabled[enabled.length - 1]?.id;
    return;
  }

  if (event.key === 'Enter' && isDropdownVisible.value) {
    event.preventDefault();
    selectActive();
    return;
  }

  if (event.key === 'Escape') {
    event.preventDefault();
    closeDropdown();
    return;
  }

  if (event.key === 'Tab') {
    closeDropdown();
  }
}

// Текст разошёлся с выбранным пунктом: `value` с прежним id уже не про то, что в поле, и правила Vuelidate его бы пропустили.
function resetStaleValue(nextText: string): void {
  const selected = options.value.find((item) => {
    return item.selected;
  });

  if (!selected || selected.text === nextText) {
    return;
  }

  value.value = '';
}

watch(
  search,
  (nextValue) => {
    if (nextValue !== localSearch.value) {
      localSearch.value = nextValue;
    }
  },
  {
    immediate: true,
  },
);

watch(localSearch, (nextValue) => {
  if (ignoreSearchWatch.value) {
    return;
  }

  resetStaleValue(nextValue);

  const searchable = nextValue.length > COMMON_DEFAULT_SEARCH_LENGTH;

  opened.value = searchable && focused.value;

  if (searchable) {
    updateSearch(nextValue);
    return;
  }

  search.value = nextValue;
  activeId.value = undefined;
});

watch(visibleOptions, () => {
  if (!isDropdownVisible.value) {
    return;
  }

  const stillPresent = enabledOptions().some((item) => {
    return item.id === activeId.value;
  });

  if (!stillPresent) {
    activeId.value = enabledOptions()[0]?.id;
  }
});
</script>

<template>
  <InputBase
    :id="fieldId"
    class="common-combobox"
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

    <template #default="{ describedBy }">
      <SelectBase
        v-model:options="visibleOptions"
        v-model:value="value"
        v-model:opened="opened"
        :size="props.size"
        :loading="props.loading"
        :multiple="false"
        :disabled="props.disabled"
        :placeholder="props.placeholder"
        :validation="props.validation"
        :dropdown-visible="isDropdownVisible"
        :editable="true"
        :listbox-id="listboxId"
        :active-id="activeId"
        @change:selected="changeSelected"
      >
        <template #default>
          <input
            :id="fieldId"
            v-model="localSearch"
            :name="name"
            :maxlength="props.maxLength"
            :disabled="props.disabled"
            :required="props.required"
            :placeholder="props.placeholder"
            :aria-label="props.label || undefined"
            :aria-expanded="isDropdownVisible"
            :aria-controls="isDropdownVisible ? listboxId : undefined"
            :aria-activedescendant="activeDescendant"
            aria-autocomplete="list"
            :aria-required="props.required"
            :aria-invalid="isInvalid ? true : undefined"
            :aria-describedby="describedBy"
            autocomplete="off"
            autocapitalize="off"
            autocorrect="off"
            spellcheck="false"
            inputmode="search"
            enterkeyhint="search"
            class="common-combobox__field"
            type="text"
            role="combobox"
            aria-haspopup="listbox"
            @focus="onFocus"
            @blur="onBlur"
            @keydown="onKeydown"
          >
        </template>

        <template #append-dropdown>
          <CommonSpinner
            v-if="props.loading && !visibleOptions.length"
            class="common-combobox__loading"
          />
          <div
            v-else-if="props.searchError"
            class="common-combobox__empty"
          >
            Не удалось загрузить данные.<br>Проверьте подключение к интернету и попробуйте еще раз.
          </div>
          <div
            v-else-if="showEmpty"
            class="common-combobox__empty"
          >
            Ничего не найдено
          </div>
        </template>

        <template #icon>
          <slot name="icon" />
        </template>

        <template
          v-for="item in visibleOptions"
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
.common-combobox {
  $parent: &;

  &__field,
  &__empty {
    font-weight: 400;
    line-height: 1.5rem;
  }

  &__field {
    width: 100%;
    color: var(--common-color-main);
    border: none;
    background-color: transparent;
    touch-action: manipulation;

    &:hover,
    &:focus {
      outline: 0 none;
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

  &__empty {
    opacity: .4;
    color: var(--common-color-main);
  }

  &__loading {
    display: flex;
    align-self: center;
    color: var(--common-color-ui-primary);
  }

  // SIZES
  &--size-xs {
    #{$parent}__field,
    #{$parent}__empty {
      font-size: .625rem;
    }

    #{$parent}__empty {
      padding: .75rem;
    }

    #{$parent}__loading {
      width: 1.75rem;
      height: 1.75rem;
      margin: .75rem auto;
    }
  }

  &--size-sm {
    #{$parent}__field,
    #{$parent}__empty {
      font-size: .75rem;
    }

    #{$parent}__empty {
      padding: .875rem;
    }

    #{$parent}__loading {
      width: 1.875rem;
      height: 1.875rem;
      margin: .875rem auto;
    }
  }

  &--size-md {
    #{$parent}__field,
    #{$parent}__empty {
      font-size: .875rem;
    }

    #{$parent}__empty {
      padding: 1rem;
    }

    #{$parent}__loading {
      width: 2rem;
      height: 2rem;
      margin: 1rem auto;
    }
  }

  &--size-lg {
    #{$parent}__field,
    #{$parent}__empty {
      font-size: 1rem;
    }

    #{$parent}__empty {
      padding: 1.125rem;
    }

    #{$parent}__loading {
      width: 2.125rem;
      height: 2.125rem;
      margin: 1.125rem auto;
    }
  }

  &--size-xl {
    #{$parent}__field,
    #{$parent}__empty {
      font-size: 1.125rem;
    }

    #{$parent}__empty {
      padding: 1.25rem;
    }

    #{$parent}__loading {
      width: 2.25rem;
      height: 2.25rem;
      margin: 1.25rem auto;
    }
  }

  // iOS Safari увеличивает страницу, если поле мельче 16px.
  @media (hover: none) and (pointer: coarse) {
    #{$parent}__field {
      font-size: 1rem;
    }
  }
}
</style>
