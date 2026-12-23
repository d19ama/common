import type { RouteLocationRaw } from 'vue-router';
import type { CommonGlobalPropSize } from '@/types';

export type CommonBreadcrumbsSize = CommonGlobalPropSize;

export type CommonBreadcrumbsItem = {
  id: string;
  text: string;
  to?: RouteLocationRaw;
};

export type CommonBreadcrumbsProps = {
  items?: CommonBreadcrumbsItem[];
  size?: CommonBreadcrumbsSize;
  label?: string;
};

export type CommonBreadcrumbsSlots = {
  [key: `item-${CommonBreadcrumbsItem['id']}`]: [item: CommonBreadcrumbsItem];
  separator?: [];
};
