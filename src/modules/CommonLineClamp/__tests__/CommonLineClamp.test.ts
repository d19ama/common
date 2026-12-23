import {
  afterEach,
  describe,
  expect,
  it,
} from 'vitest';
import {
  flushPromises,
  mount,
} from '@vue/test-utils';
import { nextTick } from 'vue';
import { CommonLineClamp } from '../index';

const originalScrollHeight = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'scrollHeight');
const originalClientHeight = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'clientHeight');

function mockClampedHeights(scrollHeight: number, clientHeight: number): void {
  Object.defineProperty(
    HTMLElement.prototype,
    'scrollHeight',
    {
      configurable: true,
      get() {
        return scrollHeight;
      },
    },
  );
  Object.defineProperty(
    HTMLElement.prototype,
    'clientHeight',
    {
      configurable: true,
      get() {
        return clientHeight;
      },
    },
  );
}

afterEach(() => {
  if (originalScrollHeight) {
    Object.defineProperty(
      HTMLElement.prototype,
      'scrollHeight',
      originalScrollHeight,
    );
  }

  if (originalClientHeight) {
    Object.defineProperty(
      HTMLElement.prototype,
      'clientHeight',
      originalClientHeight,
    );
  }
});

describe('component CommonLineClamp', () => {
  it('рисует слот в span.common-line-clamp', () => {
    const wrapper = mount(CommonLineClamp, {
      slots: {
        default: 'Длинный текст карточки',
      },
    });

    expect(wrapper.element.tagName).toBe('SPAN');
    expect(wrapper.classes()).toContain('common-line-clamp');
    expect(wrapper.text()).toBe('Длинный текст карточки');
  });

  it('нормализует lines до целого больше нуля', () => {
    const wrapper = mount(CommonLineClamp, {
      props: {
        lines: 2.8,
      },
      slots: {
        default: 'Текст',
      },
    });

    expect(wrapper.attributes('style') ?? '').toContain('--common-line-clamp-lines: 2');
  });

  it('некорректные lines сводит к одной строке', () => {
    const wrapper = mount(CommonLineClamp, {
      props: {
        lines: 0,
      },
      slots: {
        default: 'Текст',
      },
    });

    expect(wrapper.attributes('style') ?? '').toContain('--common-line-clamp-lines: 1');
  });

  it('без expandable не показывает кнопку раскрытия', () => {
    const wrapper = mount(CommonLineClamp, {
      slots: {
        default: 'Текст',
      },
    });

    expect(wrapper.find('button').exists()).toBe(false);
  });

  it('expandable показывает кнопку, если текст не помещается', async () => {
    mockClampedHeights(80, 20);

    const wrapper = mount(CommonLineClamp, {
      props: {
        expandable: true,
        lines: 2,
      },
      slots: {
        default: 'Длинный текст, который не помещается в две строки контейнера.',
      },
      attachTo: document.body,
    });

    await flushPromises();
    await nextTick();

    const button = wrapper.find('button');

    expect(button.exists()).toBe(true);
    expect(button.text()).toBe('Показать ещё');
    expect(button.attributes('aria-expanded')).toBe('false');
    expect(button.attributes('type')).toBe('button');

    wrapper.unmount();
  });

  it('кнопка раскрывает текст и ставит aria-expanded', async () => {
    mockClampedHeights(80, 20);

    const wrapper = mount(CommonLineClamp, {
      props: {
        expandable: true,
      },
      slots: {
        default: 'Длинный текст, который не помещается в одну строку.',
      },
      attachTo: document.body,
    });

    await flushPromises();
    await nextTick();

    await wrapper.find('button').trigger('click');

    const button = wrapper.find('button');
    const content = wrapper.find('.common-line-clamp__content');

    expect(button.attributes('aria-expanded')).toBe('true');
    expect(button.text()).toBe('Свернуть');
    expect(content.classes()).toContain('common-line-clamp__content--expanded');
    expect(button.attributes('aria-controls')).toBe(content.attributes('id'));

    wrapper.unmount();
  });

  it('короткий текст при expandable кнопку не показывает', async () => {
    mockClampedHeights(20, 20);

    const wrapper = mount(CommonLineClamp, {
      props: {
        expandable: true,
      },
      slots: {
        default: 'Коротко',
      },
      attachTo: document.body,
    });

    await flushPromises();
    await nextTick();

    expect(wrapper.find('button').exists()).toBe(false);

    wrapper.unmount();
  });
});
