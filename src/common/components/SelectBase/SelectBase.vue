<script setup lang="ts" generic="ID extends ItemId">
import {
  computed,
  onMounted,
  onUnmounted,
  ref,
  useTemplateRef,
  watch,
} from 'vue';
import type {
  SelectBaseEmits,
  SelectBaseOption,
  SelectBaseProps,
  SelectBaseSlots,
} from './types';
import type { HTMLElementClass } from '@/types';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';
import { Dropdown } from '@/common/components/Dropdown';
import type { DropdownItem } from '@/common/components/Dropdown/types';
import type { ItemId } from '@/common/types/item-id';
import { useComponentId } from '@/common/composables';

const props = withDefaults(defineProps<SelectBaseProps & {
  editable?: boolean;
  listboxId?: string;
  activeId?: ItemId;
  label?: string;
  required?: boolean;
  invalid?: boolean;
  // Подпись и описание поля живут в `InputBase`, управляющему элементу их нужно указать по id.
  labelledby?: string;
  describedby?: string;
}>(), {
  placeholder: '',
  loading: false,
  multiple: false,
  disabled: false,
  dropdownVisible: true,
  editable: false,
  required: false,
  invalid: false,
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
});

const emit = defineEmits<SelectBaseEmits<ID>>();

defineSlots<SelectBaseSlots>();

const TYPEAHEAD_RESET_MS = 500;

const opened = defineModel<boolean>('opened', {
  required: false,
  default: false,
});

const value = defineModel<string | string[]>('value', {
  required: false,
  default: '',
});

const options = defineModel<SelectBaseOption<ID>[]>('options', {
  required: false,
  default: () => [],
});

const root = useTemplateRef<HTMLElement>('rootRef');
const generatedListboxId = useComponentId('select-listbox');
const internalActiveId = ref<ID | undefined>(undefined);
const typeahead = ref<string>('');

let typeaheadTimer: ReturnType<typeof setTimeout> | null = null;

const listboxId = computed<string>(() => {
  return props.listboxId || generatedListboxId;
});

const selectedOptions = computed<SelectBaseOption<ID>[]>(() => {
  return options.value.filter((option) => {
    return option.selected;
  });
});

const selectedText = computed<string>(() => {
  return selectedOptions.value
    .map((option) => {
      return option.text;
    })
    .join(', ');
});

const hasSelected = computed<boolean>(() => {
  return selectedOptions.value.length > 0;
});

const isPlaceholderVisible = computed<boolean>(() => {
  return props.placeholder.length > 0
    && !hasSelected.value;
});

const isDropdownVisible = computed<boolean>(() => {
  return opened.value
    && props.dropdownVisible;
});

const currentActiveId = computed<ItemId | undefined>(() => {
  if (props.editable) {
    return props.activeId;
  }

  return internalActiveId.value;
});

// Итог по ошибке считает владелец поля: `error={false}` должен гасить и рамку, и `aria-invalid`.
const isInvalid = computed<boolean>(() => {
  return props.invalid;
});

const activeDescendant = computed<string | undefined>(() => {
  if (props.editable || !isDropdownVisible.value || currentActiveId.value === undefined) {
    return undefined;
  }

  return `${listboxId.value}-option-${String(currentActiveId.value)}`;
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `select-base--size-${props.size}`,
    {
      'select-base--opened': opened.value && props.dropdownVisible,
      'select-base--disabled': props.disabled,
      'select-base--editable': props.editable,
    },
  ];
});

const controlRole = computed<string | undefined>(() => {
  if (props.editable) {
    return undefined;
  }

  return 'combobox';
});

const controlTabindex = computed<number | undefined>(() => {
  if (props.editable) {
    return undefined;
  }

  return props.disabled
    ? -1
    : 0;
});

function enabledOptions(): SelectBaseOption<ID>[] {
  return options.value.filter((option) => {
    return !option.disabled;
  });
}

function setActiveId(nextId: ID | undefined): void {
  internalActiveId.value = nextId;
}

