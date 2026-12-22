import { createRequire } from 'node:module';

// What the token build knows about each CSS name: which are tier 1, which are deprecated and their replacement.
const meta = createRequire(import.meta.url)('@open-earth-foundation/gds-tokens/meta');

export default {
  plugins: ['@open-earth-foundation/stylelint-plugin-gds'],
  rules: {
    'gds/no-raw-values': [
      true,
      {
        // Variables Base UI sets at runtime on positioners, tabs, dialogs and drawers.
        allowVariables: [
          '--active-tab-*',
          '--anchor-*',
          '--available-*',
          '--positioner-*',
          '--transform-origin',
          '--nested-dialogs',
          '--drawer-*',
          // Set by whatever paints an inverse or tool ground, read by every focus ring (styles/base.css).
          '--focus-ring-on-layer',
        ],
      },
    ],
    // A name the token build does not write fails silently in CSS, so it fails here.
    'gds/no-unknown-tokens': [true, { known: meta.names }],
    // A component reads roles and its own aliases. The scales with no role above them are allowed.
    'gds/no-primitive-tokens': [
      true,
      { primitives: meta.primitives, allow: ['--gds-z-*', '--gds-opacity-*'] },
    ],
    // An error: no component reads a name that leaves in 1.2.0.
    'gds/no-deprecated-tokens': [true, { deprecated: meta.deprecated }],
  },
};
