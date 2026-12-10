import {
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { CommonAvatar } from '../index';

describe('component CommonAvatar', () => {
  it('берёт первые буквы двух слов', () => {
    const wrapper = mount(CommonAvatar, {
      props: {
        name: 'Иван Петров Сидоров',
      },
    });

    expect(wrapper.text()).toBe('ИП');
    expect(wrapper.find('img').exists()).toBe(false);
  });

  it('берёт две первые буквы одного слова', () => {
    const wrapper = mount(CommonAvatar, {
      props: {
        name: 'Иван',
      },
    });

    expect(wrapper.text()).toBe('ИВ');
  });

  it('пустое имя оставляет круг без текста', () => {
    const wrapper = mount(CommonAvatar, {
      props: {
        name: '   ',
      },
    });

    expect(wrapper.text()).toBe('');
  });

  it('битая картинка заменяется инициалами', async () => {
    const wrapper = mount(CommonAvatar, {
      props: {
        src: '/missing.png',
        name: 'Мария Иванова',
      },
    });

    await wrapper.find('img').trigger('error');

    expect(wrapper.find('img').exists()).toBe(false);
    expect(wrapper.text()).toBe('МИ');
  });
});
