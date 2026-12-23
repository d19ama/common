import {
  afterEach,
  describe,
  expect,
  it,
} from 'vitest';
import {
  flushPromises,
  mount,
} from '@vue/test-utils';
import {
  defineComponent,
  nextTick,
} from 'vue';
import { CommonTooltip } from '../index';
import type { CommonTooltipExpose } from '../types';

const mountedWrappers: Array<{
  unmount: () => void;
}> = [];

function queryTooltip(): HTMLElement | null {
  return document.body.querySelector('[role="tooltip"]');
}

function isTooltipVisible(): boolean {
  const tooltip = queryTooltip();

  if (!tooltip) {
    return false;
  }

  return tooltip.getAttribute('data-state') !== 'hidden';
}

async function showByFocus(button: HTMLButtonElement): Promise<void> {
  button.focus();
  button.dispatchEvent(new FocusEvent('focusin', {
    bubbles: true,
  }));
  await nextTick();
  await flushPromises();
}

async function mountTooltip(options: {
  title?: string;
  visible?: boolean;
  disabled?: boolean;
  label?: string;
  slot?: string;
  activator?: string;
} = {}) {
  const Host = defineComponent({
    components: {
      CommonTooltip,
    },
    setup() {
      return {
        activator: options.activator,
        disabled: options.disabled ?? false,
        label: options.label ?? 'Подсказка',
        slotContent: options.slot,
        title: options.title ?? 'Текст подсказки',
        visible: options.visible ?? true,
      };
    },
    template: `
      <CommonTooltip
        ref="tooltip"
        :title="title"
        :visible="visible"
        :disabled="disabled"
        :label="label"
      >
        <template
          v-if="activator"
          #activator
        >
          <button type="button">
            {{ activator }}
          </button>
        </template>
        <template
          v-if="slotContent"
          #default
        >
          {{ slotContent }}
        </template>
      </CommonTooltip>
    `,
  });

  const wrapper = mount(Host, {
    attachTo: document.body,
  });

  mountedWrappers.push(wrapper);
  await nextTick();
  await flushPromises();

  return wrapper;
}

describe('component CommonTooltip', () => {
  afterEach(() => {
    while (mountedWrappers.length > 0) {
      mountedWrappers.pop()?.unmount();
    }

    document.body.querySelectorAll('[data-tippy-root], [data-v-app]').forEach((node) => {
      node.remove();
    });
  });

  it('рисует кнопку-активатор с доступным именем', async () => {
    const wrapper = await mountTooltip();
    const button = wrapper.get('button');

    expect(button.attributes('type')).toBe('button');
    expect(button.attributes('aria-label')).toBe('Подсказка');
    expect(button.find('svg').attributes('aria-hidden')).toBe('true');
  });

  it('показывает текст пропа title по фокусу', async () => {
    const wrapper = await mountTooltip({
      title: 'Справка по полю',
    });
    const button = wrapper.get('button').element as HTMLButtonElement;

    await showByFocus(button);

    const tooltip = queryTooltip();

    expect(isTooltipVisible()).toBe(true);
    expect(tooltip?.textContent).toContain('Справка по полю');
    expect(button.getAttribute('aria-describedby')).toBe(tooltip?.closest('[data-tippy-root]')?.id);
  });

  it('ставит слот выше пропа title', async () => {
    const wrapper = await mountTooltip({
      title: 'Из пропа',
      slot: 'Из слота',
    });

    await showByFocus(wrapper.get('button').element as HTMLButtonElement);

    expect(queryTooltip()?.textContent).toContain('Из слота');
    expect(queryTooltip()?.textContent).not.toContain('Из пропа');
  });

  it('закрывает подсказку по Escape', async () => {
    const wrapper = await mountTooltip();
    const button = wrapper.get('button').element as HTMLButtonElement;

    await showByFocus(button);

    expect(isTooltipVisible()).toBe(true);

    document.dispatchEvent(new KeyboardEvent('keydown', {
      key: 'Escape',
    }));
    await nextTick();
    await flushPromises();

    expect(button.getAttribute('aria-describedby')).toBeNull();
  });

  it('не открывает подсказку при disabled', async () => {
    const wrapper = await mountTooltip({
      disabled: true,
    });
    const button = wrapper.get('button');

    await showByFocus(button.element as HTMLButtonElement);

    expect(button.attributes('disabled')).toBeDefined();
    expect(isTooltipVisible()).toBe(false);
  });

  it('при visible=false не открывается по фокусу и открывается через show', async () => {
    const wrapper = await mountTooltip({
      visible: false,
    });
    const tooltip = wrapper.getComponent(CommonTooltip);
    const button = wrapper.get('button').element as HTMLButtonElement;

    await showByFocus(button);

    expect(isTooltipVisible()).toBe(false);

    (tooltip.vm as unknown as CommonTooltipExpose).show();
    await nextTick();
    await flushPromises();

    expect(queryTooltip()?.textContent).toContain('Текст подсказки');
  });

  it('не показывает пустую подсказку без title и слота', async () => {
    const wrapper = await mountTooltip({
      title: '',
    });

    await showByFocus(wrapper.get('button').element as HTMLButtonElement);

    expect(isTooltipVisible()).toBe(false);
  });

  it('передаёт close в слот содержимого', async () => {
    const Host = defineComponent({
      components: {
        CommonTooltip,
      },
      template: `
        <CommonTooltip>
          <template #activator>
            <button type="button">
              Открыть
            </button>
          </template>
          <template #default="{ close }">
            <button
              type="button"
              class="close-tooltip"
              @click="close"
            >
              Закрыть
            </button>
          </template>
        </CommonTooltip>
      `,
    });

    const wrapper = mount(Host, {
      attachTo: document.body,
    });

    mountedWrappers.push(wrapper);
    await nextTick();
    await flushPromises();

    await showByFocus(wrapper.get('button').element as HTMLButtonElement);

    const closeButton = document.body.querySelector('.close-tooltip') as HTMLButtonElement | null;

    expect(closeButton).not.toBeNull();
    expect(queryTooltip()?.textContent).toContain('Закрыть');

    closeButton?.click();
    await nextTick();
    await flushPromises();

    expect(wrapper.get('button').attributes('aria-describedby')).toBeUndefined();
  });
});
