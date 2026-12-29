import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import { CommonButton } from '../CommonButton';
import { CommonTable } from '../CommonTable';
import {
  CommonEmpty,
  type CommonEmptySize,
} from './';

const SIZES = [
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
] satisfies CommonEmptySize[];

const meta = {
  title: 'Feedback/CommonEmpty',
  component: CommonEmpty,
  argTypes: {
    title: {
      control: 'text',
    },
    text: {
      control: 'text',
    },
    icon: {
      control: 'text',
    },
    size: {
      control: 'radio',
      options: SIZES,
    },
    inverted: {
      control: 'boolean',
    },
  },
  args: {
    title: 'Ничего не найдено',
    text: 'Измените запрос или сбросьте фильтры.',
    icon: 'search',
    size: 'md',
    inverted: false,
  },
} satisfies Meta<typeof CommonEmpty>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render(args) {
    return {
      components: {
        CommonEmpty,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonEmpty v-bind="args" />
      `,
    };
  },
};

export const Sizes: Story = {
  render() {
    return {
      components: {
        CommonEmpty,
      },
      setup() {
        return {
          sizes: SIZES,
        };
      },
      template: `
        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          <CommonEmpty
            v-for="size in sizes"
            :key="size"
            :size="size"
            :title="'Размер ' + size"
            text="Отступы, кегль и иконка следуют шкале размера."
          />
        </div>
      `,
    };
  },
};

export const WithActions: Story = {
  args: {
    title: 'Список пуст',
    text: 'Добавьте первую запись, чтобы она появилась здесь.',
    icon: 'list',
  },
  render(args) {
    return {
      components: {
        CommonButton,
        CommonEmpty,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonEmpty v-bind="args">
          <template #actions>
            <CommonButton
              auto-width
              size="sm"
              text="Добавить"
            />
          </template>
        </CommonEmpty>
      `,
    };
  },
};

export const OnDark: Story = {
  args: {
    title: 'Ничего не найдено',
    text: 'Измените запрос или сбросьте фильтры.',
    icon: 'search',
    inverted: true,
  },
  render(args) {
    return {
      components: {
        CommonButton,
        CommonEmpty,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <div style="background: var(--common-color-main); padding: 2rem;">
          <CommonEmpty v-bind="args">
            <template #actions>
              <CommonButton
                auto-width
                size="sm"
                theme="secondary"
                text-style="inverted"
                text="Сбросить"
              />
            </template>
          </CommonEmpty>
        </div>
      `,
    };
  },
};

export const InTable: Story = {
  render() {
    return {
      components: {
        CommonButton,
        CommonEmpty,
        CommonTable: CommonTable as unknown as Record<string, unknown>,
      },
      setup() {
        return {
          headers: [
            {
              id: 'name',
              name: 'name',
              label: 'Имя',
            },
            {
              id: 'role',
              name: 'role',
              label: 'Роль',
            },
          ],
        };
      },
      template: `
        <CommonTable
          :headers="headers"
          :rows="[]"
          caption="Сотрудники"
        >
          <template #empty>
            <CommonEmpty
              title="Нет сотрудников"
              text="В таблице пока нет строк."
              icon="list"
            >
              <template #actions>
                <CommonButton
                  auto-width
                  size="sm"
                  text="Добавить"
                />
              </template>
            </CommonEmpty>
          </template>
        </CommonTable>
      `,
    };
  },
};
