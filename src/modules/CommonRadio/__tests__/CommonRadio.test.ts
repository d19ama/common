import {
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { defineComponent } from 'vue';
import { CommonRadio } from '../index';

const options = [
  {
    id: 'card',
    text: 'Карта',
  },
  {
    id: 'cash',
    text: 'Наличные',
  },
  {
    id: 'invoice',
    text: 'Счёт',
    disabled: true,
  },
];

describe('component CommonRadio', () => {
  it('собирает нативную группу: fieldset, общее name и подписи', () => {
    const wrapper = mount(CommonRadio, {
      props: {
        value: 'card',
        name: 'pay',
        label: 'Оплата',
        options,
      },
    });

    const fieldset = wrapper.get('fieldset');
    const inputs = wrapper.findAll('input[type="radio"]');
    const labels = wrapper.findAll('label');

    expect(fieldset.attributes('disabled')).toBeUndefined();
    expect(wrapper.get('legend').text()).toContain('Оплата');
    expect(inputs).toHaveLength(3);
    expect(inputs[0]?.attributes('name')).toBe('pay');
    expect(inputs[1]?.attributes('name')).toBe('pay');
    expect(inputs[0]?.attributes('id')).toBeTruthy();
    expect(inputs[0]?.attributes('id')).not.toBe(inputs[1]?.attributes('id'));
    expect(labels[0]?.attributes('for')).toBe(inputs[0]?.attributes('id'));
    expect(inputs[0]?.element).toHaveProperty('checked', true);
    expect(wrapper.text()).toContain('Карта');
  });

  it('даёт разным экземплярам разные id при одинаковых пунктах', () => {
    const Host = defineComponent({
      components: {
        CommonRadio,
      },
      template: `
        <div>
          <CommonRadio
            name="first"
            value="card"
            :options="options"
          />
          <CommonRadio
            name="second"
            value="card"
            :options="options"
          />
        </div>
      `,
      setup() {
        return {
          options,
        };
      },
    });

    const wrapper = mount(Host);
    const inputs = wrapper.findAll('input[type="radio"]');

    expect(inputs[0]?.attributes('id')).not.toBe(inputs[3]?.attributes('id'));
    expect(inputs[0]?.attributes('name')).toBe('first');
    expect(inputs[3]?.attributes('name')).toBe('second');
  });

  it('меняет модель и шлёт input и change с id пункта', async () => {
    const wrapper = mount(CommonRadio, {
      props: {
        value: 'card',
        options,
      },
    });

    const cash = wrapper.findAll('input[type="radio"]')[1];

    await cash?.setValue(true);

    expect(wrapper.emitted('update:value')?.[0]).toEqual([
      'cash',
    ]);
    expect(wrapper.emitted('input')?.[0]).toEqual([
      'cash',
    ]);
    expect(wrapper.emitted('change')?.[0]).toEqual([
      'cash',
    ]);
  });

  it('сохраняет числовой id пункта в модели', async () => {
    const wrapper = mount(CommonRadio, {
      props: {
        value: 1,
        options: [
          {
            id: 1,
            text: 'Первый',
          },
          {
            id: 2,
            text: 'Второй',
          },
        ],
      },
    });

    await wrapper.findAll('input[type="radio"]')[1]?.setValue(true);

    expect(wrapper.emitted('update:value')?.[0]).toEqual([
      2,
    ]);
  });

  it('ставит required на инпуты и связывает ошибку с группой', () => {
    const wrapper = mount(CommonRadio, {
      props: {
        id: 'pay-group',
        value: '',
        required: true,
        errorText: 'Выберите способ',
        hint: 'Один вариант',
        options,
      },
    });

    const fieldset = wrapper.get('fieldset');
    const input = wrapper.get('input[type="radio"]');

    expect(input.attributes('required')).toBeDefined();
    expect(fieldset.attributes('aria-invalid')).toBe('true');
    expect(fieldset.attributes('aria-required')).toBe('true');
    expect(fieldset.attributes('aria-describedby')).toBe('pay-group-error');
    expect(wrapper.get('.common-radio__error').text()).toBe('Выберите способ');
    expect(wrapper.find('.common-radio__hint').exists()).toBe(false);
  });

  it('не меняет модель, пока группа disabled', async () => {
    const wrapper = mount(CommonRadio, {
      props: {
        value: 'card',
        disabled: true,
        options,
      },
    });

    const fieldset = wrapper.get('fieldset');
    const cash = wrapper.findAll('input[type="radio"]')[1];

    expect(fieldset.attributes('disabled')).toBeDefined();
    expect(cash?.attributes('disabled')).toBeDefined();

    await cash?.trigger('click');

    expect(wrapper.emitted('update:value')).toBeUndefined();
  });

  it('не выбирает пункт с disabled', async () => {
    const wrapper = mount(CommonRadio, {
      props: {
        value: 'card',
        options,
      },
    });

    const invoice = wrapper.findAll('input[type="radio"]')[2];

    expect(invoice?.attributes('disabled')).toBeDefined();

    await invoice?.trigger('click');

    expect(wrapper.emitted('update:value')).toBeUndefined();
    expect(wrapper.findAll('input[type="radio"]')[0]?.element).toHaveProperty('checked', true);
    expect(invoice?.element).toHaveProperty('checked', false);
  });

  it('кладёт aria-label на группу, а class на корень', () => {
    const wrapper = mount(CommonRadio, {
      props: {
        value: 'card',
        options,
      },
      attrs: {
        'aria-label': 'Способ оплаты',
        'class': 'host-radio',
      },
    });

    expect(wrapper.classes()).toContain('host-radio');
    expect(wrapper.get('fieldset').attributes('aria-label')).toBe('Способ оплаты');
  });
});
