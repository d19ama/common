import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import { onBeforeUnmount } from 'vue';
import {
  CommonScrollTo,
  type CommonScrollToDirection,
  type CommonScrollToSize,
  type CommonScrollToTheme,
  type CommonScrollToThemeStyle,
} from './';

const CATALOG_ID = 'scroll-to-catalog';

function mountCatalogHost(): string {
  const selector = `#${CATALOG_ID}`;

  if (document.getElementById(CATALOG_ID)) {
    return selector;
  }

  const host = document.createElement('div');

  host.id = CATALOG_ID;
  host.style.display = 'flex';
  host.style.flexWrap = 'wrap';
  host.style.gap = '1rem';
  host.style.alignItems = 'center';
  host.style.padding = '1rem';
  document.body.append(host);

  return selector;
}

const SIZES = [
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
] satisfies CommonScrollToSize[];

const THEMES = [
  'primary',
  'secondary',
  'tertiary',
  'unaccented',
  'transparent',
  'icon',
] satisfies CommonScrollToTheme[];

const THEME_STYLES = [
  'fill',
  'outline',
] satisfies CommonScrollToThemeStyle[];

const DIRECTIONS = [
  'top',
  'bottom',
  'left',
  'right',
] satisfies CommonScrollToDirection[];

const TALL_PAGE = `
  <div style="height: 180vh; padding: 1.5rem;">
    <p>Прокрутите страницу вниз: кнопка появится после порога.</p>
    <p>Наверх она возвращает плавно, а при prefers-reduced-motion — сразу.</p>
  </div>
`;

const meta = {
  title: 'Navigation/CommonScrollTo',
  component: CommonScrollTo,
  argTypes: {
    text: {
      control: 'text',
    },
    label: {
      control: 'text',
    },
    direction: {
      control: 'radio',
      options: DIRECTIONS,
    },
    size: {
      control: 'radio',
      options: SIZES,
    },
    theme: {
      control: 'radio',
      options: THEMES,
    },
    themeStyle: {
      control: 'radio',
      options: THEME_STYLES,
    },
    threshold: {
      control: 'number',
    },
    disabled: {
      control: 'boolean',
    },
    backgroundColor: {
      control: 'color',
    },
    borderColor: {
      control: 'color',
    },
    textColor: {
      control: 'color',
    },
  },
  args: {
    direction: 'top',
    size: 'md',
    theme: 'primary',
    themeStyle: 'fill',
    threshold: 100,
    disabled: false,
  },
} satisfies Meta<typeof CommonScrollTo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render(args) {
    return {
      components: {
        CommonScrollTo,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <div>
          ${TALL_PAGE}
          <CommonScrollTo v-bind="args" />
        </div>
      `,
    };
  },
};

const CATALOG_STYLE = `
  <component is="style">
    #scroll-to-catalog .common-scroll-to {
      position: static;
      left: auto;
      right: auto;
      top: auto;
      bottom: auto;
      transform: none;
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
    }
  </component>
`;

export const Sizes: Story = {
  render() {
    return {
      components: {
        CommonScrollTo,
      },
      setup() {
        const appendTo = mountCatalogHost();

        onBeforeUnmount(() => {
          document.getElementById(CATALOG_ID)?.remove();
        });

        return {
          appendTo,
          sizes: SIZES,
        };
      },
      template: `
        <div>
          ${CATALOG_STYLE}
          <CommonScrollTo
            v-for="size in sizes"
            :key="size"
            :append-to="appendTo"
            :size="size"
            :text="'Наверх ' + size"
          />
        </div>
      `,
    };
  },
};

export const Themes: Story = {
  render() {
    return {
      components: {
        CommonScrollTo,
      },
      setup() {
        const appendTo = mountCatalogHost();

        onBeforeUnmount(() => {
          document.getElementById(CATALOG_ID)?.remove();
        });

        return {
          appendTo,
          themes: THEMES,
        };
      },
      template: `
        <div>
          ${CATALOG_STYLE}
          <CommonScrollTo
            v-for="theme in themes"
            :key="theme"
            :append-to="appendTo"
            :theme="theme"
            :text="theme"
          />
        </div>
      `,
    };
  },
};

export const Directions: Story = {
  render() {
    return {
      components: {
        CommonScrollTo,
      },
      setup() {
        const appendTo = mountCatalogHost();

        onBeforeUnmount(() => {
          document.getElementById(CATALOG_ID)?.remove();
        });

        return {
          appendTo,
          directions: DIRECTIONS,
        };
      },
      template: `
        <div>
          ${CATALOG_STYLE}
          <CommonScrollTo
            v-for="direction in directions"
            :key="direction"
            :append-to="appendTo"
            :direction="direction"
          />
        </div>
      `,
    };
  },
};

export const CustomColors: Story = {
  args: {
    backgroundColor: 'var(--common-color-ui-primary)',
    borderColor: 'var(--common-color-primary-light)',
    textColor: 'var(--common-color-inverted)',
  },
  render(args) {
    return {
      components: {
        CommonScrollTo,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <div>
          ${TALL_PAGE}
          <CommonScrollTo v-bind="args" />
        </div>
      `,
    };
  },
};

export const OnDark: Story = {
  args: {
    theme: 'secondary',
    textStyle: 'inverted',
  },
  render(args) {
    return {
      components: {
        CommonScrollTo,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <div style="background: var(--common-color-main); color: var(--common-color-inverted); min-height: 180vh; padding: 1.5rem;">
          <p>Тёмный фон страницы. Прокрутите вниз, чтобы увидеть кнопку.</p>
          <CommonScrollTo v-bind="args" />
        </div>
      `,
    };
  },
};

export const Container: Story = {
  render() {
    return {
      components: {
        CommonScrollTo,
      },
      template: `
        <div
          id="scroll-box"
          style="height: 16rem; overflow: auto; border: 1px solid var(--common-color-black-20); padding: 1rem;"
        >
          <p>Прокрутите этот блок. Кнопка следит за контейнером, а не за окном.</p>
          <div style="height: 40rem;" />
          <CommonScrollTo target="#scroll-box" />
        </div>
      `,
    };
  },
};

export const Bottom: Story = {
  args: {
    direction: 'bottom',
  },
  render(args) {
    return {
      components: {
        CommonScrollTo,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <div>
          <div style="height: 180vh; padding: 1.5rem;">
            <p>Кнопка «Вниз» видна, пока до нижнего края больше порога.</p>
          </div>
          <CommonScrollTo v-bind="args" />
        </div>
      `,
    };
  },
};

export const Horizontal: Story = {
  render() {
    return {
      components: {
        CommonScrollTo,
      },
      template: `
        <div
          id="scroll-row"
          style="width: 20rem; overflow: auto; border: 1px solid var(--common-color-black-20); padding: 1rem;"
        >
          <p>Прокрутите блок вправо. Кнопка вернёт к левому краю.</p>
          <div style="width: 60rem; height: 4rem;" />
          <CommonScrollTo
            direction="left"
            target="#scroll-row"
          />
        </div>
      `,
    };
  },
};
