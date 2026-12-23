import {
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { CommonTitle } from '../index';

describe('component CommonTitle', () => {
  it('рисует h1 с текстом пропа', () => {
    const wrapper = mount(CommonTitle, {
      props: {
        text: 'Заголовок страницы',
      },
    });

    expect(wrapper.element.tagName).toBe('H1');
    expect(wrapper.text()).toBe('Заголовок страницы');
    expect(wrapper.classes()).toContain('common-title');
    expect(wrapper.classes()).toContain('common-title--h1');
    expect(wrapper.classes()).toContain('common-title--bold');
  });

  it('ставит слот выше пропа text', () => {
    const wrapper = mount(CommonTitle, {
      props: {
        text: 'Из пропа',
      },
      slots: {
        default: 'Из слота',
      },
    });

    expect(wrapper.text()).toBe('Из слота');
  });

  it('рисует запрошенный уровень h1–h6', () => {
    const wrapper = mount(CommonTitle, {
      props: {
        tag: 'h3',
        text: 'Раздел',
      },
    });

    expect(wrapper.element.tagName).toBe('H3');
    expect(wrapper.classes()).toContain('common-title--h3');
  });

  it('отвязывает кегль от уровня через size', () => {
    const wrapper = mount(CommonTitle, {
      props: {
        tag: 'h2',
        size: 'h4',
        text: 'Подраздел',
      },
    });

    expect(wrapper.element.tagName).toBe('H2');
    expect(wrapper.classes()).toContain('common-title--h4');
    expect(wrapper.classes()).not.toContain('common-title--h2');
  });

  it('подменяет неизвестный tag и size на h1', () => {
    const wrapper = mount(CommonTitle, {
      props: {
        tag: 'div' as 'h1',
        size: 'script' as 'h1',
        text: 'Безопасный заголовок',
      },
    });

    expect(wrapper.element.tagName).toBe('H1');
    expect(wrapper.classes()).toContain('common-title--h1');
  });

  it('подменяет неизвестный weight на bold', () => {
    const wrapper = mount(CommonTitle, {
      props: {
        weight: 'black' as 'bold',
        text: 'Жирный',
      },
    });

    expect(wrapper.classes()).toContain('common-title--bold');
  });

  it('прячет декоративный маркер комментария от скринридера', () => {
    const wrapper = mount(CommonTitle, {
      props: {
        comment: true,
        text: 'Комментарий к блоку',
      },
    });
    const marker = wrapper.get('.common-title__comment');

    expect(wrapper.classes()).toContain('common-title--comment');
    expect(marker.text()).toBe('//');
    expect(marker.attributes('aria-hidden')).toBe('true');
    expect(wrapper.text()).toContain('Комментарий к блоку');
  });

  it('ставит классы inverted, bordered, uppercase и weight', () => {
    const wrapper = mount(CommonTitle, {
      props: {
        inverted: true,
        bordered: true,
        uppercase: true,
        weight: 'thin',
        text: 'Акцент',
      },
    });

    expect(wrapper.classes()).toContain('common-title--inverted');
    expect(wrapper.classes()).toContain('common-title--bordered');
    expect(wrapper.classes()).toContain('common-title--uppercase');
    expect(wrapper.classes()).toContain('common-title--thin');
  });

  it('оставляет атрибуты хоста на корневом заголовке', () => {
    const wrapper = mount(CommonTitle, {
      props: {
        text: 'Секция',
      },
      attrs: {
        id: 'section-title',
        class: 'host-title',
      },
    });

    expect(wrapper.attributes('id')).toBe('section-title');
    expect(wrapper.classes()).toContain('host-title');
    expect(wrapper.classes()).toContain('common-title');
  });
});
