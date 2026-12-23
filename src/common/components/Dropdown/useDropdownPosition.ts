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
  type DropdownPlacement,
  resolveDropdownPlacement,
} from './resolveDropdownPlacement';

type ViewportBox = {
  top: number;
  bottom: number;
};

function readViewport(): ViewportBox {
  const visual = window.visualViewport;

  if (visual) {
    return {
      top: visual.offsetTop,
      bottom: visual.offsetTop + visual.height,
    };
  }

  return {
    top: 0,
    bottom: window.innerHeight,
  };
}

export function useDropdownPosition(visible: Ref<boolean>, dropdownRef: Ref<HTMLElement | null>) {
  const placement = ref<DropdownPlacement>('below');
  const maxHeight = ref<string>('');

  let resizeObserver: ResizeObserver | null = null;

  function updatePosition(): void {
    const dropdown = dropdownRef.value;
    const anchor = dropdown?.parentElement;

    if (!dropdown || !anchor || typeof window === 'undefined') {
      return;
    }

    const anchorRect = anchor.getBoundingClientRect();
    const viewport = readViewport();
    const result = resolveDropdownPlacement({
      anchorTop: anchorRect.top,
      anchorBottom: anchorRect.bottom,
      viewportTop: viewport.top,
      viewportBottom: viewport.bottom,
      gap: DROPDOWN_GAP_PX,
      padding: DROPDOWN_VIEWPORT_PADDING_PX,
      contentHeight: dropdown.scrollHeight,
    });

    placement.value = result.placement;
    maxHeight.value = `${result.maxHeight}px`;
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
    updatePosition,
  };
}
