import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import { mount } from '@vue/test-utils';
import {
  defineComponent,
  nextTick,
  ref,
} from 'vue';
import { CommonDrawer } from '../index';
import { CommonModal } from '../../CommonModal';

const mountedWrappers: Array<{
  unmount: () => void;
}> = [];

const transitionStubs = {
  Transition: false,
  transition: false,
};

function queryDialog(): HTMLElement | null {
  return document.body.querySelector('[role="dialog"], [role="alertdialog"]');
}

async function waitForDrawerGone(): Promise<void> {
  await vi.waitFor(() => {
    expect(document.body.querySelector('.common-drawer')).toBeNull();
  });
}

function isInertTree(element: Element): boolean {
  return element.closest('[inert]') !== null;
}

async function mountDrawer(options: {
  visible?: boolean;
  title?: string;
  important?: boolean;
  placement?: 'left' | 'right' | 'bottom';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  close?: () => void;
} = {}) {
  const Host = defineComponent({
    components: {
      CommonDrawer,
    },
    setup() {
      const visible = ref(options.visible ?? true);
      const triggerRef = ref<HTMLButtonElement | null>(null);

      function openDrawer(): void {
        visible.value = true;
      }

      return {
        close: options.close,
        important: options.important ?? false,
        openDrawer,
        placement: options.placement ?? 'right',
        size: options.size ?? 'md',
        title: options.title ?? 'Фильтры',
        triggerRef,
        visible,
      };
    },
    template: `
      <button
        ref="triggerRef"
        type="button"
        @click="openDrawer"
      >
        Открыть
      </button>
      <CommonDrawer
        v-model:visible="visible"
        :title="title"
        :important="important"
        :placement="placement"
        :size="size"
        :close="close"
      >
        <p>Текст панели</p>
        <template #footer>
          <button type="button">
            Сохранить
          </button>
        </template>
      </CommonDrawer>
    `,
  });

  const wrapper = mount(Host, {
    attachTo: document.body,
    global: {
      stubs: transitionStubs,
    },
  });

  await nextTick();
  await nextTick();

  mountedWrappers.push(wrapper);

  return wrapper;
}

