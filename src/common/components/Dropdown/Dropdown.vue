<script setup lang="ts" generic="ID extends ItemId">
import {
  computed,
  nextTick,
  useTemplateRef,
  watch,
} from 'vue';
import type {
  DropdownEmits,
  DropdownItem,
  DropdownProps,
  DropdownSlots,
} from './types';
import { useDropdownPosition } from './useDropdownPosition';
import type { HTMLElementClass } from '@/types';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';
import type { ItemId } from '@/common/types/item-id';

const props = withDefaults(defineProps<DropdownProps>(), {
  loading: false,
  multiple: false,
  composite: false,
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
});

const emit = defineEmits<DropdownEmits<ID>>();

defineSlots<DropdownSlots>();

const visible = defineModel<boolean>('visible', {
  required: false,
  default: false,
});

const options = defineModel<DropdownItem<ID>[]>('options', {
  required: false,
  default: () => [],
});

const dropdownRef = useTemplateRef<HTMLElement>('dropdownRef');

const {
  placement,
  maxHeight,
  maxWidth,
  shiftX,
  positioned,
} = useDropdownPosition(visible, dropdownRef);

const hasOptions = computed<boolean>(() => {
  return !props.loading && options.value.length > 0;
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `dropdown--size-${props.size}`,
    `dropdown--${placement.value}`,
    {
      'dropdown--positioned': positioned.value,
    },
  ];
});

const dropdownStyle = computed<Record<string, string>>(() => {
  return {
    '--dropdown-max-height': maxHeight.value || '15rem',
    '--dropdown-max-width': maxWidth.value || 'none',
    '--dropdown-shift-x': shiftX.value,
  };
});

function optionDomId(item: DropdownItem<ID>): string | undefined {
  if (!props.id) {
    return undefined;
  }

  return `${props.id}-option-${String(item.id)}`;
}

function optionClass(item: DropdownItem<ID>): HTMLElementClass {
  return {
    'dropdown__item--selected': item.selected,
    'dropdown__item--disabled': item.disabled,
    'dropdown__item--active': props.activeId !== undefined && item.id === props.activeId,
  };
}

function optionTabindex(): number {
  return -1;
}

function selectOption(option: DropdownItem<ID>): void {
  if (option.disabled) {
    return;
  }

  const newOptions: DropdownItem<ID>[] = props.multiple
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
}

function onOptionKeydown(event: KeyboardEvent, option: DropdownItem<ID>): void {
  if (props.composite) {
    return;
  }

  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    selectOption(option);
  }
}

// Клик по пункту не должен снимать фокус с поля или кнопки списка.
function onOptionMouseDown(event: MouseEvent): void {
  event.preventDefault();
}

watch(() => {
  return props.activeId;
}, async () => {
  if (!visible.value) {
    return;
  }

  await nextTick();

  const active = dropdownRef.value?.querySelector('.dropdown__item--active');

  if (active instanceof HTMLElement && typeof active.scrollIntoView === 'function') {
    active.scrollIntoView({
      block: 'nearest',
    });
  }
});
</script>

<template>
  <div
    v-if="visible"
    :id="props.id"
    ref="dropdownRef"
    class="dropdown"
    :class="elementClass"
    :style="dropdownStyle"
    role="listbox"
    :aria-multiselectable="props.multiple"
  >
    <ul
      v-if="hasOptions"
      class="dropdown__items"
    >
      <li
        v-for="item in options"
        :id="optionDomId(item)"
        :key="item.id"
        class="dropdown__item"
        :class="optionClass(item)"
        role="option"
        :aria-selected="item.selected"
        :aria-disabled="item.disabled"
        :tabindex="optionTabindex()"
        @mousedown="onOptionMouseDown"
        @click="selectOption(item)"
        @keydown="onOptionKeydown($event, item)"
      >
        <slot
          :name="`dropdown-item-${String(item.id)}`"
          :text="item.text"
        >
          <slot name="item-text">
            {{ item.text }}
          </slot>
          <slot name="item-icon">
            <div class="dropdown__item-icon icon icon-checkmark" />
          </slot>
        </slot>
      </li>
    </ul>
    <slot name="append" />
  </div>
</template>

<style lang="scss">
.dropdown {
  $parent: &;

  display: block;
  width: calc(100% + 2px);
  max-width: var(--dropdown-max-width, none);
  max-height: var(--dropdown-max-height, 15rem);
  overflow: auto;
  overscroll-behavior: contain;
  position: absolute;
  top: calc(100% + .5rem);
  left: -1px;
  z-index: 10;
  border: var(--common-select-base-dropdown-border);
  border-radius: var(--common-select-base-dropdown-border-radius);
  background-color: var(--common-select-base-dropdown-bg);
  visibility: hidden;
  transform: translateX(var(--dropdown-shift-x, 0px));
  -webkit-overflow-scrolling: touch;

  &--positioned {
    visibility: visible;
  }

  &--above {
    top: auto;
    bottom: calc(100% + .5rem);
  }

  &__items {
    margin: 0;
  }

  &__item {
    display: flex;
    flex-flow: row nowrap;
    align-items: baseline;
    justify-content: space-between;
    gap: .5rem;
    font-weight: 400;
    line-height: 1.5;
    color: var(--common-color-main);
    transition: background-color var(--common-transition);
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;

    &--active {
      background-color: var(--common-color-unaccented-light);
    }

    @media (hover: hover) and (pointer: fine) {
      &:hover {
        background-color: var(--common-color-unaccented-light);
      }
    }

    &--selected {
      position: relative;

      #{$parent}__item-icon {
        opacity: 1;
      }
    }

    &--disabled {
      opacity: .5;
      pointer-events: none;
    }
  }

  &__item-icon {
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    justify-content: center;
    width: 1.5rem;
    height: 1.5rem;
    opacity: 0;
    color: var(--common-select-base-option-icon-color);
  }

  // SIZES
  &--size-xs {
    #{$parent}__item {
      font-size: .625rem;
      padding: .75rem;
    }
  }

  &--size-sm {
    #{$parent}__item {
      font-size: .75rem;
      padding: .875rem;
    }
  }

  &--size-md {
    #{$parent}__item {
      font-size: .875rem;
      padding: 1rem;
    }
  }

  &--size-lg {
    #{$parent}__item {
      font-size: 1rem;
      padding: 1.125rem;
    }
  }

  &--size-xl {
    #{$parent}__item {
      font-size: 1.125rem;
      padding: 1.25rem;
    }
  }
}
</style>
