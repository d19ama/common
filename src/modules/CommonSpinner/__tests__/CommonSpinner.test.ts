import {
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { defineComponent } from 'vue';
import {
  CommonSpinner,
  CommonSpinnerOverlay,
} from '../index';

describe('component CommonSpinner', () => {
  it('рисует индикатор со статусом загрузки и скрытым значком', () => {
    const wrapper = mount(CommonSpinner);

    expect(wrapper.classes()).toContain('common-spinner');
    expect(wrapper.classes()).toContain('common-spinner--size-md');
    expect(wrapper.classes()).toContain('common-spinner--theme-primary');
    expect(wrapper.attributes('role')).toBe('status');
    expect(wrapper.attributes('aria-label')).toBe('Загрузка');

    const icon = wrapper.get('svg');

    expect(icon.attributes('aria-hidden')).toBe('true');
    expect(icon.attributes('focusable')).toBe('false');
    expect(icon.classes()).toContain('common-spinner__icon');
  });

  it('ставит классы размера и темы', () => {
    const wrapper = mount(CommonSpinner, {
      props: {
        size: 'xs',
        theme: 'secondary',
      },
    });

    expect(wrapper.classes()).toContain('common-spinner--size-xs');
    expect(wrapper.classes()).toContain('common-spinner--theme-secondary');
  });

  it('принимает имя и скрытие с хоста', () => {
    const wrapper = mount(CommonSpinner, {
      attrs: {
        'aria-label': 'Сохранение',
        'aria-hidden': 'true',
      },
    });

    expect(wrapper.attributes('aria-label')).toBe('Сохранение');
    expect(wrapper.attributes('aria-hidden')).toBe('true');
  });
});

describe('component CommonSpinnerOverlay', () => {
  it('закрывает родителя статусом загрузки и передаёт размер и тему', () => {
    const wrapper = mount(CommonSpinnerOverlay, {
      props: {
        size: 'lg',
        theme: 'tertiary',
      },
    });

    expect(wrapper.classes()).toContain('common-spinner-overlay');
    expect(wrapper.attributes('role')).toBe('status');
    expect(wrapper.attributes('aria-label')).toBe('Загрузка');
    expect(wrapper.attributes('aria-busy')).toBe('true');

    const spinner = wrapper.get('.common-spinner');

    expect(spinner.classes()).toContain('common-spinner--size-lg');
    expect(spinner.classes()).toContain('common-spinner--theme-tertiary');
    expect(spinner.attributes('aria-hidden')).toBe('true');
  });

  it('ставит inert на соседнее содержимое родителя и снимает его при размонтировании', async () => {
    const Host = defineComponent({
      components: {
        CommonSpinnerOverlay,
      },
      template: `
        <div class="host">
          <button type="button">Сохранить</button>
          <CommonSpinnerOverlay />
        </div>
      `,
    });
    const wrapper = mount(Host);
    const host = wrapper.get('.host').element;
    const button = wrapper.get('button').element;
    const overlay = wrapper.get('.common-spinner-overlay').element;

    expect(button.hasAttribute('inert')).toBe(true);
    expect(overlay.hasAttribute('inert')).toBe(false);

    const input = document.createElement('input');

    host.appendChild(input);
    await Promise.resolve();

    expect(input.hasAttribute('inert')).toBe(true);

    wrapper.unmount();

    expect(button.hasAttribute('inert')).toBe(false);
    expect(input.hasAttribute('inert')).toBe(false);
  });

  it('не снимает inert с узла, который хост заблокировал сам', () => {
    const Host = defineComponent({
      components: {
        CommonSpinnerOverlay,
      },
      template: `
        <div class="host">
          <button
            type="button"
            inert
          >
            Сохранить
          </button>
          <CommonSpinnerOverlay />
        </div>
      `,
    });
    const wrapper = mount(Host);
    const button = wrapper.get('button').element;

    wrapper.unmount();

    expect(button.hasAttribute('inert')).toBe(true);
  });

  it('держит inert, пока в родителе остаётся другой оверлей', async () => {
    const Host = defineComponent({
      components: {
        CommonSpinnerOverlay,
      },
      data() {
        return {
          firstVisible: true,
          secondVisible: true,
        };
      },
      template: `
        <div class="host">
          <button type="button">Сохранить</button>
          <CommonSpinnerOverlay v-if="firstVisible" />
          <CommonSpinnerOverlay v-if="secondVisible" />
        </div>
      `,
    });
    const wrapper = mount(Host);
    const button = wrapper.get('button').element;
    const overlays = wrapper.findAll('.common-spinner-overlay');

    expect(overlays).toHaveLength(2);
    expect(button.hasAttribute('inert')).toBe(true);
    expect(overlays[1]?.element.hasAttribute('inert')).toBe(false);

    await wrapper.setData({
      firstVisible: false,
    });

    expect(button.hasAttribute('inert')).toBe(true);

    await wrapper.setData({
      secondVisible: false,
    });

    expect(button.hasAttribute('inert')).toBe(false);
  });
});
