import {
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { CommonLink } from '../index';

const routerLinkStub = {
  props: [
    'to',
    'target',
    'rel',
  ],
  template: `
    <a
      class="router-link-stub"
      :href="typeof to === 'string' ? to : '#'"
      :target="target"
      :rel="rel"
    >
      <slot />
    </a>
  `,
};

function mountLink(options: Parameters<typeof mount<typeof CommonLink>>[1] = {}) {
  return mount(CommonLink, {
    ...options,
    global: {
      stubs: {
        RouterLink: routerLinkStub,
      },
      ...options.global,
    },
  });
}

describe('component CommonLink', () => {
  it('рисует внутреннюю ссылку через RouterLink', () => {
    const wrapper = mountLink({
      props: {
        to: '/home',
        text: 'Главная',
      },
    });

    expect(wrapper.find('.router-link-stub').exists()).toBe(true);
    expect(wrapper.attributes('href')).toBe('/home');
    expect(wrapper.attributes('target')).toBeUndefined();
    expect(wrapper.text()).toBe('Главная');
  });

  it('рисует внешний http-адрес как a с target и rel', () => {
    const wrapper = mountLink({
      props: {
        to: 'https://example.com/docs',
        text: 'Документация',
      },
    });

    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.find('.router-link-stub').exists()).toBe(false);
    expect(wrapper.attributes('href')).toBe('https://example.com/docs');
    expect(wrapper.attributes('target')).toBe('_blank');
    expect(wrapper.attributes('rel')).toBe('noopener noreferrer');
  });

  it('не считает строку httpfoo внешним адресом', () => {
    const wrapper = mountLink({
      props: {
        to: 'httpfoo',
        text: 'Маршрут',
      },
    });

    expect(wrapper.find('.router-link-stub').exists()).toBe(true);
  });

  it('открывает mailto в той же вкладке без target', () => {
    const wrapper = mountLink({
      props: {
        to: 'mailto:team@example.com',
        text: 'Написать',
      },
    });

    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBe('mailto:team@example.com');
    expect(wrapper.attributes('target')).toBeUndefined();
    expect(wrapper.attributes('rel')).toBeUndefined();
  });

  it('не ставит href для опасной схемы', () => {
    const wrapper = mountLink({
      props: {
        to: 'javascript:alert(1)',
        text: 'Опасно',
      },
    });

    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBeUndefined();
  });

  it('пробрасывает атрибуты на RouterLink', () => {
    const wrapper = mountLink({
      props: {
        to: '/home',
        text: 'Главная',
      },
      attrs: {
        'aria-label': 'На главную',
        'id': 'home-link',
      },
    });

    expect(wrapper.attributes('aria-label')).toBe('На главную');
    expect(wrapper.attributes('id')).toBe('home-link');
  });

  it('отменяет переход при prevent', async () => {
    const wrapper = mountLink({
      props: {
        to: 'https://example.com',
        text: 'Документация',
        prevent: true,
      },
    });

    const event = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
    });

    wrapper.element.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
  });

  it('ставит target=_self и не добавляет rel по умолчанию', () => {
    const wrapper = mountLink({
      props: {
        to: 'https://example.com',
        text: 'Документация',
        target: '_self',
      },
    });

    expect(wrapper.attributes('target')).toBe('_self');
    expect(wrapper.attributes('rel')).toBeUndefined();
  });

  it('ставит оба класса подчёркивания и зачёркивания', () => {
    const wrapper = mountLink({
      props: {
        to: '/home',
        text: 'Главная',
        underline: true,
        lineThrough: true,
      },
    });

    expect(wrapper.classes()).toContain('common-link--underline');
    expect(wrapper.classes()).toContain('common-link--line-through');
  });
});
