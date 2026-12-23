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
} from 'vue';
import { CommonToast } from '../index';
import { resetToastQueue } from '../queue';
import { useCommonToast } from '@/composables';
import * as modules from '@/modules';

const mountedWrappers: Array<{
  unmount: () => void;
}> = [];

afterEach(() => {
  mountedWrappers.splice(0).forEach((wrapper) => {
    wrapper.unmount();
  });
  resetToastQueue();
  vi.useRealTimers();
  document.querySelectorAll('.common-icon-sprite').forEach((node) => {
    node.remove();
  });
  document.querySelectorAll('.common-toast').forEach((node) => {
    node.remove();
  });
});

function queryToasts(): HTMLElement[] {
  return Array.from(document.body.querySelectorAll<HTMLElement>('.common-toast__item'));
}

async function mountHost(options: {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  placement?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  itemSlot?: boolean;
} = {}) {
  const Host = defineComponent({
    components: {
      CommonToast,
    },
    setup() {
      const toast = useCommonToast();

      return {
        itemSlot: options.itemSlot ?? false,
        placement: options.placement ?? 'top-right',
        size: options.size ?? 'md',
        toast,
      };
    },
    template: `
      <div>
        <button
          type="button"
          class="host-trigger"
        >
          Действие
        </button>
        <CommonToast
          :size="size"
          :placement="placement"
        >
          <template
            v-if="itemSlot"
            #item="{ toast: item, close }"
          >
            <div class="host-toast">
              {{ item.title }}
              <button
                type="button"
                class="host-close"
                @click="close"
              >
                Скрыть
              </button>
            </div>
          </template>
        </CommonToast>
      </div>
    `,
  });

  const wrapper = mount(Host, {
    attachTo: document.body,
  });

  mountedWrappers.push(wrapper);
  await nextTick();

  return wrapper;
}

