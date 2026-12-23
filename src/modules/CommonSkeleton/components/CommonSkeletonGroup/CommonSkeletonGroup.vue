<script lang="ts" setup>
import type { CommonSkeletonGroupSlots } from '../../types';

defineSlots<CommonSkeletonGroupSlots>();
</script>

<template>
  <div
    class="common-skeleton-group"
    role="status"
    aria-label="Загрузка"
    aria-busy="true"
  >
    <slot />
  </div>
</template>

<style lang="scss">
.common-skeleton-group {
  box-sizing: border-box;
  display: flex;
  flex-flow: column nowrap;
  gap: .75rem;
  width: 100%;
}
</style>
