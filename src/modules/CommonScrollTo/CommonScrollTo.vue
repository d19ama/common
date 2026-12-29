<script lang="ts" setup>
import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue';
import {
  CommonButton,
  type CommonButtonTextStyle,
  type CommonButtonTheme,
} from '../CommonButton';
import {
  CommonIcon,
  type CommonIconName,
  type CommonIconSize,
} from '../CommonIcon';
import type {
  CommonScrollToDirection,
  CommonScrollToEmits,
  CommonScrollToProps,
  CommonScrollToSize,
  CommonScrollToSlots,
} from './types';
import type {
  CommonGlobalPropThemeStyle,
  HTMLElementClass,
} from '@/types';
import {
  COMMON_GLOBAL_PROP_SIZE_DEFAULT,
  COMMON_GLOBAL_PROP_TEXT_STYLE_DEFAULT,
  COMMON_GLOBAL_PROP_THEME_DEFAULT,
  COMMON_GLOBAL_PROP_THEME_STYLE_DEFAULT,
} from '@/constants';

const props = withDefaults(defineProps<CommonScrollToProps>(), {
  text: undefined,
  label: '',
  icon: undefined,
  direction: 'top',
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
  theme: COMMON_GLOBAL_PROP_THEME_DEFAULT,
  themeStyle: COMMON_GLOBAL_PROP_THEME_STYLE_DEFAULT,
  textStyle: COMMON_GLOBAL_PROP_TEXT_STYLE_DEFAULT,
  threshold: 100,
  target: null,
  appendTo: 'body',
  disabled: false,
  backgroundColor: undefined,
  borderColor: undefined,
  textColor: undefined,
});

const emit = defineEmits<CommonScrollToEmits>();

const slots = defineSlots<CommonScrollToSlots>();

const DEFAULT_THRESHOLD = 100;
const DEFAULT_APPEND_TO = 'body';
const DEFAULT_DIRECTION: CommonScrollToDirection = 'top';

const DIRECTION_TEXT: Record<CommonScrollToDirection, string> = {
  top: 'Наверх',
  bottom: 'Вниз',
  left: 'Влево',
  right: 'Вправо',
};

const DIRECTION_ICON: Record<CommonScrollToDirection, CommonIconName> = {
  top: 'arrow-up',
  bottom: 'arrow-down',
  left: 'arrow-left',
  right: 'arrow-right',
};

type ScrollMetrics = {
  top: number;
  left: number;
  maxTop: number;
  maxLeft: number;
};

const rootRef = ref<HTMLElement | null>(null);
const isMounted = ref(false);
const isFocused = ref(false);
const scrollMetrics = ref<ScrollMetrics>({
  top: 0,
  left: 0,
  maxTop: 0,
  maxLeft: 0,
});
const prefersReducedMotion = ref(false);

let boundTarget: HTMLElement | Window | null = null;
let motionQuery: MediaQueryList | null = null;

function resolveSize(value: unknown): CommonScrollToSize {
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

function resolveTheme(value: unknown): CommonButtonTheme {
  if (
    value === 'primary'
    || value === 'secondary'
    || value === 'tertiary'
    || value === 'unaccented'
    || value === 'transparent'
    || value === 'icon'
  ) {
    return value;
  }

  return COMMON_GLOBAL_PROP_THEME_DEFAULT;
}

function resolveThemeStyle(value: unknown): CommonGlobalPropThemeStyle {
  if (value === 'fill' || value === 'outline') {
    return value;
  }

  return COMMON_GLOBAL_PROP_THEME_STYLE_DEFAULT;
}

function resolveTextStyle(value: unknown): CommonButtonTextStyle {
  if (value === 'theme' || value === 'text' || value === 'inverted') {
    return value;
  }

  return COMMON_GLOBAL_PROP_TEXT_STYLE_DEFAULT;
}

function resolveDirection(value: unknown): CommonScrollToDirection {
  if (
    value === 'top'
    || value === 'bottom'
    || value === 'left'
    || value === 'right'
  ) {
    return value;
  }

  return DEFAULT_DIRECTION;
}

function resolveThreshold(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value) && value >= 0) {
    return value;
  }

  return DEFAULT_THRESHOLD;
}

