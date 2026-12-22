import type { ComponentProps } from 'react';
import { join } from '../../utils';
import styles from './Badge.module.css';

export type BadgeKind = 'good' | 'warning' | 'critical' | 'info' | 'neutral' | 'ai';
export type BadgeVariant = 'subtle' | 'solid';

export interface BadgeProps extends Omit<ComponentProps<'span'>, 'className'> {
  /** The status. `ai` marks content a model proposed and a person has not confirmed. */
  kind?: BadgeKind;
  /** `subtle`: the tint of the status with its border. `solid`: the status colour as the ground. */
  variant?: BadgeVariant;
  /** Leading status dot. */
  dot?: boolean;
  className?: string;
}

/**
 * Anatomy: root > dot? + label
 * Props as data attributes: data-kind, data-variant.
 * A status word in the shape of the Figma Tag. The label carries the meaning; the colour repeats it.
 */
export function Badge({
  kind = 'neutral',
  variant = 'subtle',
  dot = false,
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      {...rest}
      className={join(styles.root, className)}
      data-kind={kind}
      data-variant={variant}
    >
      {dot && <span className={styles.dot} aria-hidden />}
      <span className={styles.label}>{children}</span>
    </span>
  );
}