describe('component CommonToast', () => {
  it('добавляет тост через show', async () => {
    const wrapper = await mountHost();
    const toast = useCommonToast();

    toast.show({
      title: 'Сохранено',
      text: 'Черновик записан',
      duration: 0,
    });
    await nextTick();

    expect(queryToasts()).toHaveLength(1);
    expect(document.body.textContent).toContain('Сохранено');
    expect(document.body.textContent).toContain('Черновик записан');
    expect(wrapper.find('.host-trigger').exists()).toBe(true);
  });

  it('закрывает тост по таймеру', async () => {
    vi.useFakeTimers();
    await mountHost();
    const toast = useCommonToast();

    toast.show({
      title: 'Автозакрытие',
      duration: 1000,
    });
    await nextTick();

    expect(queryToasts()).toHaveLength(1);

    await vi.advanceTimersByTimeAsync(1000);
    await nextTick();

    expect(queryToasts()).toHaveLength(0);
  });

  it('не закрывает тост с duration 0 по таймеру', async () => {
    vi.useFakeTimers();
    await mountHost();
    const toast = useCommonToast();

    toast.show({
      title: 'Пока не закроют',
      duration: 0,
    });
    await nextTick();

    await vi.advanceTimersByTimeAsync(10000);
    await nextTick();

    expect(queryToasts()).toHaveLength(1);
  });

  it('ставит таймер на паузу при наведении', async () => {
    vi.useFakeTimers();
    await mountHost();
    const toast = useCommonToast();

    toast.show({
      title: 'Пауза',
      duration: 1000,
    });
    await nextTick();

    const item = queryToasts()[0];

    item.dispatchEvent(new MouseEvent('mouseenter'));
    await vi.advanceTimersByTimeAsync(1000);
    await nextTick();

    expect(queryToasts()).toHaveLength(1);

    item.dispatchEvent(new MouseEvent('mouseleave'));
    await vi.advanceTimersByTimeAsync(1000);
    await nextTick();

    expect(queryToasts()).toHaveLength(0);
  });

  it('ставит таймер на паузу при фокусе внутри тоста', async () => {
    vi.useFakeTimers();
    await mountHost();
    const toast = useCommonToast();

    toast.show({
      title: 'Фокус',
      duration: 1000,
    });
    await nextTick();

    const closeButton = document.body.querySelector<HTMLButtonElement>('button[aria-label="Закрыть"]');

    expect(closeButton).not.toBeNull();
    closeButton?.focus();
    await nextTick();

    await vi.advanceTimersByTimeAsync(1000);
    await nextTick();

    expect(queryToasts()).toHaveLength(1);

    closeButton?.blur();
    await nextTick();
    await vi.advanceTimersByTimeAsync(1000);
    await nextTick();

    expect(queryToasts()).toHaveLength(0);
  });

  it('закрывает тост кнопкой и через close', async () => {
    await mountHost();
    const toast = useCommonToast();
    const firstId = toast.show({
      title: 'Первый',
      duration: 0,
    });
    toast.show({
      title: 'Второй',
      duration: 0,
    });
    await nextTick();

    expect(queryToasts()).toHaveLength(2);

    document.body.querySelector<HTMLButtonElement>('button[aria-label="Закрыть"]')?.click();
    await nextTick();

    expect(queryToasts()).toHaveLength(1);

    toast.close(firstId);
    await nextTick();

    expect(document.body.textContent).toContain('Второй');

    toast.closeAll();
    await nextTick();

    expect(queryToasts()).toHaveLength(0);
  });

  it('ставит role="alert" только для error', async () => {
    await mountHost();
    const toast = useCommonToast();

    toast.info({
      title: 'Справка',
      duration: 0,
    });
    toast.success({
      title: 'Готово',
      duration: 0,
    });
    toast.warning({
      title: 'Внимание',
      duration: 0,
    });
    toast.error({
      title: 'Сбой',
      duration: 0,
    });
    await nextTick();

    const items = queryToasts();

    expect(items).toHaveLength(4);
    expect(items[0]?.getAttribute('role')).toBe('status');
    expect(items[1]?.getAttribute('role')).toBe('status');
    expect(items[2]?.getAttribute('role')).toBe('status');
    expect(items[3]?.getAttribute('role')).toBe('alert');
    expect(document.body.querySelector('.common-toast')?.getAttribute('aria-live')).toBeNull();
  });

  it('не крадёт фокус при появлении', async () => {
    const wrapper = await mountHost();
    const trigger = wrapper.get('.host-trigger').element as HTMLButtonElement;
    const toast = useCommonToast();

    trigger.focus();
    expect(document.activeElement).toBe(trigger);

    toast.show({
      title: 'Без фокуса',
      duration: 0,
    });
    await nextTick();

    expect(document.activeElement).toBe(trigger);
  });

  it('держит на экране не больше пяти тостов и показывает следующий из очереди', async () => {
    await mountHost();
    const toast = useCommonToast();
    const firstId = toast.show({
      title: 'Тост 1',
      duration: 0,
    });

    for (let index = 2; index <= 6; index += 1) {
      toast.show({
        title: `Тост ${index}`,
        duration: 0,
      });
    }

    await nextTick();

    expect(queryToasts()).toHaveLength(5);
    expect(document.body.textContent).toContain('Тост 1');
    expect(document.body.textContent).not.toContain('Тост 6');

    toast.close(firstId);
    await nextTick();

    expect(queryToasts()).toHaveLength(5);
    expect(document.body.textContent).toContain('Тост 6');
    expect(document.body.textContent).not.toContain('Тост 1');
  });

  it('рисует классы размера и угла, иконку статуса и слот item', async () => {
    await mountHost({
      size: 'lg',
      placement: 'bottom-left',
      itemSlot: true,
    });
    const toast = useCommonToast();

    toast.success({
      title: 'Слот',
      duration: 0,
    });
    await nextTick();

    const host = document.body.querySelector('.common-toast');

    expect(host?.classList.contains('common-toast--size-lg')).toBe(true);
    expect(host?.classList.contains('common-toast--placement-bottom-left')).toBe(true);
    expect(document.body.querySelector('.host-toast')?.textContent).toContain('Слот');

    document.body.querySelector<HTMLButtonElement>('.host-close')?.click();
    await nextTick();

    expect(queryToasts()).toHaveLength(0);
  });

  it('рисует иконку статуса и прячет её рядом с текстом', async () => {
    await mountHost();
    const toast = useCommonToast();

    toast.error({
      title: 'Ошибка сохранения',
      text: 'Повторите попытку',
      duration: 0,
    });
    await nextTick();

    const icon = document.body.querySelector('svg.common-icon');

    expect(icon?.querySelector('use')?.getAttribute('href')).toBe('#common-icon-x-circle');
    expect(icon?.getAttribute('aria-hidden')).toBe('true');
    expect(document.body.textContent).toContain('Ошибка');
  });

  it('не регистрирует композабл как компонент модуля', () => {
    expect('useCommonToast' in modules).toBe(false);
    expect('CommonToast' in modules).toBe(true);
  });
});
