import type { VNode } from 'vue';

export type CommonTransitionName = 'fade';

export type CommonTransitionMode = 'in-out' | 'out-in' | 'default';

export type CommonTransitionDuration = number | {
  enter: number;
  leave: number;
};

export type CommonTransitionProps = {
  name?: CommonTransitionName;
  appear?: boolean;
  mode?: CommonTransitionMode;
  duration?: CommonTransitionDuration;
  css?: boolean;
};

export type CommonTransitionSlots = {
  default?: () => VNode[];
};
