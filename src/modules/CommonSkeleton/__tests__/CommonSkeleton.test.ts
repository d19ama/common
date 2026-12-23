import {
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import {
  CommonSkeleton,
  CommonSkeletonGroup,
} from '../index';

describe('component CommonSkeleton', () => {
  it('рисует вариант и размер в классах и скрывает плашку от чтения', () => {
    const wrapper = mount(CommonSkeleton, {
      props: {
        variant: 'rect',
        size: 'lg',
      },
    });

    expect(wrapper.classes()).toContain('common-skeleton');
    expect(wrapper.classes()).toContain('common-skeleton--variant-rect');
    expect(wrapper.classes()).toContain('common-skeleton--size-lg');
    expect(wrapper.classes()).toContain('common-skeleton--animated');
    expect(wrapper.attributes('aria-hidden')).toBe('true');
    expect(wrapper.attributes('tabindex')).toBeUndefined();
    expect(wrapper.attributes('role')).toBeUndefined();
  });

  it('по умолчанию рисует текстовую полосу размера md', () => {
    const wrapper = mount(CommonSkeleton);

    expect(wrapper.classes()).toContain('common-skeleton--variant-text');
    expect(wrapper.classes()).toContain('common-skeleton--size-md');
  });

  it('ставит класс круга', () => {
    const wrapper = mount(CommonSkeleton, {
      props: {
        variant: 'circle',
        size: 'sm',
      },
    });

    expect(wrapper.classes()).toContain('common-skeleton--variant-circle');
    expect(wrapper.classes()).toContain('common-skeleton--size-sm');
  });

  it('подменяет неизвестные variant и size', () => {
    const wrapper = mount(CommonSkeleton, {
      props: {
        variant: 'pill' as 'text',
        size: 'xxl' as 'md',
      },
    });

    expect(wrapper.classes()).toContain('common-skeleton--variant-text');
    expect(wrapper.classes()).toContain('common-skeleton--size-md');
    expect(wrapper.classes()).not.toContain('common-skeleton--variant-pill');
    expect(wrapper.classes()).not.toContain('common-skeleton--size-xxl');
  });

  it('снимает класс анимации, когда animated выключен', () => {
    const wrapper = mount(CommonSkeleton, {
      props: {
        animated: false,
      },
    });

    expect(wrapper.classes()).not.toContain('common-skeleton--animated');
    expect(wrapper.attributes('aria-hidden')).toBe('true');
  });

  it('держит класс анимации как точку входа для prefers-reduced-motion', () => {
    const wrapper = mount(CommonSkeleton);

    // В jsdom медиазапрос не применяется: блик снимает CSS модуля по классу анимации.
    expect(wrapper.classes()).toContain('common-skeleton--animated');
  });

  it('рисует несколько полос абзаца', () => {
    const wrapper = mount(CommonSkeleton, {
      props: {
        variant: 'text',
        lines: 3,
      },
    });

    expect(wrapper.classes()).toContain('common-skeleton--multiline');
    expect(wrapper.findAll('.common-skeleton__line')).toHaveLength(3);
    expect(wrapper.find('.common-skeleton__line--short').exists()).toBe(true);
  });

  it('не заливает корень абзаца фоном плашки', () => {
    const wrapper = mount(CommonSkeleton, {
      props: {
        variant: 'text',
        lines: 3,
      },
      attachTo: document.body,
    });

    // Корень держит только раскладку: фон короткой последней строки не должен лечь на полную плашку.
    expect(getComputedStyle(wrapper.element).backgroundColor).toBe('rgba(0, 0, 0, 0)');

    wrapper.unmount();
  });

  it('не размножает круг и прямоугольник пропом lines', () => {
    const wrapper = mount(CommonSkeleton, {
      props: {
        variant: 'rect',
        lines: 4,
      },
    });

    expect(wrapper.classes()).not.toContain('common-skeleton--multiline');
    expect(wrapper.findAll('.common-skeleton__line')).toHaveLength(0);
  });

  it('ставит ширину и высоту из пропсов', () => {
    const wrapper = mount(CommonSkeleton, {
      props: {
        variant: 'rect',
        width: '12rem',
        height: '5rem',
      },
    });

    expect(wrapper.attributes('style')).toContain('width: 12rem');
    expect(wrapper.attributes('style')).toContain('height: 5rem');
  });

  it('не попадает в обход фокуса', () => {
    const wrapper = mount(CommonSkeleton);
    const focusable = wrapper.element.querySelectorAll('a, button, input, select, textarea, [tabindex]');

    expect(focusable).toHaveLength(0);
    expect((wrapper.element as HTMLElement).tabIndex).toBe(-1);
  });

  it('оставляет атрибуты хоста на корне', () => {
    const wrapper = mount(CommonSkeleton, {
      attrs: {
        id: 'card-skeleton',
        class: 'host-skeleton',
      },
    });

    expect(wrapper.attributes('id')).toBe('card-skeleton');
    expect(wrapper.classes()).toContain('host-skeleton');
    expect(wrapper.classes()).toContain('common-skeleton');
    expect(wrapper.attributes('aria-hidden')).toBe('true');
  });
});

describe('component CommonSkeletonGroup', () => {
  it('объявляет область загрузки статусом и прячет плашки внутри', () => {
    const wrapper = mount(CommonSkeletonGroup, {
      slots: {
        default: '<div class="common-skeleton" aria-hidden="true"></div>',
      },
    });

    expect(wrapper.classes()).toContain('common-skeleton-group');
    expect(wrapper.attributes('role')).toBe('status');
    expect(wrapper.attributes('aria-label')).toBe('Загрузка');
    expect(wrapper.attributes('aria-busy')).toBe('true');
    expect(wrapper.get('.common-skeleton').attributes('aria-hidden')).toBe('true');
  });

  it('принимает имя статуса с хоста', () => {
    const wrapper = mount(CommonSkeletonGroup, {
      attrs: {
        'aria-label': 'Загрузка списка',
      },
    });

    expect(wrapper.attributes('aria-label')).toBe('Загрузка списка');
    expect(wrapper.attributes('role')).toBe('status');
  });

  it('рисует вложенный CommonSkeleton', () => {
    const wrapper = mount({
      components: {
        CommonSkeleton,
        CommonSkeletonGroup,
      },
      template: `
        <CommonSkeletonGroup>
          <CommonSkeleton variant="text" />
          <CommonSkeleton variant="rect" />
        </CommonSkeletonGroup>
      `,
    });

    expect(wrapper.attributes('role')).toBe('status');
    expect(wrapper.findAll('.common-skeleton')).toHaveLength(2);
    expect(wrapper.findAll('[aria-hidden="true"]')).toHaveLength(2);
  });
});
