import type {
  Meta,
  StoryObj,
} from '@storybook/vue3-vite';
import { CommonCard } from '../CommonCard';
import {
  CommonSkeleton,
  CommonSkeletonGroup,
  type CommonSkeletonSize,
  type CommonSkeletonVariant,
} from './';

const SIZES = [
  'xs',
  'sm',
  'md',
  'lg',
  'xl',
] satisfies CommonSkeletonSize[];

const VARIANTS = [
  'text',
  'rect',
  'circle',
] satisfies CommonSkeletonVariant[];

const meta = {
  title: 'Feedback/CommonSkeleton',
  component: CommonSkeleton,
  argTypes: {
    variant: {
      control: 'radio',
      options: VARIANTS,
    },
    size: {
      control: 'radio',
      options: SIZES,
    },
    width: {
      control: 'text',
    },
    height: {
      control: 'text',
    },
    animated: {
      control: 'boolean',
    },
    lines: {
      control: 'number',
    },
  },
  args: {
    variant: 'text',
    size: 'md',
    width: '',
    height: '',
    animated: true,
    lines: 1,
  },
} satisfies Meta<typeof CommonSkeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render(args) {
    return {
      components: {
        CommonSkeleton,
        CommonSkeletonGroup,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonSkeletonGroup>
          <CommonSkeleton v-bind="args" />
        </CommonSkeletonGroup>
      `,
    };
  },
};

export const Variants: Story = {
  render() {
    return {
      components: {
        CommonSkeleton,
        CommonSkeletonGroup,
      },
      setup() {
        return {
          variants: VARIANTS,
        };
      },
      template: `
        <CommonSkeletonGroup>
          <CommonSkeleton
            v-for="variant in variants"
            :key="variant"
            :variant="variant"
          />
        </CommonSkeletonGroup>
      `,
    };
  },
};

export const Sizes: Story = {
  render() {
    return {
      components: {
        CommonSkeleton,
        CommonSkeletonGroup,
      },
      setup() {
        return {
          sizes: SIZES,
        };
      },
      template: `
        <CommonSkeletonGroup>
          <div
            v-for="size in sizes"
            :key="size"
            style="display: flex; align-items: center; gap: .75rem;"
          >
            <CommonSkeleton
              variant="circle"
              :size="size"
            />
            <CommonSkeleton
              variant="text"
              :size="size"
            />
          </div>
        </CommonSkeletonGroup>
      `,
    };
  },
};

export const Paragraph: Story = {
  args: {
    variant: 'text',
    lines: 4,
  },
  render(args) {
    return {
      components: {
        CommonSkeleton,
        CommonSkeletonGroup,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonSkeletonGroup>
          <CommonSkeleton v-bind="args" />
        </CommonSkeletonGroup>
      `,
    };
  },
};

export const Static: Story = {
  args: {
    animated: false,
    lines: 3,
  },
  render(args) {
    return {
      components: {
        CommonSkeleton,
        CommonSkeletonGroup,
      },
      setup() {
        return {
          args,
        };
      },
      template: `
        <CommonSkeletonGroup>
          <CommonSkeleton v-bind="args" />
        </CommonSkeletonGroup>
      `,
    };
  },
};

export const CardPlaceholder: Story = {
  render() {
    return {
      components: {
        CommonCard,
        CommonSkeleton,
        CommonSkeletonGroup,
      },
      template: `
        <CommonCard style="max-width: 24rem;">
          <template #header>
            <CommonSkeletonGroup>
              <div style="display: flex; align-items: center; gap: .75rem;">
                <CommonSkeleton variant="circle" />
                <CommonSkeleton
                  variant="text"
                  width="60%"
                />
              </div>
              <CommonSkeleton
                variant="text"
                :lines="3"
              />
              <CommonSkeleton variant="rect" />
            </CommonSkeletonGroup>
          </template>
        </CommonCard>
      `,
    };
  },
};
