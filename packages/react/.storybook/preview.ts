import type { Preview } from '@storybook/react-vite';
import '@open-earth-foundation/gds-tokens/css';
import '@open-earth-foundation/gds-tokens/fonts.css';
import '../src/styles/base.css';
// Review aid: the tokens of GDS 0.1.2 under .gds-baseline, to see a story before and after the brand.
import './baseline-0.1.2.css';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Color mode',
      toolbar: { title: 'Theme', items: ['light', 'dark'], dynamicTitle: true },
    },
    tokens: {
      description: 'Tokens: the GCoM brand, or GDS 0.1.2 as it was before the brand',
      toolbar: {
        title: 'Tokens',
        items: [
          { value: 'brand', title: 'GCoM brand' },
          { value: 'baseline', title: 'GDS 0.1.2' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light', tokens: 'brand' },
  decorators: [
    (Story, context) => {
      document.documentElement.dataset.theme = String(context.globals.theme ?? 'light');
      document.documentElement.classList.toggle(
        'gds-baseline',
        context.globals.tokens === 'baseline',
      );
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
          'Review',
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
