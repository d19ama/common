import {
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import { mount } from '@vue/test-utils';
import {
  defineComponent,
  h,
  nextTick,
  ref,
} from 'vue';
import type { CommonComboboxOption } from '../types';
import { CommonCombobox } from '../index';

function makeOptions(): CommonComboboxOption[] {
  return [
    {
      id: '1',
      text: 'North America',
      selected: false,
      disabled: false,
    },
    {
      id: '2',
      text: 'South America',
      selected: false,
      disabled: false,
    },
    {
      id: '3',
      text: 'Africa',
      selected: false,
      disabled: false,
    },
    {
      id: '4',
      text: 'Eurasia',
      selected: false,
      disabled: true,
    },
  ];
}

function mountWithVModel(props: Record<string, unknown> = {}) {
  const value = ref('');
  const search = ref('');
  const options = ref(makeOptions());

  const Wrapper = defineComponent({
    setup() {
      return () => {
        // @ts-expect-error pass
        return h(CommonCombobox, {
          ...props,
          'value': value.value,
          'onUpdate:value': (newValue: string) => {
            value.value = newValue;
          },
          'search': search.value,
          'onUpdate:search': (newSearch: string) => {
            search.value = newSearch;
          },
          'options': options.value,
          'onUpdate:options': (newOptions: CommonComboboxOption[]) => {
            options.value = newOptions;
          },
        });
      };
    },
  });

  const wrapper = mount(Wrapper, {
    attachTo: document.body,
  });

  return {
    wrapper,
    value,
    search,
    options,
  };
}

async function typeSearch(wrapper: ReturnType<typeof mountWithVModel>['wrapper'], text: string): Promise<void> {
  const input = wrapper.get('input.common-combobox__field');

  await input.trigger('focus');
  await input.setValue(text);
  await nextTick();
}

describe('commonCombobox', () => {
  it('держит на поле роль combobox и не открывает список на коротком запросе', async () => {
    const {
      wrapper,
    } = mountWithVModel({
      placeholder: 'Начните ввод',
    });

    const input = wrapper.get('input.common-combobox__field');

    expect(input.attributes('role')).toBe('combobox');
    expect(input.attributes('aria-autocomplete')).toBe('list');
    expect(wrapper.find('.select-base__control').attributes('role')).toBeUndefined();

    await typeSearch(wrapper, 'Af');

    expect(wrapper.find('.dropdown').exists()).toBe(false);

    wrapper.unmount();
  });

  it('фильтрует пункты локально и не обрезает исходный список options', async () => {
    const {
      wrapper,
      options,
    } = mountWithVModel();

    await typeSearch(wrapper, 'Afr');

    const items = wrapper.findAll('.dropdown__item');

    expect(wrapper.find('.dropdown').exists()).toBe(true);
    expect(items).toHaveLength(1);
    expect(items[0].text()).toContain('Africa');
    expect(options.value).toHaveLength(4);

    wrapper.unmount();
  });

  it('выбирает пункт, пишет value и search и закрывает список', async () => {
    const {
      wrapper,
      value,
      search,
    } = mountWithVModel();

    await typeSearch(wrapper, 'Afr');
    await wrapper.get('.dropdown__item').trigger('click');
    await nextTick();

    expect(value.value).toBe('3');
    expect(search.value).toBe('Africa');
    expect(wrapper.find('.dropdown').exists()).toBe(false);
    expect((wrapper.get('input.common-combobox__field').element as HTMLInputElement).value).toBe('Africa');

    wrapper.unmount();
  });

  it('не выбирает disabled-пункт', async () => {
    const {
      wrapper,
      value,
    } = mountWithVModel();

    await typeSearch(wrapper, 'Eur');
    await wrapper.get('.dropdown__item').trigger('click');
    await nextTick();

    expect(value.value).toBe('');
    expect(wrapper.find('.dropdown').exists()).toBe(true);

    wrapper.unmount();
  });

  it('ходит по списку стрелками и выбирает Enter', async () => {
    const {
      wrapper,
      value,
    } = mountWithVModel();

    const input = wrapper.get('input.common-combobox__field');

    await typeSearch(wrapper, 'America');
    await nextTick();

    expect(input.attributes('aria-activedescendant')).toContain('option-1');

    await input.trigger('keydown', {
      key: 'ArrowDown',
    });
    await nextTick();

    expect(input.attributes('aria-activedescendant')).toContain('option-2');

    await input.trigger('keydown', {
      key: 'Enter',
    });
    await nextTick();

    expect(value.value).toBe('2');
    expect(wrapper.find('.dropdown').exists()).toBe(false);

    wrapper.unmount();
  });

  it('закрывает список по Escape', async () => {
    const {
      wrapper,
    } = mountWithVModel();

    const input = wrapper.get('input.common-combobox__field');

    await typeSearch(wrapper, 'Afr');
    expect(wrapper.find('.dropdown').exists()).toBe(true);

    await input.trigger('keydown', {
      key: 'Escape',
    });
    await nextTick();

    expect(wrapper.find('.dropdown').exists()).toBe(false);

    wrapper.unmount();
  });

  it('показывает пустой результат и ошибку поиска', async () => {
    const empty = mountWithVModel();

    await typeSearch(empty.wrapper, 'Zzz');

    expect(empty.wrapper.find('.common-combobox__empty').text()).toBe('Ничего не найдено');

    empty.wrapper.unmount();

    const failed = mountWithVModel({
      searchError: true,
      filter: false,
      options: [],
    });

    await typeSearch(failed.wrapper, 'Afr');

    expect(failed.wrapper.text()).toContain('Не удалось загрузить данные.');

    failed.wrapper.unmount();
  });

  it('при filter false показывает пункты хоста без локального отбора', async () => {
    const {
      wrapper,
    } = mountWithVModel({
      filter: false,
    });

    await typeSearch(wrapper, 'Afr');

    expect(wrapper.findAll('.dropdown__item')).toHaveLength(4);

    wrapper.unmount();
  });

  it('обновляет модель search после задержки', async () => {
    vi.useFakeTimers();

    const {
      wrapper,
      search,
    } = mountWithVModel();

    await typeSearch(wrapper, 'Afr');

    expect(search.value).toBe('');

    await vi.advanceTimersByTimeAsync(500);
    await nextTick();

    expect(search.value).toBe('Afr');

    wrapper.unmount();
    vi.useRealTimers();
  });

  it('сбрасывает value, когда текст разошёлся с выбранным пунктом', async () => {
    const {
      wrapper,
      value,
    } = mountWithVModel();

    await typeSearch(wrapper, 'Afr');
    await wrapper.get('.dropdown__item').trigger('click');
    await nextTick();

    expect(value.value).toBe('3');

    await wrapper.get('input.common-combobox__field').setValue('Afric');
    await nextTick();

    expect(value.value).toBe('');

    wrapper.unmount();
  });

  it('оставляет value, пока текст совпадает с выбранным пунктом', async () => {
    const {
      wrapper,
      value,
    } = mountWithVModel();

    await typeSearch(wrapper, 'Afr');
    await wrapper.get('.dropdown__item').trigger('click');
    await nextTick();

    await wrapper.get('input.common-combobox__field').trigger('blur');
    await nextTick();

    expect(value.value).toBe('3');

    wrapper.unmount();
  });
});
