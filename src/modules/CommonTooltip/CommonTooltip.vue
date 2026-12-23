<script setup lang="ts">
import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  useSlots,
  watch,
} from 'vue';
import {
  Tippy,
  type TippyComponent,
} from 'vue-tippy';
import type {
  CommonTooltipExpose,
  CommonTooltipProps,
  CommonTooltipSlots,
} from './types';

import 'tippy.js/dist/tippy.css';

const props = withDefaults(defineProps<CommonTooltipProps>(), {
  title: '',
  visible: true,
  placement: 'top',
  disabled: false,
  label: 'Подсказка',
});

defineSlots<CommonTooltipSlots>();

const slots = useSlots();

const OFFSET: [number, number] = [
  0,
  8,
];

const MAX_WIDTH = 320;

const THEME = 'common-tooltip';

const ARIA = {
  content: 'describedby' as const,
  expanded: false,
};

type CommonTooltipTippyInstance = TippyComponent & {
  elem?: HTMLElement;
};

const instance = ref<CommonTooltipTippyInstance>();
const triggerTarget = ref<Element>();

const hasContent = computed<boolean>(() => {
  return Boolean(slots.default) || Boolean(props.title);
});

const isInactive = computed<boolean>(() => {
  return props.disabled || !hasContent.value;
});

const trigger = computed<TippyComponent['trigger']>(() => {
  return props.visible
    ? 'mouseenter focusin'
    : 'manual';
});

function appendToBody(): HTMLElement {
  return document.body;
}

function hide(): void {
  instance.value?.hide();
}

function show(): void {
  if (isInactive.value) {
    return;
  }

  instance.value?.show();
}

function close(): void {
  hide();
}

function resolveTriggerTarget(): void {
  const root = instance.value?.elem;

  if (!root) {
    return;
  }

  const focusable = root.querySelector<HTMLElement>([
    'button',
    '[href]',
    'input',
    'select',
    'textarea',
    '[tabindex]:not([tabindex="-1"])',
  ].join(', '));

  if (focusable) {
    triggerTarget.value = focusable;
    return;
  }

  // Кастомный активатор без фокусируемого узла всё равно должен открываться с клавиатуры.
  root.tabIndex = 0;
  triggerTarget.value = root;
}

function syncEnabled(): void {
  const tippy = instance.value;

  if (!tippy) {
    return;
  }

  if (isInactive.value) {
    tippy.disable();
    return;
  }

  tippy.enable();
}

function onDocumentKeydown(event: KeyboardEvent): void {
  if (event.key !== 'Escape') {
    return;
  }

  if (!instance.value?.state.isVisible) {
    return;
  }

  hide();
}

watch(isInactive, () => {
  resolveTriggerTarget();
  syncEnabled();
});

onMounted(() => {
  resolveTriggerTarget();
  syncEnabled();
  document.addEventListener('keydown', onDocumentKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onDocumentKeydown);
});

defineExpose<CommonTooltipExpose>({
  show,
  hide,
});
</script>

<template>
  <Tippy
    ref="instance"
    class="common-tooltip"
    content-class="common-tooltip__content"
    :theme="THEME"
    :placement="props.placement"
    :offset="OFFSET"
    :max-width="MAX_WIDTH"
    :trigger="trigger"
    :trigger-target="triggerTarget"
    :append-to="appendToBody"
    :aria="ARIA"
    :interactive="true"
    role="tooltip"
  >
    <template #default>
      <slot name="activator">
        <button
          class="common-tooltip__info"
          type="button"
          :aria-label="props.label"
          :disabled="props.disabled"
        >
          <svg
            class="common-tooltip__icon"
            viewBox="0 0 16 16"
            aria-hidden="true"
            focusable="false"
          >
            <circle
              cx="8"
              cy="8"
              r="7"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
            />
            <path
              d="M8 7.25v4"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            />
            <circle
              cx="8"
              cy="5"
              r="0.9"
              fill="currentColor"
            />
          </svg>
        </button>
      </slot>
    </template>

    <template #content>
      <div class="common-tooltip__content">
        <slot
          name="default"
          :close="close"
        >
          {{ props.title }}
        </slot>
      </div>
    </template>
  </Tippy>
</template>

<style lang="scss">
.common-tooltip {
  display: inline-flex;
  width: fit-content;
  height: fit-content;
  vertical-align: bottom;

  &__info {
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    justify-content: center;
    width: 1.5rem;
    height: 1.5rem;
    padding: 0;
    overflow: hidden;
    color: var(--common-color-info);
    background: transparent;
    border: none;
    cursor: pointer;

    &:disabled {
      cursor: default;
      opacity: 0.5;
    }

    &:focus-visible {
      outline: 2px solid var(--common-color-ui-primary);
      outline-offset: 2px;
    }
  }

  &__icon {
    display: block;
    width: 1rem;
    height: 1rem;
  }

  &__content {
    text-align: left;
    font-size: .875rem;
    font-weight: 400;

    ul {
      list-style-type: disc;
      padding-inline-start: 22px;
    }
  }
}

.tippy-box[data-theme~='common-tooltip'] {
  $arrow-height: 4px;

  max-width: 320px;
  color: var(--common-color-main);
  background: var(--common-color-white);
  border: 1px solid var(--common-color-ui-tertiary);
  border-radius: var(--common-border-radius);
  box-shadow: 0 4px 16px var(--common-color-black-10);
  overflow-wrap: break-word;

  .tippy-content {
    padding: 8px 12px;
  }

  &[data-placement^='top'] > .tippy-arrow::before {
    border-top-color: var(--common-color-white);
    bottom: -$arrow-height;
  }

  &[data-placement^='bottom'] > .tippy-arrow::before {
    border-bottom-color: var(--common-color-white);
    top: -$arrow-height;
  }

  &[data-placement^='left'] > .tippy-arrow::before {
    border-left-color: var(--common-color-white);
    right: -$arrow-height;
  }

  &[data-placement^='right'] > .tippy-arrow::before {
    border-right-color: var(--common-color-white);
    left: -$arrow-height;
  }
}

@media (prefers-reduced-motion: reduce) {
  .tippy-box[data-theme~='common-tooltip'] {
    transition: none;
  }
}
</style>
