'use client';

import { GdsChart } from './GdsChart';
import type { ChartProps } from './types';

/**
 * Stacked columns per category, e.g. emissions per year split by sector. Safe to render on the
 * server: Highcharts loads in the browser, and the server HTML carries the data table.
 *
 * Anatomy: figure[data-state=loading|ready|failed] > figcaption (hidden) + chart + data table (hidden unless failed)
 */
export function StackedBarChart(props: ChartProps) {
  return <GdsChart kind="stacked-bar" {...props} />;
}
