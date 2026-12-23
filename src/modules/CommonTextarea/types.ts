import type {
  InputBaseProps,
  InputBaseSlots,
} from '@/common/components/InputBase';

export type CommonTextareaProps = InputBaseProps
  & {
    id?: string;
    name?: string;
    resize?: boolean;
    enableCounter?: boolean;
    autocomplete?: string;
    rows?: number;
  };

export type CommonTextareaEmits = {
  blur: [];
  focus: [];
  input: [value: string];
  change: [value: string];
};

export type CommonTextareaSlots = InputBaseSlots;
