<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue';
import { CommonButton } from '../CommonButton';
import { CommonIcon } from '../CommonIcon';
import { CommonTitle } from '../CommonTitle';
import { CommonTransition } from '../CommonTransition';
import type {
  CommonDrawerPlacement,
  CommonDrawerProps,
  CommonDrawerSize,
  CommonDrawerSlots,
} from './types';
import type { HTMLElementClass } from '@/types';
import {
  clearDialogBackgroundInert,
  setDialogBackgroundInert,
} from '@/common/utils/dialogBackground';
import {
  focusDialogRoot,
  trapDialogTab,
} from '@/common/utils/dialogFocus';
import { useComponentId } from '@/common/composables';
import { useDialogStack } from '@/common/composables/useDialogStack';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(defineProps<CommonDrawerProps>(), {
  title: '',
  placement: 'right',
  appendTo: 'body',
  important: false,
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
});

const slots = defineSlots<CommonDrawerSlots>();

const visible = defineModel<boolean>('visible', {
  required: false,
  default: false,
});

const {
  add,
  remove,
  active,
} = useDialogStack();

const titleId = useComponentId('drawer-title');

const id = ref<symbol>(Symbol('CommonDrawer'));
const dialogRef = ref<HTMLElement | null>(null);
const overlayRef = ref<HTMLElement | null>(null);
const overlayPointerDown = ref(false);
const isLeaving = ref(false);

let previouslyFocused: HTMLElement | null = null;

const DEFAULT_PLACEMENT: CommonDrawerPlacement = 'right';

