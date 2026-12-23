export type Styles = {
  'common-toast-background': string;
  'common-toast-border-width': string;
  'common-toast-shadow': string;
  'common-toast-info-border': string;
  'common-toast-info-color': string;
  'common-toast-success-border': string;
  'common-toast-success-color': string;
  'common-toast-warning-border': string;
  'common-toast-warning-color': string;
  'common-toast-error-border': string;
  'common-toast-error-color': string;
  'common-toast-focus-color': string;
  'common-toast-z-index': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
