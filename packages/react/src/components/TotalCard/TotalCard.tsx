import type { ComponentProps, ReactNode } from 'react';
import { join } from '../../utils';
import styles from './TotalCard.module.css';

export type TotalCardHeadingLevel = 2 | 3 | 4;

export interface TotalCardProps extends Omit<ComponentProps<'div'>, 'title' | 'children'> {
  /** What the total is of: "Total emissions 2026". */
  title: ReactNode;
  /** A line under the title: what the total leaves out, the figure per capita. */
  meta?: ReactNode;
  /** The grand total, already formatted for the locale. */
  value: ReactNode;
  /** The unit, set after the value. */
  unit?: ReactNode;
  /** The level of the heading that holds the title. Give it the level of the section cards above. */
  headingLevel?: TotalCardHeadingLevel;
}

/**
 * Anatomy: root > text (title + meta?) + figure (value + unit?).
 * It is on the inverse surface by itself, so it has no `on` prop.
 */
export function TotalCard({
  title,
  meta,
  value,
  unit,
  headingLevel = 3,
  className,
  ...rest
}: TotalCardProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <div {...rest} className={join(styles.root, className)}>
      <div className={styles.text}>
        <Heading className={styles.title}>{title}</Heading>
        {meta && <p className={styles.meta}>{meta}</p>}
      </div>
      <p className={styles.figure}>
        <span className={styles.value}>{value}</span>
        {unit && <span className={styles.unit}>{unit}</span>}
      </p>
    </div>
  );
}
