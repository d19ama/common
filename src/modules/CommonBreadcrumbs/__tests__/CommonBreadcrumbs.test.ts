import {
  afterEach,
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { CommonBreadcrumbs } from '../index';
import type { CommonBreadcrumbsItem } from '../types';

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

const ITEMS: CommonBreadcrumbsItem[] = [
  {
    id: 'home',
    text: 'Главная',
    to: '/',
  },
  {
    id: 'catalog',
    text: 'Каталог',
    to: '/catalog',
  },
  {
    id: 'product',
    text: 'Карточка товара',
    to: '/catalog/product',
  },
];

function mountBreadcrumbs(options: Parameters<typeof mount<typeof CommonBreadcrumbs>>[1] = {}) {
  return mount(CommonBreadcrumbs, {
    ...options,
    global: {
      stubs: {
        RouterLink: routerLinkStub,
      },
      ...options.global,
    },
  });
}

afterEach(() => {
  document.querySelectorAll('.common-icon-sprite').forEach((node) => {
    node.remove();
  });
});

describe('component CommonBreadcrumbs', () => {
  it('рисует nav, список и имя по умолчанию', () => {
    const wrapper = mountBreadcrumbs({
      props: {
        items: ITEMS,
      },
    });

    expect(wrapper.element.tagName).toBe('NAV');
    expect(wrapper.classes()).toContain('common-breadcrumbs');
    expect(wrapper.classes()).toContain('common-breadcrumbs--size-md');
    expect(wrapper.attributes('aria-label')).toBe('Навигационная цепочка');
    expect(wrapper.get('ol').classes()).toContain('common-breadcrumbs__list');
    expect(wrapper.findAll('li')).toHaveLength(3);
    expect(wrapper.text()).toContain('Главная');
    expect(wrapper.text()).toContain('Каталог');
    expect(wrapper.text()).toContain('Карточка товара');
  });

  it('ставит переданное имя nav', () => {
    const wrapper = mountBreadcrumbs({
      props: {
        items: ITEMS,
        label: 'Путь по каталогу',
      },
    });

    expect(wrapper.attributes('aria-label')).toBe('Путь по каталогу');
  });

  it('помечает последний пункт как текущую страницу', () => {
    const wrapper = mountBreadcrumbs({
      props: {
        items: ITEMS,
      },
    });
    const items = wrapper.findAll('li');

    expect(items[0]?.attributes('aria-current')).toBeUndefined();
    expect(items[1]?.attributes('aria-current')).toBeUndefined();
    expect(items[2]?.attributes('aria-current')).toBe('page');
    expect(items[2]?.find('a').exists()).toBe(false);
    expect(items[2]?.text()).toContain('Карточка товара');
  });

  it('ведёт пункты с to через CommonLink и RouterLink', () => {
    const wrapper = mountBreadcrumbs({
      props: {
        items: ITEMS,
      },
    });
    const links = wrapper.findAll('a.common-link');

    expect(links).toHaveLength(2);
    expect(links[0]?.classes()).toContain('common-breadcrumbs__link');
    expect(links[0]?.classes()).toContain('router-link-stub');
    expect(links[0]?.attributes('href')).toBe('/');
    expect(links[0]?.text()).toBe('Главная');
    expect(links[1]?.attributes('href')).toBe('/catalog');
    expect(links[0]?.classes()).not.toContain('common-link--underline');
  });

  it('рисует внешний адрес пункта нативным якорем', () => {
    const wrapper = mountBreadcrumbs({
      props: {
        items: [
          {
            id: 'docs',
            text: 'Документация',
            to: 'https://example.com/docs',
          },
          {
            id: 'page',
            text: 'Страница',
          },
        ],
      },
    });
    const link = wrapper.get('a.common-link');

    expect(link.attributes('href')).toBe('https://example.com/docs');
    expect(wrapper.find('.router-link-stub').exists()).toBe(false);
  });

  it('скрывает разделитель от чтения с экрана', () => {
    const wrapper = mountBreadcrumbs({
      props: {
        items: ITEMS,
      },
    });
    const separators = wrapper.findAll('.common-breadcrumbs__separator');

    expect(separators).toHaveLength(2);
    expect(separators[0]?.attributes('aria-hidden')).toBe('true');
    expect(separators[0]?.find('svg.common-icon use').attributes('href')).toBe('#common-icon-chevron-right');
    expect(wrapper.get('a.common-link').find('.common-breadcrumbs__separator').exists()).toBe(false);
  });

  it('подменяет пункт слотом item-id', () => {
    const wrapper = mountBreadcrumbs({
      props: {
        items: ITEMS,
      },
      slots: {
        'item-catalog': '<span class="host-item">Свой каталог</span>',
      },
    });

    expect(wrapper.find('.host-item').exists()).toBe(true);
    expect(wrapper.text()).toContain('Свой каталог');
    expect(wrapper.text()).not.toContain('Каталог');
    expect(wrapper.findAll('a.common-link')).toHaveLength(1);
  });

  it('подменяет разделитель слотом separator', () => {
    const wrapper = mountBreadcrumbs({
      props: {
        items: ITEMS,
      },
      slots: {
        separator: '<span class="host-separator">/</span>',
      },
    });

    expect(wrapper.findAll('.host-separator')).toHaveLength(2);
    expect(wrapper.find('svg.common-icon').exists()).toBe(false);
    expect(wrapper.get('.common-breadcrumbs__separator').attributes('aria-hidden')).toBe('true');
  });

  it('ставит класс размера и подменяет неизвестный size на md', () => {
    const sized = mountBreadcrumbs({
      props: {
        items: ITEMS,
        size: 'lg',
      },
    });
    const fallback = mountBreadcrumbs({
      props: {
        items: ITEMS,
        size: 'xxl' as 'md',
      },
    });

    expect(sized.classes()).toContain('common-breadcrumbs--size-lg');
    expect(fallback.classes()).toContain('common-breadcrumbs--size-md');
    expect(fallback.classes()).not.toContain('common-breadcrumbs--size-xxl');
  });

  it('оставляет пункт без to текстом', () => {
    const wrapper = mountBreadcrumbs({
      props: {
        items: [
          {
            id: 'home',
            text: 'Главная',
            to: '/',
          },
          {
            id: 'plain',
            text: 'Без ссылки',
          },
          {
            id: 'page',
            text: 'Страница',
          },
        ],
      },
    });
    const items = wrapper.findAll('li');

    expect(items[1]?.find('a').exists()).toBe(false);
    expect(items[1]?.text()).toContain('Без ссылки');
    expect(items[1]?.attributes('aria-current')).toBeUndefined();
  });

  it('оставляет ссылки в порядке обхода с клавиатуры', () => {
    const wrapper = mountBreadcrumbs({
      props: {
        items: ITEMS,
      },
      attachTo: document.body,
    });
    const links = wrapper.findAll('a.common-link');

    expect(links[0]?.attributes('tabindex')).toBeUndefined();
    expect(links[1]?.attributes('tabindex')).toBeUndefined();
    (links[0]?.element as HTMLAnchorElement).focus();
    expect(document.activeElement).toBe(links[0]?.element);

    wrapper.unmount();
  });

  it('оставляет атрибуты хоста на корне', () => {
    const wrapper = mountBreadcrumbs({
      attrs: {
        id: 'page-path',
        class: 'host-breadcrumbs',
      },
      props: {
        items: ITEMS,
      },
    });

    expect(wrapper.attributes('id')).toBe('page-path');
    expect(wrapper.classes()).toContain('host-breadcrumbs');
    expect(wrapper.classes()).toContain('common-breadcrumbs');
  });
});
