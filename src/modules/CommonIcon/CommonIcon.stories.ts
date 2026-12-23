import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import { COMMON_ICON_NAMES } from './names';
import {
  CommonIcon,
  type CommonIconTheme,
} from './';
import type { CommonGlobalPropSize } from '@/types';

const SIZES = [
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
] satisfies CommonGlobalPropSize[];

const THEMES = [
  'primary',
  'secondary',
  'tertiary',
  'unaccented',
  'transparent',
] satisfies CommonIconTheme[];

const meta = {
  title: 'Layout/CommonIcon',
  component: CommonIcon,
  argTypes: {
    name: {
      control: 'select',
      options: [
        ...COMMON_ICON_NAMES,
      ],
    },
    size: {
      control: 'radio',
      options: SIZES,
    },
    theme: {
      control: 'select',
      options: THEMES,
    },
    label: {
      control: 'text',
    },
  },
  args: {
    name: 'check',
    size: 'md',
  },
} satisfies Meta<typeof CommonIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
  render(args) {
    return {
      components: {
        CommonIcon,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonIcon v-bind="args" />
      `,
    };
  },
};

export const Catalog: Story = {
  render() {
    return {
      components: {
        CommonIcon,
      },
      setup() {
        return {
          names: COMMON_ICON_NAMES,
        };
      },
      template: `
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(7rem, 1fr)); gap: 1rem;">
          <div
            v-for="name in names"
            :key="name"
            style="display: flex; flex-direction: column; align-items: center; gap: .5rem; text-align: center;"
          >
            <CommonIcon
              :name="name"
              size="lg"
            />
            <span style="font-size: .75rem;">{{ name }}</span>
          </div>
        </div>
      `,
    };
  },
};

export const Sizes: Story = {
  render() {
    return {
      components: {
        CommonIcon,
      },
      setup() {
        return {
          sizes: SIZES,
        };
      },
      template: `
        <div style="display: flex; align-items: flex-end; gap: 1rem;">
          <div
            v-for="size in sizes"
            :key="size"
            style="display: flex; flex-direction: column; align-items: center; gap: .5rem;"
          >
            <CommonIcon
              name="star"
              :size="size"
            />
            <span>{{ size }}</span>
          </div>
        </div>
      `,
    };
  },
};

export const Themes: Story = {
  render() {
    return {
      components: {
        CommonIcon,
      },
      setup() {
        return {
          themes: THEMES,
        };
      },
      template: `
        <div style="display: flex; align-items: center; gap: 1rem;">
          <div
            v-for="theme in themes"
            :key="theme"
            style="display: flex; flex-direction: column; align-items: center; gap: .5rem;"
          >
            <CommonIcon
              name="heart"
              size="lg"
              :theme="theme"
            />
            <span>{{ theme }}</span>
          </div>
        </div>
      `,
    };
  },
};

export const WithLabel: Story = {
  args: {
    name: 'info-circle',
    label: 'Справка',
    size: 'lg',
  },
  render(args) {
    return {
      components: {
        CommonIcon,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonIcon v-bind="args" />
      `,
    };
  },
};

export const InheritColor: Story = {
  render() {
    return {
      components: {
        CommonIcon,
      },
      template: `
        <p style="color: var(--common-color-primary-medium); display: flex; align-items: center; gap: .5rem;">
          <CommonIcon name="bell" />
          Иконка наследует цвет текста
        </p>
      `,
    };
  },
};

export const Aliases: Story = {
  render() {
    return {
      components: {
        CommonIcon,
      },
      template: `
        <div style="display: flex; gap: 1.5rem; align-items: center;">
          <span>cross / x</span>
          <CommonIcon name="cross" />
          <CommonIcon name="x" />
          <span>letter / envelope</span>
          <CommonIcon name="letter" />
          <CommonIcon name="envelope" />
          <span>pen / pencil</span>
          <CommonIcon name="pen" />
          <CommonIcon name="pencil" />
    </div>
  `,
    };
  },
};
