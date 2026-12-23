import type { VNode } from 'vue';

export type CommonTableHeaderWidth = `${string}${'px' | '%'}`;

export type CommonTableHeaderScope = 'col' | 'row';

export type CommonTableHeader<T> = {
  id: string;
  name: keyof T;
  label: string;
  width?: CommonTableHeaderWidth;
  scope?: CommonTableHeaderScope;
};

export type CommonTableRow<T> = {
  id: string;
  data: T;
};

export type CommonTableProps<T> = {
  headers: CommonTableHeader<T>[];
  rows: CommonTableRow<T>[];
  hideHeader?: boolean;
  caption?: string;
};

export type CommonTableSlots<T> = {
  caption?: () => VNode[];
  empty?: () => VNode[];
  [key: `th-${string}`]: (scope: {
    data: CommonTableHeader<T>;
  }) => VNode[];
  [key: `td-${string}`]: (scope: {
    data: T;
  }) => VNode[];
};
