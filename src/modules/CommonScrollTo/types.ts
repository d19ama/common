import type { VNode } from 'vue';
import type { CommonIconName } from '../CommonIcon';
import type {
  CommonButtonTextStyle,
  CommonButtonTheme,
} from '../CommonButton';
import type {
  CommonGlobalPropSize,
  CommonGlobalPropThemeStyle,
} from '@/types';

export type CommonScrollToSize = CommonGlobalPropSize;

export type CommonScrollToTheme = CommonButtonTheme;

export type CommonScrollToThemeStyle = CommonGlobalPropThemeStyle;

export type CommonScrollToTextStyle = CommonButtonTextStyle;

export type CommonScrollToDirection = 'top' | 'bottom' | 'left' | 'right';

export type CommonScrollToTarget =
  | string
  | HTMLElement
  | Window
  | null;

export type CommonScrollToProps = {
  text?: string;
  label?: string;
  icon?: CommonIconName;
  direction?: CommonScrollToDirection;
  size?: CommonScrollToSize;
  theme?: CommonScrollToTheme;
  themeStyle?: CommonScrollToThemeStyle;
  textStyle?: CommonScrollToTextStyle;
  threshold?: number;
  target?: CommonScrollToTarget;
  appendTo?: string;
  disabled?: boolean;
  backgroundColor?: string;
  borderColor?: string;
  textColor?: string;
};

export type CommonScrollToEmits = {
  click: [event: Event];
};

export type CommonScrollToSlots = {
  default?: () => VNode[];
  icon?: () => VNode[];
};
