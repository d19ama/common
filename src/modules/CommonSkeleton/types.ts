import type { CommonGlobalPropSize } from '@/types';

export type CommonSkeletonVariant = 'text' | 'rect' | 'circle';

export type CommonSkeletonSize = CommonGlobalPropSize;

export type CommonSkeletonProps = {
  variant?: CommonSkeletonVariant;
  size?: CommonSkeletonSize;
  width?: string;
  height?: string;
  animated?: boolean;
  lines?: number;
};

export type CommonSkeletonGroupSlots = {
  default?: [];
};
