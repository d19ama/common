export type Styles = {
  'common-icon-size-xs': string;
  'common-icon-size-sm': string;
  'common-icon-size-md': string;
  'common-icon-size-lg': string;
  'common-icon-size-xl': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
