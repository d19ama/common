import {
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import {
  defineComponent,
  nextTick,
  ref,
} from 'vue';
import { CommonDatePicker } from '../index';

function getInput(wrapper: ReturnType<typeof mount>) {
  return wrapper.get('[data-test-id="dp-input"]');
}

describe('component CommonDatePicker', () => {
  it('связывает поле с подписью и оставляет нативные атрибуты формы', () => {
    const wrapper = mount(CommonDatePicker, {
      props: {
        id: 'birth-date',
        name: 'birthDate',
        label: 'Дата рождения',
        required: true,
        date: '',
      },
    });

    const input = getInput(wrapper);

    expect(input.attributes('id')).toBe('dp-input-birth-date');
    expect(input.attributes('name')).toBe('birthDate');
    expect(input.attributes('aria-label')).toBe('Дата рождения');
    expect(input.attributes('required')).toBeDefined();
    expect(input.attributes('autocomplete')).toBe('off');
    expect(wrapper.text()).toContain('Дата рождения');
  });

  it('ставит disabled на нативный инпут', () => {
    const wrapper = mount(CommonDatePicker, {
      props: {
        disabled: true,
        date: '',
      },
    });

    expect(getInput(wrapper).attributes('disabled')).toBeDefined();
  });

  it('помечает поле невалидным при errorText', () => {
    const wrapper = mount(CommonDatePicker, {
      props: {
        errorText: 'Укажите дату',
        date: '',
      },
    });

    expect(getInput(wrapper).attributes('aria-invalid')).toBe('true');
    expect(wrapper.text()).toContain('Укажите дату');
  });

  it('открывает календарь на русском языке', async () => {
    const wrapper = mount(CommonDatePicker, {
      props: {
        date: '',
        label: 'Дата',
      },
      attachTo: document.body,
    });

    await getInput(wrapper).trigger('click');
    await nextTick();

    expect(document.body.textContent).toMatch(/янв|фев|мар|апр|ма[йя]|июн|июл|авг|сен|окт|ноя|дек/i);
    expect(document.body.textContent).toMatch(/пн/);

    wrapper.unmount();
  });

  it('пишет выбранное значение в v-model:date', async () => {
    const date = ref<string>('');

    const Host = defineComponent({
      components: {
        CommonDatePicker,
      },
      setup() {
        return {
          date,
        };
      },
      template: `
        <CommonDatePicker
          v-model:date="date"
          :text-input="true"
        />
      `,
    });

    const wrapper = mount(Host, {
      attachTo: document.body,
    });
    const input = wrapper.get('[data-test-id="dp-input"]');

    await input.setValue('2026.12.23');
    await input.trigger('keydown.enter');
    await input.trigger('blur');
    await nextTick();

    expect(date.value).toBe('2026.12.23');

    wrapper.unmount();
  });
});
