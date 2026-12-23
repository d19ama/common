export type Styles = {
  'common-drawer-overlay-background': string;
  'common-drawer-overlay-backdrop-filter': string;
  'common-drawer-container-background': string;
  'common-drawer-border': string;
  'common-drawer-shadow': string;
  'common-drawer-focus-color': string;
  'common-drawer-z-index': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
