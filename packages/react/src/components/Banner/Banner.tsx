import type { ComponentProps, ReactNode } from 'react';
import type { On } from '../../on';
import { join } from '../../utils';
import styles from './Banner.module.css';

export type BannerVariant = 'default' | 'subtle';
export type BannerSize = 'regular' | 'small';

export interface BannerProps extends Omit<ComponentProps<'div'>, 'title' | 'className'> {
  /** The state, in a few words: "Working", "Ready for report". Key words wrapped in `<mark>` take the highlight colour on the dark grounds. */
  title: ReactNode;
  /** A `Tag` at the start of the meta row: what needs a look ("1 change"). */
  tag?: ReactNode;
  /** One line under the title: when, where, what. */
  meta?: ReactNode;
  /** One line that says what this state means for the work. `children` does the same. */
  description?: ReactNode;
  /** One button that resolves the banner. */
  action?: ReactNode;
  /** `default` floats over the page, in the colours of the opposite layer. `subtle` sits in the content. */
  variant?: BannerVariant;
  /** `regular` for the page; `small` inside a card or a pane. */
  size?: BannerSize;
  /** The layer the banner sits on. */
  on?: On;
  className?: string;
}

/**
 * Anatomy: root[role=status] > text(title, row(meta(tag?, meta-text?)?, description?)?) + action?
 * Props as data attributes: data-variant, data-size, data-on.
 */
export function Banner({
  title,
  tag,
  meta,
  description,
  action,
  variant = 'default',
  size = 'regular',
  on = 'default',
  className,
  children,
  ...rest
}: BannerProps) {
  const text = description ?? children;
  const hasMeta = tag != null || meta != null;
  return (
    <div
      role="status"
      {...rest}
      className={join(styles.root, className)}
      data-variant={variant}
      data-size={size}
      data-on={on}
    >
      <div className={styles.text}>
        <p className={styles.title}>{title}</p>
        {hasMeta || text != null ? (
          <div className={styles.row}>
            {hasMeta ? (
              <div className={styles.meta}>
                {tag}
                {meta != null ? <span className={styles.metaText}>{meta}</span> : null}
              </div>
            ) : null}
            {text != null ? <div className={styles.description}>{text}</div> : null}
          </div>
        ) : null}
      </div>
      {action != null ? <div className={styles.action}>{action}</div> : null}
    </div>
  );
}
