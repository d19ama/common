import type {
  CommonGlobalPropSize,
  CommonGlobalThemeForm,
  CommonGlobalThemePrimary,
  CommonGlobalThemeSecondary,
  CommonGlobalThemeTertiary,
  CommonGlobalThemeUnaccented,
} from '@/types/global-props';

/**
 * Модель допускает `null` и `undefined`: в UI они считаются снятым флажком.
 */
export type CommonCheckboxChecked = boolean | undefined | null;

export type CommonCheckboxTheme =
  | CommonGlobalThemePrimary
  | CommonGlobalThemeSecondary
  | CommonGlobalThemeTertiary
  | CommonGlobalThemeUnaccented
  | CommonGlobalThemeForm;

export type CommonCheckboxProps = {
  id?: string;
  name?: string;
  value?: string;
  text?: string;
  required?: boolean;
  disabled?: boolean;
  indeterminate?: boolean;
  size?: CommonGlobalPropSize;
  theme?: CommonCheckboxTheme;
};

export type CommonCheckboxSlots = {
  default?: [];
};
