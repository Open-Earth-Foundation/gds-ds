import type { ComponentProps, ReactNode } from 'react';
import { join } from '../../utils';
import styles from './ReportYear.module.css';

export type ReportYearState = 'carried-in' | 'no-report' | 'approved' | 'draft';

export interface ReportYearProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** The reporting year, for example "2026". */
  year: ReactNode;
  /**
   * What happened with the report of that year. `carried-in` is a report brought over from another
   * platform, `no-report` a year without one, `approved` a report that is final, `draft` one in the works.
   */
  state?: ReportYearState;
  /** The state in words, under the year. Write it in sentence case: the text style sets the capitals. */
  label?: ReactNode;
}

const shown = (node: ReactNode) => node != null && node !== false && node !== '';

/**
 * Anatomy: root (div) > year + label?.
 * Props as data attributes: data-state.
 * Static text: a year is not a control. The approved disc follows the tool of the region.
 */
export function ReportYear({
  year,
  state = 'carried-in',
  label,
  className,
  ...rest
}: ReportYearProps) {
  return (
    <div {...rest} className={join(styles.root, className)} data-state={state}>
      <p className={styles.year}>{year}</p>
      {shown(label) && <p className={styles.label}>{label}</p>}
    </div>
  );
}
