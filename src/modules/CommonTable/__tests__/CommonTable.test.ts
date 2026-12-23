import {
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { CommonTable } from '../index';
import type {
  CommonTableHeader,
  CommonTableRow,
} from '../types';

function mountTable(options: {
  props?: Record<string, unknown>;
  attrs?: Record<string, unknown>;
  slots?: Record<string, string>;
}) {
  return mount(CommonTable, options as never);
}

type TableData = {
  name: string;
  role: string;
};

const headers: CommonTableHeader<TableData>[] = [
  {
    id: 'name',
    name: 'name',
    label: 'Имя',
    scope: 'row',
  },
  {
    id: 'role',
    name: 'role',
    label: 'Роль',
    width: '40%',
  },
];

const rows: CommonTableRow<TableData>[] = [
  {
    id: '1',
    data: {
      name: 'Анна',
      role: 'Инженер',
    },
  },
  {
    id: '2',
    data: {
      name: 'Борис',
      role: 'Дизайнер',
    },
  },
];

describe('component CommonTable', () => {
  it('рисует нативную таблицу с подписью и заголовками колонок', () => {
    const wrapper = mountTable({
      props: {
        headers,
        rows,
        caption: 'Сотрудники',
      },
    });

    const table = wrapper.get('table');
    const caption = table.get('caption');
    const columnHeaders = table.findAll('thead th');

    expect(wrapper.classes()).toContain('common-table');
    expect(caption.text()).toBe('Сотрудники');
    expect(columnHeaders).toHaveLength(2);
    expect(columnHeaders[0]?.attributes('scope')).toBe('col');
    expect(columnHeaders[1]?.text()).toBe('Роль');
    expect(table.findAll('tbody tr')).toHaveLength(2);
  });

  it('связывает ячейку строки с заголовком scope=row', () => {
    const wrapper = mountTable({
      props: {
        headers,
        rows,
        caption: 'Сотрудники',
      },
    });

    const rowHeader = wrapper.get('tbody th');

    expect(rowHeader.attributes('scope')).toBe('row');
    expect(rowHeader.text()).toBe('Анна');
    expect(wrapper.get('tbody td').text()).toBe('Инженер');
  });

  it('оставляет шапку в дереве доступности при hideHeader', () => {
    const wrapper = mountTable({
      props: {
        headers,
        rows,
        caption: 'Сотрудники',
        hideHeader: true,
      },
    });

    const thead = wrapper.get('thead');

    expect(thead.classes()).toContain('common-table__thead--hidden');
    expect(thead.text()).toContain('Имя');
    expect(thead.find('th').attributes('scope')).toBe('col');
  });

  it('кладёт class и style на обёртку, остальные атрибуты на table', () => {
    const wrapper = mountTable({
      props: {
        headers,
        rows,
      },
      attrs: {
        'id': 'staff',
        'class': 'host-table',
        'aria-label': 'Список сотрудников',
      },
    });

    expect(wrapper.classes()).toContain('host-table');
    expect(wrapper.attributes('id')).toBeUndefined();
    expect(wrapper.get('table').attributes('id')).toBe('staff');
    expect(wrapper.get('table').attributes('aria-label')).toBe('Список сотрудников');
    expect(wrapper.find('caption').exists()).toBe(false);
  });

  it('даёт таблице скрытую подпись, если имени нет', () => {
    const wrapper = mountTable({
      props: {
        headers,
        rows,
      },
    });

    const caption = wrapper.get('caption');

    expect(caption.text()).toBe('Таблица');
    expect(caption.classes()).toContain('common-table__caption--hidden');
    expect(wrapper.attributes('aria-labelledby')).toBe(caption.attributes('id'));
  });

  it('подставляет слоты шапки, ячейки и пустого состояния', () => {
    const wrapper = mountTable({
      props: {
        headers,
        rows: [],
        caption: 'Сотрудники',
      },
      slots: {
        'th-role': '<span>Должность</span>',
        'empty': '<span>Нет строк</span>',
      },
    });

    expect(wrapper.get('thead').text()).toContain('Должность');
    expect(wrapper.get('.common-table__td--empty').text()).toBe('Нет строк');
    expect(wrapper.get('.common-table__td--empty').attributes('colspan')).toBe('2');
  });

  it('подставляет слот ячейки вместо значения поля', () => {
    const wrapper = mountTable({
      props: {
        headers,
        rows,
        caption: 'Сотрудники',
      },
      slots: {
        'td-role': '<span>Своя роль</span>',
      },
    });

    expect(wrapper.get('tbody td').text()).toBe('Своя роль');
  });

  it('делает обёртку прокручиваемой областью с клавиатуры', () => {
    const wrapper = mountTable({
      props: {
        headers,
        rows,
        caption: 'Сотрудники',
      },
    });

    expect(wrapper.attributes('tabindex')).toBe('0');
    expect(wrapper.attributes('aria-labelledby')).toBe(wrapper.get('caption').attributes('id'));
  });

  it('ставит ширину колонки на col и ячейки', () => {
    const wrapper = mountTable({
      props: {
        headers,
        rows,
        caption: 'Сотрудники',
      },
    });

    expect(wrapper.get('table').classes()).toContain('common-table__content--fixed');
    expect(wrapper.findAll('col')[1]?.attributes('style')).toContain('width: 40%');
    expect(wrapper.findAll('thead th')[1]?.attributes('style')).toContain('width: 40%');
  });
});
