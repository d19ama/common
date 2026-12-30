import type { VNode } from 'vue';
import type { CommonGlobalPropSize } from '@/types';

export type CommonTabsSize = CommonGlobalPropSize;

export type CommonTabsItem<T extends string = string> = {
  id: T;
  label?: string;
  active: boolean;
  disabled?: boolean;
  align?: 'left' | 'right';
  panelId?: string;
};

export type CommonTabsProps<T extends string = string> = {
  activeTab?: CommonTabsItem<T>;
  tabs: CommonTabsItem<T>[];
  label?: string;
  size?: CommonTabsSize;
};

export type CommonTabsEmits<T extends string = string> = {
  'change:tab': [value: T];
  'update:tabs': [value: CommonTabsItem<T>[]];
};

export type CommonTabsSlots = Partial<{
  [key: `tab-${string}`]: (scope: {
    text?: string;
  }) => VNode[];
}> & Partial<{
  [key: `panel-${string}`]: (scope: {
    id: string;
    text?: string;
  }) => VNode[];
}>;
