import type { HTMLAttributes, ReactNode } from 'react';
import type { On } from '../../on';
import { join } from '../../utils';
import styles from './Tag.module.css';

export type TagVariant = 'outline' | 'dashed' | 'subtle' | 'solid' | 'attention';

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * The style carries the meaning. `outline` settled or final; `dashed` provisional;
   * `subtle` a category; `solid` visibility or audience; `attention` needs a look.
   */
  variant?: TagVariant;
  /** The layer it sits on. `inverse` on dark panels and on every tool ground. */
  on?: On;
  /** Shows the leading dot. `attention` always has it. */
  dot?: boolean;
  /** The label, written in sentence case. The style sets the capitals. */
  children: ReactNode;
}

/**
 * Anatomy: root (span) > dot + the label.
 * Props as data attributes: data-variant, data-on, data-dot.
 * A label, not a control: it has no hover, focus or pressed state.
 */
export function Tag({
  variant = 'outline',
  on = 'default',
  dot = false,
  className,
  children,
  ...rest
}: TagProps) {
  const hasDot = dot || variant === 'attention';
  return (
    <span
      {...rest}
      className={join(styles.root, className)}
      data-variant={variant}
      data-on={on}
      data-dot={hasDot ? '' : undefined}
    >
      {hasDot && <span className={styles.dot} aria-hidden="true" />}
      {children}
    </span>
  );
}
