export type DropdownPlacement = 'below' | 'above';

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

export const DROPDOWN_GAP_PX = 8;
export const DROPDOWN_VIEWPORT_PADDING_PX = 8;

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
