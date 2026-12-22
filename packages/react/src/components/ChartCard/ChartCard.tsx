import { useId } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { join } from '../../utils';
import styles from './ChartCard.module.css';

const shown = (node: ReactNode) => node != null && node !== false && node !== '';

export interface ChartCardProps extends Omit<ComponentProps<'figure'>, 'className'> {
  /** What is measured. Written in sentence case; the style sets capitals. */
  eyebrow?: ReactNode;
  /** The unit of the chart, for example "Tonnes CO₂e a year". */
  subtitle?: ReactNode;
  /** The chart. */
  children: ReactNode;
  /** The legend, under the chart. Usually `<ChartCard.Legend>`. */
  footer?: ReactNode;
  /** The line above the footer. */
  divider?: boolean;
  className?: string;
}

/**
 * Anatomy: root (figure) > head (figcaption: eyebrow? + subtitle?)? + chart + footer?
 * Props as data attributes: data-divider on the footer.
 * The head names the figure. Without a head, pass `aria-label`.
 */
function ChartCardRoot({
  eyebrow,
  subtitle,
  children,
  footer,
  divider = true,
  className,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  ...rest
}: ChartCardProps) {
  const headId = useId();
  const hasHead = shown(eyebrow) || shown(subtitle);
  // A figcaption names its figure, but not every screen reader reads it as the name. The reference makes sure.
  const labelledBy = ariaLabelledBy ?? (hasHead && !ariaLabel ? headId : undefined);
  return (
    <figure
      {...rest}
      className={join(styles.root, className)}
      aria-label={ariaLabel}
      aria-labelledby={labelledBy}
    >
      {hasHead && (
        <figcaption id={headId} className={styles.head}>
          {shown(eyebrow) && <p className={styles.eyebrow}>{eyebrow}</p>}
          {shown(subtitle) && <p className={styles.subtitle}>{subtitle}</p>}
        </figcaption>
      )}
      <div className={styles.chart}>{children}</div>
      {shown(footer) && (
        <div className={styles.footer} data-divider={divider ? '' : undefined}>
          {footer}
        </div>
      )}
    </figure>
  );
}

export type ChartCardLegendProps = Omit<ComponentProps<'ul'>, 'className'> & {
  className?: string;
};

/** The legend of a chart: a list of keys with their labels. */
function Legend({ className, children, ...rest }: ChartCardLegendProps) {
  return (
    // The list has no markers, and Safari then drops the list role: say it.
    <ul role="list" {...rest} className={join(styles.legend, className)}>
      {children}
    </ul>
  );
}

export type ChartCardLegendItemVariant = 'solid' | 'stipple';

export interface ChartCardLegendItemProps extends Omit<ComponentProps<'li'>, 'className'> {
  /** `solid` is a filled key. `stipple` is a dashed outline, for a part that has no value. */
  variant?: ChartCardLegendItemVariant;
  /**
   * The colour of the key, as the chart draws the series: a data token such as
   * `var(--gds-color-data-sector-waste)`. Default: the colour of the tool for `solid`, the stipple
   * colour for `stipple`.
   */
  color?: string;
  /** The label. */
  children: ReactNode;
  className?: string;
}

/** One entry of the legend: key + label. Props as data attributes: data-variant on the key. */
function LegendItem({
  variant = 'solid',
  color,
  children,
  className,
  ...rest
}: ChartCardLegendItemProps) {
  return (
    <li {...rest} className={join(styles.legendItem, className)}>
      <span
        aria-hidden
        className={styles.legendKey}
        data-variant={variant}
        style={color ? { color } : undefined}
      />
      <span className={styles.legendLabel}>{children}</span>
    </li>
  );
}

export const ChartCard = Object.assign(ChartCardRoot, { Legend, LegendItem });
