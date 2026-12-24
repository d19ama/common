import {
  describe,
  expect,
} from 'vitest';
import { h } from 'vue';
import { mount } from '@vue/test-utils';
import InputBase from '../InputBase.vue';

describe('component InputBase', () => {
  it('выводится', () => {
    const wrapper = mount<typeof InputBase>(InputBase, {});

    expect(wrapper.exists()).toBe(true);
    expect(wrapper.isVisible()).toBe(true);
  });

  it('показывает текст ошибки и рамку, пока error не задан', () => {
    const wrapper = mount(InputBase, {
      props: {
        errorText: 'Oops',
      },
    });

    expect(wrapper.classes()).toContain('input-base--error');
    expect(wrapper.text()).toContain('Oops');
  });

  it('гасит текст ошибки, когда error равен false', () => {
    const wrapper = mount(InputBase, {
      props: {
        error: false,
        errorText: 'Oops',
      },
    });

    expect(wrapper.classes()).not.toContain('input-base--error');
    expect(wrapper.text()).not.toContain('Oops');
  });

  it('включает рамку без текста, когда error равен true', () => {
    const wrapper = mount(InputBase, {
      props: {
        error: true,
      },
    });

    expect(wrapper.classes()).toContain('input-base--error');
  });

  it('связывает подпись с полем и даёт id тексту ошибки', () => {
    const wrapper = mount(InputBase, {
      props: {
        id: 'email',
        label: 'Почта',
        errorText: 'Некорректный email',
        required: true,
      },
    });

    const label = wrapper.get('label');

    expect(label.attributes('for')).toBe('email');
    expect(wrapper.get('.input-base__error').attributes('id')).toBe('email-error');
    expect(wrapper.get('.input-base__label-required').attributes('aria-hidden')).toBe('true');
  });

  it('отдаёт полю в describedBy только то, что есть в DOM', async () => {
    const wrapper = mount(InputBase, {
      props: {
        id: 'city',
        hint: 'Подсказка',
      },
      slots: {
        default: (params: { describedBy?: string }) => h('input', {
          'aria-describedby': params.describedBy,
        }),
      },
    });

    expect(wrapper.get('input').attributes('aria-describedby')).toBe('city-hint');

    await wrapper.setProps({
      errorText: 'Ошибка',
    });

    expect(wrapper.get('input').attributes('aria-describedby')).toBe('city-error');

    await wrapper.setProps({
      errorText: '',
      hint: '',
    });

    expect(wrapper.get('input').attributes('aria-describedby')).toBeUndefined();
  });

  it('при labelable false оставляет подпись div и даёт ей id', () => {
    const wrapper = mount(InputBase, {
      props: {
        id: 'city',
        label: 'Город',
        labelable: false,
      },
    });

    const label = wrapper.get('.input-base__label');

    expect(label.element.tagName).toBe('DIV');
    expect(label.attributes('id')).toBe('city-label');
  });

  it('помечает текст ошибки как alert', () => {
    const wrapper = mount(InputBase, {
      props: {
        errorText: 'Oops',
      },
    });

    expect(wrapper.get('.input-base__error').attributes('role')).toBe('alert');
  });
});
