<script setup lang="ts">
import { computed } from 'vue';
import type {
  CommonTransitionMode,
  CommonTransitionName,
  CommonTransitionProps,
  CommonTransitionSlots,
} from './types';

const props = withDefaults(defineProps<CommonTransitionProps>(), {
  name: 'fade',
  appear: false,
  css: true,
});

defineSlots<CommonTransitionSlots>();

// В стилях описан только fade: чужое имя не должно снять анимацию.
function resolveTransitionName(value: unknown): CommonTransitionName {
  if (value === 'fade') {
    return value;
  }

  return 'fade';
}

function resolveTransitionMode(value: unknown): CommonTransitionMode | undefined {
  if (
    value === 'in-out'
    || value === 'out-in'
    || value === 'default'
  ) {
    return value;
  }

  return undefined;
}

// Публичное имя короткое, CSS-классы несут префикс кита и не пересекаются с `.fade-*` хоста.
const cssName = computed<string>(() => {
  return `common-transition-${resolveTransitionName(props.name)}`;
});

const transitionMode = computed<CommonTransitionMode | undefined>(() => {
  return resolveTransitionMode(props.mode);
});
</script>

<template>
  <Transition
    :name="cssName"
    :appear="props.appear"
    :mode="transitionMode"
    :duration="props.duration"
    :css="props.css"
  >
    <slot />
  </Transition>
</template>

<style lang="scss">
.common-transition-fade-enter-active,
.common-transition-fade-leave-active {
  transition: opacity var(--common-transition);
}

.common-transition-fade-enter-from,
.common-transition-fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .common-transition-fade-enter-active,
  .common-transition-fade-leave-active {
    transition: none;
  }

  .common-transition-fade-enter-from,
  .common-transition-fade-leave-to {
    opacity: 1;
  }
}
</style>
