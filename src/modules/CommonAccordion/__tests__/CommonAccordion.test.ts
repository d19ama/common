import {
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import {
  defineComponent,
  nextTick,
} from 'vue';
import {
  CommonAccordion,
  CommonAccordionItem,
} from '../index';

function mountAccordion(options: {
  multiple?: boolean;
  firstActive?: boolean;
  secondDisabled?: boolean;
} = {}) {
  const Host = defineComponent({
    components: {
      CommonAccordion,
      CommonAccordionItem,
    },
    setup() {
      return {
        multiple: options.multiple ?? false,
        firstActive: options.firstActive ?? false,
        secondDisabled: options.secondDisabled ?? false,
      };
    },
    template: `
      <CommonAccordion :multiple="multiple">
        <CommonAccordionItem
          name="one"
          header-text="Первый"
          body-text="Тело первого"
          :active="firstActive"
        />
        <CommonAccordionItem
          name="two"
          header-text="Второй"
          body-text="Тело второго"
          :disabled="secondDisabled"
        />
      </CommonAccordion>
    `,
  });

  return mount(Host, {
    attachTo: document.body,
  });
}

describe('component CommonAccordion', () => {
  it('держит шапку кнопкой с aria-expanded и связью с панелью', () => {
    const wrapper = mountAccordion();
    const header = wrapper.get('button.common-accordion-item__header');
    const panelId = header.attributes('aria-controls');

    expect(header.attributes('aria-expanded')).toBe('false');
    expect(header.attributes('type')).toBe('button');
    expect(panelId).toBeTruthy();
    expect(wrapper.get(`#${panelId}`).attributes('role')).toBe('region');
    expect(wrapper.get(`#${panelId}`).attributes('aria-labelledby')).toBe(header.attributes('id'));

    wrapper.unmount();
  });

  it('открывает пункт по клику и закрывает его повторным кликом', async () => {
    const wrapper = mountAccordion();
    const headers = wrapper.findAll('button.common-accordion-item__header');

    await headers[0].trigger('click');

    expect(headers[0].attributes('aria-expanded')).toBe('true');
    expect(wrapper.text()).toContain('Тело первого');

    await headers[0].trigger('click');

    expect(headers[0].attributes('aria-expanded')).toBe('false');

    wrapper.unmount();
  });

  it('в одиночном режиме оставляет открытым только текущий пункт', async () => {
    const wrapper = mountAccordion();
    const headers = wrapper.findAll('button.common-accordion-item__header');

    await headers[0].trigger('click');
    await headers[1].trigger('click');

    expect(headers[0].attributes('aria-expanded')).toBe('false');
    expect(headers[1].attributes('aria-expanded')).toBe('true');

    wrapper.unmount();
  });

  it('в режиме multiple держит несколько пунктов открытыми', async () => {
    const wrapper = mountAccordion({
      multiple: true,
    });
    const headers = wrapper.findAll('button.common-accordion-item__header');

    await headers[0].trigger('click');
    await headers[1].trigger('click');

    expect(headers[0].attributes('aria-expanded')).toBe('true');
    expect(headers[1].attributes('aria-expanded')).toBe('true');

    wrapper.unmount();
  });

  it('не открывает пункт с disabled', async () => {
    const wrapper = mountAccordion({
      secondDisabled: true,
    });
    const headers = wrapper.findAll('button.common-accordion-item__header');

    await headers[1].trigger('click');

    expect(headers[1].attributes('disabled')).toBeDefined();
    expect(headers[1].attributes('aria-expanded')).toBe('false');

    wrapper.unmount();
  });

  it('показывает начальный active на первом рендере', () => {
    const wrapper = mountAccordion({
      firstActive: true,
    });
    const headers = wrapper.findAll('button.common-accordion-item__header');

    expect(headers[0].attributes('aria-expanded')).toBe('true');
    expect(headers[1].attributes('aria-expanded')).toBe('false');

    wrapper.unmount();
  });

  it('не делит состояние между двумя аккордеонами с одинаковыми name', async () => {
    const Host = defineComponent({
      components: {
        CommonAccordion,
        CommonAccordionItem,
      },
      template: `
        <div>
          <CommonAccordion class="first">
            <CommonAccordionItem
              name="shared"
              header-text="A"
              body-text="Тело A"
            />
          </CommonAccordion>
          <CommonAccordion class="second">
            <CommonAccordionItem
              name="shared"
              header-text="B"
              body-text="Тело B"
            />
          </CommonAccordion>
        </div>
      `,
    });

    const wrapper = mount(Host);
    const firstHeader = wrapper.get('.first button.common-accordion-item__header');
    const secondHeader = wrapper.get('.second button.common-accordion-item__header');

    await firstHeader.trigger('click');

    expect(firstHeader.attributes('aria-expanded')).toBe('true');
    expect(secondHeader.attributes('aria-expanded')).toBe('false');

    wrapper.unmount();
  });

  it('переводит фокус стрелкой вниз на следующую шапку', async () => {
    const wrapper = mountAccordion();
    const headers = wrapper.findAll('button.common-accordion-item__header');

    (headers[0].element as HTMLButtonElement).focus();
    await headers[0].trigger('keydown', {
      key: 'ArrowDown',
    });
    await nextTick();

    expect(document.activeElement).toBe(headers[1].element);

    wrapper.unmount();
  });
});
