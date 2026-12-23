import type { VNode } from 'vue';
import type { CommonIconName } from '../CommonIcon';
import type { CommonGlobalPropSize } from '@/types';

export type CommonDropdownSize = CommonGlobalPropSize;

export type CommonDropdownPlacement = 'auto' | 'below' | 'above';

export type CommonDropdownTrigger = 'click' | 'contextmenu' | 'both';

export type CommonDropdownTheme = 'light' | 'dark';

export type CommonDropdownItem = {
  id: string;
  text: string;
  disabled?: boolean;
  icon?: CommonIconName;
  danger?: boolean;
};

export type CommonDropdownProps = {
  items?: CommonDropdownItem[];
  size?: CommonDropdownSize;
  placement?: CommonDropdownPlacement;
  disabled?: boolean;
  trigger?: CommonDropdownTrigger;
  theme?: CommonDropdownTheme;
  label?: string;
};

export type CommonDropdownEmits = {
  select: [id: string];
};

export type CommonDropdownSlots = {
  activator?: (scope: {
    opened: boolean;
  }) => VNode[];
  [key: `item-${CommonDropdownItem['id']}`]: (scope: {
    item: CommonDropdownItem;
  }) => VNode[];
  prepend?: () => VNode[];
  append?: () => VNode[];
};
