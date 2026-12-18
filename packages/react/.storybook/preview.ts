import type { Preview } from '@storybook/react-vite';
import { tools, toolNames } from '@open-earth-foundation/gds-tokens';
import '@open-earth-foundation/gds-tokens/css';
import '@open-earth-foundation/gds-tokens/fonts.css';
import '../src/styles/base.css';

// The ground a story is shown on. `default` is the light layer; `inverse` a dark panel; `tool` the coloured
// ground of the tool chosen next to it. A component that has an `on` prop still needs it set in the story:
// the ground only changes what is behind it.
const GROUNDS = {
  default: ['--gds-color-surface-default-base', '--gds-color-content-default-primary'],
  subtle: ['--gds-color-surface-default-subtle', '--gds-color-content-default-primary'],
  inverse: ['--gds-color-surface-inverse-base', '--gds-color-content-on-inverse-primary'],
  tool: ['--gds-color-surface-tool-base', '--gds-color-content-on-tool-primary'],
} as const;

const preview: Preview = {
  globalTypes: {
    tool: {
      description: 'Tool theme: the value of data-gds-tool on the root element',
      toolbar: {
        title: 'Tool',
        items: tools.map((value) => ({ value, title: toolNames[value] })),
        dynamicTitle: true,
      },
    },
    ground: {
      description: 'The ground behind the story',
      toolbar: {
        title: 'Ground',
        items: [
          { value: 'default', title: 'Default ground' },
          { value: 'subtle', title: 'Subtle ground' },
          { value: 'inverse', title: 'Inverse ground' },
          { value: 'tool', title: 'Tool ground' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { tool: tools[0], ground: 'default' },
  decorators: [
    (Story, context) => {
      const root = document.documentElement;
      root.dataset.gdsTool = String(context.globals.tool ?? tools[0]);
      const [bg, fg] = GROUNDS[(context.globals.ground as keyof typeof GROUNDS) ?? 'default'];
      document.body.style.background = `var(${bg})`;
      document.body.style.color = `var(${fg})`;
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
          'Brand',
          'Core',
          'Data',
          'Shell',
        ],
      },
    },
  },
};
export default preview;
