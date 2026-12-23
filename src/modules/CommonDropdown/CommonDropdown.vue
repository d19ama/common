<script lang="ts" setup>
import {
  computed,
  nextTick,
  onMounted,
  onUnmounted,
  ref,
  useSlots,
  watch,
} from 'vue';
import { CommonButton } from '../CommonButton';
import {
  CommonIcon,
  type CommonIconSize,
} from '../CommonIcon';
import type {
  CommonDropdownEmits,
  CommonDropdownItem,
  CommonDropdownPlacement,
  CommonDropdownProps,
  CommonDropdownSize,
  CommonDropdownSlots,
  CommonDropdownTheme,
  CommonDropdownTrigger,
} from './types';
import { useCommonDropdownPosition } from './useCommonDropdownPosition';
import type { HTMLElementClass } from '@/types';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';
import { useComponentId } from '@/common/composables';

const props = withDefaults(defineProps<CommonDropdownProps>(), {
  items: () => [],
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
  placement: 'auto',
  disabled: false,
  trigger: 'click',
  theme: 'light',
  label: 'Действия',
});

const emit = defineEmits<CommonDropdownEmits>();

defineSlots<CommonDropdownSlots>();

const opened = defineModel<boolean>('opened', {
  required: false,
  default: false,
});

const slots = useSlots();

const DEFAULT_LABEL = 'Действия';

const rootRef = ref<HTMLElement | null>(null);
const activatorRef = ref<HTMLElement | null>(null);
const menuRef = ref<HTMLElement | null>(null);
const pointer = ref<{
  left: number;
  top: number;
} | null>(null);
const activeItemId = ref<string | undefined>(undefined);

const menuId = useComponentId('common-dropdown-menu');
const activatorId = useComponentId('common-dropdown-activator');

function resolveDropdownSize(value: unknown): CommonDropdownSize {
  if (
    value === 'xs'
    || value === 'sm'
    || value === 'md'
    || value === 'lg'
    || value === 'xl'
  ) {
    return value;
  }

  return COMMON_GLOBAL_PROP_SIZE_DEFAULT;
}

function resolveDropdownPlacement(value: unknown): CommonDropdownPlacement {
  if (value === 'below' || value === 'above' || value === 'auto') {
    return value;
  }

  return 'auto';
}

function resolveDropdownTrigger(value: unknown): CommonDropdownTrigger {
  if (value === 'click' || value === 'contextmenu' || value === 'both') {
    return value;
  }

  return 'click';
}

function resolveDropdownTheme(value: unknown): CommonDropdownTheme {
  if (value === 'light' || value === 'dark') {
    return value;
  }

  return 'light';
}

function resolveDropdownLabel(value: unknown): string {
  if (typeof value === 'string' && value.trim()) {
    return value;
  }

  return DEFAULT_LABEL;
}

function resolveDropdownItems(value: unknown): CommonDropdownItem[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value;
}

const resolvedSize = computed<CommonDropdownSize>(() => {
  return resolveDropdownSize(props.size);
});

const resolvedPlacement = computed<CommonDropdownPlacement>(() => {
  return resolveDropdownPlacement(props.placement);
});

const resolvedTrigger = computed<CommonDropdownTrigger>(() => {
  return resolveDropdownTrigger(props.trigger);
});

const resolvedTheme = computed<CommonDropdownTheme>(() => {
  return resolveDropdownTheme(props.theme);
});

const resolvedLabel = computed<string>(() => {
  return resolveDropdownLabel(props.label);
});

const resolvedItems = computed<CommonDropdownItem[]>(() => {
  return resolveDropdownItems(props.items);
});

const clickEnabled = computed<boolean>(() => {
  return resolvedTrigger.value === 'click' || resolvedTrigger.value === 'both';
});

const contextEnabled = computed<boolean>(() => {
  return resolvedTrigger.value === 'contextmenu' || resolvedTrigger.value === 'both';
});