describe('component CommonDrawer', () => {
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
    const wrapper = await mountDrawer();
    const dialog = queryDialog();
    const title = document.body.querySelector('.common-drawer__title');

    expect(dialog).not.toBeNull();
    expect(dialog?.getAttribute('aria-modal')).toBe('true');
    expect(dialog?.getAttribute('role')).toBe('dialog');
    expect(title?.id).toBeTruthy();
    expect(dialog?.getAttribute('aria-labelledby')).toBe(title?.id);
    expect(dialog?.textContent).toContain('Фильтры');
    expect(dialog?.textContent).toContain('Текст панели');
    expect(dialog?.classList.contains('common-drawer--placement-right')).toBe(true);
    expect(dialog?.classList.contains('common-drawer--size-md')).toBe(true);

    wrapper.unmount();
  });

  it('даёт кнопке закрытия доступное имя', async () => {
    const wrapper = await mountDrawer();
    const closeButton = document.body.querySelector('.common-drawer__button-close');

    expect(closeButton?.getAttribute('aria-label')).toBe('Закрыть');

    wrapper.unmount();
  });

  it('рисует крестик закрытия размера lg на кнопке sm', async () => {
    const wrapper = await mountDrawer();
    const closeButton = document.body.querySelector('.common-drawer__button-close');
    const closeIcon = closeButton?.querySelector('svg.common-icon');

    expect(closeButton?.classList.contains('common-button--size-sm')).toBe(true);
    expect(closeIcon?.classList.contains('common-icon--size-lg')).toBe(true);

    wrapper.unmount();
  });

  it('ставит класс стороны left и bottom', async () => {
    const left = await mountDrawer({
      placement: 'left',
    });

    expect(document.body.querySelector('.common-drawer')?.classList.contains('common-drawer--placement-left')).toBe(true);

    left.unmount();

    const bottom = await mountDrawer({
      placement: 'bottom',
      size: 'lg',
    });
    const dialog = document.body.querySelector('.common-drawer');

    expect(dialog?.classList.contains('common-drawer--placement-bottom')).toBe(true);
    expect(dialog?.classList.contains('common-drawer--size-lg')).toBe(true);

    bottom.unmount();
  });

  it('закрывает панель по Escape и возвращает фокус на кнопку открытия', async () => {
    const wrapper = await mountDrawer({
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
    await waitForDrawerGone();
    expect(document.activeElement).toBe(trigger.element);
    expect(isInertTree(trigger.element)).toBe(false);

    wrapper.unmount();
  });

  it('не закрывает important-панель по Escape и ставит role alertdialog', async () => {
    const wrapper = await mountDrawer({
      important: true,
    });

    expect(queryDialog()?.getAttribute('role')).toBe('alertdialog');
    expect(document.body.querySelector('.common-drawer__button-close')).toBeNull();

    document.dispatchEvent(new KeyboardEvent('keydown', {
      key: 'Escape',
      bubbles: true,
    }));
    await nextTick();

    expect(wrapper.vm.visible).toBe(true);
    expect(queryDialog()).not.toBeNull();

    wrapper.unmount();
  });

  it('закрывает панель кликом по оверлею, если нажатие началось на нём', async () => {
    const wrapper = await mountDrawer();
    const overlay = document.body.querySelector('.common-drawer__overlay');

    overlay?.dispatchEvent(new Event('pointerdown', {
      bubbles: true,
    }));
    overlay?.dispatchEvent(new MouseEvent('click', {
      bubbles: true,
    }));
    await nextTick();
    await nextTick();

    expect(wrapper.vm.visible).toBe(false);
    await waitForDrawerGone();

    wrapper.unmount();
  });

  it('держит фокус внутри панели по Tab', async () => {
    const wrapper = await mountDrawer();
    const dialog = queryDialog();
    const closeButton = document.body.querySelector<HTMLElement>('.common-drawer__button-close');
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

  it('блокирует прокрутку страницы, пока панель открыта', async () => {
    const wrapper = await mountDrawer();

    expect(document.body.style.overflow).toBe('hidden');
    expect(isInertTree(wrapper.get('button').element)).toBe(true);

    wrapper.vm.visible = false;
    await waitForDrawerGone();

    expect(document.body.style.overflow).toBe('');
    expect(isInertTree(wrapper.get('button').element)).toBe(false);

    wrapper.unmount();
  });

  it('снимает панель со стека при размонтировании открытого экземпляра', async () => {
    const wrapper = await mountDrawer();

    expect(document.body.style.overflow).toBe('hidden');

    wrapper.unmount();
    await nextTick();

    expect(document.body.style.overflow).toBe('');
    expect(document.body.querySelector('.common-drawer')).toBeNull();
    expect(isInertTree(document.body)).toBe(false);
  });

  it('держит общий стек с модалкой: верхний диалог активен, прокрутка одна', async () => {
    const Host = defineComponent({
      components: {
        CommonDrawer,
        CommonModal,
      },
      setup() {
        const drawerVisible = ref(true);
        const modalVisible = ref(false);

        return {
          drawerVisible,
          modalVisible,
        };
      },
      template: `
        <button
          class="page-trigger"
          type="button"
        >
          Страница
        </button>
        <CommonDrawer
          v-model:visible="drawerVisible"
          title="Панель"
        >
          Текст панели
        </CommonDrawer>
        <CommonModal
          v-model:visible="modalVisible"
          title="Диалог"
        >
          Текст диалога
        </CommonModal>
      `,
    });

    const wrapper = mount(Host, {
      attachTo: document.body,
      global: {
        stubs: transitionStubs,
      },
    });

    mountedWrappers.push(wrapper);

    await nextTick();
    await nextTick();

    expect(document.body.style.overflow).toBe('hidden');
    expect(document.body.querySelector('.common-drawer')?.classList.contains('common-drawer--inactive')).toBe(false);

    wrapper.vm.modalVisible = true;
    await nextTick();
    await nextTick();

    const drawer = document.body.querySelector('.common-drawer');
    const modal = document.body.querySelector('.common-modal');

    expect(drawer?.classList.contains('common-drawer--inactive')).toBe(true);
    expect(modal?.classList.contains('common-modal--inactive')).toBe(false);
    expect(document.body.style.overflow).toBe('hidden');
    expect(isInertTree(wrapper.get('.page-trigger').element)).toBe(true);

    wrapper.vm.modalVisible = false;
    await vi.waitFor(() => {
      expect(document.body.querySelector('.common-modal')).toBeNull();
    });

    expect(document.body.querySelector('.common-drawer')?.classList.contains('common-drawer--inactive')).toBe(false);
    expect(document.body.style.overflow).toBe('hidden');

    wrapper.vm.drawerVisible = false;
    await waitForDrawerGone();

    expect(document.body.style.overflow).toBe('');
    expect(isInertTree(wrapper.get('.page-trigger').element)).toBe(false);

    wrapper.unmount();
  });

  it('ставит классы сдвига при открытии и закрытии', async () => {
    const wrapper = await mountDrawer({
      visible: false,
    });
    const trigger = wrapper.get('button');

    await trigger.trigger('click');
    await nextTick();
    await nextTick();

    const dialog = document.body.querySelector('.common-drawer');

    expect(dialog?.classList.contains('common-drawer-slide-right-enter-active')).toBe(true);

    wrapper.vm.visible = false;
    await nextTick();

    expect(document.body.querySelector('.common-drawer')?.classList.contains('common-drawer-slide-right-leave-active')).toBe(true);

    await waitForDrawerGone();

    wrapper.unmount();
  });
});
