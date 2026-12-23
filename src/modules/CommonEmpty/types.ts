import type { CommonIconName } from '../CommonIcon';
import type { CommonGlobalPropSize } from '@/types';

export type CommonEmptySize = CommonGlobalPropSize;

export type CommonEmptyProps = {
  title?: string;
  text?: string;
  icon?: CommonIconName;
  size?: CommonEmptySize;
};

export type CommonEmptySlots = {
  icon?: [];
  title?: [];
  default?: [];
  actions?: [];
};
