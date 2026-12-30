<script lang="ts" setup generic="T extends string = string">
import {
  computed,
  useAttrs,
} from 'vue';
import type {
  CommonTabsEmits,
  CommonTabsItem,
  CommonTabsProps,
  CommonTabsSlots,
} from './types';
import type { HTMLElementClass } from '@/types';
import { useComponentId } from '@/common/composables';

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(defineProps<Omit<CommonTabsProps<T>, 'tabs'>>(), {
  label: '',
});

const emit = defineEmits<CommonTabsEmits<T>>();

const slots = defineSlots<CommonTabsSlots>();

const tabs = defineModel<CommonTabsItem<T>[]>('tabs', {
  required: true,
});

const attrs = useAttrs();

// Идентификаторы вкладок и панелей должны совпасть на сервере и после гидратации.
const baseId = useComponentId('common-tabs');

const selectedId = computed<T | undefined>(() => {
  const marked = tabs.value.find((tab) => {
    return tab.active;
  });

  if (marked) {
    return marked.id;
  }

  if (props.activeTab) {
    return props.activeTab.id;
  }

  return undefined;
});

const firstEnabledId = computed<T | undefined>(() => {
  return tabs.value.find((tab) => {
    return !tab.disabled;
  })?.id;
});

const firstEndAlignedId = computed<T | undefined>(() => {
  return tabs.value.find((tab) => {
    return tab.align === 'right';
  })?.id;
});

const hasPanelSlots = computed<boolean>(() => {
  return tabs.value.some((tab) => {
    return Boolean(slots[`panel-${tab.id}`]);
  });
});

const tablistLabel = computed<string | undefined>(() => {
  if (props.label) {
    return props.label;
  }

  const hostLabel = attrs['aria-label'];

  if (typeof hostLabel === 'string' && hostLabel) {
    return hostLabel;
  }

  return undefined;
});

const tablistLabelledBy = computed<string | undefined>(() => {
  const labelledBy = attrs['aria-labelledby'];

  if (typeof labelledBy === 'string' && labelledBy) {
    return labelledBy;
  }

  return undefined;
});

const rootAttrs = computed<Record<string, unknown>>(() => {
  const rest: Record<string, unknown> = {
    ...attrs,
  };

  delete rest['aria-label'];
  delete rest['aria-labelledby'];

  return rest;
});

const rootClass = computed<HTMLElementClass>(() => {
  if (!props.size) {
    return {};
  }

  return {
    [`common-tabs--size-${props.size}`]: true,
  };
});

function tabDomId(index: number): string {
  return `${baseId}-tab-${index}`;
}

function panelDomId(tab: CommonTabsItem<T>, index: number): string {
  if (tab.panelId) {
    return tab.panelId;
  }

  return `${baseId}-panel-${index}`;
}

function isSelected(tab: CommonTabsItem<T>): boolean {
  return selectedId.value === tab.id;
}

function tabIndex(tab: CommonTabsItem<T>): 0 | -1 {
  if (tab.disabled) {
    return -1;
  }

  if (selectedId.value !== undefined) {
    return isSelected(tab)
      ? 0
      : -1;
  }

  return tab.id === firstEnabledId.value
    ? 0
    : -1;
}

function tabControls(tab: CommonTabsItem<T>, index: number): string | undefined {
  if (hasPanelSlots.value || tab.panelId) {
    return panelDomId(tab, index);
  }

  return undefined;
}

function labelClass(tab: CommonTabsItem<T>): HTMLElementClass {
  return {
    'common-tabs__label--active': isSelected(tab),
    'common-tabs__label--disabled': !!tab.disabled,
    'common-tabs__label--align-end': tab.id === firstEndAlignedId.value,
  };
}

function selectTab(tabId: T): void {
  const current = tabs.value.find((item) => {
    return item.id === tabId;
  });

  if (!current || current.disabled) {
    return;
  }

  const alreadySingleActive = current.active
    && tabs.value.filter((item) => {
      return item.active;
    }).length === 1;

  if (alreadySingleActive) {
    return;
  }

  tabs.value = tabs.value.map((item) => {
    return {
      ...item,
      active: item.id === tabId,
    };
  });
  emit('change:tab', tabId);
}

function enabledTabs(root: HTMLElement): HTMLButtonElement[] {
  return Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)'));
}

function focusTab(root: HTMLElement, index: number): void {
  const items = enabledTabs(root);

  if (items.length === 0) {
    return;
  }

  const nextIndex = (index + items.length) % items.length;
  const next = items[nextIndex];

  if (!next) {
    return;
  }

  next.focus();

  if (typeof next.scrollIntoView === 'function') {
    next.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
    });
  }

  const nextId = next.dataset.tabId as T | undefined;

  if (nextId !== undefined) {
    selectTab(nextId);
  }
}