function resolveAppendTo(value: unknown): string {
  if (typeof value === 'string' && value) {
    return value;
  }

  return DEFAULT_APPEND_TO;
}

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof document !== 'undefined';
}

function resolveScrollTarget(): HTMLElement | Window | null {
  if (!isBrowser()) {
    return null;
  }

  const target = props.target;

  if (!target) {
    return window;
  }

  if (target === window) {
    return window;
  }

  if (typeof target === 'string') {
    const node = document.querySelector(target);

    if (node instanceof HTMLElement) {
      return node;
    }

    return window;
  }

  if (target instanceof HTMLElement) {
    return target;
  }

  return window;
}

function readScrollMetrics(target: HTMLElement | Window): ScrollMetrics {
  if (target instanceof HTMLElement) {
    return {
      top: target.scrollTop,
      left: target.scrollLeft,
      maxTop: Math.max(0, target.scrollHeight - target.clientHeight),
      maxLeft: Math.max(0, target.scrollWidth - target.clientWidth),
    };
  }

  const root = document.documentElement;

  return {
    top: window.scrollY || root.scrollTop || 0,
    left: window.scrollX || root.scrollLeft || 0,
    maxTop: Math.max(0, root.scrollHeight - window.innerHeight),
    maxLeft: Math.max(0, root.scrollWidth - window.innerWidth),
  };
}

function onScroll(): void {
  if (!boundTarget) {
    scrollMetrics.value = {
      top: 0,
      left: 0,
      maxTop: 0,
      maxLeft: 0,
    };
    return;
  }

  scrollMetrics.value = readScrollMetrics(boundTarget);
}

function unbindScrollTarget(): void {
  if (boundTarget) {
    boundTarget.removeEventListener('scroll', onScroll);
    boundTarget = null;
  }

  if (isBrowser()) {
    window.removeEventListener('resize', onScroll);
  }
}

function bindScrollTarget(): void {
  unbindScrollTarget();

  const target = resolveScrollTarget();

  if (!target) {
    onScroll();
    return;
  }

  boundTarget = target;
  boundTarget.addEventListener(
    'scroll',
    onScroll,
    {
      passive: true,
    },
  );
  window.addEventListener(
    'resize',
    onScroll,
    {
      passive: true,
    },
  );
  onScroll();
}

function onMotionChange(): void {
  prefersReducedMotion.value = Boolean(motionQuery?.matches);
}

function bindMotionQuery(): void {
  if (!isBrowser() || typeof window.matchMedia !== 'function') {
    return;
  }

  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  onMotionChange();
  motionQuery.addEventListener('change', onMotionChange);
}

function unbindMotionQuery(): void {
  if (!motionQuery) {
    return;
  }

  motionQuery.removeEventListener('change', onMotionChange);
  motionQuery = null;
}

const resolvedSize = computed<CommonScrollToSize>(() => {
  return resolveSize(props.size);
});

const resolvedTheme = computed<CommonButtonTheme>(() => {
  return resolveTheme(props.theme);
});

const resolvedThemeStyle = computed<CommonGlobalPropThemeStyle>(() => {
  return resolveThemeStyle(props.themeStyle);
});

const resolvedTextStyle = computed<CommonButtonTextStyle>(() => {
  return resolveTextStyle(props.textStyle);
});

const resolvedDirection = computed<CommonScrollToDirection>(() => {
  return resolveDirection(props.direction);
});

const resolvedIcon = computed<CommonIconName>(() => {
  if (typeof props.icon === 'string' && props.icon) {
    return props.icon;
  }

  return DIRECTION_ICON[resolvedDirection.value];
});

