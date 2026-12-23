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
import { CommonModal } from '../index';

const mountedWrappers: Array<{
  unmount: () => void;
}> = [];

function queryDialog(): HTMLElement | null {
  return document.body.querySelector('[role="dialog"], [role="alertdialog"]');
}

function isInertTree(element: Element): boolean {
  return element.closest('[inert]') !== null;
}

async function mountModal(options: {
  visible?: boolean;
  title?: string;
  important?: boolean;
  size?: 'md' | 'full-page';
  close?: () => void;
} = {}) {
  const Host = defineComponent({
    components: {
      CommonModal,
    },
    setup() {
      const visible = ref(options.visible ?? true);
      const triggerRef = ref<HTMLButtonElement | null>(null);

      function openModal(): void {
        visible.value = true;
      }

      return {
        close: options.close,
        important: options.important ?? false,
        openModal,
        size: options.size ?? 'md',
        title: options.title ?? 'Подтверждение',
        triggerRef,
        visible,
      };
    },
    template: `
      <button
        ref="triggerRef"
        type="button"
        @click="openModal"
      >
        Открыть
      </button>
      <CommonModal
        v-model:visible="visible"
        :title="title"
        :important="important"
        :size="size"
        :close="close"
      >
        <p>Текст диалога</p>
        <template #footer>
          <button type="button">
            Сохранить
          </button>
        </template>
      </CommonModal>
    `,
  });

  const wrapper = mount(Host, {
    attachTo: document.body,
  });

  await nextTick();
  await nextTick();

  mountedWrappers.push(wrapper);

  return wrapper;
}

