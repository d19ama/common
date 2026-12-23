import {
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { defineComponent } from 'vue';
import { CommonCheckbox } from '../index';

describe('component CommonCheckbox', () => {
  it('связывает нативный флажок с подписью и оставляет его в обходе с клавиатуры', () => {
    const wrapper = mount(CommonCheckbox, {
      props: {
        checked: false,
        text: 'Согласен',
        name: 'agree',
      },
    });

    const input = wrapper.get('input[type="checkbox"]');
    const label = wrapper.get('label');

    expect(input.attributes('id')).toBe('agree');
    expect(input.attributes('name')).toBe('agree');
    expect(label.attributes('for')).toBe('agree');
    expect(input.attributes('disabled')).toBeUndefined();
    expect(wrapper.text()).toContain('Согласен');
  });

  it('ставит разные id у флажков с общим name', () => {
    const Host = defineComponent({
      components: {
        CommonCheckbox,
      },
      template: `
        <div>
          <CommonCheckbox
            id="opt-a"
            name="opts"
            text="A"
            :checked="false"
          />
          <CommonCheckbox
            id="opt-b"
            name="opts"
            text="B"
            :checked="false"
          />
        </div>
      `,
    });

    const wrapper = mount(Host);
    const inputs = wrapper.findAll('input[type="checkbox"]');

    expect(inputs[0]?.attributes('id')).toBe('opt-a');
    expect(inputs[1]?.attributes('id')).toBe('opt-b');
    expect(inputs[0]?.attributes('name')).toBe('opts');
    expect(inputs[1]?.attributes('name')).toBe('opts');
  });

  it('переключает модель по change', async () => {
    const wrapper = mount(CommonCheckbox, {
      props: {
        checked: false,
        text: 'Согласен',
      },
    });

    const input = wrapper.get('input[type="checkbox"]');

    await input.setValue(true);

    expect(wrapper.emitted('update:checked')?.[0]).toEqual([
      true,
    ]);
  });

  it('передаёт required на нативный инпут', () => {
    const wrapper = mount(CommonCheckbox, {
      props: {
        checked: false,
        text: 'Согласен',
        required: true,
      },
    });

    expect(wrapper.get('input[type="checkbox"]').attributes('required')).toBeDefined();
  });

  it('не меняет модель, пока флажок disabled', async () => {
    const wrapper = mount(CommonCheckbox, {
      props: {
        checked: false,
        text: 'Согласен',
        disabled: true,
      },
    });

    const input = wrapper.get('input[type="checkbox"]');

    expect(input.attributes('disabled')).toBeDefined();

    await input.trigger('click');

    expect(wrapper.emitted('update:checked')).toBeUndefined();
  });

  it('ставит свойство indeterminate', () => {
    const wrapper = mount(CommonCheckbox, {
      props: {
        checked: false,
        text: 'Все',
        indeterminate: true,
      },
      attachTo: document.body,
    });

    const input = wrapper.get('input[type="checkbox"]').element as HTMLInputElement;

    expect(input.indeterminate).toBe(true);
    expect(wrapper.classes()).toContain('common-checkbox--indeterminate');

    wrapper.unmount();
  });

  it('кладёт aria-label на инпут, а class на корень', () => {
    const wrapper = mount(CommonCheckbox, {
      props: {
        checked: false,
      },
      attrs: {
        'aria-label': 'Согласие',
        'class': 'host-checkbox',
      },
    });

    expect(wrapper.classes()).toContain('host-checkbox');
    expect(wrapper.get('input[type="checkbox"]').attributes('aria-label')).toBe('Согласие');
  });
});
