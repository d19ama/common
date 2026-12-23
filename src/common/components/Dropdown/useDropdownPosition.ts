import {
  type Ref,
  nextTick,
  onUnmounted,
  ref,
  watch,
} from 'vue';
import {
  DROPDOWN_GAP_PX,
  DROPDOWN_VIEWPORT_PADDING_PX,
  type DropdownBox,
  type DropdownPlacement,
  intersectDropdownBoxes,
  resolveDropdownMaxWidth,
  resolveDropdownPlacement,
  resolveDropdownShiftX,
} from './resolveDropdownPlacement';

type SafeAreaInsets = {
  top: number;
  right: number;
  bottom: number;
  left: number;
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

export function useDropdownPosition(visible: Ref<boolean>, dropdownRef: Ref<HTMLElement | null>) {
  const placement = ref<DropdownPlacement>('below');
  const maxHeight = ref<string>('');
  const maxWidth = ref<string>('');
  const shiftX = ref<string>('0px');
  const positioned = ref<boolean>(false);

  let resizeObserver: ResizeObserver | null = null;
  let safeAreaInsets: SafeAreaInsets = EMPTY_INSETS;

  function updatePosition(): void {
    const dropdown = dropdownRef.value;
    const anchor = dropdown?.parentElement;

    if (!dropdown || !anchor || typeof window === 'undefined') {
      return;
    }

    const anchorRect = anchor.getBoundingClientRect();
    const available = readAvailableBox(anchor, readViewportBox(safeAreaInsets));
    const result = resolveDropdownPlacement({
      anchorTop: anchorRect.top,
      anchorBottom: anchorRect.bottom,
      viewportTop: available.top,
      viewportBottom: available.bottom,
      gap: DROPDOWN_GAP_PX,
      padding: DROPDOWN_VIEWPORT_PADDING_PX,
      contentHeight: dropdown.scrollHeight,
    });

    const nextMaxWidth = resolveDropdownMaxWidth({
      boxLeft: available.left,
      boxRight: available.right,
      padding: DROPDOWN_VIEWPORT_PADDING_PX,
    });

    placement.value = result.placement;
    maxHeight.value = `${result.maxHeight}px`;
    maxWidth.value = `${nextMaxWidth}px`;

    // Ширину берём от якоря: стили max-width в этот кадр ещё могут не примениться.
    const dropdownWidth = Math.min(anchorRect.width + 2, nextMaxWidth);
    const dropdownLeft = anchorRect.left - 1;
    const nextShift = resolveDropdownShiftX({
      dropdownLeft,
      dropdownRight: dropdownLeft + dropdownWidth,
      boxLeft: available.left,
      boxRight: available.right,
      padding: DROPDOWN_VIEWPORT_PADDING_PX,
    });

    shiftX.value = `${nextShift}px`;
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

    if (typeof ResizeObserver !== 'undefined' && dropdownRef.value) {
      resizeObserver = new ResizeObserver(() => {
        updatePosition();
      });
      resizeObserver.observe(dropdownRef.value);
    }
  }

  watch(
    visible,
    async (isVisible) => {
      stop();

      if (!isVisible) {
        placement.value = 'below';
        maxHeight.value = '';
        maxWidth.value = '';
        shiftX.value = '0px';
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
    positioned,
    updatePosition,
  };
}
