import {
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import {
  CommonList,
  CommonListItem,
} from '../index';

const items = [
  {
    id: '1',
    label: 'Первый',
  },
  {
    id: '2',
    label: 'Второй',
  },
  {
    id: '3',
    label: 'Третий',
  },
];

describe('component CommonList', () => {
  it('рисует ul со списком и пунктами li', () => {
    const wrapper = mount(CommonList, {
      props: {
        items,
      },
    });

    expect(wrapper.element.tagName).toBe('UL');
    expect(wrapper.attributes('role')).toBe('list');
    expect(wrapper.findAll('li')).toHaveLength(3);
    expect(wrapper.get('li').attributes('role')).toBe('listitem');
    expect(wrapper.text()).toContain('Первый');
  });

  it('прячет декоративный маркер от скринридера', () => {
    const wrapper = mount(CommonList, {
      props: {
        items,
      },
    });
    const marker = wrapper.get('.common-list-item__marker');

    expect(marker.text()).toBe('//');
    expect(marker.attributes('aria-hidden')).toBe('true');
  });

  it('ставит свой маркер у маркированного списка', () => {
    const wrapper = mount(CommonList, {
      props: {
        items,
        marker: '•',
      },
    });

    expect(wrapper.get('.common-list-item__marker').text()).toBe('•');
  });

  it('убирает маркеры при noMarkers', () => {
    const wrapper = mount(CommonList, {
      props: {
        items,
        noMarkers: true,
      },
    });

    expect(wrapper.find('.common-list-item__marker').exists()).toBe(false);
    expect(wrapper.text()).toContain('Первый');
  });

  it('нумерует ol с единицы и пишет value на li', () => {
    const wrapper = mount(CommonList, {
      props: {
        tag: 'ol',
        items,
      },
    });
    const markers = wrapper.findAll('.common-list-item__marker');
    const listItems = wrapper.findAll('li');

    expect(wrapper.element.tagName).toBe('OL');
    expect(wrapper.attributes('type')).toBe('1');
    expect(markers.map((node) => node.text())).toEqual([
      '1.',
      '2.',
      '3.',
    ]);
    expect(listItems.map((node) => node.attributes('value'))).toEqual([
      '1',
      '2',
      '3',
    ]);
  });

  it('учитывает start, reversed, type и value пункта', () => {
    const wrapper = mount(CommonList, {
      props: {
        tag: 'ol',
        start: 3,
        reversed: true,
        type: 'a',
        items: [
          {
            id: '1',
            label: 'Первый',
          },
          {
            id: '2',
            label: 'Второй',
            value: 8,
          },
          {
            id: '3',
            label: 'Третий',
          },
        ],
      },
    });

    expect(wrapper.attributes('start')).toBe('3');
    expect(wrapper.attributes('reversed')).toBeDefined();
    expect(wrapper.attributes('type')).toBe('a');
    expect(wrapper.findAll('.common-list-item__marker').map((node) => node.text())).toEqual([
      'c.',
      'h.',
      'g.',
    ]);
  });

  it('подменяет подпись слотом list-item-id', () => {
    const wrapper = mount(CommonList, {
      props: {
        items: [
          {
            id: 'one',
            label: 'Скрытый',
          },
        ],
      },
      slots: {
        'list-item-one': '<strong>Слот</strong>',
      },
    });

    expect(wrapper.text()).toContain('Слот');
    expect(wrapper.text()).not.toContain('Скрытый');
    expect(wrapper.find('strong').exists()).toBe(true);
  });

  it('оставляет атрибуты хоста на корне списка', () => {
    const wrapper = mount(CommonList, {
      props: {
        items,
      },
      attrs: {
        'id': 'steps',
        'aria-label': 'Шаги',
      },
    });

    expect(wrapper.attributes('id')).toBe('steps');
    expect(wrapper.attributes('aria-label')).toBe('Шаги');
  });

  it('рисует пустой список без пунктов', () => {
    const wrapper = mount(CommonList);

    expect(wrapper.element.tagName).toBe('UL');
    expect(wrapper.findAll('li')).toHaveLength(0);
  });
});

describe('component CommonListItem', () => {
  it('рисует li с маркером по умолчанию', () => {
    const wrapper = mount(CommonListItem, {
      slots: {
        default: 'Пункт',
      },
    });

    expect(wrapper.element.tagName).toBe('LI');
    expect(wrapper.attributes('role')).toBe('listitem');
    expect(wrapper.get('.common-list-item__marker').text()).toBe('//');
    expect(wrapper.text()).toContain('Пункт');
  });
});
