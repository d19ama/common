import {
  type App,
  getCurrentInstance,
} from 'vue';
import {
  COMMON_ICON_SPRITE_ID,
  COMMON_ICON_SPRITE_MARKUP,
} from './sprite.generated';

export {
  COMMON_ICON_SPRITE_ID,
  COMMON_ICON_SPRITE_MARKUP,
};

const claimedApps = new WeakSet<App>();

type CommonIconInstance = {
  appContext: {
    app: App;
  };
  isHydrating?: boolean;
};

function getCommonIconInstance(): CommonIconInstance | null {
  return getCurrentInstance() as CommonIconInstance | null;
}

export function claimCommonIconSpriteRender(): boolean {
  const app = getCommonIconInstance()?.appContext.app;

  if (!app) {
    return true;
  }

  if (claimedApps.has(app)) {
    return false;
  }

  claimedApps.add(app);

  return true;
}

export function isCommonIconHydrating(): boolean {
  return Boolean(getCommonIconInstance()?.isHydrating);
}

export function hasCommonIconSpriteInDocument(): boolean {
  if (typeof document === 'undefined') {
    return false;
  }

  return Boolean(document.getElementById(COMMON_ICON_SPRITE_ID));
}

export function ensureCommonIconSprite(): void {
  if (typeof document === 'undefined') {
    return;
  }

  if (document.getElementById(COMMON_ICON_SPRITE_ID)) {
    return;
  }

  const host = document.body ?? document.documentElement;

  host.insertAdjacentHTML('afterbegin', COMMON_ICON_SPRITE_MARKUP);
}

export function resolveCommonIconSymbolHref(name: string): string {
  return `#common-icon-${name}`;
}

export function getCommonIconSpriteInnerMarkup(): string {
  return COMMON_ICON_SPRITE_MARKUP
    .replace(/^<svg\b[^>]*>/, '')
    .replace(/<\/svg>$/, '');
}
