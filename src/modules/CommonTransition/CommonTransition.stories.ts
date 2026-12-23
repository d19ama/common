import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import { ref } from 'vue';
import { CommonButton } from '../CommonButton';
import {
  CommonTransition,
  type CommonTransitionMode,
} from './';

const MODES = [
  'default',
  'out-in',
  'in-out',
] satisfies CommonTransitionMode[];

const meta = {
  title: 'Layout/CommonTransition',
  component: CommonTransition,
  argTypes: {
    appear: {
      control: 'boolean',
    },
    css: {
      control: 'boolean',
    },
    mode: {
      control: 'select',
      options: MODES,
    },
  },
  args: {
    name: 'fade',
    appear: false,
    css: true,
  },
} satisfies Meta<typeof CommonTransition>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render(args) {
    return {
      components: {
        CommonButton,
        CommonTransition,
      },
      setup() {
        const visible = ref(true);

        function toggleVisible(): void {
          visible.value = !visible.value;
        }

        return {
          args,
          visible,
          toggleVisible,
        };
      },
      template: `
        <div style="display: flex; flex-direction: column; gap: 1rem; align-items: flex-start;">
          <CommonButton
            auto-width
            @click="toggleVisible"
          >
            {{ visible ? 'Скрыть' : 'Показать' }}
          </CommonButton>
          <CommonTransition v-bind="args">
            <p
              v-if="visible"
              style="margin: 0; padding: 1rem; background: var(--common-color-ui-tertiary);"
            >
              Содержимое появляется и скрывается через opacity.
            </p>
          </CommonTransition>
        </div>
      `,
    };
  },
};

export const Appear: Story = {
  args: {
    appear: true,
  },
  render(args) {
    return {
      components: {
        CommonTransition,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonTransition v-bind="args">
          <p style="margin: 0; padding: 1rem; background: var(--common-color-ui-tertiary);">
            Блок анимируется при первом появлении.
          </p>
        </CommonTransition>
      `,
    };
  },
};

export const OutIn: Story = {
  args: {
    mode: 'out-in',
  },
  render(args) {
    return {
      components: {
        CommonButton,
        CommonTransition,
      },
      setup() {
        const showFirst = ref(true);

        function togglePanel(): void {
          showFirst.value = !showFirst.value;
        }

        return {
          args,
          showFirst,
          togglePanel,
        };
      },
      template: `
        <div style="display: flex; flex-direction: column; gap: 1rem; align-items: flex-start;">
          <CommonButton
            auto-width
            @click="togglePanel"
          >
            Сменить панель
          </CommonButton>
          <CommonTransition v-bind="args">
            <p
              v-if="showFirst"
              key="first"
              style="margin: 0; padding: 1rem; background: var(--common-color-ui-tertiary);"
            >
              Первая панель
            </p>
            <p
              v-else
              key="second"
              style="margin: 0; padding: 1rem; background: var(--common-color-unaccented-light);"
            >
              Вторая панель
            </p>
          </CommonTransition>
        </div>
      `,
    };
  },
};
