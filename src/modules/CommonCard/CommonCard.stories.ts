import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import { CommonButton } from '../CommonButton';
import { CommonImage } from '../CommonImage';
import { CommonLink } from '../CommonLink';
import { CommonTitle } from '../CommonTitle';
import {
  CommonCard,
  type CommonCardSize,
  type CommonCardTheme,
  type CommonCardThemeStyle,
} from './';

const SIZES = [
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
] satisfies CommonCardSize[];

const THEMES = [
  'primary',
  'secondary',
  'tertiary',
  'unaccented',
  'transparent',
] satisfies CommonCardTheme[];

const THEME_STYLES = [
  'shadow',
  'outline',
] satisfies CommonCardThemeStyle[];

const PREVIEW_SRC = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" fill="#f1f1f1"/><text x="320" y="188" text-anchor="middle" fill="#2d2d2d" font-size="32">Превью</text></svg>')}`;

const meta = {
  title: 'Layout/CommonCard',
  component: CommonCard,
  argTypes: {
    tag: {
      control: 'radio',
      options: [
        'article',
        'div',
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
    themeStyle: {
      control: 'radio',
      options: THEME_STYLES,
    },
  },
  args: {
    tag: 'article',
    size: 'md',
    theme: 'primary',
    themeStyle: 'shadow',
  },
} satisfies Meta<typeof CommonCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render(args) {
    return {
      components: {
        CommonCard,
        CommonTitle,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonCard v-bind="args">
          <template #header>
            <CommonTitle
              tag="h3"
              size="h5"
              text="Карточка сущности"
            />
          </template>
          Блок настроек, превью или краткого описания. Заголовок ставит хост.
        </CommonCard>
      `,
    };
  },
};

export const Sizes: Story = {
  render() {
    return {
      components: {
        CommonCard,
        CommonTitle,
      },
      setup() {
        return {
          sizes: SIZES,
        };
      },
      template: `
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          <CommonCard
            v-for="size in sizes"
            :key="size"
            :size="size"
          >
            <template #header>
              <CommonTitle
                tag="h3"
                size="h6"
                :text="'Размер ' + size"
              />
            </template>
            Отступы и кегль следуют шкале размера.
          </CommonCard>
        </div>
      `,
    };
  },
};

export const Themes: Story = {
  render() {
    return {
      components: {
        CommonCard,
        CommonTitle,
      },
      setup() {
        return {
          themes: THEMES,
        };
      },
      template: `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); gap: 1rem;">
          <CommonCard
            v-for="theme in themes"
            :key="theme"
            :theme="theme"
          >
            <template #header>
              <CommonTitle
                tag="h3"
                size="h6"
                :text="theme"
              />
            </template>
            Тема красит фон и границу карточки.
          </CommonCard>
        </div>
      `,
    };
  },
};

export const ThemeStyles: Story = {
  render() {
    return {
      components: {
        CommonCard,
        CommonTitle,
      },
      setup() {
        return {
          themes: THEMES,
          themeStyles: THEME_STYLES,
        };
      },
      template: `
        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          <div
            v-for="themeStyle in themeStyles"
            :key="themeStyle"
            style="display: grid; grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); gap: 1rem;"
          >
            <CommonCard
              v-for="theme in themes"
              :key="themeStyle + theme"
              :theme="theme"
              :theme-style="themeStyle"
            >
              <template #header>
                <CommonTitle
                  tag="h3"
                  size="h6"
                  :text="theme + ' / ' + themeStyle"
                />
              </template>
              Тень и контур.
            </CommonCard>
          </div>
        </div>
      `,
    };
  },
};

export const WithMedia: Story = {
  render(args) {
    return {
      components: {
        CommonButton,
        CommonCard,
        CommonImage,
        CommonLink,
        CommonTitle,
      },
      setup() {
        return {
          args,
          previewSrc: PREVIEW_SRC,
        };
      },
      template: `
        <CommonCard
          v-bind="args"
          style="max-width: 24rem;"
        >
          <template #media>
            <CommonImage
              flat
              :src="previewSrc"
              alt="Схема превью карточки"
            />
          </template>
          <template #header>
            <CommonTitle
              tag="h3"
              size="h5"
              text="Превью сущности"
            />
          </template>
          Картинка в слоте media сохраняет свой alt.
          <template #footer>
            <CommonLink to="/catalog">
              Открыть раздел
            </CommonLink>
          </template>
          <template #actions>
            <CommonButton
              auto-width
              size="sm"
              text="Изменить"
            />
          </template>
        </CommonCard>
      `,
    };
  },
};

export const AsDiv: Story = {
  args: {
    tag: 'div',
  },
  render(args) {
    return {
      components: {
        CommonCard,
        CommonTitle,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonCard v-bind="args">
          <template #header>
            <CommonTitle
              tag="h3"
              size="h5"
              text="Вложенный блок"
            />
          </template>
          Корень div, когда карточка не самостоятельная сущность.
        </CommonCard>
      `,
    };
  },
};
