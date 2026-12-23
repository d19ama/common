import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import {
  CommonList,
  type CommonListOrderedType,
  type CommonListTags,
} from './';

const sampleItems = [
  {
    id: '1',
    label: 'Label 1',
  },
  {
    id: '2',
    label: 'Label 2',
  },
  {
    id: '3',
    label: 'Label 3',
  },
];

const meta = {
  title: 'Data Display/CommonList',
  component: CommonList,
  argTypes: {
    marker: {
      control: 'text',
    },
    noMarkers: {
      control: 'boolean',
    },
    tag: {
      control: 'radio',
      options: [
        'ul',
        'ol',
      ] satisfies CommonListTags[],
    },
    start: {
      control: 'number',
    },
    reversed: {
      control: 'boolean',
    },
    type: {
      control: 'radio',
      options: [
        '1',
        'a',
        'A',
        'i',
        'I',
      ] satisfies CommonListOrderedType[],
    },
  },
  args: {
    tag: 'ul',
    noMarkers: false,
    reversed: false,
    type: '1',
    items: sampleItems,
  },
} satisfies Meta<typeof CommonList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render(args) {
    return {
      components: {
        CommonList,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonList v-bind="args" />
      `,
    };
  },
};

export const Ordered: Story = {
  args: {
    tag: 'ol',
  },
  render(args) {
    return {
      components: {
        CommonList,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonList v-bind="args" />
      `,
    };
  },
};

export const Reversed: Story = {
  args: {
    tag: 'ol',
    reversed: true,
  },
  render(args) {
    return {
      components: {
        CommonList,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonList v-bind="args" />
      `,
    };
  },
};

export const NoMarkers: Story = {
  args: {
    noMarkers: true,
  },
  render(args) {
    return {
      components: {
        CommonList,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonList v-bind="args" />
      `,
    };
  },
};

export const CustomSlot: Story = {
  render(args) {
    return {
      components: {
        CommonList,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonList v-bind="args">
          <template #list-item-1="{ data }">
            <strong>{{ data.label }}</strong>
          </template>
        </CommonList>
      `,
    };
  },
};
