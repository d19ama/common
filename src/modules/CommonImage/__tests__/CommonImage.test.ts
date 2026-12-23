import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import {
  flushPromises,
  mount,
} from '@vue/test-utils';
import { nextTick } from 'vue';
import {
  CommonImage,
  imagePreloader,
} from '../index';

afterEach(() => {
  imagePreloader.clear();
  vi.unstubAllGlobals();
});

describe('component CommonImage', () => {
  it('рисует img с src и alt', () => {
    const wrapper = mount(CommonImage, {
      props: {
        src: '/photo.png',
        alt: 'Витрина',
      },
    });

    const image = wrapper.find('img');

    expect(image.exists()).toBe(true);
    expect(image.attributes('src')).toBe('/photo.png');
    expect(image.attributes('alt')).toBe('Витрина');
  });

  it('пустой src не ставит img и не показывает запасной слот', () => {
    const wrapper = mount(CommonImage, {
      props: {
        src: '',
        alt: 'Витрина',
      },
    });

    expect(wrapper.find('img').exists()).toBe(false);
    expect(wrapper.text()).toBe('');
    expect(wrapper.attributes('aria-busy')).toBeUndefined();
  });

  it('передаёт нативные атрибуты на img', () => {
    const wrapper = mount(CommonImage, {
      props: {
        src: '/photo.png',
        alt: 'Витрина',
        srcset: '/photo.png 1x, /photo@2x.png 2x',
        sizes: '300px',
        loading: 'lazy',
        decoding: 'async',
        width: 300,
        height: 200,
        fetchPriority: 'high',
        crossorigin: 'anonymous',
        referrerPolicy: 'no-referrer',
      },
    });

    const image = wrapper.find('img');

    expect(image.attributes('srcset')).toBe('/photo.png 1x, /photo@2x.png 2x');
    expect(image.attributes('sizes')).toBe('300px');
    expect(image.attributes('loading')).toBe('lazy');
    expect(image.attributes('decoding')).toBe('async');
    expect(image.attributes('width')).toBe('300');
    expect(image.attributes('height')).toBe('200');
    expect(image.attributes('fetchpriority')).toBe('high');
    expect(image.attributes('crossorigin')).toBe('anonymous');
    expect(image.attributes('referrerpolicy')).toBe('no-referrer');
  });

  it('во время загрузки ставит aria-busy и спиннер', async () => {
    const wrapper = mount(CommonImage, {
      props: {
        src: '/photo.png',
        alt: 'Витрина',
      },
    });

    await nextTick();
    await flushPromises();

    expect(wrapper.attributes('aria-busy')).toBe('true');
    expect(wrapper.find('.common-image__spinner').exists()).toBe(true);
  });

  it('после load снимает загрузку и эмитит load', async () => {
    const wrapper = mount(CommonImage, {
      props: {
        src: '/photo.png',
        alt: 'Витрина',
      },
    });

    await wrapper.find('img').trigger('load');

    expect(wrapper.emitted('load')).toHaveLength(1);
    expect(wrapper.attributes('aria-busy')).toBeUndefined();
    expect(wrapper.find('.common-image__spinner').exists()).toBe(false);
    expect(wrapper.find('img').exists()).toBe(true);
  });

  it('после error показывает alt и эмитит error', async () => {
    const wrapper = mount(CommonImage, {
      props: {
        src: '/missing.png',
        alt: 'Витрина',
      },
    });

    await wrapper.find('img').trigger('error');

    expect(wrapper.emitted('error')).toHaveLength(1);
    expect(wrapper.find('img').exists()).toBe(false);
    expect(wrapper.text()).toBe('Витрина');
  });

  it('слот no-image заменяет запасной текст', async () => {
    const wrapper = mount(CommonImage, {
      props: {
        src: '/missing.png',
        alt: 'Витрина',
      },
      slots: {
        'no-image': '<span>Нет фото</span>',
      },
    });

    await wrapper.find('img').trigger('error');

    expect(wrapper.text()).toBe('Нет фото');
  });

  it('смена src сбрасывает ошибку и снова показывает img', async () => {
    const wrapper = mount(CommonImage, {
      props: {
        src: '/missing.png',
        alt: 'Витрина',
      },
    });

    await wrapper.find('img').trigger('error');
    await wrapper.setProps({
      src: '/photo.png',
    });

    expect(wrapper.find('img').attributes('src')).toBe('/photo.png');
    expect(wrapper.text()).not.toContain('Витрина');
  });
});

describe('imagePreloader', () => {
  it('повторный preload того же адреса возвращает тот же промис', async () => {
    class MockImage {
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      private currentSrc = '';

      get src(): string {
        return this.currentSrc;
      }

      set src(value: string) {
        this.currentSrc = value;
        queueMicrotask(() => {
          this.onload?.();
        });
      }
    }

    vi.stubGlobal('Image', MockImage);

    const first = imagePreloader.preload('/photo.png');
    const second = imagePreloader.preload('/photo.png');

    expect(second).toBe(first);
    expect(imagePreloader.isLoading('/photo.png')).toBe(true);

    await first;
  });

  it('после ошибки убирает адрес из кеша и даёт повторить загрузку', async () => {
    let attempts = 0;

    class MockImage {
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      private currentSrc = '';

      get src(): string {
        return this.currentSrc;
      }

      set src(value: string) {
        this.currentSrc = value;
        attempts += 1;
        queueMicrotask(() => {
          this.onerror?.();
        });
      }
    }

    vi.stubGlobal('Image', MockImage);

    await expect(imagePreloader.preload('/missing.png')).rejects.toThrow('Failed to load: /missing.png');
    await flushPromises();

    expect(imagePreloader.isLoading('/missing.png')).toBe(false);

    await expect(imagePreloader.preload('/missing.png')).rejects.toThrow('Failed to load: /missing.png');
    expect(attempts).toBe(2);
  });
});
