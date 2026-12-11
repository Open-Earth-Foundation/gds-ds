import type { Preview } from '@storybook/react-vite';
import '@open-earth-foundation/gds-tokens/css';
import '../src/styles/base.css';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Color mode',
      toolbar: { title: 'Theme', items: ['light', 'dark'], dynamicTitle: true },
    },
    // CityCatalyst's languages. Components hold no text of their own: a story reads
    // context.globals.locale and passes text in that language, as an app would.
    locale: {
      description: 'Language of the story text',
      toolbar: {
        title: 'Language',
        icon: 'globe',
        items: [
          { value: 'en', title: 'English' },
          { value: 'de', title: 'Deutsch' },
          { value: 'es', title: 'Español' },
          { value: 'fr', title: 'Français' },
          { value: 'pt', title: 'Português' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light', locale: 'en' },
  decorators: [
    (Story, context) => {
      document.documentElement.dataset.theme = String(context.globals.theme ?? 'light');
      // The browser's language-dependent behaviour (hyphenation, screen-reader voice) follows.
      document.documentElement.lang = String(context.globals.locale ?? 'en');
      return Story();
    },
  ],
  parameters: {
    layout: 'centered',
    options: {
      storySort: {
        order: [
          'Overview',
          ['Welcome', 'Architecture'],
          'Tokens',
          ['Colour', 'Type', 'Space and shape'],
          'Core',
          'Data',
          'Shell',
        ],
      },
    },
  },
};
export default preview;
