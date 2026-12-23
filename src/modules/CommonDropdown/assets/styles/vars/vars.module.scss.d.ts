export type Styles = {
  'common-dropdown-background': string;
  'common-dropdown-color': string;
  'common-dropdown-border': string;
  'common-dropdown-border-radius': string;
  'common-dropdown-item-hover-background': string;
  'common-dropdown-danger-color': string;
  'common-dropdown-focus-color': string;
  'common-dropdown-dark-background': string;
  'common-dropdown-dark-color': string;
  'common-dropdown-dark-border': string;
  'common-dropdown-dark-item-hover-background': string;
  'common-dropdown-dark-danger-color': string;
  'common-dropdown-dark-focus-color': string;
  'common-dropdown-disabled-opacity': string;
  'common-dropdown-z-index': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
