import {
  describe,
  expect,
  it,
} from 'vitest';
import {
  intersectDropdownBoxes,
  resolveDropdownMaxWidth,
  resolveDropdownPlacement,
  resolveDropdownShiftX,
} from '../resolveDropdownPlacement';

describe('resolveDropdownPlacement', () => {
  it('оставляет список снизу, если там хватает места', () => {
    const result = resolveDropdownPlacement({
      anchorTop: 100,
      anchorBottom: 140,
      viewportTop: 0,
      viewportBottom: 800,
      gap: 8,
      padding: 8,
      contentHeight: 200,
    });

    expect(result.placement).toBe('below');
    expect(result.maxHeight).toBe(644);
  });

  it('открывает список вверх, если снизу места меньше, чем сверху', () => {
    const result = resolveDropdownPlacement({
      anchorTop: 700,
      anchorBottom: 740,
      viewportTop: 0,
      viewportBottom: 800,
      gap: 8,
      padding: 8,
      contentHeight: 240,
    });

    expect(result.placement).toBe('above');
    expect(result.maxHeight).toBe(684);
  });

  it('сжимает высоту по доступному месту у края экрана', () => {
    const result = resolveDropdownPlacement({
      anchorTop: 40,
      anchorBottom: 80,
      viewportTop: 0,
      viewportBottom: 160,
      gap: 8,
      padding: 8,
      contentHeight: 300,
    });

    expect(result.placement).toBe('below');
    expect(result.maxHeight).toBe(64);
  });

  it('не даёт высоте стать отрицательной у края доступной области', () => {
    const result = resolveDropdownPlacement({
      anchorTop: 10,
      anchorBottom: 50,
      viewportTop: 0,
      viewportBottom: 40,
      gap: 8,
      padding: 8,
      contentHeight: 120,
    });

    expect(result.maxHeight).toBe(0);
  });
});

describe('intersectDropdownBoxes', () => {
  it('оставляет пересечение viewport и обрезающего контейнера', () => {
    const result = intersectDropdownBoxes({
      top: 0,
      right: 400,
      bottom: 800,
      left: 0,
    }, {
      top: 100,
      right: 360,
      bottom: 500,
      left: 40,
    });

    expect(result).toEqual({
      top: 100,
      right: 360,
      bottom: 500,
      left: 40,
    });
  });
});

describe('resolveDropdownShiftX', () => {
  it('сдвигает список влево, если он выходит за правый край', () => {
    const shift = resolveDropdownShiftX({
      dropdownLeft: 300,
      dropdownRight: 420,
      boxLeft: 0,
      boxRight: 400,
      padding: 8,
    });

    expect(shift).toBe(-28);
  });

  it('сдвигает список вправо, если он выходит за левый край', () => {
    const shift = resolveDropdownShiftX({
      dropdownLeft: -12,
      dropdownRight: 80,
      boxLeft: 0,
      boxRight: 400,
      padding: 8,
    });

    expect(shift).toBe(20);
  });
});

describe('resolveDropdownMaxWidth', () => {
  it('ограничивает ширину доступной областью с отступами', () => {
    expect(resolveDropdownMaxWidth({
      boxLeft: 0,
      boxRight: 320,
      padding: 8,
    })).toBe(304);
  });
});
