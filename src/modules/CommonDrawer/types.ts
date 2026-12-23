import type { CommonGlobalPropSize } from '@/types';

export type CommonDrawerSize = CommonGlobalPropSize;

export type CommonDrawerPlacement = 'left' | 'right' | 'bottom';

export type CommonDrawerProps = {
  title?: string;
  placement?: CommonDrawerPlacement;
  size?: CommonDrawerSize;
  appendTo?: string;
  close?: () => void;
  important?: boolean;
};

export type CommonDrawerSlots = {
  'header'?: [];
  'default'?: [];
  'footer'?: [props: {
    close: () => void;
  }];
  'close'?: [props: {
    close: () => void;
  }];
  'close-icon'?: [];
};
