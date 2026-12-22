# @open-earth-foundation/gds-charts

The chart layer of GDS: the Highcharts theme generated from the `chart.*` tokens, the conventions every chart in the service follows, and React chart components that render safely on the server.

## React charts (`/react`)

```tsx
import {
  StackedBarChart,
  LineChart,
  ChartDataTable,
} from '@open-earth-foundation/gds-charts/react';

<StackedBarChart
  title="GHG emissions by sector, 2021–2024"
  categories={['2021', '2022', '2023', '2024']}
  series={[
    { name: 'Stationary energy', data: [5080, 4910, 4770, 4620] },
    { name: 'AFOLU', data: [150, 150, 140, null] }, // null: gap in the chart, "not estimated" in the table
  ]}
  unit="ktCO2e"
/>;
```

Requires `highcharts` (12 or later), `react` and `@open-earth-foundation/gds-react`, with its `styles.css` imported once. The data table is a GDS `Table`.

What every chart does for you:

- **Server rendering is safe.** Highcharts and its modules touch `window` when imported, so the components import them inside an effect, which only runs in the browser. Use them from a Next.js server component or any SSR app without `next/dynamic` or `ssr: false`.
- **The server HTML has the content.** Before Highcharts loads, the figure holds a placeholder at the chart's height, so nothing jumps. It also holds the data table, visually hidden. The table stays as the accessible alternative (every chart needs one), and becomes visible if Highcharts fails to load.
- **The chart follows its tool.** A series marked `accent` takes the colour of the tool the chart sits in (`color.data.accent`), read from the nearest `data-gds-tool` like the GDS CSS, or from the `tool` prop. The chart redraws when it changes. There is no dark mode.
- **Colours follow series order.** Series n takes categorical colour n, so keep sector order stable and a sector keeps its colour across inventory, plan and report. `estimated: true` series take the estimated colour and an "(estimated)" suffix; lines are dashed.
- **It redraws only when the data changes,** not on every render with fresh array literals.

Props (`ChartProps`): `title` (required; figure and table caption), `figure` (default `true`; pass `false` inside a `ChartCard`, which is the figure), `categories`, `series` (`{ name, data: (number | null)[], estimated? }`), `unit`, `height` (default 360), `formatValue`, `reference` (`{ value, label }`: a target line), `description`, `options` (Highcharts options merged last), `className`.

`ChartDataTable` is the same table on its own, for a chart/table switch.

## Theme and helpers (core entry)

```ts
import Highcharts from 'highcharts';
import {
  withGdsTheme,
  seriesColor,
  estimatedSeriesOptions,
  referenceLine,
} from '@open-earth-foundation/gds-charts';

Highcharts.chart(el, withGdsTheme({ chart: { type: 'column' }, series }));
```

- `withGdsTheme(options, tool?)`: your options deep-merged over the theme, typed as Highcharts `Options`. Prefer it to merging `highchartsTheme` by hand.
- `highchartsTheme(tool?)`: the raw generated theme (colours, fonts, axes, legend, tooltip).
- `seriesColor(n)`: the nth categorical colour (eight, colour-vision safe, then wraps).
- `estimatedSeriesOptions()`: dashed line, diamond markers and a "(estimated)" suffix, so an estimate never looks like a measurement.
- `referenceLine(value, label)`: a target or baseline as a plot line in the reference colour.
- `accentColor(tool?)`: the tool's colour in a chart. `sectorColor(sector)`: the colour of a GPC sector.

The core entry never imports Highcharts at runtime (types only), so it works with any wrapper.

## Licence

This package is MIT. **Highcharts is commercially licensed** (free for some non-commercial use). Check that OEF's licence covers the product before shipping.
