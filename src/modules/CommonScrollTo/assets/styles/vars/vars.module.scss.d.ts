export type Styles = {
  'common-scroll-to-z-index': string;
  'common-scroll-to-offset': string;
  'common-scroll-to-shadow': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
