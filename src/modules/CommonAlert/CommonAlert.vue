<script lang="ts" setup>
import {
  computed,
  nextTick,
  ref,
} from 'vue';
import { CommonButton } from '../CommonButton';
import {
  CommonIcon,
  type CommonIconName,
} from '../CommonIcon';
import type {
  CommonAlertEmits,
  CommonAlertProps,
  CommonAlertSize,
  CommonAlertSlots,
  CommonAlertStatus,
} from './types';
import type { HTMLElementClass } from '@/types';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';

const props = withDefaults(defineProps<CommonAlertProps>(), {
  title: '',
  text: '',
  status: 'info',
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
  closable: false,
  fill: false,
  backgroundColor: undefined,
  borderColor: undefined,
  textColor: undefined,
});

const emit = defineEmits<CommonAlertEmits>();

const slots = defineSlots<CommonAlertSlots>();

const visible = defineModel<boolean>('visible', {
  required: false,
  default: true,
});

const rootRef = ref<HTMLElement | null>(null);

const STATUS_ICON: Record<CommonAlertStatus, CommonIconName> = {
  info: 'info-circle',
  success: 'check-circle',
  warning: 'exclamation-triangle',
  error: 'x-circle',
};

const STATUS_LABEL: Record<CommonAlertStatus, string> = {
  info: 'Справка',
  success: 'Успех',
  warning: 'Предупреждение',
  error: 'Ошибка',
};

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function resolveAlertStatus(value: unknown): CommonAlertStatus {
  if (
    value === 'info'
    || value === 'success'
    || value === 'warning'
    || value === 'error'
  ) {
    return value;
  }

  return 'info';
}

