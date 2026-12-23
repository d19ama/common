<script lang="ts" setup>
import {
  computed,
  nextTick,
  onMounted,
  ref,
  watch,
} from 'vue';
import type {
  CommonImageEmits,
  CommonImageProps,
  CommonImageSlots,
} from './types';
import type { HTMLElementClass } from '@/types';
import { CommonSpinner } from '@/modules/CommonSpinner';

const props = withDefaults(defineProps<CommonImageProps>(), {
  src: '',
  alt: '',
  objectFit: 'cover',
});

const emit = defineEmits<CommonImageEmits>();

defineSlots<CommonImageSlots>();

const imageElement = ref<HTMLImageElement | null>(null);
const loading = ref<boolean>(false);
const error = ref<boolean>(false);

let requestId = 0;
let settled = false;

const hasSource = computed<boolean>(() => {
  return Boolean(props.src || props.srcset);
});

const elementClass = computed<HTMLElementClass>(() => {
  return {
    'common-image--flat': props.flat,
  };
});

const imageStyle = computed<string>(() => {
  return `object-fit: ${props.objectFit}`;
});

function finishLoad(currentRequestId: number): void {
  if (currentRequestId !== requestId || settled) {
    return;
  }

  settled = true;
  loading.value = false;
  error.value = false;
  emit('load');
}

function finishError(currentRequestId: number): void {
  if (currentRequestId !== requestId || settled) {
    return;
  }

  settled = true;
  loading.value = false;
  error.value = true;
  emit('error');
}

function onLoad(): void {
  finishLoad(requestId);
}

function onError(): void {
  finishError(requestId);
}

function syncFromElement(currentRequestId: number): void {
  if (currentRequestId !== requestId || settled) {
    return;
  }

  const image = imageElement.value;

  if (!image || !hasSource.value) {
    loading.value = false;
    return;
  }

  // Картинка из кеша может завершиться до того, как Vue повесит load/error.
  if (!image.complete) {
    loading.value = true;
    return;
  }

  if (image.naturalWidth > 0 || image.naturalHeight > 0) {
    finishLoad(currentRequestId);
    return;
  }

  // complete без размера: событие error могло пройти до подписки.
  finishError(currentRequestId);
}

async function syncFromElementAfterRender(currentRequestId: number): Promise<void> {
  await nextTick();
  syncFromElement(currentRequestId);
}

function startRequest(): void {
  requestId += 1;
  settled = false;
  error.value = false;

  if (!hasSource.value) {
    loading.value = false;
    return;
  }

  loading.value = true;
  void syncFromElementAfterRender(requestId);
}

watch(() => [
  props.src,
  props.srcset,
], () => startRequest());

onMounted(() => {
  if (!hasSource.value) {
    return;
  }

  syncFromElement(requestId);
});
</script>

<template>
  <div
    class="common-image"
    :class="elementClass"
    :aria-busy="loading ? 'true' : undefined"
  >
    <CommonSpinner
      v-if="loading"
      class="common-image__spinner"
      aria-hidden="true"
    />
    <template v-if="error">
      <slot name="no-image">
        <span>{{ props.alt }}</span>
      </slot>
    </template>
    <img
      v-else-if="hasSource"
      ref="imageElement"
      :src="props.src || undefined"
      :srcset="props.srcset"
      :sizes="props.sizes"
      :alt="props.alt"
      :loading="props.loading"
      :decoding="props.decoding"
      :width="props.width"
      :height="props.height"
      :fetchpriority="props.fetchPriority"
      :crossorigin="props.crossorigin"
      :referrerpolicy="props.referrerPolicy"
      :style="imageStyle"
      class="common-image__img"
      @load="onLoad"
      @error="onError"
    >
  </div>
</template>

<style lang="scss">
.common-image {
  display: flex;
  flex-flow: row nowrap;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: relative;
  z-index: 1;
  border-radius: var(--common-border-radius);
  background-color: var(--common-color-black-10);

  &__img {
    width: 100%;
    height: 100%;
    border-style: none;
  }

  &__spinner {
    position: absolute;
    z-index: 1;
  }

  &--flat {
    border-radius: 0;
  }
}
</style>
