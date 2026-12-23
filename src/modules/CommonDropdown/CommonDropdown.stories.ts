import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import { ref } from 'vue';
import { CommonButton } from '../CommonButton';
import {
  CommonDropdown,
  type CommonDropdownItem,
  type CommonDropdownPlacement,
  type CommonDropdownSize,
  type CommonDropdownTheme,
  type CommonDropdownTrigger,
} from './';

const SIZES = [
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
] satisfies CommonDropdownSize[];

const PLACEMENTS = [
  'auto',
  'below',
  'above',
] satisfies CommonDropdownPlacement[];

const TRIGGERS = [
  'click',
  'contextmenu',
  'both',
] satisfies CommonDropdownTrigger[];

const THEMES = [
  'light',
  'dark',
] satisfies CommonDropdownTheme[];

const ITEMS = [
  {
    id: 'edit',
    text: 'Изменить',
    icon: 'pencil',
  },
  {
    id: 'copy',
    text: 'Копировать',
    icon: 'copy',
  },
  {
    id: 'archive',
    text: 'В архив',
    disabled: true,
  },
  {
    id: 'delete',
    text: 'Удалить',
    icon: 'trash',
    danger: true,
  },
] satisfies CommonDropdownItem[];

const meta = {
  title: 'Actions/CommonDropdown',
  component: CommonDropdown,
  argTypes: {
    size: {
      control: 'radio',
      options: SIZES,
    },
    placement: {
      control: 'radio',
      options: PLACEMENTS,
    },
    trigger: {
      control: 'radio',
      options: TRIGGERS,
    },
    theme: {
      control: 'radio',
      options: THEMES,
    },
    disabled: {
      control: 'boolean',
    },
    label: {
      control: 'text',
    },
    items: {
      control: 'object',
    },
  },
  args: {
    items: ITEMS,
    size: 'md',
    placement: 'auto',
    trigger: 'click',
    theme: 'light',
    disabled: false,
    label: 'Действия',
  },
} satisfies Meta<typeof CommonDropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render(args) {
    return {
      components: {
        CommonDropdown,
      },
      setup() {
        const opened = ref(false);
        const lastSelected = ref('');

        function onSelect(id: string): void {
          lastSelected.value = id;
        }

        return {
          args,
          opened,
          lastSelected,
          onSelect,
        };
      },
      template: `
        <div>
          <CommonDropdown
            v-bind="args"
            v-model:opened="opened"
            @select="onSelect"
          />
          <p v-if="lastSelected">Выбрано: {{ lastSelected }}</p>
        </div>
      `,
    };
  },
};

export const Sizes: Story = {
  render() {
    return {
      components: {
        CommonDropdown,
      },
      setup() {
        return {
          sizes: SIZES,
          items: ITEMS,
        };
      },
      template: `
        <div style="display: flex; flex-wrap: wrap; gap: 1.25rem; align-items: flex-start;">
          <CommonDropdown
            v-for="size in sizes"
            :key="size"
            :size="size"
            :items="items"
            :label="'Меню ' + size"
          />
        </div>
      `,
    };
  },
};

export const ContextMenu: Story = {
  args: {
    trigger: 'contextmenu',
    label: 'Область',
  },
  render(args) {
    return {
      components: {
        CommonDropdown,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonDropdown v-bind="args">
          <template #activator>
            <div
              style="padding: 2rem; border: 1px dashed currentColor;"
              tabindex="0"
            >
              Правая кнопка или Shift+F10
            </div>
          </template>
        </CommonDropdown>
      `,
    };
  },
};

export const CustomActivator: Story = {
  render(args) {
    return {
      components: {
        CommonDropdown,
        CommonButton,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonDropdown v-bind="args">
          <template #activator>
            <CommonButton
              text="Ещё"
              theme="unaccented"
            />
          </template>
        </CommonDropdown>
      `,
    };
  },
};

export const Themes: Story = {
  render() {
    return {
      components: {
        CommonDropdown,
      },
      setup() {
        return {
          themes: THEMES,
          items: ITEMS,
        };
      },
      template: `
        <div style="display: flex; flex-wrap: wrap; gap: 2rem; align-items: flex-start;">
          <div
            v-for="theme in themes"
            :key="theme"
            style="min-width: 12rem; min-height: 16rem;"
          >
            <CommonDropdown
              :theme="theme"
              :items="items"
              :label="'Меню ' + theme"
              :opened="true"
            />
          </div>
        </div>
      `,
    };
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render(args) {
    return {
      components: {
        CommonDropdown,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonDropdown v-bind="args" />
      `,
    };
  },
};

export const CustomItem: Story = {
  render(args) {
    return {
      components: {
        CommonDropdown,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonDropdown v-bind="args">
          <template #item-edit="{ item }">
            <span>{{ item.text }} · свой пункт</span>
          </template>
          <template #prepend>
            Документ
          </template>
          <template #append>
            Дополнительно
          </template>
        </CommonDropdown>
      `,
    };
  },
};
