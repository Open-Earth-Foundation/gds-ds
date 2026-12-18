import { useId } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { join } from '../../utils';
import { ProgressBar } from '../ProgressBar/ProgressBar';
import { StatusIcon } from '../StatusIcon/StatusIcon';
import styles from './ListProgress.module.css';

export type ListProgressState = 'complete' | 'in-progress' | 'not-started';

export interface ListProgressProps extends Omit<ComponentProps<'div'>, 'title' | 'children'> {
  /** The name of the section, source or version. */
  title: ReactNode;
  /** How far the work is. It picks the status icon. */
  state: ListProgressState;
  /** The state in words next to the title, usually a `Tag`: `outline`, or `dashed` when not started. */
  tag?: ReactNode;
  /** A line under the title: who did what and when. */
  meta?: ReactNode;
  /** How far along, from 0 to 100. Drawn as a bar under the title when the state is `in-progress`. */
  value?: number;
  /**
   * Actions for this row, at the end of the title row: small tertiary buttons, a menu, or the link to
   * what the item stands for.
   */
  action?: ReactNode;
  /**
   * The name of the status icon. With a `tag` the icon is decoration, because the tag says the state.
   * Without one it is the state in English. Pass the words in the language of the page.
   */
  stateLabel?: string;
}

const shown = (node: ReactNode) => node != null && node !== false && node !== '';

/**
 * Anatomy: root (div) > status (StatusIcon) + head (title + tag? + actions?) + body? (bar? + meta?).
 * Props as data attributes: data-state.
 * The status icon and the bar follow the tool of the region (`data-gds-tool` on an ancestor).
 */
export function ListProgress({
  title,
  state,
  tag,
  meta,
  value,
  action,
  stateLabel,
  className,
  ...rest
}: ListProgressProps) {
  const titleId = useId();
  const bar = state === 'in-progress' && value != null;
  return (
    <div {...rest} className={join(styles.root, className)} data-state={state}>
      <span className={styles.status}>
        <StatusIcon status={state} label={stateLabel ?? (shown(tag) ? '' : undefined)} />
      </span>
      <div className={styles.head}>
        <p className={styles.title} id={titleId}>
          {title}
        </p>
        {shown(tag) && <span className={styles.tag}>{tag}</span>}
        {shown(action) && <div className={styles.actions}>{action}</div>}
      </div>
      {(bar || shown(meta)) && (
        <div className={styles.body}>
          {bar && (
            <div className={styles.bar}>
              <ProgressBar value={value} aria-labelledby={titleId} />
            </div>
          )}
          {shown(meta) && <p className={styles.meta}>{meta}</p>}
        </div>
      )}
    </div>
  );
}
