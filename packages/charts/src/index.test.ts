import {
  seriesColor,
  accentColor,
  sectorColor,
  estimatedSeriesOptions,
  referenceLine,
  highchartsTheme,
  withGdsTheme,
} from './index';

describe('@open-earth-foundation/gds-charts', () => {
  it('wraps series colours after the eighth', () => {
    expect(seriesColor(1)).toBe(highchartsTheme().colors[0]);
    expect(seriesColor(9)).toBe(seriesColor(1));
  });
  it('takes the accent from the tool', () => {
    expect(accentColor()).toBe(highchartsTheme('digital-service').gds.accent);
    expect(accentColor('plan')).toBe(highchartsTheme('plan').gds.accent);
    expect(accentColor('plan')).not.toBe(accentColor('report'));
  });
  it('gives a sector its fill and the colour of a label on it', () => {
    expect(sectorColor('waste')).toEqual(highchartsTheme().gds.sectors.waste);
  });
  it('labels estimated series in words', () => {
    expect(estimatedSeriesOptions().name('Transport')).toBe('Transport (estimated)');
  });
  it('builds a reference line from the reference token', () => {
    expect(referenceLine(100, 'Target').color).toBe(highchartsTheme().gds.reference);
  });
  it('puts the theme under chart options without mutating the shared theme', () => {
    const options = withGdsTheme({ chart: { type: 'column', height: 300 }, title: { text: 'X' } });
    expect(options.colors).toEqual([...highchartsTheme().colors]);
    expect(options.chart).toMatchObject({
      type: 'column',
      height: 300,
      backgroundColor: highchartsTheme().chart.backgroundColor,
    });
    expect(options.title).toMatchObject({ text: 'X' });
    expect(options).not.toHaveProperty('gds');
    (options.chart as { height: number }).height = 1;
    expect(withGdsTheme({}).chart).not.toHaveProperty('height');
  });
  it('is the same theme for every tool, apart from the accent', () => {
    expect(withGdsTheme({}, 'plan')).toEqual(withGdsTheme({}));
    expect(accentColor('plan')).not.toBe(accentColor());
  });
});
