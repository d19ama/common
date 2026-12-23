import type { CommonIconName } from './names';
import type {
  CommonGlobalPropSize,
  CommonGlobalPropTheme,
} from '@/types';

export type { CommonIconName };

export type CommonIconSize = CommonGlobalPropSize;

export type CommonIconTheme = CommonGlobalPropTheme;

export type CommonIconProps = {
  name: CommonIconName;
  size?: CommonIconSize;
  theme?: CommonIconTheme;
  label?: string;
};
