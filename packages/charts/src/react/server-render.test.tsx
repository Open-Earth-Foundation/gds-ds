// Node environment: this is what a Next.js / SSR server does with the component.
import { renderToString } from 'react-dom/server';
import { LineChart } from './LineChart';
import { StackedBarChart } from './StackedBarChart';

const props = {
  title: 'Emissions by sector',
  categories: ['2023', '2024'],
  unit: 'tCO2e',
  formatValue: (v: number) => `${v / 1000}k`,
  series: [
    { name: 'Stationary energy', data: [4770, 4620] },
    { name: 'AFOLU', data: [140, null] },
  ],
};

describe('server rendering', () => {
  it('renders StackedBarChart without touching Highcharts or window', () => {
    expect(() => renderToString(<StackedBarChart {...props} />)).not.toThrow();
  });

  it('puts the data table in the server HTML, so the content exists before any JavaScript', () => {
    const html = renderToString(<StackedBarChart {...props} />);
    expect(html).toContain('<table');
    expect(html).toContain('<caption');
    expect(html).toContain('Emissions by sector');
    expect(html).toContain('Stationary energy');
    expect(html).toContain('4.62k');
    expect(html).toContain('— not estimated');
    expect(html).toContain('data-state="loading"');
  });

  it('reserves the chart height on the server so the page does not jump', () => {
    const html = renderToString(<LineChart {...props} height={280} />);
    expect(html).toMatch(/height:280px/);
  });
});
