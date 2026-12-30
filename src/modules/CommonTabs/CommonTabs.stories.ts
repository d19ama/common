import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import type { CommonTabsSize } from './types';
import { CommonTabs } from './';

const meta = {
  title: 'Data Display/CommonTabs',
  component: CommonTabs as Record<keyof typeof CommonTabs, unknown>,
  argTypes: {
    label: {
      control: 'text',
    },
    size: {
      control: 'select',
      options: [
        'xs',
        'sm',
        'md',
        'lg',
        'xl',
      ] satisfies CommonTabsSize[],
    },
  },
  args: {
    label: 'Разделы',
  },
} satisfies Meta<typeof CommonTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

const defaultTabs = [
  {
    id: '1',
    active: true,
    label: 'Вкладка 1',
  },
  {
    id: '2',
    active: false,
    label: 'Вкладка 2',
  },
  {
    id: '3',
    active: false,
    label: 'Вкладка 3',
  },
  {
    id: '4',
    active: false,
    disabled: true,
    label: 'Вкладка 4',
  },
];

export const Default: Story = {
  args: {
    tabs: defaultTabs,
  },
  render(args) {
    return {
      components: {
        CommonTabs: CommonTabs as unknown as Record<string, any>,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonTabs
          v-model:tabs="args.tabs"
          :label="args.label"
          :size="args.size"
        >
          <template #panel-1>Содержимое первой вкладки</template>
          <template #panel-2>Содержимое второй вкладки</template>
          <template #panel-3>Содержимое третьей вкладки</template>
          <template #panel-4>Содержимое четвёртой вкладки</template>
        </CommonTabs>
      `,
    };
  },
};

export const HostPanels: Story = {
  args: {
    tabs: defaultTabs,
  },
  render(args) {
    return {
      components: {
        CommonTabs: CommonTabs as unknown as Record<string, any>,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonTabs
          v-model:tabs="args.tabs"
          :label="args.label"
          :size="args.size"
        />
        <p v-if="args.tabs.find((tab) => tab.active)?.id === '1'">Хост показывает первую панель</p>
        <p v-if="args.tabs.find((tab) => tab.active)?.id === '2'">Хост показывает вторую панель</p>
        <p v-if="args.tabs.find((tab) => tab.active)?.id === '3'">Хост показывает третью панель</p>
      `,
    };
  },
};
