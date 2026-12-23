import {
  describe,
  expect,
  it,
} from 'vitest';
import { resolveDropdownPlacement } from '../resolveDropdownPlacement';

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
});
