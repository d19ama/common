<script lang="ts" setup>
import {
  computed,
  onMounted,
  ref,
} from 'vue';
import type {
  CommonIconProps,
  CommonIconSize,
  CommonIconTheme,
} from './types';
import {
  COMMON_ICON_SPRITE_ID,
  COMMON_ICON_SPRITE_MARKUP,
  claimCommonIconSpriteRender,
  ensureCommonIconSprite,
  getCommonIconSpriteInnerMarkup,
  hasCommonIconSpriteInDocument,
  isCommonIconHydrating,
  resolveCommonIconSymbolHref,
} from './sprite';
import type { HTMLElementClass } from '@/types';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';

const props = withDefaults(defineProps<CommonIconProps>(), {
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
  theme: undefined,
  label: undefined,
});

const spriteElement = ref<HTMLElement | null>(null);

function resolveIconSize(value: unknown): CommonIconSize {
  if (
    value === 'xs'
    || value === 'sm'
    || value === 'md'
    || value === 'lg'
    || value === 'xl'
  ) {
    return value;
  }

  return COMMON_GLOBAL_PROP_SIZE_DEFAULT;
}

function resolveIconTheme(value: unknown): CommonIconTheme | undefined {
  if (
    value === 'primary'
    || value === 'secondary'
    || value === 'tertiary'
    || value === 'unaccented'
    || value === 'transparent'
  ) {
    return value;
  }

  return undefined;
}

const claimedSpriteRender = claimCommonIconSpriteRender();
const shouldRenderSpriteInTree = claimedSpriteRender && (
  typeof document === 'undefined'
  || isCommonIconHydrating()
  || hasCommonIconSpriteInDocument()
);

if (typeof document !== 'undefined' && !shouldRenderSpriteInTree) {
  // Клиент без SSR кладёт спрайт в документ до первой отрисовки `<use>`.
  ensureCommonIconSprite();
}

const resolvedSize = computed<CommonIconSize>(() => {
  return resolveIconSize(props.size);
});

const resolvedTheme = computed<CommonIconTheme | undefined>(() => {
  return resolveIconTheme(props.theme);
});

const accessibleLabel = computed<string | undefined>(() => {
  if (!props.label) {
    return undefined;
  }

  return props.label;
});

const isDecorative = computed<boolean>(() => {
  return !accessibleLabel.value;
});

const symbolHref = computed<string>(() => {
  return resolveCommonIconSymbolHref(props.name);
});

const spriteInnerMarkup = getCommonIconSpriteInnerMarkup();

const elementClass = computed<HTMLElementClass>(() => {
  const classes = [
    `common-icon--size-${resolvedSize.value}`,
  ];

  if (resolvedTheme.value) {
    classes.push(`common-icon--theme-${resolvedTheme.value}`);
  }

  return classes;
});

onMounted(() => {
  const spriteNode = spriteElement.value;
  const spriteLivesInTree = Boolean(spriteNode
    && spriteNode.id === COMMON_ICON_SPRITE_ID
    && spriteNode.parentElement !== document.body);

  if (spriteLivesInTree && spriteNode) {
    // Спрайт SSR остаётся в body: размонтирование первой иконки его не снимает.
    document.body.insertAdjacentHTML('afterbegin', COMMON_ICON_SPRITE_MARKUP);
    spriteNode.removeAttribute('id');
    spriteNode.setAttribute('hidden', '');

    return;
  }

  ensureCommonIconSprite();
});
</script>

<template>
  <svg
    v-if="shouldRenderSpriteInTree"
    :id="COMMON_ICON_SPRITE_ID"
    ref="spriteElement"
    class="common-icon-sprite"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
    v-html="spriteInnerMarkup"
  />
  <svg
    class="common-icon"
    :class="elementClass"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    :aria-hidden="isDecorative ? 'true' : undefined"
    :role="isDecorative ? undefined : 'img'"
    :aria-label="accessibleLabel"
    focusable="false"
  >
    <use
      class="common-icon__symbol"
      :href="symbolHref"
    />
  </svg>
</template>

<style lang="scss">
@import './assets/styles/index.scss';

.common-icon-sprite {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
}

.common-icon {
  display: inline-block;
  flex-shrink: 0;
  color: currentColor;
  fill: currentColor;
  vertical-align: middle;

  &__symbol {
    fill: currentColor;
  }

  &--size-xs {
    width: var(--common-icon-size-xs);
    height: var(--common-icon-size-xs);
  }

  &--size-sm {
    width: var(--common-icon-size-sm);
    height: var(--common-icon-size-sm);
  }

  &--size-md {
    width: var(--common-icon-size-md);
    height: var(--common-icon-size-md);
  }

  &--size-lg {
    width: var(--common-icon-size-lg);
    height: var(--common-icon-size-lg);
  }

  &--size-xl {
    width: var(--common-icon-size-xl);
    height: var(--common-icon-size-xl);
  }

  &--theme-primary {
    color: var(--common-color-primary-light);
  }

  &--theme-secondary {
    color: var(--common-color-secondary-light);
  }

  &--theme-tertiary {
    color: var(--common-color-tertiary-light);
  }

  &--theme-unaccented {
    color: var(--common-color-unaccented-medium);
  }

  &--theme-transparent {
    color: var(--common-color-main);
  }

  &:focus-visible {
    outline: .125rem solid var(--common-color-ui-primary);
    outline-offset: .125rem;
  }
}

@media (forced-colors: active) {
  .common-icon {
    color: CanvasText;
    fill: CanvasText;
  }
}
</style>
