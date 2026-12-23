export type Styles = {
  'common-breadcrumbs-color': string;
  'common-breadcrumbs-link-color': string;
  'common-breadcrumbs-link-hover-color': string;
  'common-breadcrumbs-separator-color': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
