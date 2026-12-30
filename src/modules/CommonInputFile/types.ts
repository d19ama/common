import type { VNode } from 'vue';
import type {
  InputBaseProps,
  InputBaseSlots,
} from '@/common/components/InputBase';

export type CommonInputFileType = 'base64' | 'file';

export type CommonInputFileAcceptType = 'image' | 'json';

export type CommonInputFileProps = InputBaseProps
  & {
    id?: string;
    name?: string;
    multiple?: boolean;
    accept?: string;
    acceptSize?: number;
    buttonText?: string;
    compact?: boolean;
    type?: CommonInputFileType;
    acceptType?: CommonInputFileAcceptType;
  };

export type CommonInputFileEmits = {
  'update:file': [value: File];
  'update:files': [value: File[]];
  'update:base64': [value: string];
  'update:base64s': [value: string[]];
};

export type CommonInputFileSlots = InputBaseSlots
  & {
    file?: (scope: {
      file?: File;
      files?: File[];
    }) => VNode[];
    button?: () => VNode[];
  };
