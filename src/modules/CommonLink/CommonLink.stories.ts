import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import {
  CommonLink,
  type CommonLinkBlank,
  type CommonLinkTheme,
} from './';

const meta = {
  title: 'Actions/CommonLink',
  component: CommonLink,
  argTypes: {
    prevent: {
      control: 'boolean',
    },
    underline: {
      control: 'boolean',
    },
    lineThrough: {
      control: 'boolean',
    },
    theme: {
      control: 'select',
      options: [
        'primary',
        'secondary',
        'tertiary',
        'unaccented',
        'transparent',
      ] satisfies CommonLinkTheme[],
    },
    target: {
      control: 'select',
      options: [
        '_blank',
        '_self',
      ] satisfies CommonLinkBlank[],
    },
  },
  args: {
    theme: 'primary',
    prevent: false,
    underline: true,
    lineThrough: false,
  },
} satisfies Meta<typeof CommonLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    to: '/source',
    text: 'link to source',
  },
  render(args) {
    return {
      components: {
        CommonLink,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonLink v-bind="args">
          {{ args.text || 'link to source' }}
        </CommonLink>
      `,
    };
  },
};

export const External: Story = {
  args: {
    to: 'https://example.com',
    text: 'external link',
  },
  render(args) {
    return {
      components: {
        CommonLink,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonLink v-bind="args">
          {{ args.text || 'external link' }}
        </CommonLink>
      `,
    };
  },
};
