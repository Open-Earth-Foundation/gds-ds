import type { ReactNode } from 'react';
import { SectionCardFrame } from '../EmissionSectionCard/EmissionSectionCard';
import type { EmissionSectionCardProps } from '../EmissionSectionCard/EmissionSectionCard';
import { StatusIcon } from '../StatusIcon/StatusIcon';
import type { StatusIconStatus } from '../StatusIcon/StatusIcon';
import { join } from '../../utils';
import styles from './PlanSectionCard.module.css';

export type PlanSectionCardStatus = StatusIconStatus;

export interface PlanSectionCardProps extends Omit<
  EmissionSectionCardProps,
  'status' | 'figure' | 'metaLink' | 'empty' | 'emptyAction'
> {
  /** Where the section stands. The status icon at the start of the header shows it. */
  status?: PlanSectionCardStatus;
  /**
   * The name of the status icon. Defaults to the status in English words. Pass the words in the language
   * of the page. Pass an empty string when `tag` says the same, so it is read once.
   */
  statusLabel?: string;
  /**
   * A tag after the title, usually `<Tag variant="attention">2 not in your plan</Tag>` when in progress
   * and `<Tag variant="dashed">Not started</Tag>` when not started. A complete section has none.
   */
  tag?: ReactNode;
}

/**
 * Anatomy: the frame of EmissionSectionCard, with a status icon at the start of the header and a tag after
 * the title: root > header (status + text (title-row (heading > trigger + tag?) + meta?) + figure? (value +
 * unit?) + chevron) + body.
 * Props as data attributes: data-status.
 * State from Base UI Collapsible: data-open and data-closed on the root, data-panel-open and aria-expanded
 * on the trigger.
 */
export function PlanSectionCard({
  status = 'not-started',
  statusLabel,
  tag,
  className,
  ...rest
}: PlanSectionCardProps) {
  return (
    <SectionCardFrame
      {...rest}
      className={join(styles.root, className)}
      data-status={status}
      leading={<StatusIcon className={styles.status} status={status} label={statusLabel} />}
      tag={tag ? <span className={styles.tag}>{tag}</span> : undefined}
    />
  );
}
