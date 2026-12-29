import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import { CommonScrollTo } from '../index';

function setWindowScroll(offset: number, axis: 'y' | 'x' = 'y'): void {
  if (axis === 'y') {
    Object.defineProperty(
      window,
      'scrollY',
      {
        configurable: true,
        value: offset,
      },
    );
  }

  if (axis === 'x') {
    Object.defineProperty(
      window,
      'scrollX',
      {
        configurable: true,
        value: offset,
      },
    );
  }

  window.dispatchEvent(new Event('scroll'));
}

function queryRoot(): HTMLElement | null {
  return document.querySelector('.common-scroll-to');
}

function queryButton(): HTMLButtonElement | null {
  return document.querySelector('.common-scroll-to button');
}

afterEach(() => {
  document.querySelectorAll('.common-icon-sprite').forEach((node) => {
    node.remove();
  });
  document.querySelectorAll('.common-scroll-to').forEach((node) => {
    node.remove();
  });
  setWindowScroll(0, 'y');
  setWindowScroll(0, 'x');
});

describe('component CommonScrollTo', () => {
  it('прячет кнопку, пока прокрутка не прошла порог', async () => {
    const wrapper = mount(CommonScrollTo, {
      attachTo: document.body,
    });

    await nextTick();

    const root = queryRoot();

    expect(root).toBeTruthy();
    expect(root?.classList.contains('common-scroll-to--visible')).toBe(false);
    expect(root?.getAttribute('aria-hidden')).toBe('true');
    expect(queryButton()?.getAttribute('tabindex')).toBe('-1');

    wrapper.unmount();
  });

  it('показывает кнопку после порога и возвращает наверх по клику', async () => {
    const scrollTo = vi.fn();
    window.scrollTo = scrollTo as typeof window.scrollTo;

    const wrapper = mount(CommonScrollTo, {
      attachTo: document.body,
      props: {
        threshold: 100,
      },
    });

    await nextTick();
    setWindowScroll(160);
    await nextTick();

    const root = queryRoot();
    const button = queryButton();

    expect(root?.classList.contains('common-scroll-to--visible')).toBe(true);
    expect(root?.classList.contains('common-scroll-to--direction-top')).toBe(true);
    expect(root?.getAttribute('aria-hidden')).toBeNull();
    expect(button?.textContent).toContain('Наверх');
    expect(button?.getAttribute('tabindex')).toBeNull();

    button?.click();
    await nextTick();

    expect(scrollTo).toHaveBeenCalled();
    expect(scrollTo.mock.calls[0]?.[0]).toMatchObject({
      top: 0,
    });
    expect(wrapper.emitted('click')).toHaveLength(1);

    wrapper.unmount();
  });

  it('для direction=bottom показывает кнопку, пока до низа дальше порога', async () => {
    Object.defineProperty(
      document.documentElement,
      'scrollHeight',
      {
        configurable: true,
        value: 2000,
      },
    );
    Object.defineProperty(
      window,
      'innerHeight',
      {
        configurable: true,
        value: 800,
      },
    );

    const scrollTo = vi.fn();
    window.scrollTo = scrollTo as typeof window.scrollTo;

    const wrapper = mount(CommonScrollTo, {
      attachTo: document.body,
      props: {
        direction: 'bottom',
        threshold: 100,
      },
    });

    await nextTick();
    setWindowScroll(0);
    await nextTick();

    expect(queryRoot()?.classList.contains('common-scroll-to--visible')).toBe(true);
    expect(queryButton()?.textContent).toContain('Вниз');
    expect(queryRoot()?.querySelector('use')?.getAttribute('href')).toBe('#common-icon-arrow-down');

    queryButton()?.click();
    await nextTick();

    expect(scrollTo.mock.calls[0]?.[0]).toMatchObject({
      top: 1200,
    });

    wrapper.unmount();
  });

  it('для direction=left показывает кнопку после горизонтальной прокрутки', async () => {
    const scrollTo = vi.fn();
    window.scrollTo = scrollTo as typeof window.scrollTo;

    const wrapper = mount(CommonScrollTo, {
      attachTo: document.body,
      props: {
        direction: 'left',
        threshold: 40,
      },
    });

    await nextTick();
    setWindowScroll(80, 'x');
    await nextTick();

    expect(queryRoot()?.classList.contains('common-scroll-to--visible')).toBe(true);
    expect(queryRoot()?.classList.contains('common-scroll-to--direction-left')).toBe(true);
    expect(queryButton()?.textContent).toContain('Влево');

    queryButton()?.click();
    await nextTick();

    expect(scrollTo.mock.calls[0]?.[0]).toMatchObject({
      left: 0,
    });

    wrapper.unmount();
  });

  it('для direction=right прокручивает к правому краю', async () => {
    Object.defineProperty(
      document.documentElement,
      'scrollWidth',
      {
        configurable: true,
        value: 1600,
      },
    );
    Object.defineProperty(
      window,
      'innerWidth',
      {
        configurable: true,
        value: 800,
      },
    );

    const scrollTo = vi.fn();
    window.scrollTo = scrollTo as typeof window.scrollTo;

    const wrapper = mount(CommonScrollTo, {
      attachTo: document.body,
      props: {
        direction: 'right',
        threshold: 40,
      },
    });

    await nextTick();
    setWindowScroll(0, 'x');
    await nextTick();

    expect(queryRoot()?.classList.contains('common-scroll-to--visible')).toBe(true);
    expect(queryButton()?.textContent).toContain('Вправо');

    queryButton()?.click();
    await nextTick();

    expect(scrollTo.mock.calls[0]?.[0]).toMatchObject({
      left: 800,
    });

    wrapper.unmount();
  });

  it('подменяет неизвестный direction на top', async () => {
    const wrapper = mount(CommonScrollTo, {
      attachTo: document.body,
      props: {
        direction: 'up' as 'top',
      },
    });

    await nextTick();

    expect(queryRoot()?.classList.contains('common-scroll-to--direction-top')).toBe(true);

    wrapper.unmount();
  });

  it('ставит классы размера и темы', async () => {
    const wrapper = mount(CommonScrollTo, {
      attachTo: document.body,
      props: {
        size: 'lg',
        theme: 'secondary',
        themeStyle: 'outline',
      },
    });

    await nextTick();
    setWindowScroll(200);
    await nextTick();

    const root = queryRoot();
    const button = queryButton();

    expect(root?.classList.contains('common-scroll-to--size-lg')).toBe(true);
    expect(root?.classList.contains('common-scroll-to--theme-secondary')).toBe(true);
    expect(button?.classList.contains('common-button--size-lg')).toBe(true);
    expect(button?.classList.contains('common-button--theme-secondary')).toBe(true);
    expect(button?.classList.contains('common-button--theme-style-outline')).toBe(true);

    wrapper.unmount();
  });

  it('подменяет неизвестный size на md', async () => {
    const wrapper = mount(CommonScrollTo, {
      attachTo: document.body,
      props: {
        size: 'xxl' as 'md',
      },
    });

    await nextTick();

    expect(queryRoot()?.classList.contains('common-scroll-to--size-md')).toBe(true);

    wrapper.unmount();
  });

  it('пишет кастомные цвета в CSS-переменные', async () => {
    const wrapper = mount(CommonScrollTo, {
      attachTo: document.body,
      props: {
        backgroundColor: 'var(--common-color-ui-primary)',
        borderColor: 'var(--common-color-primary-light)',
        textColor: 'var(--common-color-inverted)',
      },
    });

    await nextTick();

    const root = queryRoot();

    expect(root?.classList.contains('common-scroll-to--custom-background')).toBe(true);
    expect(root?.classList.contains('common-scroll-to--custom-border')).toBe(true);
    expect(root?.classList.contains('common-scroll-to--custom-color')).toBe(true);
    expect(root?.getAttribute('style')).toContain('--common-scroll-to-background: var(--common-color-ui-primary)');
    expect(root?.getAttribute('style')).toContain('--common-scroll-to-border: var(--common-color-primary-light)');
    expect(root?.getAttribute('style')).toContain('--common-scroll-to-color: var(--common-color-inverted)');

    wrapper.unmount();
  });

  it('следит за контейнером из пропа target', async () => {
    const container = document.createElement('div');
    container.id = 'scroll-host';
    container.style.height = '8rem';
    container.style.overflow = 'auto';
    document.body.append(container);

    const wrapper = mount(CommonScrollTo, {
      attachTo: document.body,
      props: {
        target: '#scroll-host',
        threshold: 40,
      },
    });

    await nextTick();

    Object.defineProperty(
      container,
      'scrollTop',
      {
        configurable: true,
        value: 80,
      },
    );
    container.dispatchEvent(new Event('scroll'));
    await nextTick();

    expect(queryRoot()?.classList.contains('common-scroll-to--visible')).toBe(true);

    const scrollTo = vi.fn();
    container.scrollTo = scrollTo as typeof container.scrollTo;
    queryButton()?.click();
    await nextTick();

    expect(scrollTo).toHaveBeenCalled();

    wrapper.unmount();
    container.remove();
  });

  it('без текста даёт кнопке имя по направлению', async () => {
    const wrapper = mount(CommonScrollTo, {
      attachTo: document.body,
      props: {
        text: '',
        direction: 'bottom',
      },
    });

    await nextTick();

    expect(queryButton()?.getAttribute('aria-label')).toBe('Вниз');

    wrapper.unmount();
  });

  it('не вызывает прокрутку в состоянии disabled', async () => {
    const scrollTo = vi.fn();
    window.scrollTo = scrollTo as typeof window.scrollTo;

    const wrapper = mount(CommonScrollTo, {
      attachTo: document.body,
      props: {
        disabled: true,
      },
    });

    await nextTick();
    setWindowScroll(200);
    await nextTick();

    queryButton()?.click();
    await nextTick();

    expect(scrollTo).not.toHaveBeenCalled();
    expect(wrapper.emitted('click')).toBeUndefined();

    wrapper.unmount();
  });

  it('рисует слоты default и icon', async () => {
    const wrapper = mount(CommonScrollTo, {
      attachTo: document.body,
      slots: {
        default: '<span class="host-text">Выше</span>',
        icon: '<span class="host-icon">↑</span>',
      },
    });

    await nextTick();
    setWindowScroll(200);
    await nextTick();

    expect(document.querySelector('.host-text')?.textContent).toBe('Выше');
    expect(document.querySelector('.host-icon')?.textContent).toBe('↑');
    expect(document.querySelector('.common-scroll-to svg.common-icon')).toBeNull();

    wrapper.unmount();
  });
});
