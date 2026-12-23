import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import { ref } from 'vue';
import { CommonButton } from '../CommonButton';
import { useCommonToast } from '../../composables/useCommonToast';
import {
  CommonToast,
  type CommonToastPlacement,
  type CommonToastSize,
  type CommonToastStatus,
} from './';

const STATUSES = [
  'info',
  'success',
  'warning',
  'error',
] satisfies CommonToastStatus[];

const SIZES = [
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
] satisfies CommonToastSize[];

const PLACEMENTS = [
  'top-right',
  'top-left',
  'bottom-right',
  'bottom-left',
] satisfies CommonToastPlacement[];

const meta = {
  title: 'Feedback/CommonToast',
  component: CommonToast,
  argTypes: {
    placement: {
      control: 'select',
      options: PLACEMENTS,
    },
    size: {
      control: 'radio',
      options: SIZES,
    },
  },
  args: {
    placement: 'top-right',
    size: 'md',
  },
} satisfies Meta<typeof CommonToast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render(args) {
    return {
      components: {
        CommonButton,
        CommonToast,
      },
      setup() {
        const toast = useCommonToast();

        function showToast(): void {
          toast.show({
            title: 'Сохранено',
            text: 'Изменения записаны.',
            duration: 0,
          });
        }

        return {
          args,
          showToast,
        };
      },
      template: `
        <div>
          <CommonButton
            auto-width
            text="Показать тост"
            @click="showToast"
          />
          <CommonToast v-bind="args" />
        </div>
      `,
    };
  },
};

export const Statuses: Story = {
  render(args) {
    return {
      components: {
        CommonButton,
        CommonToast,
      },
      setup() {
        const toast = useCommonToast();

        function showStatuses(): void {
          toast.closeAll();
          STATUSES.forEach((status) => {
            toast.show({
              status,
              title: status,
              text: 'Статус читается по иконке, подписи и тексту, не только по цвету.',
              duration: 0,
            });
          });
        }

        return {
          args,
          showStatuses,
        };
      },
      template: `
        <div>
          <CommonButton
            auto-width
            text="Показать статусы"
            @click="showStatuses"
          />
          <CommonToast v-bind="args" />
        </div>
      `,
    };
  },
};

export const Sizes: Story = {
  render() {
    return {
      components: {
        CommonButton,
        CommonToast,
      },
      setup() {
        const toast = useCommonToast();
        const size = ref<CommonToastSize>('md');

        function showSize(nextSize: CommonToastSize): void {
          size.value = nextSize;
          toast.closeAll();
          toast.show({
            title: `Размер ${nextSize}`,
            text: 'Кегль и отступы следуют шкале размера.',
            duration: 0,
          });
        }

        return {
          size,
          sizes: SIZES,
          showSize,
        };
      },
      template: `
        <div style="display: flex; flex-wrap: wrap; gap: .5rem;">
          <CommonButton
            v-for="item in sizes"
            :key="item"
            auto-width
            :text="'Размер ' + item"
            @click="showSize(item)"
          />
          <CommonToast :size="size" />
        </div>
      `,
    };
  },
};

export const Placements: Story = {
  render() {
    return {
      components: {
        CommonButton,
        CommonToast,
      },
      setup() {
        const toast = useCommonToast();
        const placement = ref<CommonToastPlacement>('top-right');

        function showPlacement(nextPlacement: CommonToastPlacement): void {
          placement.value = nextPlacement;
          toast.closeAll();
          toast.show({
            title: 'Угол экрана',
            text: 'Контейнер стоит в выбранном углу.',
            duration: 0,
          });
        }

        return {
          placement,
          placements: PLACEMENTS,
          showPlacement,
        };
      },
      template: `
        <div style="display: flex; flex-wrap: wrap; gap: .5rem;">
          <CommonButton
            v-for="item in placements"
            :key="item"
            auto-width
            :text="item"
            @click="showPlacement(item)"
          />
          <CommonToast :placement="placement" />
        </div>
      `,
    };
  },
};

export const CustomItem: Story = {
  render(args) {
    return {
      components: {
        CommonButton,
        CommonToast,
      },
      setup() {
        const toast = useCommonToast();

        function showToast(): void {
          toast.show({
            title: 'Своя вёрстка',
            text: 'Слот item рисует карточку хоста.',
            duration: 0,
          });
        }

        return {
          args,
          showToast,
        };
      },
      template: `
        <div>
          <CommonButton
            auto-width
            text="Показать свой тост"
            @click="showToast"
          />
          <CommonToast v-bind="args">
            <template #item="{ toast, close }">
              <div style="display: flex; gap: .75rem; align-items: center; padding: 1rem; background: var(--common-color-white); border: 1px solid var(--common-color-black-10); border-radius: var(--common-border-radius);">
                <span>{{ toast.title }}: {{ toast.text }}</span>
                <CommonButton
                  auto-width
                  size="sm"
                  text="Скрыть"
                  @click="close"
                />
              </div>
            </template>
          </CommonToast>
        </div>
      `,
    };
  },
};