const itemIconSize = computed<CommonIconSize>(() => {
  if (resolvedSize.value === 'xs' || resolvedSize.value === 'sm') {
    return 'xs';
  }

  if (resolvedSize.value === 'xl') {
    return 'md';
  }

  return 'sm';
});

const {
  placement,
  maxHeight,
  maxWidth,
  shiftX,
  left,
  top,
  positioned,
} = useCommonDropdownPosition(
  opened,
  menuRef,
  rootRef,
  resolvedPlacement,
  pointer,
);

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-dropdown--size-${resolvedSize.value}`,
    `common-dropdown--theme-${resolvedTheme.value}`,
    {
      'common-dropdown--opened': opened.value,
      'common-dropdown--disabled': props.disabled,
    },
  ];
});

const menuClass = computed<HTMLElementClass>(() => {
  return [
    `common-dropdown__menu--size-${resolvedSize.value}`,
    `common-dropdown__menu--theme-${resolvedTheme.value}`,
    `common-dropdown__menu--${placement.value}`,
    {
      'common-dropdown__menu--positioned': positioned.value,
      'common-dropdown__menu--pointer': pointer.value !== null,
    },
  ];
});

const menuStyle = computed<Record<string, string>>(() => {
  return {
    '--common-dropdown-max-height': maxHeight.value || '15rem',
    '--common-dropdown-max-width': maxWidth.value || 'none',
    '--common-dropdown-shift-x': shiftX.value,
    '--common-dropdown-left': left.value,
    '--common-dropdown-top': top.value,
  };
});

function enabledItems(): CommonDropdownItem[] {
  return resolvedItems.value.filter((item) => {
    return !item.disabled;
  });
}

function itemDomId(item: CommonDropdownItem): string {
  return `${menuId}-${item.id}`;
}

function itemSlotName(item: CommonDropdownItem): `item-${string}` {
  return `item-${item.id}`;
}

function itemClass(item: CommonDropdownItem): HTMLElementClass {
  return {
    'common-dropdown__item--disabled': !!item.disabled,
    'common-dropdown__item--danger': !!item.danger,
    'common-dropdown__item--active': item.id === activeItemId.value,
  };
}

function itemTabindex(item: CommonDropdownItem): 0 | -1 {
  if (item.disabled) {
    return -1;
  }

  return item.id === activeItemId.value
    ? 0
    : -1;
}

function resolveActivatorControl(): HTMLElement | null {
  const root = rootRef.value;

  if (!root) {
    return null;
  }

  const marked = root.querySelector('.common-dropdown__activator-control');

  if (marked instanceof HTMLElement) {
    return marked;
  }

  const area = activatorRef.value;
  const focusable = area?.querySelector<HTMLElement>([
    'button:not([disabled])',
    '[href]',
    '[tabindex]:not([tabindex="-1"])',
  ].join(', '));

  if (focusable) {
    return focusable;
  }

  return area;
}

function syncActivatorA11y(): void {
  const control = resolveActivatorControl();

  if (!control) {
    return;
  }

  control.setAttribute('aria-haspopup', 'menu');
  control.setAttribute('aria-expanded', opened.value
    ? 'true'
    : 'false');

  if (opened.value) {
    control.setAttribute('aria-controls', menuId);
  } else {
    control.removeAttribute('aria-controls');
  }

  if (slots.activator && control === activatorRef.value) {
    control.setAttribute('role', 'button');
    control.tabIndex = props.disabled
      ? -1
      : 0;

    if (!control.getAttribute('aria-label') && !control.textContent?.trim()) {
      control.setAttribute('aria-label', resolvedLabel.value);
    }
  }
}

function focusActivator(): void {
  resolveActivatorControl()?.focus();
}

function menuItemElements(): HTMLElement[] {
  if (!menuRef.value) {
    return [];
  }

  return Array.from(menuRef.value.querySelectorAll<HTMLElement>('[role="menuitem"]'));
}

function focusItem(itemId: string | undefined): void {
  if (!itemId) {
    return;
  }

  activeItemId.value = itemId;

  const node = menuItemElements().find((element) => {
    return element.dataset.itemId === itemId;
  });

  node?.focus();
}

function firstEnabledId(): string | undefined {
  return enabledItems()[0]?.id;
}

function lastEnabledId(): string | undefined {
  const enabled = enabledItems();

  return enabled[enabled.length - 1]?.id;
}

function moveActive(offset: number): void {
  const enabled = enabledItems();

  if (!enabled.length) {
    activeItemId.value = undefined;
    return;
  }

  const currentIndex = enabled.findIndex((item) => {
    return item.id === activeItemId.value;
  });
  const nextIndex = currentIndex === -1
    ? (offset > 0
        ? 0
        : enabled.length - 1)
    : (currentIndex + offset + enabled.length) % enabled.length;

  focusItem(enabled[nextIndex]?.id);
}

function closeMenu(restoreFocus: boolean): void {
  if (!opened.value) {
    return;
  }

  opened.value = false;
  pointer.value = null;
  activeItemId.value = undefined;

  if (restoreFocus) {
    void nextTick(() => {
      focusActivator();
    });
  }
}

function openMenu(options: {
  fromEnd?: boolean;
  point?: {
    left: number;
    top: number;
  } | null;
} = {}): void {
  if (props.disabled) {
    return;
  }

  pointer.value = options.point ?? null;
  opened.value = true;
  activeItemId.value = options.fromEnd
    ? lastEnabledId()
    : firstEnabledId();
}

function toggleMenu(): void {
  if (opened.value) {
    closeMenu(true);
    return;
  }

  openMenu();
}

function selectItem(item: CommonDropdownItem): void {
  if (item.disabled || props.disabled) {
    return;
  }

  emit('select', item.id);
  closeMenu(true);
}

function onActivatorClick(): void {
  if (props.disabled || !clickEnabled.value) {
    return;
  }

  toggleMenu();
}

function activatorPoint(): {
  left: number;
  top: number;
} {
  const rect = (resolveActivatorControl() ?? rootRef.value)?.getBoundingClientRect();

  return {
    left: rect?.left ?? 0,
    top: rect?.bottom ?? 0,
  };
}

function onContextMenu(event: MouseEvent): void {
  if (!contextEnabled.value || props.disabled) {
    return;
  }

  event.preventDefault();
  openMenu({
    point: {
      left: event.clientX,
      top: event.clientY,
    },
  });
}

function isContextMenuKey(event: KeyboardEvent): boolean {
  return event.key === 'ContextMenu' || (event.key === 'F10' && event.shiftKey);
}

function onActivatorKeydown(event: KeyboardEvent): void {
  if (props.disabled) {
    return;
  }

  // Клавиши открытого меню обрабатывает сам список, иначе событие всплывёт и снова откроет активатор.
  if (menuRef.value?.contains(event.target as Node)) {
    return;
  }

  if (isContextMenuKey(event) && contextEnabled.value) {
    event.preventDefault();
    openMenu({
      point: activatorPoint(),
    });
    return;
  }

  if (event.key === 'ArrowDown') {
    event.preventDefault();
    openMenu();
    return;
  }

  if (event.key === 'ArrowUp') {
    event.preventDefault();
    openMenu({
      fromEnd: true,
    });
    return;
  }

  if (event.key === 'Enter' || event.key === ' ') {
    if (!clickEnabled.value && !contextEnabled.value) {
      return;
    }

    event.preventDefault();

    if (contextEnabled.value && !clickEnabled.value) {
      openMenu({
        point: activatorPoint(),
      });
      return;
    }

    toggleMenu();
  }
}

function onItemKeydown(event: KeyboardEvent, item: CommonDropdownItem): void {
  activeItemId.value = item.id;

  if (event.key === 'ArrowDown') {
    event.preventDefault();
    moveActive(1);
    return;
  }

  if (event.key === 'ArrowUp') {
    event.preventDefault();
    moveActive(-1);
    return;
  }

  if (event.key === 'Home') {
    event.preventDefault();
    focusItem(firstEnabledId());
    return;
  }

  if (event.key === 'End') {
    event.preventDefault();
    focusItem(lastEnabledId());
    return;
  }

  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    selectItem(item);
    return;
  }

  if (event.key === 'Escape') {
    event.preventDefault();
    closeMenu(true);
    return;
  }

  if (event.key === 'Tab') {
    closeMenu(false);
  }
}

function onItemMouseEnter(item: CommonDropdownItem): void {
  if (item.disabled) {
    return;
  }

  activeItemId.value = item.id;
}

function onDocumentPointerDown(event: Event): void {
  if (!opened.value || !rootRef.value) {
    return;
  }

  const target = event.target;

  if (!(target instanceof Node)) {
    return;
  }

  if (rootRef.value.contains(target) || menuRef.value?.contains(target)) {
    return;
  }

  closeMenu(false);
}

watch(opened, async (isOpened) => {
  await nextTick();
  syncActivatorA11y();

  if (!isOpened) {
    pointer.value = null;
    activeItemId.value = undefined;
    return;
  }

  if (!activeItemId.value) {
    activeItemId.value = firstEnabledId();
  }

  await nextTick();
  focusItem(activeItemId.value);
});

watch(() => {
  return props.disabled;
}, (isDisabled) => {
  if (isDisabled) {
    closeMenu(false);
  }

  void nextTick(() => {
    syncActivatorA11y();
  });
});

watch(resolvedItems, () => {
  if (!opened.value) {
    return;
  }

  const stillEnabled = enabledItems().some((item) => {
    return item.id === activeItemId.value;
  });

  if (!stillEnabled) {
    focusItem(firstEnabledId());
  }
});

onMounted(() => {
  syncActivatorA11y();

  if (typeof document !== 'undefined') {
    document.addEventListener('pointerdown', onDocumentPointerDown);
  }
});

onUnmounted(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('pointerdown', onDocumentPointerDown);
  }
});
</script>

<template>
  <div
    ref="rootRef"
    class="common-dropdown"
    :class="elementClass"
    @keydown="onActivatorKeydown"
  >
    <div
      :id="activatorId"
      ref="activatorRef"
      class="common-dropdown__activator"
      @click="onActivatorClick"
      @contextmenu="onContextMenu"
    >
      <slot
        name="activator"
        :opened="opened"
      >
        <CommonButton
          class="common-dropdown__activator-control"
          :text="resolvedLabel"
          :size="resolvedSize"
          theme="secondary"
          :disabled="props.disabled"
          aria-haspopup="menu"
          :aria-expanded="opened"
          :aria-controls="opened ? menuId : undefined"
        />
      </slot>
    </div>
    <div
      v-if="opened"
      :id="menuId"
      ref="menuRef"
      class="common-dropdown__menu"
      :class="menuClass"
      :style="menuStyle"
      role="menu"
      :aria-labelledby="activatorId"
    >
      <div
        v-if="$slots.prepend"
        class="common-dropdown__prepend"
      >
        <slot name="prepend" />
      </div>
      <ul
        class="common-dropdown__list"
        role="none"
      >
        <li
          v-for="item in resolvedItems"
          :key="item.id"
          class="common-dropdown__entry"
          role="none"
        >
          <div
            :id="itemDomId(item)"
            class="common-dropdown__item"
            :class="itemClass(item)"
            role="menuitem"
            :aria-disabled="item.disabled ? 'true' : undefined"
            :tabindex="itemTabindex(item)"
            :data-item-id="item.id"
            @click="selectItem(item)"
            @keydown="onItemKeydown($event, item)"
            @mouseenter="onItemMouseEnter(item)"
          >
            <slot
              :name="itemSlotName(item)"
              :item="item"
            >
              <span
                v-if="item.icon"
                class="common-dropdown__item-icon"
              >
                <CommonIcon
                  :name="item.icon"
                  :size="itemIconSize"
                />
              </span>
              <span class="common-dropdown__item-text">
                {{ item.text }}
              </span>
            </slot>
          </div>
        </li>
      </ul>
      <div
        v-if="$slots.append"
        class="common-dropdown__append"
      >
        <slot name="append" />
      </div>
    </div>
  </div>
</template>

<style lang="scss">
@import './assets/styles/index.scss';

.common-dropdown {
  $parent: &;

  display: inline-flex;
  flex-flow: column nowrap;
  align-items: stretch;
  position: relative;
  max-width: 100%;
  color: var(--common-dropdown-color);
  font-family: var(--common-font-family), Arial, Helvetica, sans-serif;

  &--disabled {
    opacity: var(--common-dropdown-disabled-opacity);
  }

  &--theme-dark {
    --common-dropdown-background: var(--common-dropdown-dark-background);
    --common-dropdown-color: var(--common-dropdown-dark-color);
    --common-dropdown-border: var(--common-dropdown-dark-border);
    --common-dropdown-item-hover-background: var(--common-dropdown-dark-item-hover-background);
    --common-dropdown-danger-color: var(--common-dropdown-dark-danger-color);
    --common-dropdown-focus-color: var(--common-dropdown-dark-focus-color);
  }

  &__activator {
    display: inline-flex;
    max-width: 100%;
  }

  &__menu {
    display: block;
    box-sizing: border-box;
    min-width: 100%;
    width: max-content;
    max-width: var(--common-dropdown-max-width, none);
    max-height: var(--common-dropdown-max-height, 15rem);
    overflow: auto;
    overscroll-behavior: contain;
    position: absolute;
    top: calc(100% + .5rem);
    left: 0;
    z-index: var(--common-dropdown-z-index);
    border: var(--common-dropdown-border);
    border-radius: var(--common-dropdown-border-radius);
    background-color: var(--common-dropdown-background);
    visibility: hidden;
    transform: translateX(var(--common-dropdown-shift-x, 0px));
    -webkit-overflow-scrolling: touch;

    &--positioned {
      visibility: visible;
    }

    &--above {
      top: auto;
      bottom: calc(100% + .5rem);
    }

    &--pointer {
      position: fixed;
      top: var(--common-dropdown-top, 0px);
      left: var(--common-dropdown-left, 0px);
      right: auto;
      bottom: auto;
      min-width: 10rem;
      transform: none;
    }
  }

  &__list {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__item {
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    gap: .5rem;
    box-sizing: border-box;
    width: 100%;
    font-weight: 400;
    line-height: 1.5;
    color: var(--common-dropdown-color);
    background: transparent;
    border: 0;
    text-align: left;
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
    transition: background-color var(--common-transition);

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: 2px solid var(--common-dropdown-focus-color);
      outline-offset: -2px;
    }

    &--active {
      background-color: var(--common-dropdown-item-hover-background);
    }

    @media (hover: hover) and (pointer: fine) {
      &:hover {
        background-color: var(--common-dropdown-item-hover-background);
      }
    }

    &--danger {
      color: var(--common-dropdown-danger-color);
    }

    &--disabled {
      opacity: var(--common-dropdown-disabled-opacity);
      cursor: default;
      pointer-events: none;
    }
  }

  &__item-icon {
    flex-shrink: 0;
  }

  &__item-text {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  &__prepend,
  &__append {
    padding: .5rem .75rem;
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

@media (max-width: 768px) {
  .common-dropdown__item {
    min-height: 2.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .common-dropdown__item {
    transition: none;
  }
}

@media (forced-colors: active) {
  .common-dropdown__menu {
    border-color: CanvasText;
    background-color: Canvas;
    color: CanvasText;
  }

  .common-dropdown__item {
    color: CanvasText;

    &--danger {
      color: CanvasText;
    }

    &:focus-visible {
      outline-color: Highlight;
    }
  }
}
</style>
