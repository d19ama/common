import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import { ref } from 'vue';
import { CommonButton } from '../CommonButton';
import {
  CommonAlert,
  type CommonAlertSize,
  type CommonAlertStatus,
} from './';

const STATUSES = [
  'info',
  'success',
  'warning',
  'error',
] satisfies CommonAlertStatus[];

const SIZES = [
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
] satisfies CommonAlertSize[];

const meta = {
  title: 'Feedback/CommonAlert',
  component: CommonAlert,
  argTypes: {
    title: {
      control: 'text',
    },
    text: {
      control: 'text',
    },
    status: {
      control: 'radio',
      options: STATUSES,
    },
    size: {
      control: 'radio',
      options: SIZES,
    },
    closable: {
      control: 'boolean',
    },
    fill: {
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
    title: 'Сообщение',
    text: 'Текст уведомления на странице.',
    status: 'info',
    size: 'md',
    closable: false,
    fill: false,
  },
} satisfies Meta<typeof CommonAlert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render(args) {
    return {
      components: {
        CommonAlert,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonAlert v-bind="args" />
      `,
    };
  },
};

export const Statuses: Story = {
  render() {
    return {
      components: {
        CommonAlert,
      },
      setup() {
        return {
          statuses: STATUSES,
        };
      },
      template: `
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          <CommonAlert
            v-for="status in statuses"
            :key="status"
            :status="status"
            :title="status"
            text="Статус читается по иконке, подписи и тексту, не только по цвету."
          />
        </div>
      `,
    };
  },
};

export const Sizes: Story = {
  render() {
    return {
      components: {
        CommonAlert,
      },
      setup() {
        return {
          sizes: SIZES,
        };
      },
      template: `
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          <CommonAlert
            v-for="size in sizes"
            :key="size"
            :size="size"
            :title="'Размер ' + size"
            text="Кегль и отступы следуют шкале размера."
          />
        </div>
      `,
    };
  },
};

export const Closable: Story = {
  args: {
    closable: true,
    title: 'Можно закрыть',
    text: 'Кнопка закрытия доступна с клавиатуры.',
  },
  render(args) {
    return {
      components: {
        CommonAlert,
      },
      setup() {
        const visible = ref(true);

        function restore(): void {
          visible.value = true;
        }

        return {
          args,
          restore,
          visible,
        };
      },
      template: `
        <div style="display: flex; flex-direction: column; gap: 1rem; align-items: flex-start;">
          <CommonAlert
            v-bind="args"
            v-model:visible="visible"
          />
          <button
            v-if="!visible"
            type="button"
            @click="restore"
          >
            Показать снова
          </button>
        </div>
      `,
    };
  },
};

export const Fill: Story = {
  args: {
    fill: true,
    title: 'Заливка фона',
    text: 'Фон берётся из цвета статуса.',
  },
  render(args) {
    return {
      components: {
        CommonAlert,
      },
      setup() {
        return {
          args,
          statuses: STATUSES,
        };
      },
      template: `
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          <CommonAlert
            v-for="status in statuses"
            :key="status"
            v-bind="args"
            :status="status"
            :title="status"
          />
        </div>
      `,
    };
  },
};

export const CustomColors: Story = {
  args: {
    status: 'info',
    fill: true,
    title: 'Свои цвета',
    text: 'Кастомный цвет сильнее статуса.',
    backgroundColor: 'var(--common-color-ui-tertiary)',
    borderColor: 'var(--common-color-primary-light)',
    textColor: 'var(--common-color-primary-dark)',
  },
  render(args) {
    return {
      components: {
        CommonAlert,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonAlert v-bind="args" />
      `,
    };
  },
};

export const WithActions: Story = {
  args: {
    status: 'warning',
    title: 'Нужно действие',
    text: 'Слот actions принимает кнопки хоста.',
    closable: true,
  },
  render(args) {
    return {
      components: {
        CommonAlert,
        CommonButton,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonAlert v-bind="args">
          <template #actions>
            <CommonButton
              auto-width
              size="sm"
              text="Повторить"
            />
          </template>
        </CommonAlert>
      `,
    };
  },
};