const resolvedText = computed<string>(() => {
  if (typeof props.text === 'string') {
    return props.text;
  }

  return DIRECTION_TEXT[resolvedDirection.value];
});

const resolvedThreshold = computed<number>(() => {
  return resolveThreshold(props.threshold);
});

const resolvedAppendTo = computed<string>(() => {
  return resolveAppendTo(props.appendTo);
});

const iconSize = computed<CommonIconSize>(() => {
  if (resolvedSize.value === 'xs' || resolvedSize.value === 'sm') {
    return 'sm';
  }

  if (resolvedSize.value === 'xl') {
    return 'lg';
  }

  return 'md';
});

const hasText = computed<boolean>(() => {
  return Boolean(slots.default || resolvedText.value);
});

const accessibleName = computed<string | undefined>(() => {
  if (hasText.value) {
    return undefined;
  }

  if (props.label) {
    return props.label;
  }

  return DIRECTION_TEXT[resolvedDirection.value];
});

const isPastThreshold = computed<boolean>(() => {
  const metrics = scrollMetrics.value;
  const threshold = resolvedThreshold.value;

  if (resolvedDirection.value === 'top') {
    return metrics.top > threshold;
  }

  if (resolvedDirection.value === 'bottom') {
    return metrics.maxTop - metrics.top > threshold;
  }

  if (resolvedDirection.value === 'left') {
    return metrics.left > threshold;
  }

  return metrics.maxLeft - metrics.left > threshold;
});

const isShown = computed<boolean>(() => {
  // Пока кнопка в фокусе, она остаётся на экране: иначе после клика фокус пропадёт.
  return isMounted.value && (isPastThreshold.value || isFocused.value);
});

const hasCustomBackground = computed<boolean>(() => {
  return Boolean(props.backgroundColor);
});

const hasCustomBorder = computed<boolean>(() => {
  return Boolean(props.borderColor);
});

