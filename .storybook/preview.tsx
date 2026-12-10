import type { Preview } from '@storybook/react-vite';
import { themes } from 'storybook/theming';
import './preview-source.css';

// Docs pages have their own theme, light unless told otherwise. Follow the OS,
// as the tokens and Storybook's own sidebar do.
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

const preview: Preview = {
  parameters: {
    docs: {
      theme: prefersDark ? themes.dark : themes.light,
    },

    options: {
      storySort: { order: ['Readme', 'Introduction', '*'] },
    },

    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'error'
    }
  },
};

export default preview;