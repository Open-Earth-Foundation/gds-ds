import type { Options } from 'highcharts';
import type { ChartTool } from '../index';

export interface ChartSeries {
  /** Legend and table label, e.g. a sector name. */
  name: string;
  /** One value per category. `null` means no value: a gap in the chart, "not estimated" in the table. */
  data: ReadonlyArray<number | null>;
  /** Estimated rather than reported: neutral colour, "(estimated)" in the name (principle 10). */
  estimated?: boolean;
  /** The series the chart is about: it takes the colour of the tool (`color.data.accent`) instead of its place in the ramp. */
  accent?: boolean;
}

export interface ChartProps {
  /** What the chart shows. Becomes the figure caption and the table caption, read by screen readers. */
  title: string;
  /** Longer description for assistive technology. Defaults to `title`. */
  description?: string;
  /** x-axis categories, e.g. inventory years. */
  categories: ReadonlyArray<string>;
  /** In display order. Series n always takes categorical colour n, so keep the order stable across charts. */
  series: ReadonlyArray<ChartSeries>;
  /** Unit of every value, shown on the axis, the tooltip and the table (e.g. "tCO2e"). */
  unit: string;
  /** Chart height in px. The placeholder reserves the same height, so nothing jumps. Default 360. */
  height?: number;
  /** Formats values on the axis, tooltip and table. Defaults to the reader's locale. */
  formatValue?: (value: number) => string;
  /** A target or baseline drawn as a reference line. */
  reference?: { value: number; label: string };
  /** The tool the chart sits in. Defaults to the nearest `data-gds-tool`; it sets the colour of an `accent` series. */
  tool?: ChartTool;
  /**
   * Whether the chart is a `figure` with its own (hidden) caption. Set it to `false` inside a
   * `ChartCard`, which is the figure and names it: the chart is then a plain block, and `title`
   * still names the data table.
   * @default true
   */
  figure?: boolean;
  /** Escape hatch: Highcharts options merged last, over the GDS defaults. */
  options?: Options;
  className?: string;
}
