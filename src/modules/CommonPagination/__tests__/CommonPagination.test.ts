import {
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import {
  defineComponent,
  h,
  nextTick,
  ref,
} from 'vue';
import { CommonPagination } from '../index';

function mountPager(
  pageCount: number,
  start = 1,
  disabled = false,
) {
  const page = ref(start);

  const Host = defineComponent({
    setup() {
      return {
        page,
      };
    },
    render() {
      return h(CommonPagination, {
        'page': page.value,
        pageCount,
        disabled,
        'onUpdate:page': (next: number) => {
          page.value = next;
        },
      });
    },
  });

  return {
    page,
    wrapper: mount(Host),
  };
}

describe('component CommonPagination', () => {
  it('не рисует кнопки, если страниц меньше двух', () => {
    const {
      wrapper,
    } = mountPager(1);

    expect(wrapper.find('button').exists()).toBe(false);
  });

  it('не эмитит текущую страницу и страницу вне диапазона', async () => {
    const {
      page,
      wrapper,
    } = mountPager(5, 1);

    const buttons = wrapper.findAll('button');
    const labels = buttons.map((button) => button.text());

    expect(labels.every((label) => {
      const value = Number(label);

      return value >= 1 && value <= 5;
    })).toBe(true);

    await buttons[0].trigger('click');
    expect(page.value).toBe(1);

    await buttons[2].trigger('click');
    expect(page.value).toBe(3);
  });

  it('не меняет страницу, пока компонент выключен', async () => {
    const {
      page,
      wrapper,
    } = mountPager(
      5,
      1,
      true,
    );

    await wrapper.find('button').trigger('click');
    expect(page.value).toBe(1);
  });

  it('на узкой ширине оставляет края, соседей и пропуски', async () => {
    window.innerWidth = 320;
    window.dispatchEvent(new Event('resize'));

    const {
      wrapper,
    } = mountPager(10, 5);

    await nextTick();

    expect(wrapper.text()).toContain('…');
    expect(wrapper.text()).toContain('1');
    expect(wrapper.text()).toContain('10');
    expect(wrapper.findAll('button').length).toBeLessThan(10);
  });
});
