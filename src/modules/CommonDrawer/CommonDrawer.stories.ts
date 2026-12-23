import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import { ref } from 'vue';
import { CommonButton } from '../CommonButton';
import {
  CommonDrawer,
  type CommonDrawerPlacement,
  type CommonDrawerSize,
} from './';

const SIZES = [
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
] satisfies CommonDrawerSize[];

const PLACEMENTS = [
  'left',
  'right',
  'bottom',
] satisfies CommonDrawerPlacement[];

const meta = {
  title: 'Layout/CommonDrawer',
  component: CommonDrawer,
  argTypes: {
    title: {
      control: 'text',
    },
    important: {
      control: 'boolean',
    },
    size: {
      control: 'select',
      options: SIZES,
    },
    placement: {
      control: 'select',
      options: PLACEMENTS,
    },
  },
  args: {
    size: 'md',
    placement: 'right',
    appendTo: 'body',
    title: 'Фильтры',
  },
} satisfies Meta<typeof CommonDrawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    visible: false,
  },
  render(args) {
    return {
      components: {
        CommonButton,
        CommonDrawer,
      },
      setup() {
        const visible = ref(args.visible);

        function openDrawer(): void {
          visible.value = true;
        }

        return {
          args,
          visible,
          openDrawer,
        };
      },
      template: `
        <div>
          <CommonButton
            auto-width
            @click="openDrawer"
          >
            Открыть панель
          </CommonButton>
          <CommonDrawer
            v-bind="args"
            v-model:visible="visible"
          >
            <p>Содержимое боковой панели. Escape, крестик и клик по оверлею закрывают её.</p>
            <template #footer="{ close }">
              <CommonButton
                auto-width
                @click="close"
              >
                Применить
              </CommonButton>
            </template>
          </CommonDrawer>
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
        CommonDrawer,
      },
      setup() {
        const visibleSize = ref<CommonDrawerSize | null>(null);

        function openSize(size: CommonDrawerSize): void {
          visibleSize.value = size;
        }

        function closeSize(): void {
          visibleSize.value = null;
        }

        return {
          sizes: SIZES,
          visibleSize,
          openSize,
          closeSize,
        };
      },
      template: `
        <div style="display: flex; flex-wrap: wrap; gap: 1rem;">
          <CommonButton
            v-for="size in sizes"
            :key="size"
            auto-width
            @click="openSize(size)"
          >
            Размер {{ size }}
          </CommonButton>
          <CommonDrawer
            v-for="size in sizes"
            :key="'drawer-' + size"
            :visible="visibleSize === size"
            :size="size"
            :title="'Панель ' + size"
            @update:visible="closeSize"
          >
            Ширина или высота панели следует шкале размера.
          </CommonDrawer>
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
        CommonDrawer,
      },
      setup() {
        const visiblePlacement = ref<CommonDrawerPlacement | null>(null);

        function openPlacement(placement: CommonDrawerPlacement): void {
          visiblePlacement.value = placement;
        }

        function closePlacement(): void {
          visiblePlacement.value = null;
        }

        return {
          placements: PLACEMENTS,
          visiblePlacement,
          openPlacement,
          closePlacement,
        };
      },
      template: `
        <div style="display: flex; flex-wrap: wrap; gap: 1rem;">
          <CommonButton
            v-for="placement in placements"
            :key="placement"
            auto-width
            @click="openPlacement(placement)"
          >
            {{ placement }}
          </CommonButton>
          <CommonDrawer
            v-for="placement in placements"
            :key="'drawer-' + placement"
            :visible="visiblePlacement === placement"
            :placement="placement"
            :title="'Панель ' + placement"
            @update:visible="closePlacement"
          >
            Панель выезжает со стороны {{ placement }}.
          </CommonDrawer>
        </div>
      `,
    };
  },
};

export const Important: Story = {
  args: {
    visible: false,
    important: true,
    title: 'Нужно решение',
  },
  render(args) {
    return {
      components: {
        CommonButton,
        CommonDrawer,
      },
      setup() {
        const visible = ref(args.visible);

        function openDrawer(): void {
          visible.value = true;
        }

        function closeDrawer(): void {
          visible.value = false;
        }

        return {
          args,
          visible,
          openDrawer,
          closeDrawer,
        };
      },
      template: `
        <div>
          <CommonButton
            auto-width
            @click="openDrawer"
          >
            Открыть важную панель
          </CommonButton>
          <CommonDrawer
            v-bind="args"
            v-model:visible="visible"
          >
            <p>Escape и оверлей эту панель не закрывают.</p>
            <template #footer>
              <CommonButton
                auto-width
                @click="closeDrawer"
              >
                Понятно
              </CommonButton>
            </template>
          </CommonDrawer>
        </div>
      `,
    };
  },
};
