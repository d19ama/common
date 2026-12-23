export type Styles = {
  'common-empty-color': string;
  'common-empty-text-color': string;
  'common-empty-icon-color': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