function syncActiveToSelection(): void {
  const enabled = enabledOptions();
  const selected = enabled.find((option) => {
    return option.selected;
  });

  setActiveId(selected?.id ?? enabled[0]?.id);
}

function setActiveByOffset(offset: number): void {
  const enabled = enabledOptions();

  if (!enabled.length) {
    setActiveId(undefined);
    return;
  }

  const currentIndex = enabled.findIndex((option) => {
    return option.id === internalActiveId.value;
  });
  const nextIndex = currentIndex === -1
    ? (offset > 0
        ? 0
        : enabled.length - 1)
    : (currentIndex + offset + enabled.length) % enabled.length;

  setActiveId(enabled[nextIndex]?.id);
}

function openDropdown(fromEnd = false): void {
  if (props.disabled || !props.dropdownVisible) {
    return;
  }

  opened.value = true;

  if (internalActiveId.value === undefined) {
    if (fromEnd) {
      const enabled = enabledOptions();
      setActiveId(enabled[enabled.length - 1]?.id);
      return;
    }

    syncActiveToSelection();
  }
}

function closeDropdown(): void {
  opened.value = false;
  setActiveId(undefined);
}

function syncValueFromOptions(currentOptions: SelectBaseOption<ID>[]): void {
  const selected = currentOptions.filter((option) => {
    return option.selected;
  });

  if (props.multiple) {
    value.value = selected.map((option) => {
      return String(option.id);
    });
  } else {
    const [
      first,
    ] = selected;

    value.value = first
      ? String(first.id)
      : '';
  }
}

function syncOptionsFromValue(): void {
  const selectedIds = new Set(props.multiple
    ? (Array.isArray(value.value)
        ? value.value
        : [])
    : [
        value.value,
      ].filter(Boolean));

  const hasMismatch = options.value.some((option) => {
    return option.selected !== selectedIds.has(String(option.id));
  });

  if (!hasMismatch) {
    return;
  }

  options.value = options.value.map((option) => {
    return {
      ...option,
      selected: selectedIds.has(String(option.id)),
    };
  });
}

function hideDropdown(event: Event): void {
  if (!root.value) {
    return;
  }

  const isOutside: boolean = root.value !== event.target
    && !root.value.contains(event.target as Node);

  if (isOutside) {
    closeDropdown();
  }
}

function validate(): void {
  props.validation?.$touch();
}

// Уход фокуса при закрытом списке тоже «трогает» поле. Открытый список трогает его сам при закрытии.
function onFocusout(event: FocusEvent): void {
  if (opened.value) {
    return;
  }

  const next = event.relatedTarget as Node | null;

  if (next && root.value?.contains(next)) {
    return;
  }

  validate();
}

function onControlClick(): void {
  if (props.disabled || props.editable) {
    return;
  }

  if (opened.value) {
    closeDropdown();
  } else {
    openDropdown();
  }

  emit('click');
}

function applyOption(option: SelectBaseOption<ID>): void {
  const newOptions: SelectBaseOption<ID>[] = props.multiple
    ? options.value.map((item) => {
      return item.id === option.id
        ? {
            ...item,
            selected: !item.selected,
          }
        : item;
    })
    : options.value.map((item) => {
      return {
        ...item,
        selected: item.id === option.id,
      };
    });

  options.value = newOptions;
  syncValueFromOptions(newOptions);

  const changed = newOptions.find((item) => {
    return item.id === option.id;
  });

  if (changed) {
    emit(
      'change:selected',
      changed,
      newOptions,
    );
  }

  if (!props.multiple) {
    closeDropdown();
  }
}

function selectActive(): void {
  const option = options.value.find((item) => {
    return item.id === internalActiveId.value && !item.disabled;
  });

  if (!option) {
    return;
  }

  applyOption(option);
}

function resetTypeahead(): void {
  typeahead.value = '';

  if (typeaheadTimer) {
    clearTimeout(typeaheadTimer);
    typeaheadTimer = null;
  }
}

