import type { ComponentProps, ReactNode } from 'react';
import type { On } from '../../on';
import { join } from '../../utils';
import styles from './KeyFigure.module.css';

export type KeyFigureSize = 'regular' | 'small';

export interface KeyFigureProps extends Omit<ComponentProps<'div'>, 'className'> {
  /** The figure, already formatted for the locale. Figma calls it Figure. */
  value: ReactNode;
  /** What the figure counts: unit, period and comparison in one sentence. */
  description?: ReactNode;
  /** Where to go for more, usually `<Link variant="arrow">`. It stays at the bottom when figures in a row differ in height. */
  action?: ReactNode;
  /** The line at the start edge that separates figures in a row. */
  divider?: boolean;
  /** `regular` sets the description in Body M, `small` in Body S. */
  size?: KeyFigureSize;
  /** The layer it sits on. */
  on?: On;
  /** Where the number comes from: "Reported, 2024 inventory". Not in Figma. */
  provenance?: ReactNode;
  /**
   * A line above the figure.
   * @deprecated Use `description`.
   */
  label?: ReactNode;
  /**
   * The unit, set after the figure.
   * @deprecated Use `description`: write the unit in it.
   */
  unit?: ReactNode;
  /**
   * Change since the comparison period, for example "−4.2 % vs 2023".
   * @deprecated Use `description`.
   */
  delta?: ReactNode;
  /**
   * Whether the delta is good or bad news.
   * @deprecated Use `description`. The tone has no colour on the inverse layer.
   */
  deltaTone?: 'good' | 'bad' | 'neutral';
  className?: string;
}

/**
 * Anatomy: root > text (label? + value (unit?) + description? + delta? + provenance?) + action?
 * Props as data attributes: data-on, data-size, data-divider.
 */
export function KeyFigure({
  value,
  description,
  action,
  divider = true,
  size = 'regular',
  on = 'default',
  provenance,
  label,
  unit,
  delta,
  deltaTone = 'neutral',
  className,
  ...rest
}: KeyFigureProps) {
  return (
    <div
      {...rest}
      className={join(styles.root, className)}
      data-on={on}
      data-size={size}
      data-divider={divider ? '' : undefined}
    >
      <div className={styles.text}>
        {label && <p className={styles.label}>{label}</p>}
        <p className={styles.value}>
          {value}
          {unit && <span className={styles.unit}> {unit}</span>}
        </p>
        {description && <p className={styles.description}>{description}</p>}
        {delta && (
          <p className={styles.delta} data-tone={deltaTone}>
            {delta}
          </p>
        )}
        {provenance && <p className={styles.provenance}>{provenance}</p>}
      </div>
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
