export type CommonListTags = 'ul' | 'ol';

export type CommonListOrderedType = '1' | 'a' | 'A' | 'i' | 'I';

export type CommonListItemType = {
  id: string;
  label: string;
  value?: number;
};

export type CommonListProps = {
  tag?: CommonListTags;
  marker?: string;
  noMarkers?: boolean;
  items?: CommonListItemType[];
  start?: number;
  reversed?: boolean;
  type?: CommonListOrderedType;
};

export type CommonListSlots = {
  [key: `list-item-${CommonListItemType['id']}`]: [data: CommonListItemType];
};
