import type {
  CommonGlobalPropSize,
  CommonGlobalPropTheme,
} from '@/types';

export type CommonCardTag = 'article' | 'div';

export type CommonCardSize = CommonGlobalPropSize;

export type CommonCardTheme = CommonGlobalPropTheme;

export type CommonCardThemeStyle = 'shadow' | 'outline';

export type CommonCardProps = {
  tag?: CommonCardTag;
  size?: CommonCardSize;
  theme?: CommonCardTheme;
  themeStyle?: CommonCardThemeStyle;
};

export type CommonCardSlots = {
  media?: [];
  header?: [];
  default?: [];
  footer?: [];
  actions?: [];
};
