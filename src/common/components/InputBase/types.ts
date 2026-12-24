import type { VNode } from 'vue';
import type { BaseValidation } from '@vuelidate/core';
import type { CommonGlobalPropSize } from '@/types';

export type InputBaseProps = {
  label?: string;
  hint?: string;
  maxLength?: number;
  error?: boolean | null;
  disabled?: boolean;
  required?: boolean;
  errorText?: string;
  placeholder?: string;
  size?: CommonGlobalPropSize;
  validation?: BaseValidation;
};

export type InputBaseSlots = {
  hint?: () => VNode[];
  label?: () => VNode[];
  error?: () => VNode[];
  default?: (props: { describedBy?: string }) => VNode[];
};
