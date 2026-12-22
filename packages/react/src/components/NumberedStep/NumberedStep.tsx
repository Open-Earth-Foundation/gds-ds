import type { ComponentProps, ReactNode } from 'react';
import type { On } from '../../on';
import { join } from '../../utils';
import styles from './NumberedStep.module.css';

export interface NumberedStepProps extends Omit<ComponentProps<'div'>, 'title'> {
  /** The number of the step as it is shown, for example "01". */
  number: ReactNode;
  /** What to do, in one line. */
  title: ReactNode;
  /** One or two sentences under the title. For more than text, use `children`. */
  description?: ReactNode;
  /** The same place as `description`, for content that is more than a sentence. */
  children?: ReactNode;
  /** A short line above the title with a dot, for what has happened on this step. */
  note?: ReactNode;
  /** The one step that needs the reader now: yellow on the default layer, a yellow outline on inverse. */
  highlighted?: boolean;
  /** The line above the step. */
  divider?: boolean;
  /** The layer it sits on. */
  on?: On;
}

/**
 * Anatomy: root > row > number + text (note? (dot + words) + title + description?)
 * Props as data attributes: data-on, data-highlighted, data-divider.
 */
export function NumberedStep({
  number,
  title,
  description,
  children,
  note,
  highlighted = false,
  divider = true,
  on = 'default',
  className,
  ...rest
}: NumberedStepProps) {
  return (
    <div
      {...rest}
      className={join(styles.root, className)}
      data-on={on}
      data-highlighted={highlighted ? '' : undefined}
      data-divider={divider ? '' : undefined}
    >
      <div className={styles.row}>
        <p className={styles.number}>{number}</p>
        <div className={styles.text}>
          {note && (
            <p className={styles.note}>
              <span className={styles.dot} aria-hidden />
              {note}
            </p>
          )}
          <p className={styles.title}>{title}</p>
          {children != null ? (
            <div className={styles.description}>{children}</div>
          ) : (
            description && <p className={styles.description}>{description}</p>
          )}
        </div>
      </div>
    </div>
  );
}