function resolveAlertSize(value: unknown): CommonAlertSize {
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

function isFocusableCandidate(element: HTMLElement): boolean {
  if (element.closest('[hidden], [aria-hidden="true"]')) {
    return false;
  }

  if (element.getAttribute('aria-disabled') === 'true') {
    return false;
  }

  return true;
}

function findFocusTargetAfterClose(root: HTMLElement): HTMLElement | null {
  const candidates = Array.from(document.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
    .filter((element) => {
      return !root.contains(element) && isFocusableCandidate(element);
    });

  const following = candidates.find((element) => {
    return Boolean(root.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING);
  });

  if (following) {
    return following;
  }

  const preceding = [
    ...candidates,
  ].reverse().find((element) => {
    return Boolean(root.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_PRECEDING);
  });

  return preceding ?? null;
}

const resolvedStatus = computed<CommonAlertStatus>(() => {
  return resolveAlertStatus(props.status);
});

const resolvedSize = computed<CommonAlertSize>(() => {
  return resolveAlertSize(props.size);
});

const iconName = computed<CommonIconName>(() => {
  return STATUS_ICON[resolvedStatus.value];
});

const iconSize = computed<CommonAlertSize>(() => {
  // Глиф xl — 4rem, для строки алерта он крупнее текста.
  if (resolvedSize.value === 'xs' || resolvedSize.value === 'sm') {
    return 'sm';
  }

  if (resolvedSize.value === 'xl') {
    return 'lg';
  }

  return 'md';
});

const statusLabel = computed<string>(() => {
  return STATUS_LABEL[resolvedStatus.value];
});

const alertRole = computed<'alert' | 'status'>(() => {
  // Ошибка и предупреждение требуют немедленного объявления.
  if (resolvedStatus.value === 'error' || resolvedStatus.value === 'warning') {
    return 'alert';
  }

  return 'status';
});

const hasTitle = computed<boolean>(() => {
  return Boolean(slots.title || props.title);
});

const hasBody = computed<boolean>(() => {
  return Boolean(slots.default || props.text);
});

const hasCustomBackground = computed<boolean>(() => {
  return Boolean(props.backgroundColor);
});

const elementClass = computed<HTMLElementClass>(() => {
  const classes = [
    `common-alert--size-${resolvedSize.value}`,
    `common-alert--status-${resolvedStatus.value}`,
  ];

  if (props.fill) {
    classes.push('common-alert--fill');
  }

  if (hasCustomBackground.value) {
    classes.push('common-alert--custom-background');
  }

  return classes;
});

const elementStyle = computed<Record<string, string> | undefined>(() => {
  const style: Record<string, string> = {};

  if (props.backgroundColor) {
    style['--common-alert-background'] = props.backgroundColor;
  }

  if (props.borderColor) {
    style['--common-alert-border'] = props.borderColor;
  }

  if (props.textColor) {
    style['--common-alert-color'] = props.textColor;
  }

  if (!Object.keys(style).length) {
    return undefined;
  }

  return style;
});

async function closeAlert(): Promise<void> {
  if (!visible.value) {
    return;
  }

  const root = rootRef.value;
  let nextFocus: HTMLElement | null = null;

  if (
    typeof document !== 'undefined'
    && root
    && document.activeElement instanceof Node
    && root.contains(document.activeElement)
  ) {
    // Иначе после снятия алерта фокус пропадёт в никуда.
    nextFocus = findFocusTargetAfterClose(root);
  }

  visible.value = false;
  emit('close');

  if (!nextFocus) {
    return;
  }

  await nextTick();

  if (typeof document !== 'undefined' && document.contains(nextFocus)) {
    nextFocus.focus();
  }
}

function onRootKeydown(event: KeyboardEvent): void {
  if (!props.closable || event.key !== 'Escape') {
    return;
  }

  event.preventDefault();
  void closeAlert();
}
</script>

<template>
  <div
    v-if="visible"
    ref="rootRef"
    class="common-alert"
    :class="elementClass"
    :style="elementStyle"
    :role="alertRole"
    @keydown="onRootKeydown"
  >
    <div class="common-alert__icon">
      <slot name="icon">
        <CommonIcon
          :name="iconName"
          :size="iconSize"
        />
      </slot>
    </div>
    <div class="common-alert__content">
      <span class="common-alert__status">
        {{ statusLabel }}
      </span>
      <div
        v-if="hasTitle"
        class="common-alert__title"
      >
        <slot name="title">
          {{ props.title }}
        </slot>
      </div>
      <div
        v-if="hasBody"
        class="common-alert__body"
        :class="{ 'common-alert__body--solo': !hasTitle }"
      >
        <slot>
          {{ props.text }}
        </slot>
      </div>
      <div
        v-if="slots.actions"
        class="common-alert__actions"
      >
        <slot name="actions" />
      </div>
    </div>
    <div
      v-if="props.closable"
      class="common-alert__close"
    >
      <slot
        name="close"
        :close="closeAlert"
      >
        <CommonButton
          auto-width
          size="sm"
          theme="icon"
          aria-label="Закрыть"
          @click="closeAlert"
        >
          <CommonIcon
            name="cross"
            :size="iconSize"
          />
        </CommonButton>
      </slot>
    </div>
  </div>
</template>

<style lang="scss">
@import './assets/styles/index.scss';

.common-alert {
  $parent: &;

  box-sizing: border-box;
  display: flex;
  flex-flow: row nowrap;
  align-items: flex-start;
  gap: 1rem;
  width: 100%;
  overflow: visible;
  border: var(--common-alert-border-width) solid var(--common-alert-border);
  border-radius: var(--common-border-radius);
  background: var(--common-alert-background);
  color: var(--common-alert-color);
  --common-alert-background: var(--common-color-white);
  // Тот же стек, что у body: без запасных семейств браузер рисует свой шрифт, если jb не подключён.
  font-family: var(--common-font-family), Arial, Helvetica, sans-serif;
  transition: background-color var(--common-transition), border-color var(--common-transition), color var(--common-transition);

  &__icon,
  &__title,
  &__body--solo,
  &__close {
    min-height: var(--common-alert-line-size);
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
  &__body--solo {
    display: flex;
    align-items: center;
  }

  &__title {
    // У jb нет начертания 600: ближайшее реальное — 700.
    font-weight: 700;
    line-height: 1.4;
  }

  &__body {
    font-weight: 400;
    line-height: 1.5;
  }

  &__actions {
    display: flex;
    flex-flow: row wrap;
    gap: .5rem;
    margin-top: .5rem;
  }

  &__close {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    min-width: 2.5rem;
    height: var(--common-alert-line-size);

    .common-button--theme-icon {
      width: 2.5rem;
      min-width: 2.5rem;
      height: 2.5rem;
      // Кнопка выше строки, отрицательный отступ держит верхний паддинг равным нижнему.
      margin-block: calc((2.5rem - var(--common-alert-line-size)) / -2);
      color: inherit;
    }
  }

  // SIZES
  &--size-xs {
    --common-alert-line-size: var(--common-icon-size-sm);

    padding: .5rem .75rem;
    font-size: .625rem;
  }

  &--size-sm {
    --common-alert-line-size: var(--common-icon-size-sm);

    padding: .75rem 1rem;
    font-size: .75rem;
  }

  &--size-md {
    --common-alert-line-size: var(--common-icon-size-md);

    padding: 1rem;
    font-size: .875rem;
  }

  &--size-lg {
    --common-alert-line-size: var(--common-icon-size-md);

    padding: 1.25rem;
    font-size: 1rem;
  }

  &--size-xl {
    --common-alert-line-size: var(--common-icon-size-lg);

    padding: 1.5rem;
    font-size: 1.125rem;
  }

  // STATUSES
  &--status-info {
    --common-alert-border: var(--common-alert-info-border);
    --common-alert-color: var(--common-alert-info-color);
  }

  &--status-success {
    --common-alert-border: var(--common-alert-success-border);
    --common-alert-color: var(--common-alert-success-color);
  }

  &--status-warning {
    --common-alert-border: var(--common-alert-warning-border);
    --common-alert-color: var(--common-alert-warning-color);
  }

  &--status-error {
    --common-alert-border: var(--common-alert-error-border);
    --common-alert-color: var(--common-alert-error-color);
  }

  &--fill {
    &#{$parent}--status-info {
      --common-alert-background: var(--common-alert-info-background);
    }

    &#{$parent}--status-success {
      --common-alert-background: var(--common-alert-success-background);
    }

    &#{$parent}--status-warning {
      --common-alert-background: var(--common-alert-warning-background);
    }

    &#{$parent}--status-error {
      --common-alert-background: var(--common-alert-error-background);
    }

    &#{$parent}--status-error:not(#{$parent}--custom-background) {
      // Чистый --common-color-error с белым текстом не добирает контраст WCAG AA.
      background:
        linear-gradient(var(--common-alert-error-veil), var(--common-alert-error-veil)),
        var(--common-alert-background);
    }
  }
}

@media (forced-colors: active) {
  .common-alert {
    border-color: CanvasText;
    background: Canvas;
    color: CanvasText;
  }
}

@media (prefers-reduced-motion: reduce) {
  .common-alert {
    transition: none;
  }
}
</style>
