<script lang="ts" setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue';
import type {
  CommonLineClampProps,
  CommonLineClampSlots,
} from './types';
import { useComponentId } from '@/common/composables';

const props = withDefaults(defineProps<CommonLineClampProps>(), {
  lines: 1,
  expandable: false,
  expandText: 'Показать ещё',
  collapseText: 'Свернуть',
});

defineSlots<CommonLineClampSlots>();

const contentId = useComponentId('common-line-clamp');
const contentElement = ref<HTMLElement | null>(null);
const expanded = ref(false);
const isOverflowing = ref(false);

let resizeObserver: ResizeObserver | null = null;
let mutationObserver: MutationObserver | null = null;

function normalizeLines(value: number | undefined): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return 1;
  }

  const lines = Math.floor(value);

  if (lines < 1) {
    return 1;
  }

  return lines;
}

const clampedLines = computed<number>(() => {
  return normalizeLines(props.lines);
});

const showToggle = computed<boolean>(() => {
  return props.expandable && (isOverflowing.value || expanded.value);
});

const toggleText = computed<string>(() => {
  if (expanded.value) {
    return props.collapseText;
  }

  return props.expandText;
});

const clampStyle = computed(() => {
  return {
    '--common-line-clamp-lines': String(clampedLines.value),
  };
});

function measureOverflow(): void {
  const element = contentElement.value;

  if (!element || expanded.value) {
    return;
  }

  isOverflowing.value = element.scrollHeight > element.clientHeight + 1;
}

function stopObserving(): void {
  resizeObserver?.disconnect();
  resizeObserver = null;
  mutationObserver?.disconnect();
  mutationObserver = null;
}

function startObserving(): void {
  const element = contentElement.value;

  stopObserving();

  if (!element || !props.expandable) {
    return;
  }

  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => {
      measureOverflow();
    });
    resizeObserver.observe(element);

    if (element.parentElement) {
      resizeObserver.observe(element.parentElement);
    }
  }

  if (typeof MutationObserver !== 'undefined') {
    mutationObserver = new MutationObserver(() => {
      measureOverflow();
    });
    mutationObserver.observe(element, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  }

  // После загрузки шрифта высота строк может измениться, кнопку надо пересчитать.
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    void document.fonts.ready.then(() => {
      measureOverflow();
    });
  }
}

async function syncOverflow(): Promise<void> {
  await nextTick();
  startObserving();
  measureOverflow();
}

function toggleExpanded(): void {
  expanded.value = !expanded.value;

  if (!expanded.value) {
    void nextTick(() => {
      measureOverflow();
    });
  }
}

watch(() => [
  props.expandable,
  clampedLines.value,
], () => {
  expanded.value = false;

  if (!props.expandable) {
    stopObserving();
    isOverflowing.value = false;
    return;
  }

  void syncOverflow();
});

onMounted(() => {
  if (!props.expandable) {
    return;
  }

  void syncOverflow();
});

onBeforeUnmount(() => {
  stopObserving();
});
</script>

<template>
  <span
    v-if="!props.expandable"
    class="common-line-clamp"
    :style="clampStyle"
  >
    <slot />
  </span>
  <span
    v-else
    class="common-line-clamp common-line-clamp--expandable"
    :style="clampStyle"
  >
    <span
      :id="contentId"
      ref="contentElement"
      class="common-line-clamp__content"
      :class="{
        'common-line-clamp__content--expanded': expanded,
      }"
    >
      <slot />
    </span>
    <button
      v-if="showToggle"
      class="common-line-clamp__toggle"
      type="button"
      :aria-expanded="expanded"
      :aria-controls="contentId"
      @click="toggleExpanded"
    >
      {{ toggleText }}
    </button>
  </span>
</template>

<style lang="scss">
.common-line-clamp {
  max-width: 100%;
  min-width: 0;
}

.common-line-clamp:not(.common-line-clamp--expandable),
.common-line-clamp__content:not(.common-line-clamp__content--expanded) {
  display: -webkit-box;
  overflow: hidden;
  max-width: 100%;
  min-width: 0;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: var(--common-line-clamp-lines);
  line-clamp: var(--common-line-clamp-lines);
  overflow-wrap: break-word;
  overflow-wrap: anywhere;
}

.common-line-clamp--expandable {
  display: inline-flex;
  flex-flow: column nowrap;
  align-items: flex-start;
  gap: .25rem;
}

.common-line-clamp__toggle {
  margin: 0;
  padding: 0;
  border: 0;
  font: inherit;
  color: var(--common-color-primary-medium);
  text-align: left;
  background: transparent;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--common-color-ui-primary);
    outline-offset: 2px;
  }
}

@media print {
  .common-line-clamp:not(.common-line-clamp--expandable),
  .common-line-clamp__content {
    display: block;
    overflow: visible;
    -webkit-line-clamp: unset;
    line-clamp: none;
  }

  .common-line-clamp__toggle {
    display: none;
  }
}
</style>
