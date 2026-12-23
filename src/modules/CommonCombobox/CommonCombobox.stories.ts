import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import { CommonCombobox } from './';
import type { CommonGlobalPropSize } from '@/types';

const meta = {
  title: 'Form/CommonCombobox',
  component: CommonCombobox as Record<keyof typeof CommonCombobox, unknown>,
  argTypes: {
    label: {
      control: 'text',
    },
    hint: {
      control: 'text',
    },
    placeholder: {
      control: 'text',
    },
    errorText: {
      control: 'text',
    },
    disabled: {
      control: 'boolean',
    },
    required: {
      control: 'boolean',
    },
    size: {
      control: 'radio',
      options: [
        'xs',
        'sm',
        'md',
        'lg',
      ] satisfies CommonGlobalPropSize[],
    },
  },
  args: {
    size: 'md',
    label: 'Combobox',
    placeholder: 'Start typing...',
    hint: 'Type Africa...',
    disabled: false,
    required: false,
    errorText: 'Oops :(',
  },
} satisfies Meta<typeof CommonCombobox>;

export default meta;
type Story = StoryObj<typeof meta>;

const continentOptions = [
  {
    id: '1',
    text: 'North America',
    selected: true,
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
  {
    id: '5',
    text: 'Antarctica',
    selected: false,
    disabled: true,
  },
];

export const Default: Story = {
  args: {
    value: '',
    search: '',
    options: continentOptions,
  },
  // @ts-expect-error pass
  render(args) {
    return {
      components: {
        CommonCombobox,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonCombobox
          v-model:value="args.value"
          v-model:search="args.search"
          v-model:options="args.options"
          v-bind="args"
        />
      `,
    };
  },
};

export const NearViewportEdge: Story = {
  args: {
    value: '',
    search: '',
    options: [
      ...continentOptions,
      {
        id: '6',
        text: 'Australia',
        selected: false,
        disabled: false,
      },
      {
        id: '7',
        text: 'Oceania',
        selected: false,
        disabled: false,
      },
    ],
  },
  // @ts-expect-error pass
  render(args) {
    return {
      components: {
        CommonCombobox,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <div style="min-height: 100vh; display: flex; flex-direction: column; justify-content: flex-end; padding-bottom: 1rem;">
          <CommonCombobox
            v-model:value="args.value"
            v-model:search="args.search"
            v-model:options="args.options"
            v-bind="args"
          />
        </div>
      `,
    };
  },
};
