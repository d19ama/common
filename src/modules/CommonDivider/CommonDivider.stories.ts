import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import {
  CommonDivider,
  type CommonDividerOrientation,
} from './';

const orientations = [
  'horizontal',
  'vertical',
] satisfies CommonDividerOrientation[];

const meta = {
  title: 'Layout/CommonDivider',
  component: CommonDivider,
  argTypes: {
    orientation: {
      control: 'radio',
      options: orientations,
    },
    decorative: {
      control: 'boolean',
    },
  },
  args: {
    orientation: 'horizontal',
    decorative: false,
  },
} satisfies Meta<typeof CommonDivider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render(args) {
    return {
      components: {
        CommonDivider,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <div>
          <p>Раздел выше линии</p>
          <CommonDivider v-bind="args" />
          <p>Раздел ниже линии</p>
        </div>
      `,
    };
  },
};

export const Vertical: Story = {
  args: {
    orientation: 'vertical',
  },
  render(args) {
    return {
      components: {
        CommonDivider,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <div style="display: flex; align-items: stretch; min-height: 3rem;">
          <span>Слева</span>
          <CommonDivider v-bind="args" />
          <span>Справа</span>
        </div>
      `,
    };
  },
};

export const Decorative: Story = {
  args: {
    decorative: true,
  },
  render(args) {
    return {
      components: {
        CommonDivider,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <div>
          <p>Декоративная линия не объявляется скринридером</p>
          <CommonDivider v-bind="args" />
          <p>Соседний текст</p>
        </div>
      `,
    };
  },
};
