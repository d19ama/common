<script setup lang="ts" generic="T extends object">
import {
  type StyleValue,
  computed,
  useAttrs,
} from 'vue';
import type {
  CommonTableHeader,
  CommonTableHeaderScope,
  CommonTableProps,
  CommonTableSlots,
} from './types';
import type { HTMLElementClass } from '@/types';
import { useComponentId } from '@/common/composables';

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(defineProps<CommonTableProps<T>>(), {
  rows: () => [],
  headers: () => [],
  hideHeader: false,
  caption: '',
});

const slots = defineSlots<CommonTableSlots<T>>();

const attrs = useAttrs();

// Стабильный id подписи: aria-labelledby должен совпасть на сервере и после гидратации.
const captionId = useComponentId('common-table-caption');

const hasCaptionContent = computed<boolean>(() => {
  return Boolean(props.caption) || Boolean(slots.caption);
});

const hasHostAccessibleName = computed<boolean>(() => {
  return Boolean(attrs['aria-label'] || attrs['aria-labelledby']);
});

const showCaption = computed<boolean>(() => {
  return hasCaptionContent.value || !hasHostAccessibleName.value;
});

const isFallbackCaption = computed<boolean>(() => {
  return showCaption.value && !hasCaptionContent.value;
});

const captionClass = computed<HTMLElementClass>(() => {
  return {
    'common-table__caption--hidden': isFallbackCaption.value,
  };
});

const hasColumnWidth = computed<boolean>(() => {
  return props.headers.some((header) => {
    return Boolean(header.width);
  });
});

const tableClass = computed<HTMLElementClass>(() => {
  return {
    'common-table__content--fixed': hasColumnWidth.value,
  };
});

const theadClass = computed<HTMLElementClass>(() => {
  return {
    'common-table__thead--hidden': props.hideHeader,
  };
});

const isEmpty = computed<boolean>(() => {
  return props.rows.length === 0;
});

const emptyColspan = computed<number>(() => {
  return Math.max(props.headers.length, 1);
});

const tableAttrs = computed<Record<string, unknown>>(() => {
  const rest: Record<string, unknown> = {
    ...attrs,
  };

  delete rest.class;
  delete rest.style;

  return rest;
});

const wrapperLabelledBy = computed<string | undefined>(() => {
  if (showCaption.value) {
    return captionId;
  }

  const labelledBy = attrs['aria-labelledby'];

  if (typeof labelledBy === 'string' && labelledBy) {
    return labelledBy;
  }

  return undefined;
});

const wrapperAriaLabel = computed<string | undefined>(() => {
  if (wrapperLabelledBy.value) {
    return undefined;
  }

  const hostLabel = attrs['aria-label'];

  if (typeof hostLabel === 'string' && hostLabel) {
    return hostLabel;
  }

  return undefined;
});

function headerScope(header: CommonTableHeader<T>): CommonTableHeaderScope {
  return header.scope ?? 'col';
}

function isRowHeader(header: CommonTableHeader<T>): boolean {
  return headerScope(header) === 'row';
}

function cellWidth(cell: CommonTableHeader<T>): StyleValue {
  if (!cell.width) {
    return {};
  }

  return {
    width: cell.width,
  };
}
</script>

<template>
  <div
    class="common-table"
    :class="attrs.class"
    :style="attrs.style"
    tabindex="0"
    :aria-labelledby="wrapperLabelledBy"
    :aria-label="wrapperAriaLabel"
  >
    <table
      v-bind="tableAttrs"
      class="common-table__content"
      :class="tableClass"
    >
      <caption
        v-if="showCaption"
        :id="captionId"
        class="common-table__caption"
        :class="captionClass"
      >
        <slot name="caption">
          {{ props.caption || 'Таблица' }}
        </slot>
      </caption>
      <colgroup>
        <col
          v-for="cell in props.headers"
          :key="cell.id"
          :style="cellWidth(cell)"
        >
      </colgroup>
      <thead
        class="common-table__thead"
        :class="theadClass"
      >
        <tr class="common-table__tr">
          <th
            v-for="cell in props.headers"
            :key="cell.id"
            scope="col"
            :style="cellWidth(cell)"
            class="common-table__th"
          >
            <slot
              :name="`th-${String(cell.name)}`"
              :data="cell"
            >
              {{ cell.label }}
            </slot>
          </th>
        </tr>
      </thead>
      <tbody class="common-table__tbody">
        <tr
          v-if="isEmpty && slots.empty"
          class="common-table__tr"
        >
          <td
            class="common-table__td common-table__td--empty"
            :colspan="emptyColspan"
          >
            <slot name="empty" />
          </td>
        </tr>
        <tr
          v-for="row in props.rows"
          :key="row.id"
          class="common-table__tr"
        >
          <template
            v-for="cell in props.headers"
            :key="cell.id"
          >
            <th
              v-if="isRowHeader(cell)"
              scope="row"
              class="common-table__th common-table__th--row"
              :style="cellWidth(cell)"
            >
              <slot
                :name="`td-${String(cell.name)}`"
                :data="row.data"
              >
                {{ row.data[cell.name] }}
              </slot>
            </th>
            <td
              v-else
              class="common-table__td"
              :style="cellWidth(cell)"
            >
              <slot
                :name="`td-${String(cell.name)}`"
                :data="row.data"
              >
                {{ row.data[cell.name] }}
              </slot>
            </td>
          </template>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style lang="scss">
.common-table {
  position: relative;
  overflow-x: auto;
  border: 1px solid var(--common-color-ui-primary);

  &:focus-visible {
    outline: 2px solid var(--common-color-ui-primary);
    outline-offset: 2px;
  }

  &__content {
    width: 100%;
    border-collapse: collapse;
    font: inherit;

    &--fixed {
      table-layout: fixed;
    }
  }

  &__caption {
    padding: .5rem;
    text-align: left;
    caption-side: top;

    &--hidden {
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
  }

  &__thead {
    border-bottom: 1px solid var(--common-color-ui-primary);

    &--hidden {
      border: 0;

      .common-table__th {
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
    }
  }

  &__th,
  &__td {
    padding: .5rem;
    overflow-wrap: anywhere;
  }

  &__th {
    text-align: left;
    font-weight: 600;

    &--row {
      vertical-align: top;
    }
  }

  &__td {
    vertical-align: top;

    &--empty {
      text-align: left;
    }
  }
}
</style>
