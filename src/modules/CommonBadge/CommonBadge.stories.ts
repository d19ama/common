import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import {
  CommonBadge,
  type CommonBadgeProps,
} from './';
import type { CommonGlobalPropTheme } from '@/types';

const THEMES = [
  'primary',
  'secondary',
  'tertiary',
  'unaccented',
  'transparent',
] satisfies CommonGlobalPropTheme[];

const meta = {
  title: 'Data Display/CommonBadge',
  component: CommonBadge,
  argTypes: {
    size: {
      control: 'radio',
      options: [
        'xs',
        'sm',
        'md',
        'lg',
        'xl',
      ] satisfies CommonBadgeProps['size'][],
    },
    theme: {
      control: 'select',
      options: THEMES,
    },
  },
  args: {
    text: 'бесплатно',
    size: 'md',
    theme: 'primary',
  },
} satisfies Meta<typeof CommonBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Themes: Story = {
  render() {
    return {
      components: {
        CommonBadge,
      },
      setup() {
        return {
          themes: THEMES,
          sizes: [
            'sm',
            'md',
          ],
        };
      },
      template: `
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          <div
            v-for="size in sizes"
            :key="size"
            style="display: flex; gap: .5rem; align-items: center;"
          >
            <CommonBadge
              v-for="theme in themes"
              :key="size + theme"
              :size="size"
              :theme="theme"
              :text="theme"
            />
          </div>
        </div>
      `,
    };
  },
};
