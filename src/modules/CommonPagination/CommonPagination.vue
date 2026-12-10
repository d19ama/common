<script lang="ts" setup>
import { computed } from 'vue';
import type { CommonPaginationProps } from './types';
import { CommonButton } from '@/modules/CommonButton';
import { useCommonBreakpoints } from '@/composables';

type PageItem = {
  key: string;
  kind: 'page' | 'gap';
  page?: number;
};

const props = withDefaults(defineProps<CommonPaginationProps>(), {
  pageCount: 0,
  disabled: false,
});

const page = defineModel<number>('page', {
  default: 1,
});

const {
  isXs,
  isSm,
} = useCommonBreakpoints();

const items = computed<PageItem[]>(() => {
  if (props.pageCount < 2) {
    return [];
  }

  const compact = isXs.value || isSm.value;
  const numbers = compact
    ? compactPages(page.value, props.pageCount)
    : allPages(props.pageCount);

  return toItems(numbers);
});

function allPages(count: number): number[] {
  const pages: number[] = [];

  for (let index = 1; index <= count; index += 1) {
    pages.push(index);
  }

  return pages;
}

function compactPages(current: number, count: number): number[] {
  const wanted = new Set<number>([
    1,
    count,
    current - 1,
    current,
    current + 1,
  ]);

  return [
    ...wanted,
  ]
    .filter((value) => value >= 1 && value <= count)
    .sort((left, right) => left - right);
}

function toItems(numbers: number[]): PageItem[] {
  const result: PageItem[] = [];
  let previous = 0;

  for (const value of numbers) {
    if (previous > 0 && value - previous > 1) {
      result.push({
        key: `gap-${previous}-${value}`,
        kind: 'gap',
      });
    }

    result.push({
      key: `page-${value}`,
      kind: 'page',
      page: value,
    });
    previous = value;
  }

  return result;
}

function selectPage(next: number | undefined): void {
  if (props.disabled || next === undefined) {
    return;
  }

  if (next < 1 || next > props.pageCount || next === page.value) {
    return;
  }

  page.value = next;
}

function isCurrent(value: number | undefined): boolean {
  return value === page.value;
}
</script>

<template>
  <nav
    v-if="items.length"
    class="common-pagination"
  >
    <template
      v-for="item in items"
      :key="item.key"
    >
      <span
        v-if="item.kind === 'gap'"
        class="common-pagination__gap"
      >
        …
      </span>
      <CommonButton
        v-else
        auto-width
        size="sm"
        :text="String(item.page)"
        :disabled="props.disabled"
        :theme="isCurrent(item.page) ? 'primary' : 'unaccented'"
        @click="selectPage(item.page)"
      />
    </template>
  </nav>
</template>

<style lang="scss">
.common-pagination {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .25rem;

  &__gap {
    color: var(--common-color-ui-secondary);
    user-select: none;
  }
}
</style>
