// @open-earth-foundation/gds-charts. The Highcharts theme is generated in @open-earth-foundation/gds-tokens; this package adds the
// conventions every chart in the service follows (principle 6: absence of data is visible).
import type { Options } from 'highcharts';
import { highchartsTheme, highcharts } from '@open-earth-foundation/gds-tokens/highcharts';
import type { HighchartsTool } from '@open-earth-foundation/gds-tokens/highcharts';
import { merge } from './merge';

export { highchartsTheme };
export type GdsHighchartsTheme = typeof highcharts;
/** The tool a chart sits in. It sets one thing: the accent colour. */
export type ChartTool = HighchartsTool;

/** Series colour n (1-based) from the categorical ramp, wrapping after eight. The same for every tool. */
export function seriesColor(n: number): string {
  const colors = highcharts.colors;
  return colors[(n - 1) % colors.length] as string;
}

/** The tool's colour in a chart: the focus mark, the line, the current bar. */
export function accentColor(tool?: ChartTool): string {
  return highchartsTheme(tool).gds.accent;
}

/** Fill and label colour of a GPC sector. */
export function sectorColor(sector: keyof GdsHighchartsTheme['gds']['sectors']) {
  return highcharts.gds.sectors[sector];
}

/** Style for a value that is estimated rather than reported: same hue, hatched, labelled. */
export function estimatedSeriesOptions() {
  return {
    dashStyle: 'ShortDash' as const,
    color: highcharts.gds.estimated,
    marker: { symbol: 'diamond' as const },
    // A reader must be able to tell the series is estimated without colour (principle 5).
    name: (name: string) => `${name} (estimated)`,
  };
}

/** A reference line (a target, a baseline year) in the reference colour. */
export function referenceLine(value: number, label: string) {
  return {
    value,
    color: highcharts.gds.reference,
    width: 1,
    dashStyle: 'Dash' as const,
    zIndex: 3,
    label: { text: label, style: { color: highcharts.chart.style.color } },
  };
}

/**
 * Chart options with the GDS theme underneath, typed as Highcharts `Options`.
 * Use this instead of merging `highchartsTheme(tool)` by hand: the generated theme is a readonly
 * literal, and its `gds` extras (reference, estimated and sector colours) are not Highcharts options.
 *
 * ```ts
 * Highcharts.chart(el, withGdsTheme({ chart: { type: 'column' }, series }, 'inventory'));
 * ```
 */
export function withGdsTheme(options: Options, tool?: ChartTool): Options {
  // Clone: the generated theme is shared and must never be mutated by a chart.
  const { gds: _gds, ...theme } = structuredClone(highchartsTheme(tool)) as unknown as Options & {
    gds: unknown;
  };
  return merge<Options>(theme, options);
}
