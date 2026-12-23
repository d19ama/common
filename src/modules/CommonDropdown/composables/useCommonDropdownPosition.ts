import {
  type Ref,
  nextTick,
  onUnmounted,
  ref,
  watch,
} from 'vue';
import type { CommonDropdownPlacement } from '../types';
import {
  DROPDOWN_GAP_PX,
  DROPDOWN_VIEWPORT_PADDING_PX,
  type DropdownBox,
  type DropdownPlacement,
  intersectDropdownBoxes,
  resolveDropdownMaxWidth,
  resolveDropdownPlacement,
  resolveDropdownShiftX,
} from '@/common/components/Dropdown/resolveDropdownPlacement';

type SafeAreaInsets = {
  top: number;
  right: number;
  bottom: number;
  left: number;
};

type PointerPoint = {
  left: number;
  top: number;
};

const EMPTY_INSETS: SafeAreaInsets = {
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
};

function clipsOverflow(style: CSSStyleDeclaration): boolean {
  const values = [
    style.overflow,
    style.overflowX,
    style.overflowY,
  ];

  return values.some((value) => {
    return value === 'auto'
      || value === 'scroll'
      || value === 'hidden'
      || value === 'clip'
      || value === 'overlay';
  });
}

function readSafeAreaInsets(): SafeAreaInsets {
  if (typeof document === 'undefined' || !document.body) {
    return EMPTY_INSETS;
  }

  const probe = document.createElement('div');
  probe.style.cssText = [
    'position:fixed',
    'visibility:hidden',
    'pointer-events:none',
    'padding-top:env(safe-area-inset-top, 0px)',
    'padding-right:env(safe-area-inset-right, 0px)',
    'padding-bottom:env(safe-area-inset-bottom, 0px)',
    'padding-left:env(safe-area-inset-left, 0px)',
  ].join(';');
  document.body.appendChild(probe);

  const style = window.getComputedStyle(probe);
  const insets = {
    top: Number.parseFloat(style.paddingTop) || 0,
    right: Number.parseFloat(style.paddingRight) || 0,
    bottom: Number.parseFloat(style.paddingBottom) || 0,
    left: Number.parseFloat(style.paddingLeft) || 0,
  };

  probe.remove();

  return insets;
}

function readViewportBox(insets: SafeAreaInsets): DropdownBox {
  const visual = window.visualViewport;

  if (visual) {
    return {
      top: visual.offsetTop + insets.top,
      right: visual.offsetLeft + visual.width - insets.right,
      bottom: visual.offsetTop + visual.height - insets.bottom,
      left: visual.offsetLeft + insets.left,
    };
  }

  return {
    top: insets.top,
    right: window.innerWidth - insets.right,
    bottom: window.innerHeight - insets.bottom,
    left: insets.left,
  };
}

function readAvailableBox(anchor: HTMLElement, viewport: DropdownBox): DropdownBox {
  let box = viewport;
  let node: HTMLElement | null = anchor.parentElement;

  while (node) {
    const style = window.getComputedStyle(node);

    if (clipsOverflow(style)) {
      const rect = node.getBoundingClientRect();
      box = intersectDropdownBoxes(box, {
        top: rect.top,
        right: rect.right,
        bottom: rect.bottom,
        left: rect.left,
      });
    }

    node = node.parentElement;
  }

  return box;
}

function resolveForcedPlacement(preferred: CommonDropdownPlacement, autoPlacement: DropdownPlacement): DropdownPlacement {
  if (preferred === 'below' || preferred === 'above') {
    return preferred;
  }

  return autoPlacement;
}

function resolveForcedMaxHeight(input: {
  placement: DropdownPlacement;
  anchorTop: number;
  anchorBottom: number;
  viewportTop: number;
  viewportBottom: number;
}): number {
  if (input.placement === 'below') {
    return Math.max(input.viewportBottom - input.anchorBottom - DROPDOWN_GAP_PX - DROPDOWN_VIEWPORT_PADDING_PX, 0);
  }

  return Math.max(input.anchorTop - input.viewportTop - DROPDOWN_GAP_PX - DROPDOWN_VIEWPORT_PADDING_PX, 0);
}

