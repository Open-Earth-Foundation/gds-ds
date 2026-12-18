import type { ComponentProps, ReactNode } from 'react';
import { join } from '../../utils';
import styles from './BadgeItem.module.css';

export interface BadgeItemProps extends Omit<ComponentProps<'div'>, 'title' | 'children'> {
  /** The name of the badge, for example "Mitigation badge". */
  title: ReactNode;
  /** What the badge stands for, in a sentence. */
  description?: ReactNode;
  /**
   * The mark before the text: an `IconObject` with an `Icon`. Its status says whether the city has the
   * badge: `default` has it, `pending` waits for it, `empty` does not have it.
   */
  icon?: ReactNode;
}

const shown = (node: ReactNode) => node != null && node !== false && node !== '';

/**
 * Anatomy: root (div) > icon? + text (title + description?).
 * No data attributes: the mark carries the state and the colour of the tool.
 */
export function BadgeItem({ title, description, icon, className, ...rest }: BadgeItemProps) {
  return (
    <div {...rest} className={join(styles.root, className)}>
      {shown(icon) && <span className={styles.icon}>{icon}</span>}
      <div className={styles.text}>
        <p className={styles.title}>{title}</p>
        {shown(description) && <p className={styles.description}>{description}</p>}
      </div>
    </div>
  );
}
