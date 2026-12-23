export type CommonImageObjectFit =
  | 'fill'
  | 'contain'
  | 'cover'
  | 'none'
  | 'scale-down';

export type CommonImageLoading = 'eager' | 'lazy';

export type CommonImageDecoding = 'sync' | 'async' | 'auto';

export type CommonImageFetchPriority = 'high' | 'low' | 'auto';

export type CommonImageCrossOrigin = 'anonymous' | 'use-credentials';

export type CommonImageReferrerPolicy =
  | ''
  | 'no-referrer'
  | 'no-referrer-when-downgrade'
  | 'origin'
  | 'origin-when-cross-origin'
  | 'same-origin'
  | 'strict-origin'
  | 'strict-origin-when-cross-origin'
  | 'unsafe-url';

export type CommonImageProps = {
  src?: string;
  alt?: string;
  flat?: boolean;
  objectFit?: CommonImageObjectFit;
  srcset?: string;
  sizes?: string;
  loading?: CommonImageLoading;
  decoding?: CommonImageDecoding;
  width?: number | string;
  height?: number | string;
  fetchPriority?: CommonImageFetchPriority;
  crossorigin?: CommonImageCrossOrigin;
  referrerPolicy?: CommonImageReferrerPolicy;
};

export type CommonImageEmits = {
  load: [];
  error: [];
};

export type CommonImageSlots = {
  'no-image': [];
};
