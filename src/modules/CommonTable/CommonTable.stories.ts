import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import {
  CommonTable,
  type CommonTableHeader,
  type CommonTableRow,
} from './';

type TableData = {
  id: string;
  one: string;
  two: string;
  three: string;
};

const meta = {
  title: 'Data Display/CommonTable',
  component: CommonTable as unknown as Record<string, any>,
  argTypes: {
    hideHeader: {
      control: 'boolean',
    },
    caption: {
      control: 'text',
    },
  },
  args: {
    hideHeader: false,
    caption: 'Пример таблицы',
  },
} satisfies Meta<typeof CommonTable<TableData>>;

export default meta;
type Story = StoryObj<typeof meta>;

const headers = [
  {
    id: '1',
    name: 'one',
    label: 'Колонка один',
    scope: 'row',
  },
  {
    id: '2',
    name: 'two',
    label: 'Колонка два',
  },
  {
    id: '3',
    name: 'three',
    label: 'Колонка три',
    width: '30%',
  },
] satisfies CommonTableHeader<TableData>[];

const rows = [
  {
    id: '1',
    one: 'один 1',
    two: 'два 1',
    three: 'три 1',
  },
  {
    id: '2',
    one: 'один 2',
    two: 'два 2',
    three: 'три 2',
  },
].map((item) => {
  return {
    id: item.id,
    data: {
      ...item,
    },
  };
}) satisfies CommonTableRow<TableData>[];

export const Default: Story = {
  args: {
    headers,
    rows,
  },
  render(args) {
    return {
      components: {
        CommonTable: CommonTable as unknown as Record<string, any>,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonTable v-bind="args" />
        <br />
        <CommonTable v-bind="args">
          <template #td-one="{ data }">
            Своя ячейка {{ data.one }}
          </template>
        </CommonTable>
      `,
    };
  },
};

export const HiddenHeader: Story = {
  args: {
    headers,
    rows,
    hideHeader: true,
    caption: 'Таблица со скрытой шапкой',
  },
};

export const Empty: Story = {
  args: {
    headers,
    rows: [],
    caption: 'Пустая таблица',
  },
  render(args) {
    return {
      components: {
        CommonTable: CommonTable as unknown as Record<string, any>,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonTable v-bind="args">
          <template #empty>
            Нет данных
          </template>
        </CommonTable>
      `,
    };
  },
};
