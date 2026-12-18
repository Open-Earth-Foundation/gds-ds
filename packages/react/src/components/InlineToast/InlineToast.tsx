import type { HTMLAttributes, ReactNode } from 'react';
import { join } from '../../utils';
import { Icon } from '../Icon/Icon';
import styles from './InlineToast.module.css';

export interface InlineToastProps extends HTMLAttributes<HTMLDivElement> {
  /** The message: what was saved and what it changed. Figma "Message". */
  children: ReactNode;
  /** A quieter second line: who, when, what it was before. Figma "Meta". */
  meta?: ReactNode;
  /** After the meta: one link, such as "Restore the previous values". A `Link` with `variant="subtle"`. */
  action?: ReactNode;
  /** Replaces the check on the tool accent. */
  icon?: ReactNode;
}

/**
 * Anatomy: root (div, role=status) > mark (the check on the tool accent, or `icon`) + text(message + meta-row(meta + action)?)
 * The colour of the mark is the accent of the tool it sits in (`data-gds-tool` on an ancestor).
 * It does not time itself: the application removes it.
 */
export function InlineToast({
  className,
  children,
  meta,
  action,
  icon,
  ...rest
}: InlineToastProps) {
  return (
    <div role="status" {...rest} className={join(styles.root, className)}>
      {icon ?? (
        <span className={styles.mark}>
          <Icon name="check" />
        </span>
      )}
      <div className={styles.text}>
        <div className={styles.message}>{children}</div>
        {meta != null || action != null ? (
          <div className={styles.metaRow}>
            {meta != null ? <span className={styles.meta}>{meta}</span> : null}
            {action != null ? <span className={styles.action}>{action}</span> : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
