import {
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { CommonTag } from '../index';

describe('component CommonTag', () => {
  it('приводит текст к нижнему регистру', () => {
    const wrapper = mount(CommonTag, {
      props: {
        id: 'od',
        text: 'Overdrive',
      },
    });

    expect(wrapper.text()).toBe('overdrive');
  });

  it('не эмитит click, пока clickable выключен', async () => {
    const wrapper = mount(CommonTag, {
      props: {
        id: 'od',
        text: 'Overdrive',
      },
    });

    await wrapper.trigger('click');

    expect(wrapper.emitted('click')).toBeUndefined();
  });

  it('эмитит click с id, когда clickable включён', async () => {
    const wrapper = mount(CommonTag, {
      props: {
        id: 'od',
        text: 'Overdrive',
        clickable: true,
      },
    });

    await wrapper.trigger('click');

    expect(wrapper.emitted('click')).toEqual([
      [
        'od',
      ],
    ]);
  });

  it('эмитит remove:tag с id и не эмитит click', async () => {
    const wrapper = mount(CommonTag, {
      props: {
        id: 'fuzz',
        text: 'Fuzz',
        clickable: true,
        removable: true,
      },
    });

    await wrapper.find('.common-tag__remove').trigger('click');

    expect(wrapper.emitted('remove:tag')).toEqual([
      [
        'fuzz',
      ],
    ]);
    expect(wrapper.emitted('click')).toBeUndefined();
  });
});
