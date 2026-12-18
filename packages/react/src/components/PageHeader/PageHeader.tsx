import type { ComponentProps, ReactNode } from 'react';
import { join } from '../../utils';
import styles from './PageHeader.module.css';

export type PageHeaderSize = 'page' | 'hero' | 'section';

export interface PageHeaderProps extends Omit<ComponentProps<'header'>, 'title' | 'className'> {
  /**
   * `page` is the head of a page in the content pane, with the title in Serif L. `hero` is the same on
   * the tool ground. `section` is the head of a part of a page, with the title in Serif S.
   */
  size?: PageHeaderSize;
  /** The page title. */
  title: ReactNode;
  /** The heading level of the title. Use `h2` for a `section` header under a page title. */
  as?: 'h1' | 'h2';
  /** The line above the title: where you are, as an eyebrow or a breadcrumb. */
  context?: ReactNode;
  /** One or two sentences under the title. */
  description?: ReactNode;
  /** What sits at the end of the context line: a secondary action, links, the period switch. */
  utilities?: ReactNode;
  /** The state of the page: a tag and one sentence, and a link when there is a next step. */
  status?: ReactNode;
  /** The primary action of the page, under the text. */
  actions?: ReactNode;
  /** The key figure of the page, at the end, on the bottom line of the text. */
  figure?: ReactNode;
  /** The unit of the figure. Shows with `figure`. */
  unit?: ReactNode;
  /** One line under the figure. Shows with `figure`. */
  figureCaption?: ReactNode;
  className?: string;
}

/**
 * Anatomy: root (header) > context-row? (context? + utilities?) + body (text (title + description? +
 * status? + actions?) + figure? (number (value + unit?) + figure-caption?)).
 * Props as data attributes: data-size.
 * A part shows when its content is given. The parts keep their order and place.
 */
export function PageHeader({
  size = 'page',
  title,
  as: Title = 'h1',
  context,
  description,
  utilities,
  status,
  actions,
  figure,
  unit,
  figureCaption,
  className,
  ...rest
}: PageHeaderProps) {
  return (
    <header {...rest} className={join(styles.root, className)} data-size={size}>
      {(context || utilities) && (
        <div className={styles.contextRow}>
          {context && <p className={styles.context}>{context}</p>}
          {utilities && <div className={styles.utilities}>{utilities}</div>}
        </div>
      )}
      <div className={styles.body}>
        <div className={styles.text}>
          <Title className={styles.title}>{title}</Title>
          {description && <p className={styles.description}>{description}</p>}
          {status && <div className={styles.status}>{status}</div>}
          {actions && <div className={styles.actions}>{actions}</div>}
        </div>
        {figure && (
          <div className={styles.figure}>
            <p className={styles.number}>
              <span className={styles.value}>{figure}</span>
              {unit && <span className={styles.unit}>{unit}</span>}
            </p>
            {figureCaption && <p className={styles.figureCaption}>{figureCaption}</p>}
          </div>
        )}
      </div>
    </header>
  );
}
