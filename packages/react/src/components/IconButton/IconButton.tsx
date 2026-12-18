import { Button as BaseButton } from '@base-ui/react/button';
import type { ComponentProps, ReactNode } from 'react';
import type { On } from '../../on';
import { join } from '../../utils';
import styles from './IconButton.module.css';

export type IconButtonVariant = 'action' | 'primary' | 'secondary' | 'tertiary' | 'destructive';
export type IconButtonSize = 'sm' | 'md' | 'lg';

export interface IconButtonProps extends Omit<
  ComponentProps<typeof BaseButton>,
  'className' | 'children' | 'aria-label'
> {
  /** What the button does, in words. It is the only name the button has. */
  'aria-label': string;
  /** The icon: an `Icon` of the set. */
  children: ReactNode;
  /** The same weights as `Button`. */
  variant?: IconButtonVariant;
  /** `lg` 56, `md` 44, `sm` 36: the same heights as `Button`. */
  size?: IconButtonSize;
  /** The layer the button sits on. `inverse` is a dark panel. */
  on?: On;
  className?: string;
}

/**
 * Anatomy: root > icon
 * Props as data attributes: data-variant, data-size, data-on.
 * State from Base UI: data-disabled; data-popup-open and aria-expanded when it is a menu trigger.
 * Focus: :focus-visible.
 */
export function IconButton({
  variant = 'primary',
  size = 'md',
  on = 'default',
  className,
  children,
  ...rest
}: IconButtonProps) {
  return (
    <BaseButton
      className={join(styles.root, className)}
      data-variant={variant}
      data-size={size}
      data-on={on}
      {...rest}
    >
      <span className={styles.icon}>{children}</span>
    </BaseButton>
  );
}
