import type { HTMLAttributes, ReactNode } from 'react';
import { join } from '../../utils';
import { Icon } from '../Icon/Icon';
import styles from './ConfirmationBadge.module.css';

export interface ConfirmationBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** The label, written in sentence case: "Saved". The style sets the capitals. */
  children: ReactNode;
}

/**
 * Anatomy: root (span, role=status) > check (Icon) + the label.
 * The colour is the accent of the tool it sits in (`data-gds-tool` on an ancestor).
 */
export function ConfirmationBadge({ className, children, ...rest }: ConfirmationBadgeProps) {
  return (
    <span role="status" {...rest} className={join(styles.root, className)}>
      <Icon name="check" size="sm" />
      {children}
    </span>
  );
}
