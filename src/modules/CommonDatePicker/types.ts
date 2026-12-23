import type { VueDatePickerProps } from '@vuepic/vue-datepicker';
import type {
  InputBaseProps,
  InputBaseSlots,
} from '@/common/components/InputBase';

export type CommonDatePickerModel =
  | Date
  | Date[]
  | number
  | number[]
  | string
  | string[]
  | null;

export type CommonDatePickerProps = InputBaseProps
  & {
    id?: string;
    name?: string;
    range?: VueDatePickerProps['range'];
    format?: VueDatePickerProps['format'];
    minDate?: VueDatePickerProps['minDate'];
    maxDate?: VueDatePickerProps['maxDate'];
    position?: VueDatePickerProps['position'];
    autoApply?: VueDatePickerProps['autoApply'];
    modelType?: VueDatePickerProps['modelType'];
    yearPicker?: VueDatePickerProps['yearPicker'];
    monthPicker?: VueDatePickerProps['monthPicker'];
    enableTimePicker?: VueDatePickerProps['enableTimePicker'];
    locale?: VueDatePickerProps['locale'];
    textInput?: VueDatePickerProps['textInput'];
    clearable?: VueDatePickerProps['clearable'];
    readonly?: VueDatePickerProps['readonly'];
    autocomplete?: VueDatePickerProps['autocomplete'];
    selectText?: VueDatePickerProps['selectText'];
    cancelText?: VueDatePickerProps['cancelText'];
    ariaLabels?: VueDatePickerProps['ariaLabels'];
  };

export type CommonDatePickerEmits = {
  blur: [];
  focus: [];
  cleared: [];
};

export type CommonDatePickerSlots = InputBaseSlots;
