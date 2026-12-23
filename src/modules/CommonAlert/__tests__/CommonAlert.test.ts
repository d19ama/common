import {
  afterEach,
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
import { CommonAlert } from '../index';

afterEach(() => {
  document.querySelectorAll('.common-icon-sprite').forEach((node) => {
    node.remove();
  });
});

describe('component CommonAlert', () => {
  it('ставит role="status" для info и success', () => {
    const info = mount(CommonAlert, {
      props: {
        title: 'Справка',
        text: 'Текст',
        status: 'info',
      },
    });
    const success = mount(CommonAlert, {
      props: {
        title: 'Готово',
        text: 'Текст',
        status: 'success',
      },
    });

    expect(info.attributes('role')).toBe('status');
    expect(success.attributes('role')).toBe('status');
  });

  it('ставит role="alert" для warning и error', () => {
    const warning = mount(CommonAlert, {
      props: {
        title: 'Внимание',
        text: 'Текст',
        status: 'warning',
      },
    });
    const error = mount(CommonAlert, {
      props: {
        title: 'Сбой',
        text: 'Текст',
        status: 'error',
      },
    });

    expect(warning.attributes('role')).toBe('alert');
    expect(error.attributes('role')).toBe('alert');
  });

  it('по умолчанию не ставит класс заливки', () => {
    const wrapper = mount(CommonAlert, {
      props: {
        title: 'Заголовок',
      },
    });

    expect(wrapper.classes()).not.toContain('common-alert--fill');
  });

  it('ставит класс заливки, когда fill включён', () => {
    const wrapper = mount(CommonAlert, {
      props: {
        title: 'Заголовок',
        fill: true,
      },
    });

    expect(wrapper.classes()).toContain('common-alert--fill');
  });

  it('пишет кастомные цвета в CSS-переменные и они сильнее статуса', () => {
    const wrapper = mount(CommonAlert, {
      props: {
        title: 'Заголовок',
        status: 'error',
        fill: true,
        backgroundColor: 'var(--common-color-ui-tertiary)',
        borderColor: 'var(--common-color-primary-light)',
        textColor: 'var(--common-color-primary-dark)',
      },
    });

    expect(wrapper.classes()).toContain('common-alert--status-error');
    expect(wrapper.classes()).toContain('common-alert--custom-background');
    expect(wrapper.attributes('style')).toContain('--common-alert-background: var(--common-color-ui-tertiary)');
    expect(wrapper.attributes('style')).toContain('--common-alert-border: var(--common-color-primary-light)');
    expect(wrapper.attributes('style')).toContain('--common-alert-color: var(--common-color-primary-dark)');
  });

  it('рисует классы размера и статуса', () => {
    const wrapper = mount(CommonAlert, {
      props: {
        title: 'Заголовок',
        size: 'lg',
        status: 'success',
      },
    });

    expect(wrapper.classes()).toContain('common-alert');
    expect(wrapper.classes()).toContain('common-alert--size-lg');
    expect(wrapper.classes()).toContain('common-alert--status-success');
  });

  it('не ставит глиф xl на крупный алерт', () => {
    const wrapper = mount(CommonAlert, {
      props: {
        title: 'Крупный',
        size: 'xl',
      },
    });

    expect(wrapper.classes()).toContain('common-alert--size-xl');
    expect(wrapper.get('svg.common-icon').classes()).toContain('common-icon--size-lg');
  });

  it('подменяет неизвестные status и size', () => {
    const wrapper = mount(CommonAlert, {
      props: {
        title: 'Заголовок',
        status: 'notice' as 'info',
        size: 'xxl' as 'md',
      },
    });

    expect(wrapper.classes()).toContain('common-alert--status-info');
    expect(wrapper.classes()).toContain('common-alert--size-md');
    expect(wrapper.attributes('role')).toBe('status');
  });

  it('рисует иконку статуса и прячет её, если рядом есть текст', () => {
    const wrapper = mount(CommonAlert, {
      props: {
        title: 'Ошибка сохранения',
        text: 'Повторите попытку',
        status: 'error',
      },
    });
    const icon = wrapper.get('svg.common-icon');

    expect(icon.get('use').attributes('href')).toBe('#common-icon-x-circle');
    expect(icon.classes()).toContain('common-icon--size-md');
    expect(icon.attributes('aria-hidden')).toBe('true');
    expect(wrapper.text()).toContain('Ошибка');
    expect(wrapper.text()).toContain('Ошибка сохранения');
  });

  it('подставляет иконку по статусу', () => {
    const wrapper = mount(CommonAlert, {
      props: {
        title: 'Готово',
        status: 'success',
      },
    });

    expect(wrapper.get('svg.common-icon use').attributes('href')).toBe('#common-icon-check-circle');
  });

  it('закрывает алерт, обновляет visible и эмитит close', async () => {
    const wrapper = mount(CommonAlert, {
      props: {
        title: 'Можно закрыть',
        text: 'Текст',
        closable: true,
        visible: true,
      },
    });

    const closeIcon = wrapper.get('button[aria-label="Закрыть"] svg.common-icon');

    expect(closeIcon.classes()).toContain('common-icon--size-md');

    await wrapper.get('button[aria-label="Закрыть"]').trigger('click');

    expect(wrapper.emitted('close')).toHaveLength(1);
    expect(wrapper.emitted('update:visible')).toEqual([
      [
        false,
      ],
    ]);
    expect(wrapper.find('.common-alert').exists()).toBe(false);
  });

  it('закрывает алерт по Escape, если closable', async () => {
    const wrapper = mount(CommonAlert, {
      props: {
        title: 'Можно закрыть',
        closable: true,
      },
      attachTo: document.body,
    });

    await wrapper.get('.common-alert').trigger('keydown', {
      key: 'Escape',
    });

    expect(wrapper.emitted('close')).toHaveLength(1);
    expect(wrapper.find('.common-alert').exists()).toBe(false);

    wrapper.unmount();
  });

  it('не показывает кнопку закрытия без closable', () => {
    const wrapper = mount(CommonAlert, {
      props: {
        title: 'Статичное сообщение',
      },
    });

    expect(wrapper.find('button[aria-label="Закрыть"]').exists()).toBe(false);
  });

  it('не рисует алерт при visible=false', () => {
    const wrapper = mount(CommonAlert, {
      props: {
        title: 'Скрыт',
        visible: false,
      },
    });

    expect(wrapper.find('.common-alert').exists()).toBe(false);
  });

  it('рисует слоты title, default, icon, actions и close', () => {
    const wrapper = mount(CommonAlert, {
      props: {
        title: 'Из пропа',
        text: 'Из пропа',
        closable: true,
      },
      slots: {
        title: 'Заголовок из слота',
        default: 'Тело из слота',
        icon: '<span class="host-icon">★</span>',
        actions: '<button type="button">Повторить</button>',
        close: '<button type="button" class="host-close">Скрыть</button>',
      },
    });

    expect(wrapper.text()).toContain('Заголовок из слота');
    expect(wrapper.text()).toContain('Тело из слота');
    expect(wrapper.text()).not.toContain('Из пропа');
    expect(wrapper.find('.host-icon').exists()).toBe(true);
    expect(wrapper.find('svg.common-icon').exists()).toBe(false);
    expect(wrapper.text()).toContain('Повторить');
    expect(wrapper.find('.host-close').exists()).toBe(true);
    expect(wrapper.find('button[aria-label="Закрыть"]').exists()).toBe(false);
  });

  it('после закрытия переносит фокус на следующий контрол', async () => {
    const Host = defineComponent({
      components: {
        CommonAlert,
      },
      setup() {
        const visible = ref(true);

        return {
          visible,
        };
      },
      template: `
        <div>
          <CommonAlert
            v-model:visible="visible"
            title="Черновик сохранён"
            closable
          />
          <button
            type="button"
            class="after-alert"
          >
            Дальше
          </button>
        </div>
      `,
    });

    const wrapper = mount(Host, {
      attachTo: document.body,
    });
    const closeButton = wrapper.get('button[aria-label="Закрыть"]');
    const closeButtonElement = closeButton.element as HTMLButtonElement;

    closeButtonElement.focus();
    expect(document.activeElement).toBe(closeButtonElement);

    await closeButton.trigger('click');
    await nextTick();

    expect(wrapper.find('.common-alert').exists()).toBe(false);
    expect(document.activeElement).toBe(wrapper.get('.after-alert').element);

    wrapper.unmount();
  });
});
