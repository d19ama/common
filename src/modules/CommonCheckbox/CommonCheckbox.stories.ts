import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import {
  CommonCheckbox,
  type CommonCheckboxProps,
  type CommonCheckboxTheme,
} from './';

const meta = {
  title: 'Form/CommonCheckbox',
  component: CommonCheckbox,
  argTypes: {
    required: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    indeterminate: {
      control: 'boolean',
    },
    theme: {
      control: 'select',
      options: [
        'primary',
        'secondary',
        'tertiary',
        'unaccented',
        'form',
      ] satisfies CommonCheckboxTheme[],
    },
    size: {
      control: 'radio',
      options: [
        'xs',
        'sm',
        'md',
        'lg',
        'xl',
      ] satisfies CommonCheckboxProps['size'][],
    },
  },
  args: {
    size: 'md',
    theme: 'form',
    disabled: false,
    required: false,
    indeterminate: false,
  },
} satisfies Meta<typeof CommonCheckbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    checked: false,
  },
  render(args) {
    return {
      components: {
        CommonCheckbox,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonCheckbox
          v-model:checked="args.checked"
          v-bind="args"
        >
          {{ args.text || 'Typical checkbox' }}
        </CommonCheckbox>
      `,
    };
  },
};

export const Indeterminate: Story = {
  args: {
    checked: false,
    indeterminate: true,
    text: 'Выбраны не все',
  },
  render(args) {
    return {
      components: {
        CommonCheckbox,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonCheckbox
          v-model:checked="args.checked"
          v-bind="args"
        >
          {{ args.text }}
        </CommonCheckbox>
      `,
    };
  },
};
