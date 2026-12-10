import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import { CommonPagination } from './';

const meta = {
  title: 'Data Display/CommonPagination',
  component: CommonPagination,
  argTypes: {
    page: {
      control: 'number',
    },
    pageCount: {
      control: 'number',
    },
    disabled: {
      control: 'boolean',
    },
  },
  args: {
    page: 1,
    pageCount: 10,
    disabled: false,
  },
} satisfies Meta<typeof CommonPagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render(args) {
    return {
      components: {
        CommonPagination,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonPagination
          v-model:page="args.page"
          :page-count="args.pageCount"
          :disabled="args.disabled"
        />
      `,
    };
  },
};

export const SinglePage: Story = {
  args: {
    page: 1,
    pageCount: 1,
  },
};
