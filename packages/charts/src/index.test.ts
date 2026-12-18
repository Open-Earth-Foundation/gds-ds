import {
  seriesColor,
  accentColor,
  sectorColor,
  estimatedSeriesOptions,
  referenceLine,
  highchartsTheme,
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
});