function resolveDrawerSize(value: unknown): CommonDrawerSize {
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

function resolveDrawerPlacement(value: unknown): CommonDrawerPlacement {
  if (
    value === 'left'
    || value === 'right'
    || value === 'bottom'
  ) {
    return value;
  }

  return DEFAULT_PLACEMENT;
}

const resolvedSize = computed<CommonDrawerSize>(() => {
  return resolveDrawerSize(props.size);
});

const resolvedPlacement = computed<CommonDrawerPlacement>(() => {
  return resolveDrawerPlacement(props.placement);
});

const isActive = computed<boolean>(() => {
  return active.value !== undefined && active.value.id === id.value;
});

const isTeleported = computed<boolean>(() => {
  return visible.value || isLeaving.value;
});

const hasHeader = computed<boolean>(() => {
  return Boolean(slots.header) || Boolean(props.title);
});

const dialogRole = computed<'alertdialog' | 'dialog'>(() => {
  return props.important
    ? 'alertdialog'
    : 'dialog';
});

const labelledBy = computed<string | undefined>(() => {
  if (!hasHeader.value) {
    return undefined;
  }

  return titleId;
});

const dialogLabel = computed<string | undefined>(() => {
  if (hasHeader.value) {
    return undefined;
  }

  return 'Панель';
});

const slideName = computed<string>(() => {
  return `common-drawer-slide-${resolvedPlacement.value}`;
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-drawer--size-${resolvedSize.value}`,
    `common-drawer--placement-${resolvedPlacement.value}`,
    {
      'common-drawer--inactive': !isActive.value,
    },
  ];
});

const overlayClass = computed<HTMLElementClass>(() => {
  return [
    'common-drawer__overlay',
    {
      'common-drawer__overlay--inactive': !isActive.value,
    },
  ];
});

function collectDrawerNodes(): HTMLElement[] {
  return [
    overlayRef.value,
    dialogRef.value,
  ].filter((node): node is HTMLElement => {
    return node !== null;
  });
}

function close(): void {
  if (props.important) {
    return;
  }

  if (props.close !== undefined) {
    props.close();
    return;
  }

  visible.value = false;
}

function restoreFocus(): void {
  if (!previouslyFocused || typeof previouslyFocused.focus !== 'function') {
    previouslyFocused = null;
    return;
  }

  previouslyFocused.focus();
  previouslyFocused = null;
}

async function finishLeave(): Promise<void> {
  isLeaving.value = false;

  remove({
    id: id.value,
  });

  await nextTick();

  if (active.value === undefined) {
    clearDialogBackgroundInert();
    restoreFocus();
  }
}

function syncActiveEnvironment(): void {
  if (typeof document === 'undefined') {
    return;
  }

  if (!isActive.value) {
    if (active.value === undefined) {
      clearDialogBackgroundInert();
    }

    return;
  }

  setDialogBackgroundInert(collectDrawerNodes());

  if (dialogRef.value) {
    focusDialogRoot(dialogRef.value);
  }
}

function onOverlayPointerDown(): void {
  overlayPointerDown.value = true;
}

function onOverlayClick(): void {
  if (!overlayPointerDown.value) {
    return;
  }

  overlayPointerDown.value = false;
  close();
}

function onDocumentKeydown(event: KeyboardEvent): void {
  if (!isActive.value) {
    return;
  }

  if (event.key === 'Escape') {
    event.preventDefault();
    close();
    return;
  }

  if (event.key !== 'Tab' || !dialogRef.value) {
    return;
  }

  trapDialogTab(event, dialogRef.value);
}

watch(
  visible,
  (value, previous) => {
    if (value) {
      isLeaving.value = false;
      add({
        id: id.value,
      });
      return;
    }

    // Стек держим до конца leave: иначе нижний диалог и прокрутка оживут под ещё видимой панелью.
    if (previous) {
      isLeaving.value = true;
    }
  },
  {
    immediate: true,
  },
);

watch(visible, async (value, previous) => {
  if (typeof document === 'undefined') {
    return;
  }

  if (value && !previous) {
    previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
  }

  await nextTick();

  if (value) {
    syncActiveEnvironment();
  }
});

watch(isActive, async (value) => {
  if (!visible.value) {
    return;
  }

  await nextTick();
  syncActiveEnvironment();

  if (!value && active.value === undefined) {
    clearDialogBackgroundInert();
  }
});

onMounted(() => {
  document.addEventListener('keydown', onDocumentKeydown);

  if (visible.value) {
    previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    void nextTick(() => {
      syncActiveEnvironment();
    });
  }
});

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('keydown', onDocumentKeydown);
  }

  remove({
    id: id.value,
  });

  if (active.value === undefined) {
    clearDialogBackgroundInert();
  }

  if (visible.value && active.value === undefined) {
    restoreFocus();
  }
});
</script>

<!-- eslint-disable-next-line vue/no-root-v-if -->
<template>
  <Teleport
    v-if="isTeleported"
    :to="props.appendTo"
  >
    <CommonTransition appear>
      <div
        v-if="visible"
        ref="overlayRef"
        :class="overlayClass"
        aria-hidden="true"
        @pointerdown="onOverlayPointerDown"
        @click="onOverlayClick"
      />
    </CommonTransition>

    <Transition
      appear
      :name="slideName"
      @after-leave="finishLeave"
    >
      <div
        v-if="visible"
        ref="dialogRef"
        class="common-drawer"
        :class="elementClass"
        :role="dialogRole"
        :aria-labelledby="labelledBy"
        :aria-label="dialogLabel"
        aria-modal="true"
        tabindex="-1"
        v-bind="$attrs"
      >
        <div class="common-drawer__header">
          <div
            v-if="hasHeader"
            :id="titleId"
            class="common-drawer__title"
          >
            <slot name="header">
              <CommonTitle tag="h4">
                {{ title }}
              </CommonTitle>
            </slot>
          </div>
          <slot
            name="close"
            :close="close"
          >
            <CommonButton
              v-if="!props.important"
              class="common-drawer__button-close"
              auto-width
              size="sm"
              theme="icon"
              aria-label="Закрыть"
              @click="close"
            >
              <slot name="close-icon">
                <CommonIcon
                  name="cross"
                  size="lg"
                />
              </slot>
            </CommonButton>
          </slot>
        </div>

        <div
          v-if="$slots.default"
          class="common-drawer__body"
        >
          <slot />
        </div>

        <div
          v-if="$slots.footer"
          class="common-drawer__footer"
        >
          <slot
            name="footer"
            :close="close"
          />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss">
@import './assets/styles/index.scss';

.common-drawer {
  $parent: &;

  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  position: fixed;
  z-index: var(--common-drawer-z-index);
  background-color: var(--common-drawer-container-background);
  box-shadow: var(--common-drawer-shadow);
  color: var(--common-color-main);
  font-family: var(--common-font-family), Arial, Helvetica, sans-serif;
  outline: none;

  &:focus-visible {
    outline: 2px solid var(--common-drawer-focus-color);
    outline-offset: -2px;
  }

  &__overlay {
    width: 100%;
    height: 100%;
    position: fixed;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    z-index: var(--common-drawer-z-index);
    background-color: var(--common-drawer-overlay-background);
    backdrop-filter: var(--common-drawer-overlay-backdrop-filter);
  }

  &__header {
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 1rem 1.25rem;
    border-bottom: var(--common-drawer-border);
  }

  &__title {
    min-width: 0;
    flex-grow: 1;
  }

  &__button-close {
    flex-shrink: 0;
    margin-left: auto;
    width: 2.5rem;
    min-width: 2.5rem;
    height: 2.5rem;
  }

  &__body {
    flex-grow: 1;
    overflow: hidden;
    overflow-y: auto;
    padding: 1.25rem;
  }

  &__footer {
    padding: 1rem 1.25rem;
    border-top: var(--common-drawer-border);
  }

  &--placement-left,
  &--placement-right {
    top: 0;
    bottom: 0;
    max-width: 100%;
    height: 100%;
    height: 100dvh;
  }

  &--placement-left {
    left: 0;
    padding-left: env(safe-area-inset-left, 0);
    border-right: var(--common-drawer-border);
  }

  &--placement-right {
    right: 0;
    padding-right: env(safe-area-inset-right, 0);
    border-left: var(--common-drawer-border);
  }

  &--placement-bottom {
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    max-height: 100%;
    max-height: 100dvh;
    padding-bottom: env(safe-area-inset-bottom, 0);
    border-top: var(--common-drawer-border);
    border-radius: var(--common-border-radius) var(--common-border-radius) 0 0;
  }

  &--placement-left#{&}--size-xs,
  &--placement-right#{&}--size-xs {
    width: 16rem;
  }

  &--placement-left#{&}--size-sm,
  &--placement-right#{&}--size-sm {
    width: 20rem;
  }

  &--placement-left#{&}--size-md,
  &--placement-right#{&}--size-md {
    width: 24rem;
  }

  &--placement-left#{&}--size-lg,
  &--placement-right#{&}--size-lg {
    width: 32rem;
  }

  &--placement-left#{&}--size-xl,
  &--placement-right#{&}--size-xl {
    width: 40rem;
  }

  &--placement-bottom#{&}--size-xs {
    height: 30%;
  }

  &--placement-bottom#{&}--size-sm {
    height: 40%;
  }

  &--placement-bottom#{&}--size-md {
    height: 50%;
  }

  &--placement-bottom#{&}--size-lg {
    height: 70%;
  }

  &--placement-bottom#{&}--size-xl {
    height: 90%;
  }

  &--size-xs,
  &--size-sm {
    #{$parent}__header,
    #{$parent}__body,
    #{$parent}__footer {
      padding-left: 1rem;
      padding-right: 1rem;
    }
  }

  &--inactive {
    display: none;
  }

  @media only screen and (max-width: $common-breakpoint-sm) {
    &--placement-left,
    &--placement-right {
      width: 100%;
    }

    &__header,
    &__body,
    &__footer {
      padding-left: 1rem;
      padding-right: 1rem;
    }
  }
}

.common-drawer__overlay--inactive {
  display: none;
}

.common-drawer-slide-left-enter-active,
.common-drawer-slide-left-leave-active,
.common-drawer-slide-right-enter-active,
.common-drawer-slide-right-leave-active,
.common-drawer-slide-bottom-enter-active,
.common-drawer-slide-bottom-leave-active {
  transition: transform var(--common-transition);
}

.common-drawer-slide-left-enter-from,
.common-drawer-slide-left-leave-to {
  transform: translateX(-100%);
}

.common-drawer-slide-right-enter-from,
.common-drawer-slide-right-leave-to {
  transform: translateX(100%);
}

.common-drawer-slide-bottom-enter-from,
.common-drawer-slide-bottom-leave-to {
  transform: translateY(100%);
}

@media (prefers-reduced-motion: reduce) {
  .common-drawer-slide-left-enter-active,
  .common-drawer-slide-left-leave-active,
  .common-drawer-slide-right-enter-active,
  .common-drawer-slide-right-leave-active,
  .common-drawer-slide-bottom-enter-active,
  .common-drawer-slide-bottom-leave-active {
    transition: none;
  }

  .common-drawer-slide-left-enter-from,
  .common-drawer-slide-left-leave-to,
  .common-drawer-slide-right-enter-from,
  .common-drawer-slide-right-leave-to,
  .common-drawer-slide-bottom-enter-from,
  .common-drawer-slide-bottom-leave-to {
    transform: none;
  }
}

@media (forced-colors: active) {
  .common-drawer {
    border-color: CanvasText;
    background-color: Canvas;
    color: CanvasText;
    box-shadow: none;
  }

  .common-drawer__overlay {
    background-color: Canvas;
    opacity: 0.5;
  }
}
</style>
