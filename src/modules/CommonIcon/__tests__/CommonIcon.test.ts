import {
  afterEach,
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { defineComponent } from 'vue';
import {
  CommonIcon,
  type CommonIconName,
  type CommonIconProps,
} from '../index';
import { COMMON_ICON_SPRITE_ID } from '../sprite';

function querySprites(): NodeListOf<HTMLElement> {
  return document.querySelectorAll(`#${COMMON_ICON_SPRITE_ID}`);
}

function mountIcon(props: CommonIconProps) {
  return mount(defineComponent({
    components: {
      CommonIcon,
    },
    setup() {
      return {
        props,
      };
    },
    template: `
      <CommonIcon v-bind="props" />
    `,
  }));
}

afterEach(() => {
  document.querySelectorAll('.common-icon-sprite').forEach((node) => {
    node.remove();
  });
});

describe('component CommonIcon', () => {
  it('рисует use с id символа известного имени', () => {
    const wrapper = mountIcon({
      name: 'check',
    });
    const icon = wrapper.get('svg.common-icon');

    expect(icon.element.tagName).toBe('svg');
    expect(icon.classes()).toContain('common-icon');
    expect(icon.classes()).toContain('common-icon--size-md');
    expect(icon.attributes('viewBox')).toBe('0 0 16 16');
    expect(icon.attributes('xmlns')).toBe('http://www.w3.org/2000/svg');
    expect(icon.get('use').attributes('href')).toBe('#common-icon-check');
  });

  it('ставит класс размера', () => {
    const wrapper = mountIcon({
      name: 'star',
      size: 'lg',
    });
    const icon = wrapper.get('svg.common-icon');

    expect(icon.classes()).toContain('common-icon--size-lg');
    expect(icon.classes()).not.toContain('common-icon--size-md');
  });

  it('без label скрывает иконку от чтения с экрана', () => {
    const wrapper = mountIcon({
      name: 'bell',
    });
    const icon = wrapper.get('svg.common-icon');

    expect(icon.attributes('aria-hidden')).toBe('true');
    expect(icon.attributes('focusable')).toBe('false');
    expect(icon.attributes('role')).toBeUndefined();
    expect(icon.attributes('aria-label')).toBeUndefined();
  });

  it('с label даёт доступное имя и не скрывает иконку', () => {
    const wrapper = mountIcon({
      name: 'info-circle',
      label: 'Справка',
    });
    const icon = wrapper.get('svg.common-icon');

    expect(icon.attributes('aria-hidden')).toBeUndefined();
    expect(icon.attributes('role')).toBe('img');
    expect(icon.attributes('aria-label')).toBe('Справка');
  });

  it('не ломает страницу при неизвестном имени', () => {
    const wrapper = mountIcon({
      name: 'missing-icon' as CommonIconName,
    });
    const icon = wrapper.get('svg.common-icon');

    expect(icon.classes()).toContain('common-icon');
    expect(icon.get('use').attributes('href')).toBe('#common-icon-missing-icon');
  });

  it('держит один спрайт в документе после монтирования двух иконок', () => {
    const wrapper = mount(defineComponent({
      components: {
        CommonIcon,
      },
      template: `
        <div>
          <CommonIcon name="check" />
          <CommonIcon name="cross" />
        </div>
      `,
    }), {
      attachTo: document.body,
    });

    expect(querySprites()).toHaveLength(1);
    expect(document.getElementById('common-icon-check')).not.toBeNull();
    expect(document.getElementById('common-icon-cross')).not.toBeNull();

    wrapper.unmount();

    expect(querySprites()).toHaveLength(1);
  });

  it('рисует алиас тем же символом через собственный id', () => {
    const wrapper = mountIcon({
      name: 'envelope',
    });
    const icon = wrapper.get('svg.common-icon');

    expect(icon.get('use').attributes('href')).toBe('#common-icon-envelope');
    expect(document.getElementById('common-icon-envelope')).not.toBeNull();
    expect(document.getElementById('common-icon-letter')).not.toBeNull();
  });

  it('ставит класс темы, если тема передана', () => {
    const wrapper = mountIcon({
      name: 'heart',
      theme: 'secondary',
    });
    const icon = wrapper.get('svg.common-icon');

    expect(icon.classes()).toContain('common-icon--theme-secondary');
  });
});
