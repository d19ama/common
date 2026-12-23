import {
  afterEach,
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import { CommonDropdown } from '../index';
import type { CommonDropdownItem } from '../types';

const ITEMS: CommonDropdownItem[] = [
  {
    id: 'edit',
    text: 'Изменить',
    icon: 'pencil',
  },
  {
    id: 'copy',
    text: 'Копировать',
  },
  {
    id: 'archive',
    text: 'В архив',
    disabled: true,
  },
  {
    id: 'delete',
    text: 'Удалить',
    danger: true,
  },
];

function mountDropdown(options: Parameters<typeof mount<typeof CommonDropdown>>[1] = {}) {
  return mount(CommonDropdown, {
    attachTo: document.body,
    props: {
      items: ITEMS,
      ...options.props,
    },
    ...options,
  });
}

async function openByClick(wrapper: ReturnType<typeof mountDropdown>): Promise<void> {
  await wrapper.get('.common-dropdown__activator').trigger('click');
  await nextTick();
  await nextTick();
}

afterEach(() => {
  document.body.innerHTML = '';
  document.querySelectorAll('.common-icon-sprite').forEach((node) => {
    node.remove();
  });
});

describe('component CommonDropdown', () => {
  it('открывает меню кликом и ставит aria-expanded', async () => {
    const wrapper = mountDropdown();
    const button = wrapper.get('button.common-dropdown__activator-control');

    expect(wrapper.classes()).toContain('common-dropdown');
    expect(wrapper.classes()).toContain('common-dropdown--size-md');
    expect(wrapper.classes()).toContain('common-dropdown--theme-light');
    expect(button.attributes('aria-haspopup')).toBe('menu');
    expect(button.attributes('aria-expanded')).toBe('false');
    expect(wrapper.find('[role="menu"]').exists()).toBe(false);

    await openByClick(wrapper);

    expect(button.attributes('aria-expanded')).toBe('true');
    expect(wrapper.get('[role="menu"]').attributes('id')).toBeTruthy();
    expect(button.attributes('aria-controls')).toBe(wrapper.get('[role="menu"]').attributes('id'));
    expect(wrapper.findAll('[role="menuitem"]')).toHaveLength(4);
    expect(wrapper.text()).toContain('Изменить');

    wrapper.unmount();
  });

  it('выбирает пункт, шлёт select и закрывает меню', async () => {
    const wrapper = mountDropdown();

    await openByClick(wrapper);
    await wrapper.get('[data-item-id="copy"]').trigger('click');
    await nextTick();

    expect(wrapper.emitted('select')?.[0]).toEqual([
      'copy',
    ]);
    expect(wrapper.find('[role="menu"]').exists()).toBe(false);
    expect(wrapper.get('button.common-dropdown__activator-control').attributes('aria-expanded')).toBe('false');

    wrapper.unmount();
  });

  it('не выбирает выключенный пункт', async () => {
    const wrapper = mountDropdown();

    await openByClick(wrapper);
    await wrapper.get('[data-item-id="archive"]').trigger('click');
    await nextTick();

    expect(wrapper.emitted('select')).toBeUndefined();
    expect(wrapper.find('[role="menu"]').exists()).toBe(true);
    expect(wrapper.get('[data-item-id="archive"]').attributes('aria-disabled')).toBe('true');

    wrapper.unmount();
  });

  it('закрывает меню по Escape и возвращает фокус на активатор', async () => {
    const wrapper = mountDropdown();
    const button = wrapper.get('button.common-dropdown__activator-control');

    await openByClick(wrapper);
    await wrapper.get('[data-item-id="edit"]').trigger('keydown', {
      key: 'Escape',
    });
    await nextTick();

    expect(wrapper.find('[role="menu"]').exists()).toBe(false);
    expect(document.activeElement).toBe(button.element);

    wrapper.unmount();
  });

  it('ходит по пунктам стрелками, Home и End', async () => {
    const wrapper = mountDropdown();

    await openByClick(wrapper);

    const first = wrapper.get('[data-item-id="edit"]');
    expect(document.activeElement).toBe(first.element);

    await first.trigger('keydown', {
      key: 'ArrowDown',
    });
    await nextTick();
    expect(document.activeElement).toBe(wrapper.get('[data-item-id="copy"]').element);

    await wrapper.get('[data-item-id="copy"]').trigger('keydown', {
      key: 'End',
    });
    await nextTick();
    expect(document.activeElement).toBe(wrapper.get('[data-item-id="delete"]').element);

    await wrapper.get('[data-item-id="delete"]').trigger('keydown', {
      key: 'Home',
    });
    await nextTick();
    expect(document.activeElement).toBe(wrapper.get('[data-item-id="edit"]').element);

    await wrapper.get('[data-item-id="edit"]').trigger('keydown', {
      key: 'ArrowUp',
    });
    await nextTick();
    expect(document.activeElement).toBe(wrapper.get('[data-item-id="delete"]').element);

    wrapper.unmount();
  });

  it('выбирает пункт клавишами Enter и Space', async () => {
    const wrapper = mountDropdown();

    await openByClick(wrapper);
    await wrapper.get('[data-item-id="edit"]').trigger('keydown', {
      key: 'Enter',
    });
    await nextTick();

    expect(wrapper.emitted('select')?.[0]).toEqual([
      'edit',
    ]);

    await openByClick(wrapper);
    await wrapper.get('[data-item-id="copy"]').trigger('keydown', {
      key: ' ',
    });
    await nextTick();

    expect(wrapper.emitted('select')?.[1]).toEqual([
      'copy',
    ]);

    wrapper.unmount();
  });

  it('закрывает меню по Tab', async () => {
    const wrapper = mountDropdown();

    await openByClick(wrapper);
    await wrapper.get('[data-item-id="edit"]').trigger('keydown', {
      key: 'Tab',
    });
    await nextTick();

    expect(wrapper.find('[role="menu"]').exists()).toBe(false);

    wrapper.unmount();
  });

  it('не открывает меню при disabled', async () => {
    const wrapper = mountDropdown({
      props: {
        items: ITEMS,
        disabled: true,
      },
    });

    await wrapper.get('.common-dropdown__activator').trigger('click');
    await nextTick();

    expect(wrapper.find('[role="menu"]').exists()).toBe(false);
    expect(wrapper.classes()).toContain('common-dropdown--disabled');
    expect(wrapper.get('button.common-dropdown__activator-control').attributes('disabled')).toBeDefined();

    wrapper.unmount();
  });

  it('открывает контекстное меню и вызывает preventDefault', async () => {
    const wrapper = mountDropdown({
      props: {
        items: ITEMS,
        trigger: 'contextmenu',
      },
    });
    const area = wrapper.get('.common-dropdown__activator').element;
    const event = new MouseEvent('contextmenu', {
      bubbles: true,
      cancelable: true,
      clientX: 24,
      clientY: 36,
    });

    area.dispatchEvent(event);
    await nextTick();
    await nextTick();

    expect(event.defaultPrevented).toBe(true);
    expect(wrapper.find('[role="menu"]').exists()).toBe(true);
    expect(wrapper.get('[role="menu"]').classes()).toContain('common-dropdown__menu--pointer');

    wrapper.unmount();
  });

  it('не глушит нативное меню, если trigger только click', async () => {
    const wrapper = mountDropdown();
    const area = wrapper.get('.common-dropdown__activator').element;
    const event = new MouseEvent('contextmenu', {
      bubbles: true,
      cancelable: true,
      clientX: 12,
      clientY: 16,
    });

    area.dispatchEvent(event);
    await nextTick();

    expect(event.defaultPrevented).toBe(false);
    expect(wrapper.find('[role="menu"]').exists()).toBe(false);

    wrapper.unmount();
  });

  it('не глушит нативное меню у выключенного компонента', async () => {
    const wrapper = mountDropdown({
      props: {
        items: ITEMS,
        trigger: 'both',
        disabled: true,
      },
    });
    const area = wrapper.get('.common-dropdown__activator').element;
    const event = new MouseEvent('contextmenu', {
      bubbles: true,
      cancelable: true,
    });

    area.dispatchEvent(event);
    await nextTick();

    expect(event.defaultPrevented).toBe(false);
    expect(wrapper.find('[role="menu"]').exists()).toBe(false);

    wrapper.unmount();
  });

  it('открывает контекстное меню клавишей ContextMenu', async () => {
    const wrapper = mountDropdown({
      props: {
        items: ITEMS,
        trigger: 'contextmenu',
      },
    });
    const button = wrapper.get('button.common-dropdown__activator-control');

    await button.trigger('keydown', {
      key: 'ContextMenu',
    });
    await nextTick();
    await nextTick();

    expect(wrapper.find('[role="menu"]').exists()).toBe(true);

    wrapper.unmount();
  });

  it('открывает контекстное меню по Shift+F10', async () => {
    const wrapper = mountDropdown({
      props: {
        items: ITEMS,
        trigger: 'both',
      },
    });

    await wrapper.get('button.common-dropdown__activator-control').trigger('keydown', {
      key: 'F10',
      shiftKey: true,
    });
    await nextTick();
    await nextTick();

    expect(wrapper.find('[role="menu"]').exists()).toBe(true);

    wrapper.unmount();
  });

  it('закрывает меню кликом снаружи', async () => {
    const wrapper = mountDropdown();

    await openByClick(wrapper);

    const outside = document.createElement('button');
    document.body.appendChild(outside);
    outside.dispatchEvent(new MouseEvent('pointerdown', {
      bubbles: true,
    }));
    await nextTick();

    expect(wrapper.find('[role="menu"]').exists()).toBe(false);

    wrapper.unmount();
  });

  it('рисует декоративную иконку пункта', async () => {
    const wrapper = mountDropdown();

    await openByClick(wrapper);

    const icon = wrapper.get('[data-item-id="edit"] .common-dropdown__item-icon svg.common-icon');

    expect(icon.attributes('aria-hidden')).toBe('true');
    expect(icon.find('use').attributes('href')).toBe('#common-icon-pencil');
    expect(wrapper.get('[data-item-id="edit"]').text()).toContain('Изменить');

    wrapper.unmount();
  });

  it('подменяет пункт, активатор и края меню слотами', async () => {
    const wrapper = mountDropdown({
      slots: {
        'activator': '<button type="button" class="host-activator">Ещё</button>',
        'item-edit': '<span class="host-item">Своё изменение</span>',
        'prepend': '<div class="host-prepend">Начало</div>',
        'append': '<div class="host-append">Конец</div>',
      },
    });

    expect(wrapper.find('.host-activator').exists()).toBe(true);
    expect(wrapper.find('button.common-dropdown__activator-control').exists()).toBe(false);

    await wrapper.get('.common-dropdown__activator').trigger('click');
    await nextTick();
    await nextTick();

    expect(wrapper.find('.host-item').exists()).toBe(true);
    expect(wrapper.find('.host-prepend').exists()).toBe(true);
    expect(wrapper.find('.host-append').exists()).toBe(true);
    expect(wrapper.get('.host-activator').attributes('aria-haspopup')).toBe('menu');
    expect(wrapper.get('.host-activator').attributes('aria-expanded')).toBe('true');

    wrapper.unmount();
  });

  it('ставит класс размера и неизвестные значения приводит к умолчанию', () => {
    const sized = mountDropdown({
      props: {
        items: ITEMS,
        size: 'lg',
        placement: 'above',
        trigger: 'both',
      },
    });
    const fallback = mountDropdown({
      props: {
        items: ITEMS,
        size: 'xxl' as 'md',
        placement: 'left' as 'auto',
        trigger: 'hover' as 'click',
      },
    });

    expect(sized.classes()).toContain('common-dropdown--size-lg');
    expect(fallback.classes()).toContain('common-dropdown--size-md');
    expect(fallback.classes()).not.toContain('common-dropdown--size-xxl');

    sized.unmount();
    fallback.unmount();
  });

  it('ставит класс темы light по умолчанию и dark по пропу', async () => {
    const light = mountDropdown();
    const dark = mountDropdown({
      props: {
        items: ITEMS,
        theme: 'dark',
      },
    });
    const fallback = mountDropdown({
      props: {
        items: ITEMS,
        theme: 'primary' as 'light',
      },
    });

    expect(light.classes()).toContain('common-dropdown--theme-light');
    expect(dark.classes()).toContain('common-dropdown--theme-dark');
    expect(fallback.classes()).toContain('common-dropdown--theme-light');
    expect(fallback.classes()).not.toContain('common-dropdown--theme-primary');

    await openByClick(dark);
    expect(dark.get('[role="menu"]').classes()).toContain('common-dropdown__menu--theme-dark');

    light.unmount();
    dark.unmount();
    fallback.unmount();
  });

  it('держит модель opened', async () => {
    const wrapper = mountDropdown({
      props: {
        items: ITEMS,
        opened: true,
      },
    });

    await nextTick();
    await nextTick();

    expect(wrapper.find('[role="menu"]').exists()).toBe(true);

    await wrapper.setProps({
      opened: false,
    });
    await nextTick();

    expect(wrapper.find('[role="menu"]').exists()).toBe(false);

    wrapper.unmount();
  });
});
