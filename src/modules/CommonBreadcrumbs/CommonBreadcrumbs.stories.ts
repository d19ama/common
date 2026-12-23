import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import {
  CommonBreadcrumbs,
  type CommonBreadcrumbsItem,
  type CommonBreadcrumbsSize,
} from './';

const SIZES = [
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
] satisfies CommonBreadcrumbsSize[];

const ITEMS = [
  {
    id: 'home',
    text: 'Главная',
    to: '/',
  },
  {
    id: 'catalog',
    text: 'Каталог',
    to: '/catalog',
  },
  {
    id: 'product',
    text: 'Карточка товара',
  },
] satisfies CommonBreadcrumbsItem[];

const LONG_ITEMS = [
  {
    id: 'home',
    text: 'Главная',
    to: '/',
  },
  {
    id: 'section',
    text: 'Раздел с очень длинным названием',
    to: '/section',
  },
  {
    id: 'subsection',
    text: 'Подраздел',
    to: '/section/subsection',
  },
  {
    id: 'group',
    text: 'Группа',
    to: '/section/subsection/group',
  },
  {
    id: 'page',
    text: 'Текущая страница с длинным именем',
  },
] satisfies CommonBreadcrumbsItem[];

const meta = {
  title: 'Layout/CommonBreadcrumbs',
  component: CommonBreadcrumbs,
  argTypes: {
    items: {
      control: 'object',
    },
    size: {
      control: 'radio',
      options: SIZES,
    },
    label: {
      control: 'text',
    },
  },
  args: {
    items: ITEMS,
    size: 'md',
    label: 'Навигационная цепочка',
  },
} satisfies Meta<typeof CommonBreadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render(args) {
    return {
      components: {
        CommonBreadcrumbs,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonBreadcrumbs v-bind="args" />
      `,
    };
  },
};

export const Sizes: Story = {
  render() {
    return {
      components: {
        CommonBreadcrumbs,
      },
      setup() {
        return {
          sizes: SIZES,
          items: ITEMS,
        };
      },
      template: `
        <div style="display: flex; flex-direction: column; gap: 1.25rem;">
          <CommonBreadcrumbs
            v-for="size in sizes"
            :key="size"
            :size="size"
            :items="items"
            :label="'Цепочка ' + size"
          />
        </div>
      `,
    };
  },
};

export const LongChain: Story = {
  args: {
    items: LONG_ITEMS,
  },
  render(args) {
    return {
      components: {
        CommonBreadcrumbs,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <div style="max-width: 20rem;">
          <CommonBreadcrumbs v-bind="args" />
        </div>
      `,
    };
  },
};

export const CustomSeparator: Story = {
  render(args) {
    return {
      components: {
        CommonBreadcrumbs,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonBreadcrumbs v-bind="args">
          <template #separator>
            /
          </template>
        </CommonBreadcrumbs>
      `,
    };
  },
};

export const CustomItem: Story = {
  render(args) {
    return {
      components: {
        CommonBreadcrumbs,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonBreadcrumbs v-bind="args">
          <template #item-product="{ item }">
            <span>{{ item.text }} · сейчас</span>
          </template>
        </CommonBreadcrumbs>
      `,
    };
  },
};
