# @open-earth-foundation/gds-charts

## 0.2.0

### Minor Changes

- 6f606de: Add React chart components at `@open-earth-foundation/gds-charts/react` (StackedBarChart, LineChart, ChartDataTable) that render safely on the server: Highcharts loads in the browser only, and the server HTML carries a height-reserving placeholder and the data table. Add `withGdsTheme(options, mode)`, typed as Highcharts `Options`. The Highcharts peer range is now >=12.

### Patch Changes

- Updated dependencies [c518bce]
- Updated dependencies [685bcf7]
- Updated dependencies [a7bdec0]
- Updated dependencies [a0b4f03]
- Updated dependencies [5d6a1cd]
  - @open-earth-foundation/gds-react@0.2.0

## 0.1.2

### Patch Changes

- Updated dependencies [bacab9a]
  - @open-earth-foundation/gds-tokens@0.1.2

## 0.1.1

### Patch Changes

- e6ec3ea: Publish to GitHub Packages under the `@open-earth-foundation` scope (previously `@oef`, never published). First version available to install.
- Updated dependencies [e6ec3ea]
  - @open-earth-foundation/gds-tokens@0.1.1

## 0.1.0

First version. See the repository README for what is included. From here on, entries are written by `changeset version` from the changesets merged into `main`.
