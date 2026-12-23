import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import {
  CommonTooltip,
  type CommonTooltipPlacement,
} from './';

const meta = {
  title: 'Layout/CommonTooltip',
  component: CommonTooltip,
  argTypes: {
    title: {
      control: 'text',
    },
    visible: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    label: {
      control: 'text',
    },
    placement: {
      control: 'select',
      options: [
        'auto',
        'top',
        'bottom',
        'left',
        'right',
        'auto-end',
        'auto-start',
        'bottom-end',
        'bottom-start',
        'left-end',
        'left-start',
        'right-end',
        'right-start',
        'top-end',
        'top-start',
      ] satisfies CommonTooltipPlacement[],
    },
  },
  args: {
    title: 'Текст подсказки',
    visible: true,
    disabled: false,
    label: 'Подсказка',
    placement: 'top',
  },
} satisfies Meta<typeof CommonTooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render(args) {
    return {
      components: {
        CommonTooltip,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonTooltip v-bind="args" />
      `,
    };
  },
};

export const WithSlot: Story = {
  args: {
    title: '',
  },
  render(args) {
    return {
      components: {
        CommonTooltip,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonTooltip v-bind="args">
          <template #activator>
            <button type="button">
              Наведи или сфокусируй
            </button>
          </template>
          Содержимое слота
        </CommonTooltip>
      `,
    };
  },
};
