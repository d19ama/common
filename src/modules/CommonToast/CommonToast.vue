<script lang="ts" setup>
import { computed } from 'vue';
import { CommonButton } from '../CommonButton';
import {
  CommonIcon,
  type CommonIconName,
} from '../CommonIcon';
import {
  closeToast,
  pauseToast,
  resumeToast,
  visibleToasts,
} from './queue';
import type {
  CommonToastMessage,
  CommonToastPlacement,
  CommonToastProps,
  CommonToastSize,
  CommonToastSlots,
  CommonToastStatus,
} from './types';
import type { HTMLElementClass } from '@/types';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';

const props = withDefaults(defineProps<CommonToastProps>(), {
  placement: 'top-right',
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
});

defineSlots<CommonToastSlots>();

const STATUS_ICON: Record<CommonToastStatus, CommonIconName> = {
  info: 'info-circle',
  success: 'check-circle',
  warning: 'exclamation-triangle',
  error: 'x-circle',
};

const STATUS_LABEL: Record<CommonToastStatus, string> = {
  info: 'Справка',
  success: 'Успех',
  warning: 'Предупреждение',
  error: 'Ошибка',
};

function resolveToastSize(value: unknown): CommonToastSize {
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

function resolveToastPlacement(value: unknown): CommonToastPlacement {
  if (
    value === 'top-right'
    || value === 'top-left'
    || value === 'bottom-right'
    || value === 'bottom-left'
  ) {
    return value;
  }

  return 'top-right';
}

const resolvedSize = computed<CommonToastSize>(() => {
  return resolveToastSize(props.size);
});

const resolvedPlacement = computed<CommonToastPlacement>(() => {
  return resolveToastPlacement(props.placement);
});

const iconSize = computed<CommonToastSize>(() => {
  // Глиф xl — 4rem, для карточки тоста он крупнее текста.
  if (resolvedSize.value === 'xs' || resolvedSize.value === 'sm') {
    return 'sm';
  }

  if (resolvedSize.value === 'xl') {
    return 'lg';
  }

  return 'md';
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-toast--size-${resolvedSize.value}`,
    `common-toast--placement-${resolvedPlacement.value}`,
  ];
});

function toastRole(status: CommonToastStatus): 'alert' | 'status' {
  if (status === 'error') {
    return 'alert';
  }

  return 'status';
}

function closeItem(id: string): void {
  closeToast(id);
}

function onItemMouseEnter(id: string): void {
  pauseToast(id, 'hover');
}

function onItemMouseLeave(id: string): void {
  resumeToast(id, 'hover');
}

function onItemFocusIn(id: string): void {
  pauseToast(id, 'focus');
}

function onItemFocusOut(id: string, event: FocusEvent): void {
  const current = event.currentTarget;

  if (!(current instanceof HTMLElement)) {
    resumeToast(id, 'focus');
    return;
  }

  const next = event.relatedTarget;

  if (next instanceof Node && current.contains(next)) {
    return;
  }

  resumeToast(id, 'focus');
}

function hasTitle(toast: CommonToastMessage): boolean {
  return Boolean(toast.title);
}

function hasText(toast: CommonToastMessage): boolean {
  return Boolean(toast.text);
}
</script>

<template>
  <Teleport to="body">
    <div
      class="common-toast"
      :class="elementClass"
      role="region"
      aria-label="Уведомления"
    >
      <div
        v-for="toast in visibleToasts"
        :key="toast.id"
        class="common-toast__item"
        :class="`common-toast__item--status-${toast.status}`"
        :role="toastRole(toast.status)"
        @mouseenter="onItemMouseEnter(toast.id)"
        @mouseleave="onItemMouseLeave(toast.id)"
        @focusin="onItemFocusIn(toast.id)"
        @focusout="onItemFocusOut(toast.id, $event)"
      >
        <slot
          name="item"
          :toast="toast"
          :close="() => closeItem(toast.id)"
        >
          <div class="common-toast__icon">
            <CommonIcon
              :name="STATUS_ICON[toast.status]"
              :size="iconSize"
            />
          </div>
          <div class="common-toast__content">
            <span class="common-toast__status">
              {{ STATUS_LABEL[toast.status] }}
            </span>
            <div
              v-if="hasTitle(toast)"
              class="common-toast__title"
            >
              {{ toast.title }}
            </div>
            <div
              v-if="hasText(toast)"
              class="common-toast__text"
              :class="{ 'common-toast__text--solo': !hasTitle(toast) }"
            >
              {{ toast.text }}
            </div>
          </div>
          <div
            v-if="toast.closable"
            class="common-toast__close"
          >
            <CommonButton
              auto-width
              size="sm"
              theme="icon"
              aria-label="Закрыть"
              @click="closeItem(toast.id)"
            >
              <CommonIcon
                name="cross"
                :size="iconSize"
              />
            </CommonButton>
          </div>
        </slot>
      </div>
    </div>
  </Teleport>
</template>

<style lang="scss">
@import './assets/styles/index.scss';

.common-toast {
  box-sizing: border-box;
  display: flex;
  flex-flow: column nowrap;
  gap: .75rem;
  position: fixed;
  z-index: var(--common-toast-z-index);
  width: min(22rem, calc(100vw - 2rem));
  pointer-events: none;
  font-family: var(--common-font-family), Arial, Helvetica, sans-serif;

  &--placement-top-right {
    top: calc(1rem + env(safe-area-inset-top));
    right: calc(1rem + env(safe-area-inset-right));
  }

  &--placement-top-left {
    top: calc(1rem + env(safe-area-inset-top));
    left: calc(1rem + env(safe-area-inset-left));
  }

  &--placement-bottom-right {
    right: calc(1rem + env(safe-area-inset-right));
    bottom: calc(1rem + env(safe-area-inset-bottom));
    flex-direction: column-reverse;
  }

  &--placement-bottom-left {
    left: calc(1rem + env(safe-area-inset-left));
    bottom: calc(1rem + env(safe-area-inset-bottom));
    flex-direction: column-reverse;
  }

  &__item {
    box-sizing: border-box;
    display: flex;
    flex-flow: row nowrap;
    align-items: flex-start;
    gap: 1rem;
    width: 100%;
    pointer-events: auto;
    border: var(--common-toast-border-width) solid var(--common-toast-border);
    border-radius: var(--common-border-radius);
    background: var(--common-toast-background);
    box-shadow: var(--common-toast-shadow);
    color: var(--common-toast-color);
    transition: background-color var(--common-transition), border-color var(--common-transition), color var(--common-transition);
  }

  &__icon,
  &__title,
  &__text--solo,
  &__close {
    min-height: var(--common-toast-line-size);
  }

  &__icon {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    color: inherit;
  }

  &__content {
    display: flex;
    flex: 1 1 auto;
    flex-flow: column nowrap;
    gap: .25rem;
    min-width: 0;
  }

  &__status {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }

  &__title,
  &__text--solo {
    display: flex;
    align-items: center;
  }

  &__title {
    // У jb нет начертания 600: ближайшее реальное — 700.
    font-weight: 700;
    line-height: 1.4;
  }

  &__text {
    font-weight: 400;
    line-height: 1.5;
  }

  &__close {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    min-width: 2.5rem;
    height: var(--common-toast-line-size);

    .common-button--theme-icon {
      width: 2.5rem;
      min-width: 2.5rem;
      height: 2.5rem;
      margin-block: calc((2.5rem - var(--common-toast-line-size)) / -2);
      color: inherit;
    }

    .common-button:focus-visible {
      outline: 2px solid var(--common-toast-focus-color);
      outline-offset: 2px;
    }
  }

  &--size-xs {
    --common-toast-line-size: var(--common-icon-size-sm);

    .common-toast__item {
      padding: .5rem .75rem;
      font-size: .625rem;
    }
  }

  &--size-sm {
    --common-toast-line-size: var(--common-icon-size-sm);

    .common-toast__item {
      padding: .75rem 1rem;
      font-size: .75rem;
    }
  }

  &--size-md {
    --common-toast-line-size: var(--common-icon-size-md);

    .common-toast__item {
      padding: 1rem;
      font-size: .875rem;
    }
  }

  &--size-lg {
    --common-toast-line-size: var(--common-icon-size-md);

    .common-toast__item {
      padding: 1.25rem;
      font-size: 1rem;
    }
  }

  &--size-xl {
    --common-toast-line-size: var(--common-icon-size-lg);

    .common-toast__item {
      padding: 1.5rem;
      font-size: 1.125rem;
    }
  }

  &__item--status-info {
    --common-toast-border: var(--common-toast-info-border);
    --common-toast-color: var(--common-toast-info-color);
  }

  &__item--status-success {
    --common-toast-border: var(--common-toast-success-border);
    --common-toast-color: var(--common-toast-success-color);
  }

  &__item--status-warning {
    --common-toast-border: var(--common-toast-warning-border);
    --common-toast-color: var(--common-toast-warning-color);
  }

  &__item--status-error {
    --common-toast-border: var(--common-toast-error-border);
    --common-toast-color: var(--common-toast-error-color);
  }
}

@media (forced-colors: active) {
  .common-toast__item {
    border-color: CanvasText;
    background: Canvas;
    color: CanvasText;
    box-shadow: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .common-toast__item {
    transition: none;
  }
}
</style>
