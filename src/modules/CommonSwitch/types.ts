import type {
  CommonGlobalPropSize,
  CommonGlobalThemeForm,
  CommonGlobalThemePrimary,
  CommonGlobalThemeSecondary,
  CommonGlobalThemeTertiary,
  CommonGlobalThemeUnaccented,
} from '@/types/global-props';

export type CommonSwitchTheme =
  | CommonGlobalThemePrimary
  | CommonGlobalThemeSecondary
  | CommonGlobalThemeTertiary
  | CommonGlobalThemeUnaccented
  | CommonGlobalThemeForm;

export type CommonSwitchProps = {
  id?: string;
  name?: string;
  text?: string;
  required?: boolean;
  disabled?: boolean;
  size?: CommonGlobalPropSize;
  theme?: CommonSwitchTheme;
};

export type CommonSwitchSlots = {
  default?: [];
};
