import { useRender } from '@base-ui/react/use-render';
import type { ComponentProps } from 'react';
import type { On } from '../../on';
import { join } from '../../utils';
import { Icon } from '../Icon/Icon';
import styles from './Link.module.css';

export type LinkVariant = 'underline' | 'arrow' | 'action' | 'subtle';

export interface LinkProps extends Omit<ComponentProps<'a'>, 'className'> {
  /**
   * `underline` is a text link with the yellow underline. `arrow` is a label and an arrow, for "go to" links.
   * `action` is the one prominent link, with the yellow bar. `subtle` is a quiet link in the secondary text colour.
   */
  variant?: LinkVariant;
  /** The layer the link sits on. `inverse` is a dark panel. */
  on?: On;
  /** Renders the link as another element, for example a router link. It receives the props and the content. */
  render?: useRender.RenderProp;
  className?: string;
}

/**
 * Anatomy: root (a) > label + icon? (the arrow of `arrow` and `action`).
 * Props as data attributes: data-variant, data-on.
 * Hover and focus are CSS. The bar of `action` is the bottom edge of the root.
 */
export function Link({
  variant = 'underline',
  on = 'default',
  render,
  className,
  children,
  ...rest
}: LinkProps) {
  const hasArrow = variant === 'arrow' || variant === 'action';
  return useRender({
    render,
    defaultTagName: 'a',
    props: {
      ...rest,
      className: join(styles.root, className),
      'data-variant': variant,
      'data-on': on,
      children: (
        <>
          <span className={styles.label}>{children}</span>
          {hasArrow && (
            <span className={styles.icon}>
              <Icon name="arrow-right" />
            </span>
          )}
        </>
      ),
    },
  });
}
