import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import {
  CommonTitle,
  type CommonTitleTags,
  type CommonTitleWeight,
} from './';

const titleTags = [
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
] satisfies CommonTitleTags[];

const meta = {
  title: 'Layout/CommonTitle',
  component: CommonTitle,
  argTypes: {
    comment: {
      control: 'boolean',
    },
    inverted: {
      control: 'boolean',
    },
    bordered: {
      control: 'boolean',
    },
    uppercase: {
      control: 'boolean',
    },
    tag: {
      control: 'select',
      options: titleTags,
    },
    size: {
      control: 'select',
      options: titleTags,
    },
    weight: {
      control: 'select',
      options: [
        'thin',
        'normal',
        'bold',
      ] satisfies CommonTitleWeight[],
    },
  },
  args: {
    comment: false,
    inverted: false,
    bordered: false,
    uppercase: false,
    tag: 'h1',
    weight: 'bold',
  },
} satisfies Meta<typeof CommonTitle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render(args) {
    return {
      components: {
        CommonTitle,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonTitle v-bind="args">
          {{ args.text || 'Common title' }}
        </CommonTitle>
      `,
    };
  },
  args: {},
};

export const Levels: Story = {
  render() {
    return {
      components: {
        CommonTitle,
      },
      setup() {
        return {
          titleTags,
        };
      },
      template: `
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          <CommonTitle
            v-for="titleTag in titleTags"
            :key="titleTag"
            :tag="titleTag"
          >
            Заголовок {{ titleTag }}
          </CommonTitle>
        </div>
      `,
    };
  },
};

export const SemanticLevelAndSize: Story = {
  args: {
    tag: 'h2',
    size: 'h4',
    text: 'Уровень h2, кегль h4',
  },
  render(args) {
    return {
      components: {
        CommonTitle,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonTitle v-bind="args">
          {{ args.text }}
        </CommonTitle>
      `,
    };
  },
};

export const Comment: Story = {
  args: {
    comment: true,
    tag: 'h2',
    text: 'Комментарий к разделу',
  },
  render(args) {
    return {
      components: {
        CommonTitle,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonTitle v-bind="args">
          {{ args.text }}
        </CommonTitle>
      `,
    };
  },
};

export const Inverted: Story = {
  args: {
    inverted: true,
    bordered: true,
    text: 'Инверсный заголовок',
  },
  render(args) {
    return {
      components: {
        CommonTitle,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <div style="padding: 1.5rem; background: #212121;">
          <CommonTitle v-bind="args">
            {{ args.text }}
          </CommonTitle>
        </div>
      `,
    };
  },
};
