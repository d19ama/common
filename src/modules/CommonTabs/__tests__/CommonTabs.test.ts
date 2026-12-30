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
import { CommonTabs } from '../index';
import type { CommonTabsItem } from '../types';

function createTabs(): CommonTabsItem[] {
  return [
    {
      id: '1',
      active: true,
      label: 'Первая',
    },
    {
      id: '2',
      active: false,
      label: 'Вторая',
    },
    {
      id: '3',
      active: false,
      disabled: true,
      label: 'Третья',
    },
    {
      id: '4',
      active: false,
      label: 'Четвёртая',
    },
  ];
}

function mountTabs(options: {
  tabs?: CommonTabsItem[];
  label?: string;
  withPanels?: boolean;
} = {}) {
  const tabs = ref(options.tabs ?? createTabs());

  const Host = defineComponent({
    components: {
      CommonTabs,
    },
    setup() {
      return {
        tabs,
        label: options.label ?? 'Разделы',
        withPanels: options.withPanels ?? false,
      };
    },
    template: options.withPanels
      ? `
        <CommonTabs
          v-model:tabs="tabs"
          :label="label"
        >
          <template #panel-1>Панель 1</template>
          <template #panel-2>Панель 2</template>
          <template #panel-4>Панель 4</template>
        </CommonTabs>
      `
      : `
        <CommonTabs
          v-model:tabs="tabs"
          :label="label"
        />
      `,
  });

  return {
    tabs,
    wrapper: mount(Host, {
      attachTo: document.body,
    }),
  };
}

describe('component CommonTabs', () => {
  it('рисует tablist и вкладки с aria-selected', () => {
    const {
      wrapper,
    } = mountTabs();
    const tablist = wrapper.get('[role="tablist"]');
    const tabs = wrapper.findAll('[role="tab"]');

    expect(tablist.attributes('aria-label')).toBe('Разделы');
    expect(tablist.attributes('aria-orientation')).toBe('horizontal');
    expect(tabs).toHaveLength(4);
    expect(tabs[0].attributes('aria-selected')).toBe('true');
    expect(tabs[0].attributes('tabindex')).toBe('0');
    expect(tabs[1].attributes('aria-selected')).toBe('false');
    expect(tabs[1].attributes('tabindex')).toBe('-1');
    expect(tabs[2].attributes('disabled')).toBeDefined();

    wrapper.unmount();
  });

  it('выбирает вкладку по клику и обновляет модель tabs', async () => {
    const {
      tabs,
      wrapper,
    } = mountTabs();
    const items = wrapper.findAll('[role="tab"]');

    await items[1].trigger('click');

    expect(tabs.value[1].active).toBe(true);
    expect(tabs.value[0].active).toBe(false);
    expect(wrapper.findAll('[role="tab"]')[1].attributes('aria-selected')).toBe('true');

    wrapper.unmount();
  });

  it('не выбирает выключенную вкладку и не повторяет текущую', async () => {
    const {
      tabs,
      wrapper,
    } = mountTabs();
    const items = wrapper.findAll('[role="tab"]');

    await items[0].trigger('click');
    await items[2].trigger('click');

    expect(tabs.value[0].active).toBe(true);
    expect(tabs.value[2].active).toBe(false);

    wrapper.unmount();
  });

  it('шлёт change:tab с id выбранного пункта', async () => {
    const wrapper = mount(CommonTabs, {
      props: {
        tabs: createTabs(),
      },
    });

    await wrapper.findAll('[role="tab"]')[1].trigger('click');

    expect(wrapper.emitted('change:tab')?.[0]).toEqual([
      '2',
    ]);
    expect(wrapper.emitted('update:tabs')?.[0]?.[0]).toEqual([
      {
        id: '1',
        active: false,
        label: 'Первая',
      },
      {
        id: '2',
        active: true,
        label: 'Вторая',
      },
      {
        id: '3',
        active: false,
        disabled: true,
        label: 'Третья',
      },
      {
        id: '4',
        active: false,
        label: 'Четвёртая',
      },
    ]);

    wrapper.unmount();
  });

  it('связывает вкладку с панелью и прячет неактивные панели', async () => {
    const {
      wrapper,
    } = mountTabs({
      withPanels: true,
    });
    const firstTab = wrapper.findAll('[role="tab"]')[0];
    const panelId = firstTab.attributes('aria-controls');

    expect(panelId).toBeTruthy();
    expect(wrapper.get(`#${panelId}`).attributes('role')).toBe('tabpanel');
    expect(wrapper.get(`#${panelId}`).attributes('aria-labelledby')).toBe(firstTab.attributes('id'));
    expect(wrapper.get(`#${panelId}`).attributes('hidden')).toBeUndefined();
    expect(wrapper.text()).toContain('Панель 1');

    await wrapper.findAll('[role="tab"]')[1].trigger('click');

    expect(wrapper.get(`#${panelId}`).attributes('hidden')).toBeDefined();
    expect(wrapper.text()).toContain('Панель 2');

    wrapper.unmount();
  });

  it('переводит фокус и выбор стрелкой вправо, пропуская выключенную вкладку', async () => {
    const {
      wrapper,
    } = mountTabs();
    const items = wrapper.findAll('[role="tab"]');

    (items[1].element as HTMLButtonElement).focus();
    await items[1].trigger('keydown', {
      key: 'ArrowRight',
    });
    await nextTick();

    expect(document.activeElement).toBe(items[3].element);
    expect(items[3].attributes('aria-selected')).toBe('true');

    wrapper.unmount();
  });

  it('ставит класс размера, если передан size', () => {
    const wrapper = mount(CommonTabs, {
      props: {
        tabs: createTabs(),
        size: 'sm',
      },
    });

    expect(wrapper.classes()).toContain('common-tabs--size-sm');

    wrapper.unmount();
  });

  it('без size не ставит класс шкалы', () => {
    const wrapper = mount(CommonTabs, {
      props: {
        tabs: createTabs(),
      },
    });

    expect(wrapper.classes().some((name) => {
      return name.startsWith('common-tabs--size-');
    })).toBe(false);

    wrapper.unmount();
  });

  it('ставит фокус на первую и последнюю доступную вкладку по Home и End', async () => {
    const {
      wrapper,
    } = mountTabs();
    const items = wrapper.findAll('[role="tab"]');

    (items[1].element as HTMLButtonElement).focus();
    await items[1].trigger('keydown', {
      key: 'End',
    });
    await nextTick();

    expect(document.activeElement).toBe(items[3].element);

    await items[3].trigger('keydown', {
      key: 'Home',
    });
    await nextTick();

    expect(document.activeElement).toBe(items[0].element);

    wrapper.unmount();
  });
});
