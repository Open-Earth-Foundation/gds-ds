import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChartCard } from '@open-earth-foundation/gds-react';
import '@open-earth-foundation/gds-react/styles.css';
import { ChartDataTable } from './ChartDataTable';
import { LineChart } from './LineChart';
import { StackedBarChart } from './StackedBarChart';

const years = ['2021', '2022', '2023', '2024'];
const sectors = [
  { name: 'Stationary energy', data: [5080, 4910, 4770, 4620] },
  { name: 'Transportation', data: [5760, 5590, 5420, 5310] },
  { name: 'Waste', data: [1610, 1560, 1520, 1480] },
  { name: 'IPPU', data: [330, 310, 300, 290] },
  { name: 'AFOLU', data: [150, 150, 140, null] },
];
const kt = (v: number) => `${(v / 1000).toLocaleString(undefined, { maximumFractionDigits: 1 })}M`;

const meta = {
  title: 'Data/Charts',
  component: StackedBarChart,
  parameters: { layout: 'padded' },
  args: {
    title: 'GHG emissions by sector, 2021–2024',
    categories: years,
    series: sectors,
    unit: 'ktCO2e',
  },
} satisfies Meta<typeof StackedBarChart>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Sector n keeps colour n. AFOLU 2024 is missing: a gap in the bar, "not estimated" in the table. */
export const StackedBar: Story = {};

export const Line: Story = {
  render: (args) => (
    <LineChart
      {...args}
      title="Total emissions against the 2030 target"
      series={[
        { name: 'Reported', data: [12930, 12520, 12150, 11700] },
        { name: 'Projected', data: [null, null, 12150, 11300], estimated: true },
      ]}
      reference={{ value: 8000, label: '2030 target' }}
      formatValue={kt}
    />
  ),
};

/** What screen readers get, and what the server sends before Highcharts loads. */
export const DataTable: Story = {
  render: (args) => (
    <ChartDataTable
      caption={args.title}
      categories={args.categories}
      series={args.series}
      unit={args.unit}
      seriesLabel="Sector"
    />
  ),
};

/** Inside a `ChartCard` the card is the figure and names the chart, so the chart is not a figure of its own. */
export const InAChartCard: Story = {
  render: (args) => (
    <ChartCard eyebrow="Emissions by sector" subtitle="Thousand tonnes CO₂e a year">
      <StackedBarChart {...args} figure={false} />
    </ChartCard>
  ),
};
