<script lang="ts" setup>
import { computed } from 'vue';
import {
  CommonIcon,
  type CommonIconSize,
} from '../CommonIcon';
import { CommonLink } from '../CommonLink';
import type {
  CommonBreadcrumbsItem,
  CommonBreadcrumbsProps,
  CommonBreadcrumbsSize,
  CommonBreadcrumbsSlots,
} from './types';
import type { HTMLElementClass } from '@/types';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';

const props = withDefaults(defineProps<CommonBreadcrumbsProps>(), {
  items: () => [],
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
  label: 'Навигационная цепочка',
});

defineSlots<CommonBreadcrumbsSlots>();

const DEFAULT_LABEL = 'Навигационная цепочка';

function resolveBreadcrumbsSize(value: unknown): CommonBreadcrumbsSize {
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

function resolveBreadcrumbsLabel(value: unknown): string {
  if (typeof value === 'string' && value.trim()) {
    return value;
  }

  return DEFAULT_LABEL;
}

function resolveBreadcrumbsItems(value: unknown): CommonBreadcrumbsItem[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value;
}

function hasItemTo(item: CommonBreadcrumbsItem): boolean {
  if (item.to === undefined || item.to === '') {
    return false;
  }

  return true;
}

const resolvedSize = computed<CommonBreadcrumbsSize>(() => {
  return resolveBreadcrumbsSize(props.size);
});

const resolvedLabel = computed<string>(() => {
  return resolveBreadcrumbsLabel(props.label);
});

const resolvedItems = computed<CommonBreadcrumbsItem[]>(() => {
  return resolveBreadcrumbsItems(props.items);
});

const separatorIconSize = computed<CommonIconSize>(() => {
  // Шеврон держится рядом с кеглем цепочки, а не с высотой кнопки.
  if (resolvedSize.value === 'xs' || resolvedSize.value === 'sm') {
    return 'xs';
  }

  if (resolvedSize.value === 'xl') {
    return 'md';
  }

  return 'sm';
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-breadcrumbs--size-${resolvedSize.value}`,
  ];
});

function isLastItem(index: number): boolean {
  return index === resolvedItems.value.length - 1;
}

function isItemLink(item: CommonBreadcrumbsItem, index: number): boolean {
  // Текущая страница остаётся текстом, даже если хост передал to.
  if (isLastItem(index)) {
    return false;
  }

  return hasItemTo(item);
}

function itemSlotName(item: CommonBreadcrumbsItem): `item-${string}` {
  return `item-${item.id}`;
}
</script>

<template>
  <nav
    class="common-breadcrumbs"
    :class="elementClass"
    :aria-label="resolvedLabel"
  >
    <ol
      class="common-breadcrumbs__list"
      role="list"
    >
      <li
        v-for="(item, index) in resolvedItems"
        :key="item.id"
        class="common-breadcrumbs__item"
        :aria-current="isLastItem(index) ? 'page' : undefined"
      >
        <slot
          :name="itemSlotName(item)"
          :item="item"
        >
          <CommonLink
            v-if="isItemLink(item, index)"
            class="common-breadcrumbs__link"
            :to="item.to"
            :underline="false"
            theme="transparent"
            :text="item.text"
          />
          <span
            v-else
            class="common-breadcrumbs__text"
            :class="{ 'common-breadcrumbs__current': isLastItem(index) }"
          >
            {{ item.text }}
          </span>
        </slot>
        <span
          v-if="!isLastItem(index)"
          class="common-breadcrumbs__separator"
          aria-hidden="true"
        >
          <slot name="separator">
            <CommonIcon
              name="chevron-right"
              :size="separatorIconSize"
            />
          </slot>
        </span>
      </li>
    </ol>
  </nav>
</template>

<style lang="scss">
@import './assets/styles/index.scss';

.common-breadcrumbs {
  $parent: &;

  box-sizing: border-box;
  color: var(--common-breadcrumbs-color);
  // Тот же стек, что у body: без запасных семейств браузер рисует свой шрифт, если jb не подключён.
  font-family: var(--common-font-family), Arial, Helvetica, sans-serif;

  &__list {
    display: flex;
    flex-flow: row wrap;
    align-items: center;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__item {
    display: inline-flex;
    flex-flow: row nowrap;
    align-items: center;
    min-width: 0;
    max-width: 100%;
  }

  &__link,
  &__text {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  &__text {
    color: var(--common-breadcrumbs-color);
  }

  &__current {
    font-weight: 500;
  }

  &__separator {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    color: var(--common-breadcrumbs-separator-color);
  }

  .common-link.common-breadcrumbs__link {
    color: var(--common-breadcrumbs-link-color);
    text-decoration-line: none;
    transition: color var(--common-transition);

    &:hover {
      color: var(--common-breadcrumbs-link-hover-color);
    }

    &:focus-visible {
      outline: 2px solid var(--common-color-ui-primary);
      outline-offset: 2px;
    }
  }

  // SIZES
  &--size-xs {
    font-size: .625rem;

    #{$parent}__item {
      gap: .25rem;
    }

    #{$parent}__list {
      gap: .25rem;
    }
  }

  &--size-sm {
    font-size: .75rem;

    #{$parent}__item {
      gap: .375rem;
    }

    #{$parent}__list {
      gap: .375rem;
    }
  }

  &--size-md {
    font-size: .875rem;

    #{$parent}__item {
      gap: .5rem;
    }

    #{$parent}__list {
      gap: .5rem;
    }
  }

  &--size-lg {
    font-size: 1rem;

    #{$parent}__item {
      gap: .5rem;
    }

    #{$parent}__list {
      gap: .5rem;
    }
  }

  &--size-xl {
    font-size: 1.125rem;

    #{$parent}__item {
      gap: .75rem;
    }

    #{$parent}__list {
      gap: .75rem;
    }
  }
}

@media (max-width: 768px) {
  .common-breadcrumbs {
    .common-breadcrumbs__link,
    .common-breadcrumbs__text {
      display: inline-flex;
      align-items: center;
      min-height: 2.5rem;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .common-breadcrumbs .common-link.common-breadcrumbs__link {
    transition: none;
  }
}

@media (forced-colors: active) {
  .common-breadcrumbs {
    color: CanvasText;

    .common-breadcrumbs__text,
    .common-breadcrumbs__separator {
      color: CanvasText;
    }

    .common-link.common-breadcrumbs__link {
      color: LinkText;

      &:hover {
        color: LinkText;
      }
    }
  }
}
</style>
