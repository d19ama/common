import {
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { CommonTextarea } from '../index';

describe('component CommonTextarea', () => {
  it('связывает поле с подписью и ставит нативные атрибуты формы', () => {
    const wrapper = mount(CommonTextarea, {
      props: {
        id: 'comment',
        name: 'comment',
        label: 'Комментарий',
        required: true,
        hint: 'До 999 символов',
        value: '',
      },
    });

    const textarea = wrapper.get('textarea');
    const label = wrapper.get('label');

    expect(textarea.attributes('id')).toBe('comment');
    expect(textarea.attributes('name')).toBe('comment');
    expect(textarea.attributes('required')).toBeDefined();
    expect(textarea.attributes('maxlength')).toBe('999');
    expect(textarea.attributes('aria-describedby')).toContain('comment-counter');
    expect(label.attributes('for')).toBe('comment');
  });

  it('показывает счётчик длины и максимум', () => {
    const wrapper = mount(CommonTextarea, {
      props: {
        value: 'абв',
        maxLength: 10,
      },
    });

    expect(wrapper.get('.common-textarea__counter').text()).toBe('3 / 10');
  });

  it('пишет значение в v-model:value', async () => {
    const wrapper = mount(CommonTextarea, {
      props: {
        value: '',
      },
    });

    await wrapper.get('textarea').setValue('текст');

    expect(wrapper.emitted('update:value')?.[0]).toEqual([
      'текст',
    ]);
  });

  it('ставит disabled и aria-invalid на textarea', () => {
    const wrapper = mount(CommonTextarea, {
      props: {
        value: '',
        disabled: true,
        errorText: 'Ошибка',
      },
    });

    const textarea = wrapper.get('textarea');

    expect(textarea.attributes('disabled')).toBeDefined();
    expect(textarea.attributes('aria-invalid')).toBe('true');
  });
});
