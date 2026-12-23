import {
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { CommonInput } from '../index';

describe('component CommonInput', () => {
  it('связывает поле с подписью и ставит нативные атрибуты формы', () => {
    const wrapper = mount(CommonInput, {
      props: {
        id: 'user-email',
        name: 'email',
        label: 'Почта',
        type: 'email',
        required: true,
        hint: 'Рабочая почта',
        value: '',
      },
    });

    const input = wrapper.get('input');
    const label = wrapper.get('label');

    expect(input.attributes('id')).toBe('user-email');
    expect(input.attributes('name')).toBe('email');
    expect(input.attributes('type')).toBe('email');
    expect(input.attributes('required')).toBeDefined();
    expect(input.attributes('autocomplete')).toBe('email');
    expect(input.attributes('aria-describedby')).toContain('user-email-hint');
    expect(label.attributes('for')).toBe('user-email');
  });

  it('ставит disabled и aria-invalid на нативный инпут', () => {
    const wrapper = mount(CommonInput, {
      props: {
        disabled: true,
        errorText: 'Ошибка',
        value: '',
      },
    });

    const input = wrapper.get('input');

    expect(input.attributes('disabled')).toBeDefined();
    expect(input.attributes('aria-invalid')).toBe('true');
  });

  it('пишет значение в v-model:value и шлёт input', async () => {
    const wrapper = mount(CommonInput, {
      props: {
        value: '',
      },
    });

    await wrapper.get('input').setValue('текст');

    expect(wrapper.emitted('update:value')?.[0]).toEqual([
      'текст',
    ]);
    expect(wrapper.emitted('input')?.[0]).toEqual([
      'текст',
    ]);
  });

  it('для type=number сохраняет промежуточный ввод и подрезает значение на blur', async () => {
    const wrapper = mount(CommonInput, {
      props: {
        type: 'number',
        min: 0,
        max: 10,
        value: '',
      },
    });

    const input = wrapper.get('input');

    await input.setValue('12');
    await input.trigger('blur');

    expect(wrapper.emitted('update:value')?.at(-1)).toEqual([
      10,
    ]);
  });

  it('выравнивает текст по пропу position', () => {
    const wrapper = mount(CommonInput, {
      props: {
        position: 'center',
        value: '',
      },
    });

    expect(wrapper.classes()).toContain('common-input--position-center');
  });
});
