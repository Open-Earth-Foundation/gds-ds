import { Table } from '@open-earth-foundation/gds-react';
import type { ChartSeries } from './types';

export interface ChartDataTableProps {
  /** Table caption: what the data shows. */
  caption: string;
  categories: ReadonlyArray<string>;
  series: ReadonlyArray<ChartSeries>;
  unit: string;
  formatValue?: (value: number) => string;
  /** Header of the first column. Default "Series". */
  seriesLabel?: string;
  striped?: boolean;
  className?: string;
}

const defaultFormat = (value: number) => value.toLocaleString();

/**
 * The data behind a chart as a GDS Table: series as rows, categories as columns. Every chart
 * renders it as its accessible alternative; apps can also show it directly, e.g. behind a
 * chart/table switch.
 */
export function ChartDataTable({
  caption,
  categories,
  series,
  unit,
  formatValue = defaultFormat,
  seriesLabel = 'Series',
  striped = true,
  className,
}: ChartDataTableProps) {
  return (
    <Table.Root striped={striped} className={className}>
      <caption style={{ textAlign: 'start', captionSide: 'top' }}>{caption}</caption>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell>{`${seriesLabel} (${unit})`}</Table.HeaderCell>
          {categories.map((c) => (
            <Table.HeaderCell key={c} numeric>
              {c}
            </Table.HeaderCell>
          ))}
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {series.map((s) => (
          <Table.Row key={s.name}>
            <Table.Cell>{s.estimated ? `${s.name} (estimated)` : s.name}</Table.Cell>
            {categories.map((c, i) => {
              const value = s.data[i];
              return (
                <Table.Cell key={c} numeric>
                  {/* Principle 10: a word, never a blank. Switch to MissingValue once it ships. */}
                  {value === null || value === undefined ? '— not estimated' : formatValue(value)}
                </Table.Cell>
              );
            })}
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
}
