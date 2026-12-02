export default {
  plugins: ['@open-earth-foundation/stylelint-plugin-gds'],
  rules: {
    'gds/no-raw-values': [
      true,
      {
        // Variables Base UI sets at runtime on positioners, tabs and dialogs.
        allowVariables: [
          '--active-tab-*',
          '--anchor-*',
          '--available-*',
          '--positioner-*',
          '--transform-origin',
          '--nested-dialogs',
          // Variables a component sets on its own element, each an alias of tokens or a place given as a prop.
          '--node-*',
          '--backdrop-*',
        ],
      },
    ],
  },
};
