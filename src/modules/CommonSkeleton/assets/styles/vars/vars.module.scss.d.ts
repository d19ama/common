export type Styles = {
  'common-skeleton-background': string;
  'common-skeleton-highlight': string;
  'common-skeleton-duration': string;
  'common-skeleton-text-radius': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
