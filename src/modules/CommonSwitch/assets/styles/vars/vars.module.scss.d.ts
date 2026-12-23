export type Styles = {
  'common-switch-track-background': string;
  'common-switch-track-veil': string;
  'common-switch-track-border': string;
  'common-switch-track-checked-background': string;
  'common-switch-thumb-background': string;
  'common-switch-thumb-border': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
