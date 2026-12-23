<script lang="ts" setup>
import {
  computed,
  resolveComponent,
} from 'vue';
import type { RouteLocationRaw } from 'vue-router';
import type {
  CommonLinkBlank,
  CommonLinkProps,
  CommonLinkSlots,
} from './types';
import type { HTMLElementClass } from '@/types';
import { COMMON_GLOBAL_PROP_THEME_DEFAULT } from '@/constants/global-props';

defineOptions({
  inheritAttrs: false,
});

const props = withDefaults(defineProps<CommonLinkProps>(), {
  to: '',
  text: '',
  prevent: false,
  underline: true,
  lineThrough: false,
  theme: COMMON_GLOBAL_PROP_THEME_DEFAULT,
});

defineSlots<CommonLinkSlots>();

const RouterLink = resolveComponent('RouterLink');

const URL_SCHEME_PATTERN = /^[a-z][a-z\d+.-]*:/i;
const DANGEROUS_SCHEME_PATTERN = /^(javascript|data|vbscript):/i;
const WEB_URL_PATTERN = /^(https?:)?\/\//i;

function getLinkToString(to: RouteLocationRaw): string | undefined {
  if (typeof to !== 'string') {
    return undefined;
  }

  return to.trim();
}

function isDangerousHref(value: string): boolean {
  return DANGEROUS_SCHEME_PATTERN.test(value);
}

function isNativeHref(value: string): boolean {
  if (!value || isDangerousHref(value)) {
    return false;
  }

  return URL_SCHEME_PATTERN.test(value) || value.startsWith('//');
}

function isWebUrl(value: string): boolean {
  return WEB_URL_PATTERN.test(value);
}

const linkToString = computed<string | undefined>(() => {
  return getLinkToString(props.to);
});

const isDangerousLink = computed<boolean>(() => {
  return linkToString.value !== undefined
    && isDangerousHref(linkToString.value);
});

const nativeHref = computed<string | undefined>(() => {
  const value = linkToString.value;

  if (value === undefined || !isNativeHref(value)) {
    return undefined;
  }

  return value;
});

const isAnchor = computed<boolean>(() => {
  return nativeHref.value !== undefined || isDangerousLink.value;
});

const linkTarget = computed<CommonLinkBlank | undefined>(() => {
  if (props.target !== undefined) {
    return props.target;
  }

  if (nativeHref.value !== undefined && isWebUrl(nativeHref.value)) {
    return '_blank';
  }

  return undefined;
});

const linkRel = computed<string | undefined>(() => {
  if (props.rel !== undefined) {
    return props.rel;
  }

  if (linkTarget.value === '_blank') {
    return 'noopener noreferrer';
  }

  return undefined;
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    'common-link',
    `common-link--theme-${props.theme}`,
    {
      'common-link--underline': props.underline,
      'common-link--line-through': props.lineThrough,
    },
  ];
});

function onClick(event: MouseEvent): void {
  if (!props.prevent) {
    return;
  }

  event.preventDefault();
}
</script>

<template>
  <a
    v-if="isAnchor"
    v-bind="$attrs"
    :class="elementClass"
    :href="nativeHref"
    :target="linkTarget"
    :rel="linkRel"
    @click="onClick"
  >
    <slot>
      {{ props.text }}
    </slot>
  </a>
  <RouterLink
    v-else
    v-bind="$attrs"
    :class="elementClass"
    :to="props.to"
    :target="linkTarget"
    :rel="linkRel"
    @click="onClick"
  >
    <slot>
      {{ props.text }}
    </slot>
  </RouterLink>
</template>

<style lang="scss">
.common-link {
  background-color: transparent;
  color: var(--common-color-black);
  text-decoration-line: none;
  transition: color var(--common-transition);

  &:focus-visible {
    outline: 2px solid var(--common-color-ui-primary);
    outline-offset: 2px;
  }

  // STYLES
  &.common-link--underline {
    text-decoration-line: underline;
  }

  &.common-link--line-through {
    text-decoration-line: line-through;
  }

  &.common-link--underline.common-link--line-through {
    text-decoration-line: underline line-through;
  }

  // THEMES
  &--theme-primary {
    color: var(--common-color-primary-light);

    &:hover {
      color: var(--common-color-primary-medium);
    }
  }

  &--theme-secondary {
    color: var(--common-color-secondary-light);

    &:hover {
      color: var(--common-color-secondary-medium);
    }
  }

  &--theme-tertiary {
    color: var(--common-color-tertiary-light);

    &:hover {
      color: var(--common-color-tertiary-medium);
    }
  }

  &--theme-unaccented {
    color: var(--common-color-unaccented-light);

    &:hover {
      color: var(--common-color-unaccented-medium);
    }
  }

  &--theme-transparent {
    color: var(--common-color-main);
  }
}
</style>