function onTabKeydown(event: KeyboardEvent): void {
  const current = event.currentTarget;

  if (!(current instanceof HTMLElement)) {
    return;
  }

  const root = current.closest('.common-tabs');

  if (!(root instanceof HTMLElement)) {
    return;
  }

  const items = enabledTabs(root);
  const currentIndex = items.indexOf(current as HTMLButtonElement);

  if (currentIndex === -1) {
    return;
  }

  if (event.key === 'ArrowRight') {
    event.preventDefault();
    focusTab(root, currentIndex + 1);
    return;
  }

  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    focusTab(root, currentIndex - 1);
    return;
  }

  if (event.key === 'Home') {
    event.preventDefault();
    focusTab(root, 0);
    return;
  }

  if (event.key === 'End') {
    event.preventDefault();
    focusTab(root, items.length - 1);
  }
}
</script>

<template>
  <div
    class="common-tabs"
    :class="rootClass"
    v-bind="rootAttrs"
  >
    <div
      class="common-tabs__header"
      role="tablist"
      aria-orientation="horizontal"
      :aria-label="tablistLabelledBy ? undefined : tablistLabel"
      :aria-labelledby="tablistLabelledBy"
    >
      <button
        v-for="(tab, index) in tabs"
        :id="tabDomId(index)"
        :key="tab.id"
        class="common-tabs__label"
        :class="labelClass(tab)"
        type="button"
        role="tab"
        :data-tab-id="tab.id"
        :disabled="!!tab.disabled"
        :tabindex="tabIndex(tab)"
        :aria-selected="isSelected(tab)"
        :aria-controls="tabControls(tab, index)"
        @click="selectTab(tab.id)"
        @keydown="onTabKeydown"
      >
        <slot
          :name="`tab-${String(tab.id)}`"
          :text="tab.label"
        >
          {{ tab.label }}
        </slot>
      </button>
    </div>
    <div
      v-if="hasPanelSlots"
      class="common-tabs__panels"
    >
      <div
        v-for="(tab, index) in tabs"
        :id="panelDomId(tab, index)"
        :key="tab.id"
        class="common-tabs__panel"
        role="tabpanel"
        :aria-labelledby="tabDomId(index)"
        :hidden="!isSelected(tab)"
        :tabindex="isSelected(tab) ? 0 : undefined"
      >
        <slot
          :id="tab.id"
          :name="`panel-${String(tab.id)}`"
          :text="tab.label"
        />
      </div>
    </div>
  </div>
</template>

<style lang="scss">
@import './assets/styles/index.scss';

.common-tabs {
  display: flex;
  flex-flow: column nowrap;
  overflow: hidden;
  z-index: 1;

  &__header {
    display: flex;
    flex-flow: row nowrap;
    align-items: flex-start;
    justify-content: flex-start;
    overflow-x: auto;
    overflow-y: hidden;
    background: var(--common-tabs-header-bg);

    &:after {
      content: '';
      display: block;
      align-self: flex-end;
      width: 100%;
      border-bottom: var(--common-tabs-label-border);
      border-bottom-color: var(--common-tabs-label-border-color-active);
    }
  }

  &__label {
    display: block;
    flex-shrink: 0;
    position: relative;
    margin: 0;
    padding: 1rem;
    font-family: inherit;
    font-size: 1rem;
    font-weight: 700;
    line-height: 1.4;
    color: var(--common-color-main);
    text-decoration: none;
    transition: color var(--common-transition), opacity var(--common-transition);
    border: var(--common-tabs-label-border);
    border-bottom-color: var(--common-tabs-label-border-color-active);
    background: var(--common-tabs-label-bg);
    border-radius: var(--common-tabs-label-border-radius);
    user-select: none;
    cursor: pointer;
    appearance: none;

    &:focus-visible {
      outline: 2px solid var(--common-color-ui-primary);
      outline-offset: -2px;
    }

    &--align-end {
      margin-left: auto;
    }

    &--active {
      border-left-color: var(--common-tabs-label-border-color-active);
      border-top-color: var(--common-tabs-label-border-color-active);
      border-right-color: var(--common-tabs-label-border-color-active);
      border-bottom-color: transparent;
      background: var(--common-tabs-label-bg-active);
    }

    &--disabled,
    &:disabled {
      color: var(--common-color-ui-tertiary);
      cursor: not-allowed;
    }
  }

  // Высота, кегль и боковой отступ как у CommonButton той же ступени.
  &--size-xs &__label {
    display: flex;
    align-items: center;
    height: 2rem;
    padding: 0 .25rem;
    font-size: .625rem;
  }

  &--size-sm &__label {
    display: flex;
    align-items: center;
    height: 2.5rem;
    padding: 0 .5rem;
    font-size: .75rem;
  }

  &--size-md &__label {
    display: flex;
    align-items: center;
    height: 3rem;
    padding: 0 .75rem;
    font-size: .875rem;
  }

  &--size-lg &__label {
    display: flex;
    align-items: center;
    height: 3.5rem;
    padding: 0 1rem;
    font-size: 1rem;
  }

  &--size-xl &__label {
    display: flex;
    align-items: center;
    height: 4rem;
    padding: 0 1.25rem;
    font-size: 1.125rem;
  }

  &__panel {
    padding-top: 1rem;

    &:focus-visible {
      outline: 2px solid var(--common-color-ui-primary);
      outline-offset: 2px;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .common-tabs__label {
    transition: none;
  }
}
</style>
