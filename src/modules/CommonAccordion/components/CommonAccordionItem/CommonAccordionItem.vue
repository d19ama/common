<script lang="ts" setup>
import {
  computed,
  inject,
  nextTick,
  onBeforeUnmount,
  ref,
  watch,
} from 'vue';
import {
  commonAccordionContextKey,
  useCommonAccordion,
} from '../../composables';
import type {
  CommonAccordionItemProps,
  CommonAccordionItemSlots,
} from './types';
import type { HTMLElementClass } from '@/types';
import { useComponentId } from '@/common/composables';

const props = withDefaults(defineProps<CommonAccordionItemProps>(), {
  active: false,
  headerText: '',
  bodyText: '',
  disabled: false,
});

defineSlots<CommonAccordionItemSlots>();

const accordion = inject(commonAccordionContextKey) ?? useCommonAccordion(false);

const headerId = useComponentId('accordion-header');
const panelId = useComponentId('accordion-panel');
const bodyRef = ref<HTMLElement | null>(null);

accordion.register(props.name, props.active);

const currentState = computed<boolean>(() => {
  return accordion.isOpen(props.name);
});

const isPanelCollapsed = ref(!currentState.value);
const isAnimating = ref(false);
const panelHeight = ref(currentState.value
  ? ''
  : '0px');

const headerClass = computed<HTMLElementClass>(() => {
  return {
    'common-accordion-item__header--active': currentState.value,
    'common-accordion-item__header--disabled': props.disabled,
  };
});

const iconClass = computed<HTMLElementClass>(() => {
  return {
    'icon-folder-open': currentState.value,
  };
});

const bodyClass = computed<HTMLElementClass>(() => {
  return {
    'common-accordion-item__body--active': currentState.value,
  };
});

const panelHidden = computed<'until-found' | undefined>(() => {
  if (currentState.value || isAnimating.value || !isPanelCollapsed.value) {
    return undefined;
  }

  return 'until-found';
});

const bodyStyle = computed(() => {
  if (!panelHeight.value) {
    return undefined;
  }

  return {
    height: panelHeight.value,
  };
});

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Форсирует reflow, чтобы браузер зафиксировал высоту до запуска transition.
function forceReflow(element: HTMLElement): void {
  void element.offsetHeight;
}

function settleOpen(): void {
  panelHeight.value = '';
  isAnimating.value = false;
  isPanelCollapsed.value = false;
}

function settleClosed(): void {
  panelHeight.value = '0px';
  isAnimating.value = false;
  isPanelCollapsed.value = true;
}

async function animateOpen(): Promise<void> {
  const element = bodyRef.value;

  isPanelCollapsed.value = false;

  if (!element) {
    return;
  }

  if (prefersReducedMotion()) {
    settleOpen();
    return;
  }

  isAnimating.value = true;
  panelHeight.value = '0px';
  await nextTick();
  forceReflow(element);

  if (element.scrollHeight === 0) {
    settleOpen();
    return;
  }

  panelHeight.value = `${element.scrollHeight}px`;
}

async function animateClosed(): Promise<void> {
  const element = bodyRef.value;

  if (!element) {
    isPanelCollapsed.value = true;
    return;
  }

  if (prefersReducedMotion()) {
    settleClosed();
    return;
  }

  isAnimating.value = true;
  panelHeight.value = `${element.scrollHeight}px`;
  await nextTick();
  forceReflow(element);

  if (element.scrollHeight === 0) {
    settleClosed();
    return;
  }

  panelHeight.value = '0px';
}

function toggleItem(): void {
  if (props.disabled) {
    return;
  }

  accordion.toggle(props.name);
}

function onBeforeMatch(): void {
  accordion.open(props.name);
}

function onBodyTransitionEnd(event: TransitionEvent): void {
  const element = bodyRef.value;

  if (!element || event.target !== element) {
    return;
  }

  if (event.propertyName !== 'height') {
    return;
  }

  if (currentState.value) {
    settleOpen();
    return;
  }

  settleClosed();
}

function getEnabledHeaders(current: HTMLElement): HTMLButtonElement[] {
  const root = current.closest('.common-accordion');

  if (!root) {
    return [];
  }

  return Array.from(root.querySelectorAll<HTMLButtonElement>('.common-accordion-item__header:not(:disabled)'));
}

function focusHeader(current: HTMLElement, index: number): void {
  const headers = getEnabledHeaders(current);

  if (headers.length === 0) {
    return;
  }

  const nextIndex = (index + headers.length) % headers.length;

  headers[nextIndex]?.focus();
}

