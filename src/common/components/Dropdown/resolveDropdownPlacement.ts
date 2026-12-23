export type DropdownPlacement = 'below' | 'above';

export type DropdownBox = {
  top: number;
  right: number;
  bottom: number;
  left: number;
};

export type DropdownPlacementInput = {
  anchorTop: number;
  anchorBottom: number;
  viewportTop: number;
  viewportBottom: number;
  gap: number;
  padding: number;
  contentHeight: number;
};

export type DropdownPlacementResult = {
  placement: DropdownPlacement;
  maxHeight: number;
};

export type DropdownShiftInput = {
  dropdownLeft: number;
  dropdownRight: number;
  boxLeft: number;
  boxRight: number;
  padding: number;
};

export const DROPDOWN_GAP_PX = 8;
export const DROPDOWN_VIEWPORT_PADDING_PX = 8;

export function intersectDropdownBoxes(first: DropdownBox, second: DropdownBox): DropdownBox {
  return {
    top: Math.max(first.top, second.top),
    right: Math.min(first.right, second.right),
    bottom: Math.min(first.bottom, second.bottom),
    left: Math.max(first.left, second.left),
  };
}

// Список остаётся под полем, пока снизу хватает места или там просторнее, чем сверху.
export function resolveDropdownPlacement(input: DropdownPlacementInput): DropdownPlacementResult {
  const spaceBelow = input.viewportBottom - input.anchorBottom - input.gap - input.padding;
  const spaceAbove = input.anchorTop - input.viewportTop - input.gap - input.padding;
  const needed = Math.max(input.contentHeight, 0);
  const openBelow = spaceBelow >= needed || spaceBelow >= spaceAbove;
  const available = Math.max(openBelow
    ? spaceBelow
    : spaceAbove, 0);

  return {
    placement: openBelow
      ? 'below'
      : 'above',
    maxHeight: available,
  };
}

export function resolveDropdownMaxWidth(input: {
  boxLeft: number;
  boxRight: number;
  padding: number;
}): number {
  return Math.max(input.boxRight - input.boxLeft - input.padding * 2, 0);
}

// Сдвигает список по горизонтали, чтобы он остался в доступной области.
export function resolveDropdownShiftX(input: DropdownShiftInput): number {
  const minLeft = input.boxLeft + input.padding;
  const maxRight = input.boxRight - input.padding;
  let shift = 0;

  if (input.dropdownRight > maxRight) {
    shift -= input.dropdownRight - maxRight;
  }

  if (input.dropdownLeft + shift < minLeft) {
    shift += minLeft - (input.dropdownLeft + shift);
  }

  return shift;
}
