import type { VNode } from 'vue';
import type { CommonListProps } from '../../';

export type CommonListItemProps = Omit<CommonListProps, 'items' | 'start' | 'reversed' | 'type'>
  & {
    marker?: string;
    value?: number;
  };

export type CommonListItemSlots = {
  default?: () => VNode[];
};
