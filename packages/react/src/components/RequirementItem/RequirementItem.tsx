import type { ComponentProps, ReactNode } from 'react';
import { join } from '../../utils';
import { StatusIcon } from '../StatusIcon/StatusIcon';
import type { StatusIconStatus } from '../StatusIcon/StatusIcon';
import styles from './RequirementItem.module.css';

export type RequirementItemStatus = 'met' | 'pending' | 'not-reported';

const ICONS: Record<RequirementItemStatus, StatusIconStatus> = {
  met: 'complete',
  pending: 'in-progress',
  'not-reported': 'not-started',
};

const NAMES: Record<RequirementItemStatus, string> = {
  met: 'Met',
  pending: 'Pending',
  'not-reported': 'Not reported',
};

export interface RequirementItemProps extends Omit<ComponentProps<'div'>, 'title' | 'children'> {
  /** What is required, for example "GHG inventory". */
  title: ReactNode;
  /** `met` is done, `pending` is handed in and waits for approval, `not-reported` is not there yet. */
  status: RequirementItemStatus;
  /** A line under the title, for example when it was reported. */
  meta?: ReactNode;
  /** A link to the page where the requirement is shown, usually a `Link` with `variant="arrow"`. */
  link?: ReactNode;
  /** A short label, usually a `Tag` with `variant="subtle"`, for example "New this year". */
  tag?: ReactNode;
  /**
   * The name of the status icon. Defaults to the status in English. Pass the words in the language of
   * the page, or an empty string when the status is written in the meta line.
   */
  statusLabel?: string;
}

const shown = (node: ReactNode) => node != null && node !== false && node !== '';

/**
 * Anatomy: root (div) > icon (StatusIcon) + text (title + meta? + link? + tag?).
 * Props as data attributes: data-status.
 * The status icon follows the tool of the region (`data-gds-tool` on an ancestor).
 */
export function RequirementItem({
  title,
  status,
  meta,
  link,
  tag,
  statusLabel,
  className,
  ...rest
}: RequirementItemProps) {
  return (
    <div {...rest} className={join(styles.root, className)} data-status={status}>
      <StatusIcon
        className={styles.icon}
        status={ICONS[status]}
        label={statusLabel ?? NAMES[status]}
      />
      <div className={styles.text}>
        <p className={styles.title}>{title}</p>
        {shown(meta) && <p className={styles.meta}>{meta}</p>}
        {shown(link) && <div className={styles.link}>{link}</div>}
        {shown(tag) && <div className={styles.tag}>{tag}</div>}
      </div>
    </div>
  );
}
