import type { Props } from 'tippy.js';
import type { VNode } from 'vue';

export type CommonTooltipActions = {
  close?: (() => void);
};

export type CommonTooltipPlacement = Props['placement'];

export type CommonTooltipProps = {
  title?: string;
  visible?: boolean;
  placement?: CommonTooltipPlacement;
  disabled?: boolean;
  label?: string;
};

export type CommonTooltipTippyProps = Pick<
  Props,
  'placement'
  | 'offset'
  | 'interactive'
  | 'appendTo'
  | 'trigger'
>;

export type CommonTooltipSlots = {
  activator?: () => VNode[];
  default?: (scope: CommonTooltipActions) => VNode[];
};

export type CommonTooltipExpose = {
  show: () => void;
  hide: () => void;
};
