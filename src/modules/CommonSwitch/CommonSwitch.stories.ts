import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import { reactive } from 'vue';
import {
  CommonSwitch,
  type CommonSwitchProps,
  type CommonSwitchTheme,
} from './';

const SIZES = [
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
] satisfies CommonSwitchProps['size'][];

const THEMES = [
  'primary',
  'secondary',
  'tertiary',
  'unaccented',
  'form',
] satisfies CommonSwitchTheme[];

const meta = {
  title: 'Form/CommonSwitch',
  component: CommonSwitch,
  argTypes: {
    required: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    theme: {
      control: 'select',
      options: THEMES,
    },
    size: {
      control: 'radio',
      options: SIZES,
    },
  },
  args: {
    size: 'md',
    theme: 'form',
    disabled: false,
    required: false,
    text: 'Уведомления',
  },
} satisfies Meta<typeof CommonSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    checked: false,
  },
  render(args) {
    return {
      components: {
        CommonSwitch,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonSwitch
          v-model:checked="args.checked"
          v-bind="args"
        >
          {{ args.text || 'Уведомления' }}
        </CommonSwitch>
      `,
    };
  },
};

export const Sizes: Story = {
  args: {
    checked: false,
  },
  render() {
    return {
      components: {
        CommonSwitch,
      },
      setup() {
        const values = reactive({
          xs: false,
          sm: true,
          md: false,
          lg: true,
          xl: false,
        });

        return {
          sizes: SIZES,
          values,
        };
      },
      template: `
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          <CommonSwitch
            v-for="size in sizes"
            :key="size"
            v-model:checked="values[size]"
            :size="size"
            :text="'Размер ' + size"
          />
        </div>
      `,
    };
  },
};

export const Themes: Story = {
  args: {
    checked: false,
  },
  render() {
    return {
      components: {
        CommonSwitch,
      },
      setup() {
        const values = reactive({
          primary: true,
          secondary: false,
          tertiary: true,
          unaccented: false,
          form: true,
        });

        return {
          themes: THEMES,
          values,
        };
      },
      template: `
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          <CommonSwitch
            v-for="theme in themes"
            :key="theme"
            v-model:checked="values[theme]"
            :theme="theme"
            :text="'Тема ' + theme"
          />
        </div>
      `,
    };
  },
};

export const Disabled: Story = {
  args: {
    checked: true,
    disabled: true,
    text: 'Недоступно',
  },
  render(args) {
    return {
      components: {
        CommonSwitch,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonSwitch
          v-model:checked="args.checked"
          v-bind="args"
        />
      `,
    };
  },
};

export const Required: Story = {
  args: {
    checked: false,
    required: true,
    text: 'Обязательное согласие',
  },
  render(args) {
    return {
      components: {
        CommonSwitch,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonSwitch
          v-model:checked="args.checked"
          v-bind="args"
        />
      `,
    };
  },
};