function onHeaderKeydown(event: KeyboardEvent): void {
  const current = event.currentTarget;

  if (!(current instanceof HTMLElement)) {
    return;
  }

  const headers = getEnabledHeaders(current);
  const currentIndex = headers.indexOf(current as HTMLButtonElement);

  if (currentIndex === -1) {
    return;
  }

  if (event.key === 'ArrowDown') {
    event.preventDefault();
    focusHeader(current, currentIndex + 1);
    return;
  }

  if (event.key === 'ArrowUp') {
    event.preventDefault();
    focusHeader(current, currentIndex - 1);
    return;
  }

  if (event.key === 'Home') {
    event.preventDefault();
    focusHeader(current, 0);
    return;
  }

  if (event.key === 'End') {
    event.preventDefault();
    focusHeader(current, headers.length - 1);
  }
}

watch(() => props.name, (name, previousName) => {
  const wasOpen = accordion.isOpen(previousName);

  accordion.unregister(previousName);
  accordion.register(name, wasOpen);
});

watch(currentState, (open) => {
  if (open) {
    void animateOpen();
    return;
  }

  void animateClosed();
});

onBeforeUnmount(() => {
  accordion.unregister(props.name);
});
</script>

<template>
  <div class="common-accordion-item">
    <button
      :id="headerId"
      class="common-accordion-item__header"
      :class="headerClass"
      type="button"
      :disabled="props.disabled"
      :aria-expanded="currentState"
      :aria-controls="panelId"
      @click="toggleItem"
      @keydown="onHeaderKeydown"
    >
      <slot name="header">
        <slot
          name="header-text"
          :text="props.headerText"
        >
          {{ props.headerText }}
        </slot>
        <slot
          name="icon"
          :active="currentState"
        >
          <span
            class="common-accordion-item__icon icon icon-folder"
            :class="iconClass"
            aria-hidden="true"
          />
        </slot>
      </slot>
    </button>
    <div
      :id="panelId"
      ref="bodyRef"
      class="common-accordion-item__body"
      :class="bodyClass"
      :style="bodyStyle"
      role="region"
      :aria-labelledby="headerId"
      :aria-hidden="!currentState"
      :inert="!currentState"
      :hidden="panelHidden"
      @beforematch="onBeforeMatch"
      @transitionend="onBodyTransitionEnd"
    >
      <div class="common-accordion-item__body-inner">
        <slot name="body">
          <div class="common-accordion-item__content">
            <slot
              name="body-text"
              :text="props.bodyText"
            >
              {{ props.bodyText }}
            </slot>
          </div>
        </slot>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
@import '../../assets/styles/index.scss';

.common-accordion-item {
  border-bottom: var(--common-accordion-item-border-bottom);
  border-radius: var(--common-accordion-item-border-radius);
  transition: background-color var(--common-transition);

  &__header {
    display: flex;
    flex-flow: row nowrap;
    gap: 0 .5rem;
    width: 100%;
    margin: 0;
    padding: var(--common-accordion-header-padding);
    position: relative;
    border: 0;
    font-family: inherit;
    font-size: 1rem;
    line-height: 1.4;
    font-weight: 700;
    color: var(--common-accordion-header-color);
    text-align: left;
    text-decoration: none;
    background: var(--common-accordion-header-bg);
    transition: background var(--common-transition), color var(--common-transition);
    user-select: none;
    cursor: pointer;
    appearance: none;

    &:hover {
      color: var(--common-accordion-header-color-hover);
      background: var(--common-accordion-header-bg-hover);
    }

    &:focus-visible {
      color: var(--common-accordion-header-color-hover);
      background: var(--common-accordion-header-bg-hover);
      outline: 2px solid var(--common-color-ui-primary);
      outline-offset: -2px;
    }

    &--active {
      color: var(--common-accordion-header-color-active);
      background: var(--common-accordion-header-bg-active);
    }

    &--disabled,
    &:disabled {
      cursor: not-allowed;
      opacity: .6;
    }
  }

  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 4rem;
    height: 100%;
    overflow: hidden;
    margin: auto;
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    z-index: 1;
    font-size: 1rem;
    font-style: normal;
    color: var(--common-accordion-header-icon-color);
    border-radius: 50%;
    pointer-events: none;
  }

  &__body {
    overflow: hidden;
    background: var(--common-accordion-body-bg);
    transition: background var(--common-transition), height var(--common-transition);

    &--active {
      background: var(--common-accordion-body-bg-active);
    }
  }

  &__content {
    display: flex;
    flex-flow: column nowrap;
    gap: 1rem;
    padding: 1rem;
    color: var(--common-color-main);
  }
}

@media (prefers-reduced-motion: reduce) {
  .common-accordion-item,
  .common-accordion-item__header,
  .common-accordion-item__body {
    transition: none;
  }
}
</style>