describe('component CommonModal', () => {
  afterEach(() => {
    while (mountedWrappers.length > 0) {
      try {
        mountedWrappers.pop()?.unmount();
      } catch {
        continue;
      }
    }

    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  });

  it('рисует диалог с именем из заголовка и aria-modal', async () => {
    const wrapper = await mountModal();
    const dialog = queryDialog();
    const title = document.body.querySelector('.common-modal__header');

    expect(dialog).not.toBeNull();
    expect(dialog?.getAttribute('aria-modal')).toBe('true');
    expect(dialog?.getAttribute('role')).toBe('dialog');
    expect(title?.id).toBeTruthy();
    expect(dialog?.getAttribute('aria-labelledby')).toBe(title?.id);
    expect(dialog?.textContent).toContain('Подтверждение');
    expect(dialog?.textContent).toContain('Текст диалога');

    wrapper.unmount();
  });

  it('даёт кнопке закрытия доступное имя', async () => {
    const wrapper = await mountModal();
    const closeButton = document.body.querySelector('.common-modal__button-close');

    expect(closeButton?.getAttribute('aria-label')).toBe('Закрыть');

    wrapper.unmount();
  });

  it('закрывает диалог по Escape и возвращает фокус на кнопку открытия', async () => {
    const wrapper = await mountModal({
      visible: false,
    });
    const trigger = wrapper.get('button');

    trigger.element.focus();
    await trigger.trigger('click');
    await nextTick();
    await nextTick();

    expect(queryDialog()).not.toBeNull();

    document.dispatchEvent(new KeyboardEvent('keydown', {
      key: 'Escape',
      bubbles: true,
    }));
    await nextTick();
    await nextTick();

    expect(wrapper.vm.visible).toBe(false);
    expect(queryDialog()).toBeNull();
    expect(document.activeElement).toBe(trigger.element);
    expect(isInertTree(trigger.element)).toBe(false);

    wrapper.unmount();
  });

  it('не закрывает important-диалог по Escape и ставит role alertdialog', async () => {
    const wrapper = await mountModal({
      important: true,
    });

    expect(queryDialog()?.getAttribute('role')).toBe('alertdialog');
    expect(document.body.querySelector('.common-modal__button-close')).toBeNull();

    document.dispatchEvent(new KeyboardEvent('keydown', {
      key: 'Escape',
      bubbles: true,
    }));
    await nextTick();

    expect(wrapper.vm.visible).toBe(true);
    expect(queryDialog()).not.toBeNull();

    wrapper.unmount();
  });

  it('закрывает диалог кликом по оверлею, если нажатие началось на нём', async () => {
    const wrapper = await mountModal();
    const overlay = document.body.querySelector('.common-modal__overlay');

    overlay?.dispatchEvent(new Event('pointerdown', {
      bubbles: true,
    }));
    overlay?.dispatchEvent(new MouseEvent('click', {
      bubbles: true,
    }));
    await nextTick();
    await nextTick();

    expect(wrapper.vm.visible).toBe(false);

    wrapper.unmount();
  });

  it('держит фокус внутри диалога по Tab', async () => {
    const wrapper = await mountModal();
    const dialog = queryDialog();
    const closeButton = document.body.querySelector<HTMLElement>('.common-modal__button-close');
    const saveButton = Array.from(document.body.querySelectorAll('button'))
      .find((button) => button.textContent?.includes('Сохранить'));

    expect(dialog).not.toBeNull();
    expect(closeButton).toBeTruthy();
    expect(saveButton).toBeTruthy();

    saveButton?.focus();
    document.dispatchEvent(new KeyboardEvent('keydown', {
      key: 'Tab',
      bubbles: true,
    }));
    await nextTick();

    expect(document.activeElement).toBe(closeButton);

    wrapper.unmount();
  });

  it('блокирует прокрутку страницы, пока диалог открыт', async () => {
    const wrapper = await mountModal();

    expect(document.body.style.overflow).toBe('hidden');
    expect(isInertTree(wrapper.get('button').element)).toBe(true);

    wrapper.vm.visible = false;
    await nextTick();
    await nextTick();

    expect(document.body.style.overflow).toBe('');
    expect(isInertTree(wrapper.get('button').element)).toBe(false);

    wrapper.unmount();
  });

  it('снимает диалог со стека при размонтировании открытого экземпляра', async () => {
    const wrapper = await mountModal();

    expect(document.body.style.overflow).toBe('hidden');

    wrapper.unmount();
    await nextTick();

    expect(document.body.style.overflow).toBe('');
    expect(queryDialog()).toBeNull();
  });

  it('оставляет нижний диалог в DOM и возвращает его после закрытия верхнего', async () => {
    const Host = defineComponent({
      components: {
        CommonModal,
      },
      setup() {
        const firstVisible = ref(true);
        const secondVisible = ref(false);

        return {
          firstVisible,
          secondVisible,
        };
      },
      template: `
        <CommonModal
          v-model:visible="firstVisible"
          title="Первый"
        >
          <input
            class="first-field"
            value="черновик"
          >
        </CommonModal>
        <CommonModal
          v-model:visible="secondVisible"
          title="Второй"
        >
          Второй текст
        </CommonModal>
      `,
    });

    const wrapper = mount(Host, {
      attachTo: document.body,
    });

    mountedWrappers.push(wrapper);

    await nextTick();
    await nextTick();

    wrapper.vm.secondVisible = true;
    await nextTick();
    await nextTick();

    const dialogs = document.body.querySelectorAll('.common-modal');
    const firstDialog = Array.from(dialogs).find((dialog) => dialog.textContent?.includes('Первый'));
    const secondDialog = Array.from(dialogs).find((dialog) => dialog.textContent?.includes('Второй'));

    expect(dialogs).toHaveLength(2);
    expect((firstDialog as HTMLElement | undefined)?.style.display).toBe('none');
    expect(secondDialog?.textContent).toContain('Второй текст');

    wrapper.vm.secondVisible = false;
    await nextTick();
    await nextTick();

    const restoredField = document.body.querySelector<HTMLInputElement>('.first-field');

    expect(document.body.textContent).toContain('Первый');
    expect(restoredField?.value).toBe('черновик');

    wrapper.unmount();
  });
});
