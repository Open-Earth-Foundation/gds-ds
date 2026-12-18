'use client';

import { GdsChart } from './GdsChart';
import type { ChartProps } from './types';

/**
 * Lines per series over categories, e.g. emissions against a target over time. Estimated series
 * are dashed and labelled. Same server-rendering behaviour as StackedBarChart.
 *
 * Anatomy: figure[data-state=loading|ready|failed] > figcaption (hidden) + chart + data table (hidden unless failed)
 */
export function LineChart(props: ChartProps) {
  return <GdsChart kind="line" {...props} />;
}
