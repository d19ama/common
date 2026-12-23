import type { CommonGlobalPropSize } from '@/types';

export type CommonToastStatus = 'info' | 'success' | 'warning' | 'error';

export type CommonToastSize = CommonGlobalPropSize;

export type CommonToastPlacement = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';

export type CommonToastMessage = {
  id: string;
  title: string;
  text: string;
  status: CommonToastStatus;
  duration: number;
  closable: boolean;
};

export type CommonToastShowOptions = {
  id?: string;
  title?: string;
  text?: string;
  status?: CommonToastStatus;
  duration?: number;
  closable?: boolean;
};

export type CommonToastProps = {
  placement?: CommonToastPlacement;
  size?: CommonToastSize;
};

export type CommonToastSlots = {
  item?: [props: {
    toast: CommonToastMessage;
    close: () => void;
  }];
};
