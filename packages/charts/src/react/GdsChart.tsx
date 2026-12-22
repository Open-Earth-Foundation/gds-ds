'use client';

import type {
  AxisLabelsFormatterContextObject,
  Chart,
  Options,
  Point,
  SeriesOptionsType,
} from 'highcharts';
import { useEffect, useRef, useState } from 'react';
import {
  accentColor,
  estimatedSeriesOptions,
  referenceLine,
  seriesColor,
  withGdsTheme,
  type ChartTool,
} from '../index';
import { merge } from '../merge';
import { ChartDataTable } from './ChartDataTable';
import type { ChartProps } from './types';
import { useChartTool } from './useChartTool';
import { visuallyHidden } from './visuallyHidden';

export type ChartKind = 'stacked-bar' | 'line';

const defaultFormat = (value: number) => value.toLocaleString();

export function buildOptions(kind: ChartKind, props: ChartProps, tool?: ChartTool): Options {
  const { title, description, categories, series, unit, height = 360, reference } = props;
  const format = props.formatValue ?? defaultFormat;
  const type = kind === 'stacked-bar' ? 'column' : 'line';
  const estimated = estimatedSeriesOptions();

  const base: Options = {
    chart: { type, height },
    title: { text: undefined },
    accessibility: {
      description: description ?? title,
      point: { valueSuffix: ` ${unit}` },
    },
    xAxis: { categories: [...categories] },
    yAxis: {
      ...(kind === 'stacked-bar' ? { min: 0 } : {}),
      title: { text: unit },
      labels: {
        formatter: function (this: AxisLabelsFormatterContextObject) {
          return format(Number(this.value));
        },
      },
      plotLines: reference ? [referenceLine(reference.value, reference.label)] : [],
      // Highcharts doesn't widen an axis to fit a plot line, so a target outside the data range
      // would silently vanish. Soft bounds keep it on the axis without clipping the data.
      ...(reference ? { softMin: reference.value, softMax: reference.value } : {}),
    },
    tooltip: {
      shared: true,
      formatter: function (this: Point): string {
        const rows = (this.points ?? []).map(
          (p) => `${p.series.name}: <b>${format(Number(p.y))} ${unit}</b>`,
        );
        return [`<b>${String(this.key ?? this.x)}</b>`, ...rows].join('<br/>');
      },
    },
    legend: { enabled: series.length > 1 },
    plotOptions: { column: { stacking: 'normal', borderRadius: 2 } },
    series: series.map(
      (s, i) =>
        ({
          type,
          name: s.estimated ? estimated.name(s.name) : s.name,
          data: [...s.data],
          color: s.estimated ? estimated.color : s.accent ? accentColor(tool) : seriesColor(i + 1),
          ...(s.estimated && kind === 'line' ? { dashStyle: estimated.dashStyle } : {}),
        }) as SeriesOptionsType,
    ),
  };
  return withGdsTheme(props.options ? merge(base, props.options) : base, tool);
}

/**
 * Shared body of every GDS chart. Highcharts and its modules touch `window` when imported, so
 * they are imported inside an effect, which only runs in the browser. On the server, and until
 * the chart has drawn, the figure holds a placeholder at the chart's height plus the data table,
 * so the HTML has the content and the page doesn't jump.
 */
export function GdsChart({ kind, ...props }: ChartProps & { kind: ChartKind }) {
  const container = useRef<HTMLDivElement>(null);
  const nearest = useChartTool(container);
  const tool = props.tool ?? nearest;
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');
  const height = props.height ?? 360;
  const asFigure = props.figure ?? true;
  const Root = asFigure ? 'figure' : 'div';

  // Rebuild only when what is drawn changes, not on every render with fresh array literals.
  const latest = useRef(props);
  latest.current = props;
  const drawKey = JSON.stringify([
    kind,
    tool,
    props.categories,
    props.series,
    props.unit,
    height,
    props.reference,
  ]);

  useEffect(() => {
    let cancelled = false;
    let chart: Chart | undefined;
    (async () => {
      const { default: Highcharts } = await import('highcharts');
      await import('highcharts/modules/accessibility');
      if (cancelled || !container.current) return;
      chart = Highcharts.chart(container.current, buildOptions(kind, latest.current, tool));
      setState('ready');
    })().catch(() => {
      // Highcharts failed to load: the data table becomes the visible fallback.
      if (!cancelled) setState('failed');
    });
    return () => {
      cancelled = true;
      chart?.destroy();
    };
    // drawKey captures every input to the chart; latest.current carries the functions.
  }, [drawKey, kind, tool]);

  return (
    <Root className={props.className} data-state={state} style={{ margin: 0 }}>
      {asFigure && <figcaption style={visuallyHidden}>{props.title}</figcaption>}
      <div style={{ position: 'relative', height: state === 'failed' ? 0 : height }}>
        <div ref={container} aria-hidden={state !== 'ready' || undefined} />
        {state === 'loading' && (
          <div
            aria-hidden
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 'var(--gds-radius-container)',
              background: 'var(--gds-color-surface-default-emphasized)',
            }}
          />
        )}
      </div>
      <div style={state === 'failed' ? undefined : visuallyHidden}>
        <ChartDataTable
          caption={props.title}
          categories={props.categories}
          series={props.series}
          unit={props.unit}
          formatValue={props.formatValue}
        />
      </div>
    </Root>
  );
}
