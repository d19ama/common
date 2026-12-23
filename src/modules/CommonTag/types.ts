import type {
  CommonGlobalPropSize,
  CommonGlobalPropTextStyle,
  CommonGlobalPropTheme,
  CommonGlobalPropThemeStyle,
} from '@/types';

export type CommonTagProps = {
  id: string;
  text?: string;
  size?: CommonGlobalPropSize;
  theme?: CommonGlobalPropTheme;
  themeStyle?: CommonGlobalPropThemeStyle;
  textStyle?: CommonGlobalPropTextStyle;
  backgroundColor?: string;
  textColor?: string;
  clickable?: boolean;
  removable?: boolean;
};

export type CommonTagEmits = {
  'click': [id: CommonTagProps['id']];
  'remove:tag': [id: CommonTagProps['id']];
};

export type CommonTagSlots = {
  'default': [];
  'remove-icon': [];
};
