export type Styles = {
  'common-card-border-width': string;
  'common-card-background': string;
  'common-card-background-muted': string;
  'common-card-border': string;
  'common-card-color': string;
  'common-card-shadow': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
