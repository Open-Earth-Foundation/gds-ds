// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import type { Options, SeriesColumnOptions, YAxisOptions } from 'highcharts';
import { accentColor, highchartsTheme, seriesColor } from '../index';
import { LineChart } from './LineChart';
import { StackedBarChart } from './StackedBarChart';

const destroy = vi.fn();
const chart = vi.fn((_el: HTMLElement, _options: Options) => ({ destroy }));
vi.mock('highcharts', () => ({ default: { chart } }));
vi.mock('highcharts/modules/accessibility', () => ({}));

afterEach(() => {
  cleanup();
  chart.mockClear();
  destroy.mockClear();
  delete document.documentElement.dataset.gdsTool;
});

const series = [
  { name: 'Stationary energy', data: [4770, 4620] },
  { name: 'Transportation', data: [5420, 5310] },
  { name: 'Waste (projected)', data: [1500, 1450], estimated: true },
];
const lastOptions = () => chart.mock.calls.at(-1)![1];

describe('StackedBarChart in the browser', () => {
  it('loads Highcharts after mount and draws stacked columns with GDS colours in series order', async () => {
    render(
      <StackedBarChart
        title="Emissions by sector"
        categories={['2023', '2024']}
        series={series}
        unit="tCO2e"
      />,
    );
    await waitFor(() => expect(chart).toHaveBeenCalledTimes(1));
    const options = lastOptions();
    expect(options.chart).toMatchObject({ type: 'column', height: 360 });
    expect(options.plotOptions?.column?.stacking).toBe('normal');
    const drawn = options.series as SeriesColumnOptions[];
    expect(drawn[0]!.color).toBe(seriesColor(1));
    expect(drawn[1]!.color).toBe(seriesColor(2));
    expect(drawn[2]).toMatchObject({
      name: 'Waste (projected) (estimated)',
      color: highchartsTheme().gds.estimated,
    });
    expect(options.accessibility?.description).toBe('Emissions by sector');
  });

  it('marks the figure ready, keeps the table for screen readers, and destroys the chart on unmount', async () => {
    const { container, unmount } = render(
      <StackedBarChart title="Emissions" categories={['2024']} series={series} unit="tCO2e" />,
    );
    await waitFor(() =>
      expect(container.querySelector('figure')).toHaveAttribute('data-state', 'ready'),
    );
    expect(screen.getByRole('table', { name: 'Emissions' })).toBeInTheDocument();
    unmount();
    expect(destroy).toHaveBeenCalledTimes(1);
  });

  it('gives an accent series the colour of its tool and redraws when the tool changes', async () => {
    render(
      <LineChart
        title="Emissions"
        categories={['2024']}
        series={[{ name: 'Total', data: [1], accent: true }]}
        unit="tCO2e"
      />,
    );
    await waitFor(() => expect(chart).toHaveBeenCalledTimes(1));
    expect((lastOptions().series as SeriesColumnOptions[])[0]!.color).toBe(accentColor());
    document.documentElement.dataset.gdsTool = 'plan';
    await waitFor(() => expect(chart).toHaveBeenCalledTimes(2));
    expect((lastOptions().series as SeriesColumnOptions[])[0]!.color).toBe(accentColor('plan'));
    expect(destroy).toHaveBeenCalledTimes(1);
  });

  it('does not redraw when re-rendered with equal data in new arrays', async () => {
    const view = () => (
      <StackedBarChart
        title="Emissions"
        categories={['2024']}
        series={series.map((s) => ({ ...s }))}
        unit="tCO2e"
      />
    );
    const { rerender } = render(view());
    await waitFor(() => expect(chart).toHaveBeenCalledTimes(1));
    rerender(view());
    await new Promise((r) => setTimeout(r, 20));
    expect(chart).toHaveBeenCalledTimes(1);
  });
});

describe('figure={false}', () => {
  it('renders no figure and no caption of its own, and keeps the named table', async () => {
    const { container } = render(
      <StackedBarChart
        title="Emissions"
        categories={['2024']}
        series={series}
        unit="tCO2e"
        figure={false}
      />,
    );
    await waitFor(() => expect(container.firstElementChild).toHaveAttribute('data-state', 'ready'));
    expect(container.querySelector('figure')).toBeNull();
    expect(container.querySelector('figcaption')).toBeNull();
    expect(screen.getByRole('table', { name: 'Emissions' })).toBeInTheDocument();
  });
});

describe('LineChart', () => {
  it('draws lines, dashes estimated series and adds the reference line', async () => {
    render(
      <LineChart
        title="Against target"
        categories={['2023', '2024']}
        series={series}
        unit="tCO2e"
        reference={{ value: 9000, label: '2030 target' }}
      />,
    );
    await waitFor(() => expect(chart).toHaveBeenCalledTimes(1));
    const options = lastOptions();
    expect(options.chart).toMatchObject({ type: 'line' });
    expect((options.series as Array<{ dashStyle?: string }>)[2]!.dashStyle).toBe('ShortDash');
    const yAxis = options.yAxis as YAxisOptions;
    expect(yAxis.plotLines?.[0]).toMatchObject({
      value: 9000,
      color: highchartsTheme().gds.reference,
    });
    // The axis must reach the target even when the data sits far above it.
    expect(yAxis).toMatchObject({ softMin: 9000, softMax: 9000 });
  });

  it('merges the options escape hatch last', async () => {
    render(
      <LineChart
        title="T"
        categories={['2024']}
        series={series}
        unit="t"
        options={{ legend: { enabled: false }, chart: { spacingTop: 4 } }}
      />,
    );
    await waitFor(() => expect(chart).toHaveBeenCalledTimes(1));
    expect(lastOptions().legend?.enabled).toBe(false);
    expect(lastOptions().chart).toMatchObject({ type: 'line', spacingTop: 4 });
  });
});
