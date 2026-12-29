import {
  afterEach,
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { CommonEmpty } from '../index';

afterEach(() => {
  document.querySelectorAll('.common-icon-sprite').forEach((node) => {
    node.remove();
  });
});

describe('component CommonEmpty', () => {
  it('рисует заголовок, текст и класс размера', () => {
    const wrapper = mount(CommonEmpty, {
      props: {
        title: 'Ничего не найдено',
        text: 'Измените запрос',
        size: 'lg',
      },
    });

    expect(wrapper.element.tagName).toBe('SECTION');
    expect(wrapper.classes()).toContain('common-empty');
    expect(wrapper.classes()).toContain('common-empty--size-lg');
    expect(wrapper.get('h3').text()).toBe('Ничего не найдено');
    expect(wrapper.text()).toContain('Измените запрос');
    expect(wrapper.attributes('role')).toBeUndefined();
  });

  it('держит заголовок в дереве и даёт секции имя из него', () => {
    const wrapper = mount(CommonEmpty, {
      props: {
        title: 'Список пуст',
        text: 'Добавьте запись',
      },
    });

    const heading = wrapper.get('h3');
    const titleId = wrapper.get('.common-empty__title').attributes('id');

    expect(heading.text()).toBe('Список пуст');
    expect(titleId).toBeTruthy();
    expect(wrapper.attributes('aria-labelledby')).toBe(titleId);
    expect(wrapper.attributes('role')).not.toBe('alert');
  });

  it('рисует декоративную иконку по умолчанию', () => {
    const wrapper = mount(CommonEmpty, {
      props: {
        title: 'Пусто',
      },
    });
    const icon = wrapper.get('svg.common-icon');

    expect(icon.get('use').attributes('href')).toBe('#common-icon-list');
    expect(icon.classes()).toContain('common-icon--size-lg');
    expect(icon.attributes('aria-hidden')).toBe('true');
  });

  it('ставит запрошенную иконку', () => {
    const wrapper = mount(CommonEmpty, {
      props: {
        title: 'Нет совпадений',
        icon: 'search',
      },
    });

    expect(wrapper.get('svg.common-icon use').attributes('href')).toBe('#common-icon-search');
  });

  it('на крупном размере берёт глиф xl', () => {
    const wrapper = mount(CommonEmpty, {
      props: {
        title: 'Пусто',
        size: 'xl',
      },
    });

    expect(wrapper.get('svg.common-icon').classes()).toContain('common-icon--size-xl');
  });

  it('подменяет неизвестный size на md', () => {
    const wrapper = mount(CommonEmpty, {
      props: {
        title: 'Пусто',
        size: 'xxl' as 'md',
      },
    });

    expect(wrapper.classes()).toContain('common-empty--size-md');
    expect(wrapper.classes()).not.toContain('common-empty--size-xxl');
  });

  it('рисует слоты icon, title, default и actions', () => {
    const wrapper = mount(CommonEmpty, {
      props: {
        title: 'Из пропа',
        text: 'Из пропа',
      },
      slots: {
        icon: '<span class="host-icon">★</span>',
        title: '<h2 class="host-title">Заголовок из слота</h2>',
        default: '<span class="host-body">Тело из слота</span>',
        actions: '<button type="button" class="host-actions">Сбросить</button>',
      },
    });

    expect(wrapper.find('.host-icon').exists()).toBe(true);
    expect(wrapper.find('svg.common-icon').exists()).toBe(false);
    expect(wrapper.get('.host-title').text()).toBe('Заголовок из слота');
    expect(wrapper.text()).not.toContain('Из пропа');
    expect(wrapper.find('.host-body').exists()).toBe(true);
    expect(wrapper.find('.host-actions').exists()).toBe(true);
    expect(wrapper.get('h2').text()).toBe('Заголовок из слота');
  });

  it('не рисует кнопку действия, пока хост не передал слот actions', () => {
    const wrapper = mount(CommonEmpty, {
      props: {
        title: 'Пусто',
        text: 'Нет данных',
      },
    });

    expect(wrapper.find('button').exists()).toBe(false);
    expect(wrapper.find('.common-empty__actions').exists()).toBe(false);
  });

  it('не ставит role="alert"', () => {
    const wrapper = mount(CommonEmpty, {
      props: {
        title: 'Нет строк',
        text: 'Таблица пуста',
      },
    });

    expect(wrapper.attributes('role')).toBeUndefined();
    expect(wrapper.find('[role="alert"]').exists()).toBe(false);
  });

  it('ставит класс inverted для тёмного фона и красит заголовок', () => {
    const wrapper = mount(CommonEmpty, {
      props: {
        title: 'Пусто',
        text: 'Нет данных',
        inverted: true,
      },
    });

    expect(wrapper.classes()).toContain('common-empty--inverted');
    expect(wrapper.get('.common-title').classes()).toContain('common-title--inverted');
  });

  it('без inverted не ставит класс тёмного фона', () => {
    const wrapper = mount(CommonEmpty, {
      props: {
        title: 'Пусто',
      },
    });

    expect(wrapper.classes()).not.toContain('common-empty--inverted');
    expect(wrapper.get('.common-title').classes()).not.toContain('common-title--inverted');
  });

  it('оставляет атрибуты хоста на корне', () => {
    const wrapper = mount(CommonEmpty, {
      attrs: {
        id: 'empty-list',
        class: 'host-empty',
      },
      props: {
        title: 'Пусто',
      },
    });

    expect(wrapper.attributes('id')).toBe('empty-list');
    expect(wrapper.classes()).toContain('host-empty');
    expect(wrapper.classes()).toContain('common-empty');
  });
});