function matchTypeahead(query: string): void {
  const enabled = enabledOptions();
  const normalized = query.trim().toLowerCase();

  if (!normalized.length) {
    return;
  }

  const matched = enabled.find((option) => {
    return option.text.trim().toLowerCase().startsWith(normalized);
  });

  if (matched) {
    setActiveId(matched.id);
  }
}

function onTypeahead(key: string): void {
  typeahead.value += key;
  matchTypeahead(typeahead.value);

  if (typeaheadTimer) {
    clearTimeout(typeaheadTimer);
  }

  typeaheadTimer = setTimeout(() => {
    resetTypeahead();
  }, TYPEAHEAD_RESET_MS);
}

function onKeydown(event: KeyboardEvent): void {
  if (props.disabled || props.editable) {
    return;
  }

  if (event.key === 'ArrowDown') {
    event.preventDefault();

    if (!isDropdownVisible.value) {
      openDropdown();
      return;
    }

    setActiveByOffset(1);
    return;
  }

  if (event.key === 'ArrowUp') {
    event.preventDefault();

    if (!isDropdownVisible.value) {
      openDropdown(true);
      return;
    }

    setActiveByOffset(-1);
    return;
  }

  if (event.key === 'Home') {
    event.preventDefault();
    openDropdown();
    setActiveId(enabledOptions()[0]?.id);
    return;
  }

  if (event.key === 'End') {
    event.preventDefault();
    openDropdown(true);
    const enabled = enabledOptions();
    setActiveId(enabled[enabled.length - 1]?.id);
    return;
  }

  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();

    if (!isDropdownVisible.value) {
      openDropdown();
      return;
    }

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
    return;
  }

  if (
    event.key.length === 1
    && !event.ctrlKey
    && !event.metaKey
    && !event.altKey
  ) {
    event.preventDefault();
    openDropdown();
    onTypeahead(event.key);
  }
}

function changeSelected(option: DropdownItem<ID>, currentOptions: DropdownItem<ID>[]): void {
  syncValueFromOptions(currentOptions);

  if (!props.multiple) {
    closeDropdown();
  } else {
    setActiveId(option.id);
  }

  emit(
    'change:selected',
    option,
    currentOptions,
  );
}

onMounted(() => {
  syncOptionsFromValue();

  if (typeof document !== 'undefined') {
    document.addEventListener('pointerdown', hideDropdown);
    document.addEventListener('click', hideDropdown);
  }
});

onUnmounted(() => {
  resetTypeahead();

  if (typeof document !== 'undefined') {
    document.removeEventListener('pointerdown', hideDropdown);
    document.removeEventListener('click', hideDropdown);
  }
});

watch(opened, (newValue) => {
  if (!newValue) {
    setActiveId(undefined);
    validate();
    return;
  }

  if (!props.editable && internalActiveId.value === undefined) {
    syncActiveToSelection();
  }
});

watch(value, syncOptionsFromValue);

watch(options, () => {
  if (props.editable || !isDropdownVisible.value) {
    return;
  }

  const stillPresent = enabledOptions().some((option) => {
    return option.id === internalActiveId.value;
  });

  if (!stillPresent) {
    syncActiveToSelection();
  }
});
</script>

