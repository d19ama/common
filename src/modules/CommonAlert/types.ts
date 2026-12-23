import type { CommonGlobalPropSize } from '@/types';

export type CommonAlertStatus = 'info' | 'success' | 'warning' | 'error';

export type CommonAlertSize = CommonGlobalPropSize;

export type CommonAlertProps = {
  title?: string;
  text?: string;
  status?: CommonAlertStatus;
  size?: CommonAlertSize;
  closable?: boolean;
  fill?: boolean;
  backgroundColor?: string;
  borderColor?: string;
  textColor?: string;
};

export type CommonAlertEmits = {
  close: [];
};

export type CommonAlertSlots = {
  default?: [];
  title?: [];
  icon?: [];
  actions?: [];
  close?: [props: {
    close: () => void;
  }];
};
