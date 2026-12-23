<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue';
import {
  CommonButton,
  CommonTitle,
  CommonTransition,
} from '../';
import type {
  CommonModalProps,
  CommonModalSlots,
} from './types';
import type { HTMLElementClass } from '@/types';
import { useComponentId } from '@/common/composables';
import { useDialogStack } from '@/common/composables/useDialogStack';
import {
  clearDialogBackgroundInert,
  setDialogBackgroundInert,
} from '@/common/utils/dialogBackground';
import {
  focusDialogRoot,
  trapDialogTab,
} from '@/common/utils/dialogFocus';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(defineProps<CommonModalProps>(), {
  title: '',
  rounded: true,
  appendTo: 'body',
  important: false,
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
});

const slots = defineSlots<CommonModalSlots>();

const visible = defineModel<boolean>('visible', {
  required: false,
  default: false,
});

const {
  add,
  remove,
  active,
} = useDialogStack();

const titleId = useComponentId('modal-title');

const id = ref<symbol>(Symbol('CommonModal'));
const dialogRef = ref<HTMLElement | null>(null);
const overlayRef = ref<HTMLElement | null>(null);
const overlayPointerDown = ref(false);
const isLeaving = ref(false);

let previouslyFocused: HTMLElement | null = null;

const isActive = computed<boolean>(() => {
  return active.value !== undefined && active.value.id === id.value;
});

const isTeleported = computed<boolean>(() => {
  return visible.value || isLeaving.value;
});

const hasOverlay = computed<boolean>(() => {
  return props.size !== 'full-page'
    && props.size !== 'full-container';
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

  return 'Диалог';
});

const elementClass = computed<HTMLElementClass>(() => {
  const isNotFullSize: boolean = props.size !== 'full-page'
    && props.size !== 'full-container';

  return [
    `common-modal--size-${props.size}`,
    {
      'common-modal--rounded': props.rounded && isNotFullSize,
      'common-modal--inactive': !isActive.value,
    },
  ];
});

const overlayClass = computed<HTMLElementClass>(() => {
  return [
    'common-modal__overlay',
    {
      'common-modal__overlay--inactive': !isActive.value,
    },
  ];
});

