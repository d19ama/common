import type { Preview } from '@storybook/vue3-vite';
import { setup } from '@storybook/vue3-vite';

import '../src/assets/styles/fonts/index.scss';
import '../src/assets/styles/main.scss';
import '../src/assets/styles/utils/icons.scss';

setup((app) => {
  app.component('RouterLink', {
    name: 'RouterLink',
    props: {
      to: {
        type: [
          String,
          Object,
        ],
        default: '',
      },
      target: {
        type: String,
        default: undefined,
      },
      rel: {
        type: String,
        default: undefined,
      },
    },
    template: `
      <a
        :href="typeof to === 'string' ? to : '#'"
        :target="target"
        :rel="rel"
      >
        <slot />
      </a>
    `,
  });
});

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },

    backgrounds: {
      default: 'white',
    },

    options: {
      storySort: {
        method: 'alphabetical',
        order: [
          'Data',
          'Form',
          'Actions',
          'Feedback',
          'Layout',
        ],
      },
    },
  },

  tags: ['autodocs'],
};

export default preview;