const hasCustomColor = computed<boolean>(() => {
  return Boolean(props.textColor);
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-scroll-to--size-${resolvedSize.value}`,
    `common-scroll-to--theme-${resolvedTheme.value}`,
    `common-scroll-to--direction-${resolvedDirection.value}`,
    {
      'common-scroll-to--visible': isShown.value,
      'common-scroll-to--custom-background': hasCustomBackground.value,
      'common-scroll-to--custom-border': hasCustomBorder.value,
      'common-scroll-to--custom-color': hasCustomColor.value,
    },
  ];
});

const elementStyle = computed<Record<string, string> | undefined>(() => {
  const style: Record<string, string> = {};

  if (props.backgroundColor) {
    style['--common-scroll-to-background'] = props.backgroundColor;
  }

  if (props.borderColor) {
    style['--common-scroll-to-border'] = props.borderColor;
  }

  if (props.textColor) {
    style['--common-scroll-to-color'] = props.textColor;
  }

  if (!Object.keys(style).length) {
    return undefined;
  }

  return style;
});

const buttonTabindex = computed<-1 | undefined>(() => {
  if (isShown.value) {
    return undefined;
  }

  return -1;
});

function scrollToDirection(): void {
  const target = boundTarget ?? resolveScrollTarget();

  if (!target) {
    return;
  }

  const metrics = readScrollMetrics(target);
  const behavior: ScrollBehavior = prefersReducedMotion.value
    ? 'auto'
    : 'smooth';
  const next = {
    top: metrics.top,
    left: metrics.left,
    behavior,
  };

  if (resolvedDirection.value === 'top') {
    next.top = 0;
  }

  if (resolvedDirection.value === 'bottom') {
    next.top = metrics.maxTop;
  }

  if (resolvedDirection.value === 'left') {
    next.left = 0;
  }

  if (resolvedDirection.value === 'right') {
    next.left = metrics.maxLeft;
  }

  if (target === window) {
    window.scrollTo(next);
    return;
  }

  target.scrollTo(next);
}

function onClick(event: Event): void {
  if (props.disabled) {
    return;
  }

  scrollToDirection();
  emit('click', event);
}

function onFocusIn(): void {
  isFocused.value = true;
}

function onFocusOut(event: FocusEvent): void {
  const next = event.relatedTarget;

  if (next instanceof Node && rootRef.value?.contains(next)) {
    return;
  }

  isFocused.value = false;
}

onMounted(() => {
  isMounted.value = true;
  bindScrollTarget();
  bindMotionQuery();
});

onBeforeUnmount(() => {
  unbindScrollTarget();
  unbindMotionQuery();
});

watch(() => {
  return props.target;
}, () => {
  if (!isMounted.value) {
    return;
  }

  bindScrollTarget();
});

watch(resolvedDirection, () => {
  if (!isMounted.value) {
    return;
  }

  onScroll();
});
</script>

<template>
  <Teleport :to="resolvedAppendTo">
    <div
      ref="rootRef"
      class="common-scroll-to"
      :class="elementClass"
      :style="elementStyle"
      :aria-hidden="isShown ? undefined : 'true'"
      @focusin="onFocusIn"
      @focusout="onFocusOut"
    >
      <CommonButton
        auto-width
        :size="resolvedSize"
        :theme="resolvedTheme"
        :theme-style="resolvedThemeStyle"
        :text-style="resolvedTextStyle"
        :disabled="props.disabled"
        :tabindex="buttonTabindex"
        :aria-label="accessibleName"
        @click="onClick"
      >
        <template #prepend>
          <slot name="icon">
            <CommonIcon
              :name="resolvedIcon"
              :size="iconSize"
            />
          </slot>
        </template>
        <template #default>
          <slot>
            {{ resolvedText }}
          </slot>
        </template>
      </CommonButton>
    </div>
  </Teleport>
</template>

<style lang="scss">
@import './assets/styles/index.scss';

.common-scroll-to {
  box-sizing: border-box;
  position: fixed;
  z-index: var(--common-scroll-to-z-index);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  box-shadow: var(--common-scroll-to-shadow);
  border-radius: var(--common-border-radius);
  transition:
    opacity var(--common-transition),
    visibility var(--common-transition);

  &--direction-top {
    left: 50%;
    bottom: calc(var(--common-scroll-to-offset) + env(safe-area-inset-bottom, 0px));
    transform: translateX(-50%);
  }

  &--direction-bottom {
    left: 50%;
    top: calc(var(--common-scroll-to-offset) + env(safe-area-inset-top, 0px));
    transform: translateX(-50%);
  }

  &--direction-left {
    top: 50%;
    left: calc(var(--common-scroll-to-offset) + env(safe-area-inset-left, 0px));
    transform: translateY(-50%);
  }

  &--direction-right {
    top: 50%;
    right: calc(var(--common-scroll-to-offset) + env(safe-area-inset-right, 0px));
    transform: translateY(-50%);
  }

  &--visible {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
  }

  .common-button.common-button--theme-style-fill,
  .common-button.common-button--theme-style-outline {
    box-shadow: none;
  }

  &--custom-background {
    .common-button.common-button--theme-style-fill {
      background-color: var(--common-scroll-to-background);
      border-color: var(--common-scroll-to-background);
    }

    .common-button.common-button--theme-style-outline {
      border-color: var(--common-scroll-to-background);
    }
  }

  &--custom-border {
    .common-button.common-button--theme-style-fill,
    .common-button.common-button--theme-style-outline {
      border-color: var(--common-scroll-to-border);
    }
  }

  &--custom-color {
    .common-button {
      color: var(--common-scroll-to-color);
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .common-scroll-to {
    transition: none;
  }
}

@media (forced-colors: active) {
  .common-scroll-to {
    box-shadow: none;

    .common-button {
      border: 1px solid CanvasText;
      background: Canvas;
      color: CanvasText;
    }
  }
}
</style>