<template>
  <div
    ref="rootRef"
    class="select-base"
    :class="elementClass"
    @focusout="onFocusout"
  >
    <div
      class="select-base__control"
      :role="controlRole"
      :aria-haspopup="props.editable ? undefined : 'listbox'"
      :aria-expanded="props.editable ? undefined : isDropdownVisible"
      :aria-disabled="props.editable ? undefined : props.disabled"
      :aria-controls="!props.editable && isDropdownVisible ? listboxId : undefined"
      :aria-activedescendant="activeDescendant"
      :aria-label="!props.editable && props.label ? props.label : undefined"
      :aria-labelledby="!props.editable ? props.labelledby : undefined"
      :aria-describedby="!props.editable ? props.describedby : undefined"
      :aria-required="!props.editable && props.required ? true : undefined"
      :aria-invalid="!props.editable && isInvalid ? true : undefined"
      :aria-busy="!props.editable && props.loading ? true : undefined"
      :tabindex="controlTabindex"
      @click="onControlClick"
      @keydown="onKeydown"
    >
      <slot>
        <span
          v-if="isPlaceholderVisible"
          class="select-base__placeholder"
        >
          {{ props.placeholder }}
        </span>
        <span
          v-if="hasSelected"
          class="select-base__selected"
        >
          {{ selectedText }}
        </span>
        <div class="select-base__icon">
          <slot name="icon">
            <span class="select-base__arrow" />
          </slot>
        </div>
      </slot>
    </div>
    <Dropdown
      :id="listboxId"
      v-model:options="options"
      :visible="isDropdownVisible"
      :size="props.size"
      :loading="props.loading"
      :multiple="props.multiple"
      :composite="props.editable"
      :active-id="currentActiveId"
      @change:selected="changeSelected"
    >
      <template
        v-for="item in options"
        #[`dropdown-item-${String(item.id)}`]
      >
        <slot
          :name="`select-item-${String(item.id)}`"
          :text="item.text"
        />
      </template>

      <template #item-text>
        <slot name="option-text" />
      </template>

      <template #item-icon>
        <slot name="option-icon" />
      </template>

      <template #append>
        <slot name="append-dropdown" />
      </template>
    </Dropdown>
  </div>
</template>

<style lang="scss">
@import './assets/styles/index.scss';

.select-base {
  $parent: &;

  display: block;
  width: 100%;
  position: relative;

  &__control {
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
    overflow: hidden;
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: 2px solid var(--common-color-ui-primary);
      outline-offset: 2px;
    }
  }

  &--editable {
    #{$parent}__control {
      cursor: text;
      overflow: visible;
    }
  }

  &__selected,
  &__placeholder {
    font-weight: 400;
    line-height: 1.5;
    color: var(--common-color-main);
  }

  &__selected {
    display: block;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    pointer-events: none;
  }

  &__placeholder {
    display: block;
    opacity: .5;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    pointer-events: none;
  }

  &__icon {
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    justify-content: center;
    margin: auto;
    position: absolute;
    top: 0;
    right: .75rem;
    bottom: 0;
    z-index: 2;
    pointer-events: none;
  }

  &__arrow {
    display: block;
    width: 0;
    height: 0;
    border: 5px solid transparent;
    border-top: 5px solid var(--common-select-base-arrow-color);
    border-bottom: 0;
  }

  // SIZES
  &--size-xs {
    #{$parent}__control {
      height: 2rem;
      padding: 0 1.75rem 0 0.75rem;
    }

    #{$parent}__selected,
    #{$parent}__placeholder {
      font-size: .625rem;
    }
  }

  &--size-sm {
    #{$parent}__control {
      height: 2.5rem;
      padding: 0 1.875rem 0 .875rem;
    }

    #{$parent}__selected,
    #{$parent}__placeholder {
      font-size: .75rem;
    }
  }

  &--size-md {
    #{$parent}__control {
      height: 3rem;
      padding: 0 2rem 0 1rem;
    }

    #{$parent}__selected,
    #{$parent}__placeholder {
      font-size: .875rem;
    }
  }

  &--size-lg {
    #{$parent}__control {
      height: 3.5rem;
      padding: 0 2.125rem 0 1.125rem;
    }

    #{$parent}__selected,
    #{$parent}__placeholder {
      font-size: 1rem;
    }
  }

  &--size-xl {
    #{$parent}__control {
      height: 4rem;
      padding: 0 2.25rem 0 1.25rem;
    }

    #{$parent}__selected,
    #{$parent}__placeholder {
      font-size: 1.125rem;
    }
  }

  // STATES
  &--opened {

    #{$parent}__arrow {
      transform: rotate(180deg);
    }
  }

  &--disabled {
    opacity: .5;
    pointer-events: none;
  }

  // Кегль один у всех полей формы: на тач-экране их тянет к 16px правило против iOS-зума у Input, Textarea и Combobox.
  @media (hover: none) and (pointer: coarse) {
    #{$parent}__selected,
    #{$parent}__placeholder {
      font-size: 1rem;
    }
  }
}
</style>
