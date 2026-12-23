import type { VNode } from 'vue';
import type {
  CommonGlobalPropSize,
  CommonGlobalThemeForm,
  CommonGlobalThemePrimary,
  CommonGlobalThemeSecondary,
  CommonGlobalThemeTertiary,
  CommonGlobalThemeUnaccented,
} from '@/types/global-props';
import type { ItemId } from '@/common/types/item-id';

export type CommonRadioTheme =
  | CommonGlobalThemePrimary
  | CommonGlobalThemeSecondary
  | CommonGlobalThemeTertiary
  | CommonGlobalThemeUnaccented
  | CommonGlobalThemeForm;

export type CommonRadioOption<T extends ItemId = string> = {
  id: T;
  text: string;
  checked?: boolean;
  disabled?: boolean;
};

export type CommonRadioProps<T extends ItemId = string> = {
  id?: string;
  name?: string;
  label?: string;
  hint?: string;
  error?: boolean | null;
  errorText?: string;
  disabled?: boolean;
  required?: boolean;
  size?: CommonGlobalPropSize;
  theme?: CommonRadioTheme;
  options?: CommonRadioOption<T>[];
};

export type CommonRadioEmits<T extends ItemId = string> = {
  change: [value: T];
  input: [value: T];
};

export type CommonRadioSlots<T extends ItemId = string> = {
  [key: `radio-${string}`]: ((scope: {
    text: CommonRadioOption<T>['text'];
  }) => VNode[]) | undefined;
  label?: () => VNode[];
  hint?: () => VNode[];
  error?: () => VNode[];
};
