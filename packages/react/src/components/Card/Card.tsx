import type { ComponentProps, ReactNode } from 'react';
import type { On } from '../../on';
import { join } from '../../utils';
import styles from './Card.module.css';

export interface CardProps extends Omit<ComponentProps<'section'>, 'title' | 'className'> {
  /** Small label above the title (a section, a sector). Written in sentence case; the style sets capitals. */
  eyebrow?: ReactNode;
  title?: ReactNode;
  /** Right-aligned content in the header: a tag, a menu, a link. */
  actions?: ReactNode;
  /** Buttons under a divider, right-aligned. Put the main action last. */
  footer?: ReactNode;
  /** Lift the card off the page with `elevation.raised`. Default: border only. */
  elevated?: boolean;
  /** The layer the card sits on. `inverse` is a card on a dark panel. */
  on?: On;
  className?: string;
}

/**
 * Anatomy: root > header(heading(eyebrow?, title?), actions?)? + body + footer?
 * Props as data attributes: data-on, data-elevated.
 */
export function Card({
  eyebrow,
  title,
  actions,
  footer,
  elevated,
  on = 'default',
  className,
  children,
  ...rest
}: CardProps) {
  const hasHeader = eyebrow || title || actions;
  return (
    <section
      {...rest}
      className={join(styles.root, className)}
      data-on={on}
      data-elevated={elevated || undefined}
    >
      {hasHeader && (
        <header className={styles.header}>
          <div className={styles.heading}>
            {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
            {title && <h3 className={styles.title}>{title}</h3>}
          </div>
          {actions && <div className={styles.actions}>{actions}</div>}
        </header>
      )}
      <div className={styles.body}>{children}</div>
      {footer && <footer className={styles.footer}>{footer}</footer>}
    </section>
  );
}