export function useCommonDropdownPosition(
  visible: Ref<boolean>,
  menuRef: Ref<HTMLElement | null>,
  anchorRef: Ref<HTMLElement | null>,
  preferredPlacement: Ref<CommonDropdownPlacement>,
  pointer: Ref<PointerPoint | null>,
) {
  const placement = ref<DropdownPlacement>('below');
  const maxHeight = ref<string>('');
  const maxWidth = ref<string>('');
  const shiftX = ref<string>('0px');
  const left = ref<string>('0px');
  const top = ref<string>('0px');
  const positioned = ref<boolean>(false);

  let resizeObserver: ResizeObserver | null = null;
  let safeAreaInsets: SafeAreaInsets = EMPTY_INSETS;

  function updatePosition(): void {
    const menu = menuRef.value;
    const anchor = anchorRef.value;

    if (!menu || typeof window === 'undefined') {
      return;
    }

    const viewport = readViewportBox(safeAreaInsets);
    const point = pointer.value;

    if (point) {
      const available = viewport;
      const auto = resolveDropdownPlacement({
        anchorTop: point.top,
        anchorBottom: point.top,
        viewportTop: available.top,
        viewportBottom: available.bottom,
        gap: DROPDOWN_GAP_PX,
        padding: DROPDOWN_VIEWPORT_PADDING_PX,
        contentHeight: menu.scrollHeight,
      });
      const nextPlacement = resolveForcedPlacement(preferredPlacement.value, auto.placement);
      const nextMaxHeight = preferredPlacement.value === 'auto'
        ? auto.maxHeight
        : resolveForcedMaxHeight({
          placement: nextPlacement,
          anchorTop: point.top,
          anchorBottom: point.top,
          viewportTop: available.top,
          viewportBottom: available.bottom,
        });
      const nextMaxWidth = resolveDropdownMaxWidth({
        boxLeft: available.left,
        boxRight: available.right,
        padding: DROPDOWN_VIEWPORT_PADDING_PX,
      });
      const menuWidth = Math.min(menu.scrollWidth || menu.offsetWidth, nextMaxWidth);
      const menuHeight = Math.min(menu.scrollHeight, nextMaxHeight);
      const nextLeft = point.left;
      const nextTop = nextPlacement === 'below'
        ? point.top + DROPDOWN_GAP_PX
        : point.top - DROPDOWN_GAP_PX - menuHeight;
      const nextShift = resolveDropdownShiftX({
        dropdownLeft: nextLeft,
        dropdownRight: nextLeft + menuWidth,
        boxLeft: available.left,
        boxRight: available.right,
        padding: DROPDOWN_VIEWPORT_PADDING_PX,
      });
      const minTop = available.top + DROPDOWN_VIEWPORT_PADDING_PX;
      const maxTop = available.bottom - DROPDOWN_VIEWPORT_PADDING_PX - menuHeight;
      const clampedTop = Math.min(Math.max(nextTop, minTop), Math.max(minTop, maxTop));

      placement.value = nextPlacement;
      maxHeight.value = `${nextMaxHeight}px`;
      maxWidth.value = `${nextMaxWidth}px`;
      left.value = `${nextLeft + nextShift}px`;
      top.value = `${clampedTop}px`;
      shiftX.value = '0px';
      positioned.value = true;
      return;
    }

    if (!anchor) {
      return;
    }

    const anchorRect = anchor.getBoundingClientRect();
    const available = readAvailableBox(anchor, viewport);
    const auto = resolveDropdownPlacement({
      anchorTop: anchorRect.top,
      anchorBottom: anchorRect.bottom,
      viewportTop: available.top,
      viewportBottom: available.bottom,
      gap: DROPDOWN_GAP_PX,
      padding: DROPDOWN_VIEWPORT_PADDING_PX,
      contentHeight: menu.scrollHeight,
    });
    const nextPlacement = resolveForcedPlacement(preferredPlacement.value, auto.placement);
    const nextMaxHeight = preferredPlacement.value === 'auto'
      ? auto.maxHeight
      : resolveForcedMaxHeight({
        placement: nextPlacement,
        anchorTop: anchorRect.top,
        anchorBottom: anchorRect.bottom,
        viewportTop: available.top,
        viewportBottom: available.bottom,
      });
    const nextMaxWidth = resolveDropdownMaxWidth({
      boxLeft: available.left,
      boxRight: available.right,
      padding: DROPDOWN_VIEWPORT_PADDING_PX,
    });
    const menuWidth = Math.min(Math.max(anchorRect.width, menu.scrollWidth || menu.offsetWidth), nextMaxWidth);
    const menuLeft = anchorRect.left;
    const nextShift = resolveDropdownShiftX({
      dropdownLeft: menuLeft,
      dropdownRight: menuLeft + menuWidth,
      boxLeft: available.left,
      boxRight: available.right,
      padding: DROPDOWN_VIEWPORT_PADDING_PX,
    });

    placement.value = nextPlacement;
    maxHeight.value = `${nextMaxHeight}px`;
    maxWidth.value = `${nextMaxWidth}px`;
    shiftX.value = `${nextShift}px`;
    left.value = '0px';
    top.value = '0px';
    positioned.value = true;
  }

  function stop(): void {
    if (typeof window === 'undefined') {
      return;
    }

    window.removeEventListener('resize', updatePosition);
    window.removeEventListener(
      'scroll',
      updatePosition,
      true,
    );
    window.visualViewport?.removeEventListener('resize', updatePosition);
    window.visualViewport?.removeEventListener('scroll', updatePosition);
    resizeObserver?.disconnect();
    resizeObserver = null;
  }

  function start(): void {
    if (typeof window === 'undefined') {
      return;
    }

    safeAreaInsets = readSafeAreaInsets();
    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener(
      'scroll',
      updatePosition,
      true,
    );
    window.visualViewport?.addEventListener('resize', updatePosition);
    window.visualViewport?.addEventListener('scroll', updatePosition);

    if (typeof ResizeObserver !== 'undefined' && menuRef.value) {
      resizeObserver = new ResizeObserver(() => {
        updatePosition();
      });
      resizeObserver.observe(menuRef.value);
    }
  }

  watch(
    [
      visible,
      preferredPlacement,
      pointer,
    ],
    async ([
      isVisible,
    ]) => {
      stop();

      if (!isVisible) {
        placement.value = 'below';
        maxHeight.value = '';
        maxWidth.value = '';
        shiftX.value = '0px';
        left.value = '0px';
        top.value = '0px';
        positioned.value = false;
        return;
      }

      await nextTick();
      start();
    },
    {
      immediate: true,
    },
  );

  onUnmounted(() => {
    stop();
  });

  return {
    placement,
    maxHeight,
    maxWidth,
    shiftX,
    left,
    top,
    positioned,
    updatePosition,
  };
}
