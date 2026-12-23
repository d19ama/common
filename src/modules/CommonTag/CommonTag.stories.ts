import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import {
  CommonTag,
  type CommonTagProps,
} from './';
import type {
  CommonGlobalPropTextStyle,
  CommonGlobalPropTheme,
  CommonGlobalPropThemeStyle,
} from '@/types';

const THEMES = [
  'primary',
  'secondary',
  'tertiary',
  'unaccented',
  'transparent',
] satisfies CommonGlobalPropTheme[];

const THEME_STYLES = [
  'fill',
  'outline',
] satisfies CommonGlobalPropThemeStyle[];

const TEXT_STYLES = [
  'theme',
  'text',
  'inverted',
] satisfies CommonGlobalPropTextStyle[];

const meta = {
  title: 'Data Display/CommonTag',
  component: CommonTag,
  argTypes: {
    size: {
      control: 'radio',
      options: [
        'xs',
        'sm',
        'md',
        'lg',
        'xl',
      ] satisfies CommonTagProps['size'][],
    },
    theme: {
      control: 'select',
      options: THEMES,
    },
    themeStyle: {
      control: 'select',
      options: THEME_STYLES,
    },
    textStyle: {
      control: 'select',
      options: TEXT_STYLES,
    },
    clickable: {
      control: 'boolean',
    },
    removable: {
      control: 'boolean',
    },
  },
  args: {
    id: 'overdrive',
    text: 'Overdrive',
    size: 'md',
    theme: 'primary',
    themeStyle: 'fill',
    textStyle: 'theme',
    clickable: false,
    removable: false,
  },
} satisfies Meta<typeof CommonTag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Themes: Story = {
  render() {
    return {
      components: {
        CommonTag,
      },
      setup() {
        return {
          themes: THEMES,
          themeStyles: THEME_STYLES,
        };
      },
      template: `
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          <div
            v-for="themeStyle in themeStyles"
            :key="themeStyle"
            style="display: flex; gap: .5rem; align-items: center; flex-wrap: wrap;"
          >
            <CommonTag
              v-for="theme in themes"
              :id="themeStyle + theme"
              :key="themeStyle + theme"
              :theme="theme"
              :theme-style="themeStyle"
              :text="theme"
            />
          </div>
        </div>
      `,
    };
  },
};

export const Removable: Story = {
  args: {
    removable: true,
    theme: 'unaccented',
    size: 'sm',
    text: 'Fuzz',
  },
};

export const CustomPaint: Story = {
  args: {
    text: 'Delay',
    size: 'sm',
    backgroundColor: 'hsl(200 45% 88%)',
    textColor: 'hsl(200 45% 28%)',
  },
};
