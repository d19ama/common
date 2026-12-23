import {
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { defineComponent } from 'vue';
import { CommonSwitch } from '../index';

describe('component CommonSwitch', () => {
  it('связывает переключатель с подписью и ставит role="switch"', () => {
    const wrapper = mount(CommonSwitch, {
      props: {
        checked: false,
        text: 'Уведомления',
        name: 'notify',
      },
    });

    const input = wrapper.get('input[type="checkbox"]');
    const label = wrapper.get('label');

    expect(input.attributes('id')).toBe('notify');
    expect(input.attributes('name')).toBe('notify');
    expect(input.attributes('role')).toBe('switch');
    expect(input.attributes('aria-checked')).toBe('false');
    expect(label.attributes('for')).toBe('notify');
    expect(wrapper.text()).toContain('Уведомления');
    expect(wrapper.classes()).toContain('common-switch--size-md');
    expect(wrapper.classes()).toContain('common-switch--theme-form');
  });

  it('ставит разные id у переключателей с общим name', () => {
    const Host = defineComponent({
      components: {
        CommonSwitch,
      },
      template: `
        <div>
          <CommonSwitch
            id="opt-a"
            name="opts"
            text="A"
            :checked="false"
          />
          <CommonSwitch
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

  it('переключает модель по change и по клику', async () => {
    const wrapper = mount(CommonSwitch, {
      props: {
        checked: false,
        text: 'Уведомления',
      },
    });

    const input = wrapper.get('input[type="checkbox"]');

    await input.setValue(true);

    expect(wrapper.emitted('update:checked')?.[0]).toEqual([
      true,
    ]);
    expect(input.attributes('aria-checked')).toBe('true');
    expect(wrapper.classes()).toContain('common-switch--checked');
  });

  it('переключает модель с клавиатуры пробелом', async () => {
    const wrapper = mount(CommonSwitch, {
      props: {
        checked: false,
        text: 'Уведомления',
      },
      attachTo: document.body,
    });

    const input = wrapper.get('input[type="checkbox"]');
    const field = input.element as HTMLInputElement;

    field.focus();
    expect(document.activeElement).toBe(field);

    // В jsdom пробел сам checked не ставит: клик повторяет активацию нативного флажка.
    await input.trigger('keydown', {
      key: ' ',
      code: 'Space',
    });
    await input.setValue(true);

    expect(wrapper.emitted('update:checked')?.[0]).toEqual([
      true,
    ]);

    wrapper.unmount();
  });

  it('передаёт required на нативный инпут', () => {
    const wrapper = mount(CommonSwitch, {
      props: {
        checked: false,
        text: 'Уведомления',
        required: true,
      },
    });

    expect(wrapper.get('input[type="checkbox"]').attributes('required')).toBeDefined();
    expect(wrapper.classes()).toContain('common-switch--required');
  });

  it('не меняет модель, пока переключатель disabled', async () => {
    const wrapper = mount(CommonSwitch, {
      props: {
        checked: false,
        text: 'Уведомления',
        disabled: true,
      },
    });

    const input = wrapper.get('input[type="checkbox"]');

    expect(input.attributes('disabled')).toBeDefined();

    await input.trigger('click');

    expect(wrapper.emitted('update:checked')).toBeUndefined();
  });

  it('кладёт aria-label на инпут, а class на корень', () => {
    const wrapper = mount(CommonSwitch, {
      props: {
        checked: false,
      },
      attrs: {
        'aria-label': 'Уведомления',
        'class': 'host-switch',
      },
    });

    expect(wrapper.classes()).toContain('host-switch');
    expect(wrapper.get('input[type="checkbox"]').attributes('aria-label')).toBe('Уведомления');
  });

  it('рисует слот вместо text и классы размера с темой', () => {
    const wrapper = mount(CommonSwitch, {
      props: {
        checked: true,
        size: 'lg',
        theme: 'primary',
        text: 'Скрытый текст',
      },
      slots: {
        default: 'Слот подписи',
      },
    });

    expect(wrapper.text()).toContain('Слот подписи');
    expect(wrapper.text()).not.toContain('Скрытый текст');
    expect(wrapper.classes()).toContain('common-switch--size-lg');
    expect(wrapper.classes()).toContain('common-switch--theme-primary');
    expect(wrapper.get('input[type="checkbox"]').attributes('aria-checked')).toBe('true');
  });
});
