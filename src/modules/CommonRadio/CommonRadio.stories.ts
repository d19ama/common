import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import {
  CommonRadio,
  type CommonRadioTheme,
} from './';
import type { CommonGlobalPropSize } from '@/types';

const meta = {
  title: 'Form/CommonRadio',
  component: CommonRadio as Record<keyof typeof CommonRadio, unknown>,
  argTypes: {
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
        'xl',
      ] satisfies CommonGlobalPropSize[],
    },
    theme: {
      control: 'select',
      options: [
        'primary',
        'secondary',
        'tertiary',
        'unaccented',
        'form',
      ] satisfies CommonRadioTheme[],
    },
  },
  args: {
    theme: 'form',
    size: 'md',
    disabled: false,
    required: false,
    label: 'Способ оплаты',
  },
} satisfies Meta<typeof CommonRadio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: '1',
    options: [
      {
        id: '1',
        text: 'Карта',
      },
      {
        id: '2',
        text: 'Наличные',
      },
      {
        id: '3',
        text: 'Счёт',
        disabled: true,
      },
    ],
  },
  render(args) {
    return {
      components: {
        CommonRadio,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonRadio
          v-model:value="args.value"
          v-bind="args"
        />
      `,
    };
  },
};