function collectModalNodes(): HTMLElement[] {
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

  if (slots.container) {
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

  setDialogBackgroundInert(collectModalNodes());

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

    // Стек держим до конца leave: иначе нижняя модалка и прокрутка оживут под ещё видимым слоем.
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
        v-if="visible && hasOverlay"
        ref="overlayRef"
        :class="overlayClass"
        aria-hidden="true"
        @pointerdown="onOverlayPointerDown"
        @click="onOverlayClick"
      />
    </CommonTransition>

    <CommonTransition
      appear
      @after-leave="finishLeave"
    >
      <div
        v-if="visible"
        ref="dialogRef"
        class="common-modal"
        :class="elementClass"
        :role="dialogRole"
        :aria-labelledby="labelledBy"
        :aria-label="dialogLabel"
        aria-modal="true"
        tabindex="-1"
        v-bind="$attrs"
      >
        <div class="common-modal__container">
          <slot name="container">
            <div class="common-modal__control">
              <slot name="control">
                &nbsp;
              </slot>
              <slot
                name="close"
                :close="close"
              >
                <CommonButton
                  v-if="!props.important"
                  class="common-modal__button-close"
                  auto-width
                  size="xs"
                  theme="icon"
                  aria-label="Закрыть"
                  @click="close"
                >
                  <slot name="close-icon">
                    <span
                      class="common-modal__button-close-icon icon icon-cross"
                      aria-hidden="true"
                    />
                  </slot>
                </CommonButton>
              </slot>
            </div>
            <div
              v-if="hasHeader"
              :id="titleId"
              class="common-modal__header"
            >
              <slot name="header">
                <CommonTitle tag="h4">
                  {{ title }}
                </CommonTitle>
              </slot>
            </div>

            <div
              v-if="$slots.default"
              class="common-modal__body"
            >
              <slot />
            </div>

            <div
              v-if="$slots.footer"
              class="common-modal__footer"
            >
              <slot
                name="footer"
                :close="close"
              />
            </div>
          </slot>
        </div>
      </div>
    </CommonTransition>
  </Teleport>
</template>

<style lang="scss">
@import './assets/styles/index.scss';

.common-modal {
  $parent: &;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-left: .25rem;
  padding-right: .25rem;
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 999;
  pointer-events: none;

  @media only screen and (min-width: $common-breakpoint-sm) {
    padding-left: 1.25rem;
    padding-right: 1.25rem;
  }

  &__overlay {
    width: 100%;
    height: 100%;
    position: fixed;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    z-index: 999;
    background-color: var(--common-modal-overlay-background);
    backdrop-filter: var(--common-modal-overlay-backdrop-filter);
  }

  &__control,
  &__header,
  &__footer {
    padding-right: 2rem;
    padding-left: 2rem;
  }

  &__control {
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-bottom: 1rem;
    position: sticky;
    top: 0;
    z-index: 1;
  }

  &__button-close {
    flex-shrink: 0;
    margin-left: auto;
  }

  &__button-close-icon {
    font-size: 1rem;
  }

  &__container {
    display: flex;
    flex-direction: column;
    max-width: 90vw;
    max-height: 90vh;
    max-height: 90dvh;
    width: inherit;
    height: auto;
    padding-top: 1rem;
    padding-bottom: 2rem;
    position: relative;
    overflow: hidden;
    background-color: var(--common-modal-container-background);
    pointer-events: auto;
  }

  &__header {
    display: flex;
    flex-flow: row nowrap;
    padding-bottom: 1rem;
  }

  &__body {
    flex-grow: 1;
    overflow: hidden;
    overflow-y: auto;
    padding: 0 2rem;
  }

  &__footer {
    padding-top: 1rem;
  }

  // SIZES
  &--size-xs {
    padding-left: 1rem;
    padding-right: 1rem;

    #{$parent}__control,
    #{$parent}__header,
    #{$parent}__footer {
      padding-left: 1rem;
      padding-right: 1rem;
    }

    #{$parent}__body {
      padding: 0 1rem 1rem;
    }

    #{$parent}__container {
      width: 22rem;
      padding-bottom: 1rem;
    }
  }

  &--size-sm {
    padding-left: 1rem;
    padding-right: 1rem;

    #{$parent}__container {
      width: 33.25rem;
    }
  }

  &--size-md {
    padding-left: 1rem;
    padding-right: 1rem;

    #{$parent}__container {
      width: 44.875rem;
    }
  }

  &--size-lg {
    padding-left: 1rem;
    padding-right: 1rem;

    #{$parent}__container {
      width: 62.125rem;
    }
  }

  &--size-xl {
    padding-left: 1rem;
    padding-right: 1rem;

    #{$parent}__container {
      width: 100%;
    }
  }

  &--size-full-width {
    padding-left: 0;
    padding-right: 0;

    #{$parent}__container {
      max-width: 100%;
      width: 100%;
    }
  }

  &--size-full-container {
    padding-left: 0;
    padding-right: 0;
    position: absolute;

    #{$parent}__container {
      max-width: 100%;
      max-height: 100%;
      width: 100%;
      height: 100%;
    }
  }

  &--size-full-page {
    width: 100%;
    height: 100%;
    padding-left: 0;
    padding-right: 0;

    #{$parent}__container {
      max-width: 100%;
      max-height: 100%;
      width: 100%;
      height: 100%;
    }
  }

  &--size-xs,
  &--size-sm,
  &--size-md,
  &--size-lg,
  &--size-xl,
  &--size-full-width,
  &--size-full-container,
  &--size-full-page {
    @media only screen and (max-width: $common-breakpoint-sm) {
      #{$parent}__control,
      #{$parent}__header,
      #{$parent}__footer {
        padding-left: 1rem;
        padding-right: 1rem;
      }

      #{$parent}__header {
        padding-bottom: 1rem;
      }

      #{$parent}__footer {
        padding-top: 1rem;
      }

      #{$parent}__body {
        padding: 0 1rem 1rem;
      }

      #{$parent}__container {
        padding-bottom: 1rem;
      }
    }
  }

  // STYLES
  &--rounded {

    #{$parent}__container {
      border-radius: var(--common-border-radius);
    }
  }

  &--inactive {
    display: none;
  }
}

.common-modal__overlay--inactive {
  display: none;
}
</style>
