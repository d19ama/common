<script lang="ts" setup>
import { computed } from 'vue';
import type {
  CommonDividerOrientation,
  CommonDividerProps,
} from './types';
import type { HTMLElementClass } from '@/types';

const props = withDefaults(defineProps<CommonDividerProps>(), {
  orientation: 'horizontal',
  decorative: false,
});

function resolveDividerOrientation(value: unknown): CommonDividerOrientation {
  if (value === 'vertical') {
    return 'vertical';
  }

  return 'horizontal';
}

const resolvedOrientation = computed<CommonDividerOrientation>(() => {
  return resolveDividerOrientation(props.orientation);
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-divider--${resolvedOrientation.value}`,
  ];
});

const ariaOrientation = computed<'vertical' | undefined>(() => {
  // Горизонталь — значение separator по умолчанию, дублировать его не нужно.
  if (props.decorative || resolvedOrientation.value !== 'vertical') {
    return undefined;
  }

  return 'vertical';
});
</script>

<template>
  <hr
    class="common-divider"
    :class="elementClass"
    :aria-hidden="props.decorative ? 'true' : undefined"
    :aria-orientation="ariaOrientation"
    :role="props.decorative ? 'none' : undefined"
  >
</template>

<style lang="scss">
@import './assets/styles/index.scss';

.common-divider {
  box-sizing: border-box;
  flex-shrink: 0;
  display: block;
  margin: 0;
  padding: 0;
  border: 0;
  overflow: visible;
  background: var(--common-divider-background);
  color: inherit;

  &--horizontal {
    width: 100%;
    height: var(--common-divider-width);
    margin: var(--common-divider-margin) 0;
  }

  &--vertical {
    align-self: stretch;
    width: var(--common-divider-width);
    min-width: var(--common-divider-width);
    // Процент высоты не берётся от min-height родителя, stretch закрывает flex-ряд.
    height: auto;
    min-height: max(1em, 100%);
    margin: 0 var(--common-divider-margin);
  }
}

@media (forced-colors: active) {
  .common-divider {
    background: CanvasText;
  }
}

@media print {
  .common-divider {
    background: none;
  }

  .common-divider--horizontal {
    height: 0;
    border-top: var(--common-divider-width) solid var(--common-divider-background);
  }

  .common-divider--vertical {
    width: 0;
    border-left: var(--common-divider-width) solid var(--common-divider-background);
  }
}
</style>
