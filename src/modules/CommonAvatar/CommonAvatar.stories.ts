import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import {
  CommonAvatar,
  type CommonAvatarProps,
} from './';

const PHOTO = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="#6ac5e8"/><circle cx="32" cy="24" r="10" fill="#fff"/><rect x="16" y="40" width="32" height="16" rx="8" fill="#fff"/></svg>')}`;

const meta = {
  title: 'Data Display/CommonAvatar',
  component: CommonAvatar,
  argTypes: {
    size: {
      control: 'radio',
      options: [
        'xs',
        'sm',
        'md',
        'lg',
        'xl',
      ] satisfies CommonAvatarProps['size'][],
    },
  },
  args: {
    size: 'md',
    name: 'Иван Петров',
    alt: 'Иван Петров',
    src: '',
  },
} satisfies Meta<typeof CommonAvatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
  render() {
    return {
      components: {
        CommonAvatar,
      },
      setup() {
        return {
          photo: PHOTO,
        };
      },
      template: `
        <div style="display: flex; gap: 1rem; align-items: center;">
          <CommonAvatar
            :src="photo"
            name="Иван Петров"
            alt="Фото"
          />
          <CommonAvatar name="" />
          <CommonAvatar name="Александр Сергеевич Пушкин" />
        </div>
      `,
    };
  },
};

export const Photo: Story = {
  args: {
    src: PHOTO,
    name: 'Иван Петров',
    alt: 'Фото',
  },
};

export const EmptyName: Story = {
  args: {
    name: '',
    src: '',
  },
};

export const LongName: Story = {
  args: {
    name: 'Александр Сергеевич Пушкин',
    src: '',
  },
};
