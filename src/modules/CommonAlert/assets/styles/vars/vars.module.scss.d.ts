export type Styles = {
  'common-alert-border-width': string;
  'common-alert-background': string;
  'common-alert-info-background': string;
  'common-alert-info-border': string;
  'common-alert-info-color': string;
  'common-alert-success-background': string;
  'common-alert-success-border': string;
  'common-alert-success-color': string;
  'common-alert-warning-background': string;
  'common-alert-warning-border': string;
  'common-alert-warning-color': string;
  'common-alert-error-background': string;
  'common-alert-error-border': string;
  'common-alert-error-color': string;
  'common-alert-error-veil': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
