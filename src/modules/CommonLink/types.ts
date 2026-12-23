import type { RouteLocationRaw } from 'vue-router';
import type { CommonGlobalPropTheme } from '@/types';

export type CommonLinkTheme = CommonGlobalPropTheme;

export type CommonLinkBlank = '_blank' | '_self';

export type CommonLinkProps = {
  to?: RouteLocationRaw;
  text?: string;
  prevent?: boolean;
  underline?: boolean;
  lineThrough?: boolean;
  theme?: CommonLinkTheme;
  target?: CommonLinkBlank;
  rel?: string;
};

export type CommonLinkSlots = {
  default?: [];
};
