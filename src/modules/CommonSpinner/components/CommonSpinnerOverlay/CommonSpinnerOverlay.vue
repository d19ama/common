<script setup lang="ts">
import {
  onBeforeUnmount,
  onMounted,
  ref,
} from 'vue';
import {
  CommonSpinner,
  type CommonSpinnerProps,
} from '../../';
import { bindOverlaySiblingsInert } from './inertOverlaySiblings';
import {
  COMMON_GLOBAL_PROP_SIZE_DEFAULT,
  COMMON_GLOBAL_PROP_THEME_DEFAULT,
} from '@/constants';

const props = withDefaults(defineProps<CommonSpinnerProps>(), {
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
  theme: COMMON_GLOBAL_PROP_THEME_DEFAULT,
});

const overlayRef = ref<HTMLElement | null>(null);

let releaseSiblings: (() => void) | null = null;

onMounted(() => {
  if (!overlayRef.value) {
    return;
  }

  // Соседей блокируем после вставки: родитель уже известен, сам оверлей остаётся снаружи inert.
  releaseSiblings = bindOverlaySiblingsInert(overlayRef.value);
});

onBeforeUnmount(() => {
  releaseSiblings?.();
  releaseSiblings = null;
});
</script>

<template>
  <div
    ref="overlayRef"
    class="common-spinner-overlay"
    role="status"
    aria-label="Загрузка"
    aria-busy="true"
  >
    <CommonSpinner
      :size="props.size"
      :theme="props.theme"
      aria-hidden="true"
    />
  </div>
</template>

<style lang="scss">
.common-spinner-overlay {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 100;
  cursor: wait;
  background-color: var(--common-color-white-60);
}
</style>
