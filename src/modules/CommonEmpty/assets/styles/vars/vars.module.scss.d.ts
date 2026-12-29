export type Styles = {
  'common-empty-color': string;
  'common-empty-text-color': string;
  'common-empty-icon-color': string;
  'common-empty-inverted-color': string;
  'common-empty-inverted-text-color': string;
  'common-empty-inverted-icon-color': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
