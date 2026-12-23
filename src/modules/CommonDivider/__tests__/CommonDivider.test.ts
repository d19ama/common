import {
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { CommonDivider } from '../index';

describe('component CommonDivider', () => {
  it('рисует горизонтальный hr с ролью разделителя', () => {
    const wrapper = mount(CommonDivider);

    expect(wrapper.element.tagName).toBe('HR');
    expect(wrapper.classes()).toContain('common-divider');
    expect(wrapper.classes()).toContain('common-divider--horizontal');
    expect(wrapper.attributes('aria-orientation')).toBeUndefined();
    expect(wrapper.attributes('aria-hidden')).toBeUndefined();
    expect(wrapper.attributes('role')).toBeUndefined();
  });

  it('ставит вертикальную ориентацию в класс и aria-orientation', () => {
    const wrapper = mount(CommonDivider, {
      props: {
        orientation: 'vertical',
      },
    });

    expect(wrapper.classes()).toContain('common-divider--vertical');
    expect(wrapper.classes()).not.toContain('common-divider--horizontal');
    expect(wrapper.attributes('aria-orientation')).toBe('vertical');
  });

  it('прячет декоративную линию от дерева доступности', () => {
    const wrapper = mount(CommonDivider, {
      props: {
        decorative: true,
        orientation: 'vertical',
      },
    });

    expect(wrapper.attributes('aria-hidden')).toBe('true');
    expect(wrapper.attributes('role')).toBe('none');
    expect(wrapper.attributes('aria-orientation')).toBeUndefined();
    expect(wrapper.classes()).toContain('common-divider--vertical');
  });

  it('подменяет неизвестную orientation на horizontal', () => {
    const wrapper = mount(CommonDivider, {
      props: {
        orientation: 'diagonal' as 'horizontal',
      },
    });

    expect(wrapper.classes()).toContain('common-divider--horizontal');
    expect(wrapper.classes()).not.toContain('common-divider--diagonal');
    expect(wrapper.attributes('aria-orientation')).toBeUndefined();
  });

  it('оставляет атрибуты хоста на корневом hr', () => {
    const wrapper = mount(CommonDivider, {
      attrs: {
        'id': 'section-break',
        'class': 'host-divider',
        'aria-label': 'Граница разделов',
      },
    });

    expect(wrapper.attributes('id')).toBe('section-break');
    expect(wrapper.classes()).toContain('host-divider');
    expect(wrapper.classes()).toContain('common-divider');
    expect(wrapper.attributes('aria-label')).toBe('Граница разделов');
  });
});
