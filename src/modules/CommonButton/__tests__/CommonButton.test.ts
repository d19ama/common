import {
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { CommonButton } from '../index';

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

describe('component CommonButton', () => {
  it('рисует кнопку с type="button" и подписью', () => {
    const wrapper = mount(CommonButton, {
      props: {
        text: 'Сохранить',
      },
    });

    expect(wrapper.element.tagName).toBe('BUTTON');
    expect(wrapper.attributes('type')).toBe('button');
    expect(wrapper.text()).toBe('Сохранить');
  });

  it('эмитит click', async () => {
    const wrapper = mount(CommonButton, {
      props: {
        text: 'Сохранить',
      },
    });

    await wrapper.trigger('click');

    expect(wrapper.emitted('click')).toHaveLength(1);
  });

  it('не эмитит click, пока кнопка disabled', async () => {
    const wrapper = mount(CommonButton, {
      props: {
        text: 'Сохранить',
        disabled: true,
      },
    });

    expect(wrapper.attributes('disabled')).toBeDefined();

    await wrapper.trigger('click');

    expect(wrapper.emitted('click')).toBeUndefined();
  });

  it('во время loading сохраняет подпись, ставит aria-busy и не эмитит click', async () => {
    const wrapper = mount(CommonButton, {
      props: {
        text: 'Сохранить',
        loading: true,
      },
    });

    expect(wrapper.attributes('aria-busy')).toBe('true');
    expect(wrapper.attributes('aria-disabled')).toBe('true');
    expect(wrapper.attributes('disabled')).toBeUndefined();
    expect(wrapper.text()).toContain('Сохранить');
    expect(wrapper.find('.common-button__inner').classes()).toContain('common-button__inner--concealed');
    expect(wrapper.find('.common-button__spinner').exists()).toBe(true);

    await wrapper.trigger('click');

    expect(wrapper.emitted('click')).toBeUndefined();
  });

  it('рендерит ссылку с href, target и rel для новой вкладки', () => {
    const wrapper = mount(CommonButton, {
      props: {
        text: 'Документация',
        href: 'https://example.com',
      },
    });

    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBe('https://example.com');
    expect(wrapper.attributes('target')).toBe('_blank');
    expect(wrapper.attributes('rel')).toBe('noopener noreferrer');
  });

  it('кладёт downloadName в атрибут download', () => {
    const wrapper = mount(CommonButton, {
      props: {
        text: 'Скачать',
        href: '/report.pdf',
        download: true,
        downloadName: 'report.pdf',
        target: '_self',
      },
    });

    expect(wrapper.attributes('download')).toBe('report.pdf');
    expect(wrapper.attributes('downloadname')).toBeUndefined();
    expect(wrapper.attributes('rel')).toBeUndefined();
  });

  it('на недоступной ссылке ставит aria-disabled и не эмитит click', async () => {
    const wrapper = mount(CommonButton, {
      props: {
        text: 'Документация',
        href: 'https://example.com',
        disabled: true,
      },
    });

    expect(wrapper.attributes('aria-disabled')).toBe('true');
    expect(wrapper.attributes('tabindex')).toBe('-1');
    expect(wrapper.attributes('disabled')).toBeUndefined();

    await wrapper.trigger('click');

    expect(wrapper.emitted('click')).toBeUndefined();
  });

  it('рендерит RouterLink, когда передан to', () => {
    const wrapper = mount(CommonButton, {
      props: {
        text: 'Главная',
        to: '/home',
        target: '_self',
      },
      global: {
        stubs: {
          RouterLink: routerLinkStub,
        },
      },
    });

    expect(wrapper.find('.router-link-stub').exists()).toBe(true);
    expect(wrapper.attributes('href')).toBe('/home');
    expect(wrapper.attributes('target')).toBe('_self');
  });

  it('пробрасывает aria-label на корневой элемент', () => {
    const wrapper = mount(CommonButton, {
      props: {
        theme: 'icon',
      },
      attrs: {
        'aria-label': 'Закрыть',
      },
    });

    expect(wrapper.attributes('aria-label')).toBe('Закрыть');
  });
});
