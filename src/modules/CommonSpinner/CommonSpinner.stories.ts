import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import {
  CommonSpinner,
  CommonSpinnerOverlay,
  type CommonSpinnerTheme,
} from './';
import type { CommonGlobalPropSize } from '@/types';

const meta = {
  title: 'Layout/CommonSpinner',
  component: CommonSpinner,
  argTypes: {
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
        'transparent',
      ] satisfies CommonSpinnerTheme[],
    },
  },
  args: {
    size: 'md',
    theme: 'primary',
  },
} satisfies Meta<typeof CommonSpinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
  render(args) {
    return {
      components: {
        CommonSpinner,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonSpinner v-bind="args" />
      `,
    };
  },
};

export const Overlay: Story = {
  args: {},
  render(args) {
    return {
      components: {
        CommonSpinnerOverlay,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <div style="position: relative; width: 16rem; height: 10rem; border: 1px solid var(--common-color-unaccented-medium);">
          <p style="padding: 1rem; margin: 0;">Содержимое блока</p>
          <button
            type="button"
            style="margin: 0 1rem;"
          >
            Действие
          </button>
          <CommonSpinnerOverlay v-bind="args" />
        </div>
      `,
    };
  },
};
