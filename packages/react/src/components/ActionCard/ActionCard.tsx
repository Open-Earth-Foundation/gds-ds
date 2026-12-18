import { Collapsible } from '@base-ui/react/collapsible';
import type { ComponentProps, ReactNode } from 'react';
import { join } from '../../utils';
import { Icon } from '../Icon/Icon';
import { StatusIcon, type StatusIconStatus } from '../StatusIcon/StatusIcon';
import styles from './ActionCard.module.css';

export type ActionCardProgress = StatusIconStatus;

export interface ActionCardProps extends Omit<
  ComponentProps<typeof Collapsible.Root>,
  'className' | 'title' | 'children' | 'render'
> {
  /** The name of the action. It is the text of the heading. */
  title: ReactNode;
  /** Where the action stands. Shown by shape with the status icon at the start of the head. */
  progress?: ActionCardProgress;
  /**
   * The status in words, read with the title. Defaults to the English words of the status icon
   * ("Complete", "In progress", "Not started"). Pass the translated words.
   */
  progressLabel?: string;
  /** The attention tag after the title, for example "2 actions missing". Pass a `Tag`. Text only. */
  tag?: ReactNode;
  /** The sector the action belongs to. Pass a subtle `Tag`. Text only. */
  sectorTag?: ReactNode;
  /** The target the action is linked to. Text only: it sits inside the button. */
  linkedTarget?: ReactNode;
  /** The level of the heading that holds the button. Pick the level that fits the page outline. */
  headingLevel?: 2 | 3 | 4;
  /** The body, shown when the card is open. */
  children?: ReactNode;
  className?: string;
}

/**
 * Anatomy: root > heading(trigger(status + main(title + tag) + sectorTag + linkedTarget + chevron)) + panel(clip(body))
 * State from Base UI Collapsible: data-open / data-closed (root, panel), data-panel-open (trigger).
 * Props as data attributes: data-progress.
 * Hover and focus are CSS on the trigger.
 */
export function ActionCard({
  title,
  progress,
  progressLabel,
  tag,
  sectorTag,
  linkedTarget,
  headingLevel = 3,
  children,
  className,
  ...rest
}: ActionCardProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <Collapsible.Root {...rest} className={join(styles.root, className)} data-progress={progress}>
      <Heading className={styles.heading}>
        <Collapsible.Trigger className={styles.trigger}>
          {progress && <StatusIcon status={progress} label={progressLabel} />}
          <span className={styles.main}>
            <span className={styles.title}>{title}</span>
            {tag != null && <span className={styles.tag}>{tag}</span>}
          </span>
          {sectorTag != null && <span className={styles.sectorTag}>{sectorTag}</span>}
          {linkedTarget != null && <span className={styles.linkedTarget}>{linkedTarget}</span>}
          <Icon name="chevron-down" className={styles.chevron} />
        </Collapsible.Trigger>
      </Heading>
      <Collapsible.Panel className={styles.panel}>
        <div className={styles.clip}>
          <div className={styles.body}>{children}</div>
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}
