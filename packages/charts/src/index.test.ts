import {
  seriesColor,
  estimatedSeriesOptions,
  referenceLine,
  highchartsTheme,
  withGdsTheme,
} from './index';

describe('@open-earth-foundation/gds-charts', () => {
  it('wraps series colours after the eighth', () => {
    expect(seriesColor(1)).toBe(highchartsTheme('light').colors[0]);
    expect(seriesColor(9)).toBe(seriesColor(1));
  });
  it('labels estimated series in words', () => {
    expect(estimatedSeriesOptions().name('Transport')).toBe('Transport (estimated)');
  });
  it('builds a reference line from the reference token', () => {
    expect(referenceLine(100, 'Target').color).toBe(highchartsTheme('light').gds.reference);
  });
  it('puts the theme under chart options without mutating the shared theme', () => {
    const options = withGdsTheme({ chart: { type: 'column', height: 300 }, title: { text: 'X' } });
    expect(options.colors).toEqual([...highchartsTheme('light').colors]);
    expect(options.chart).toMatchObject({
      type: 'column',
      height: 300,
      backgroundColor: highchartsTheme('light').chart.backgroundColor,
    });
    expect(options.title).toMatchObject({ text: 'X' });
    expect(options).not.toHaveProperty('gds');
    (options.chart as { height: number }).height = 1;
    expect(withGdsTheme({}).chart).not.toHaveProperty('height');
  });
  it('follows the requested mode', () => {
    expect(withGdsTheme({}, 'dark').chart).toMatchObject({
      backgroundColor: highchartsTheme('dark').chart.backgroundColor,
    });
  });
});
