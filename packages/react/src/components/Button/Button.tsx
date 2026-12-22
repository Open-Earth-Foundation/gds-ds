import { Button as BaseButton } from '@base-ui/react/button';
import type { ComponentProps, ReactNode } from 'react';
import type { On } from '../../on';
import { join } from '../../utils';
import { Icon } from '../Icon/Icon';
import styles from './Button.module.css';

export type ButtonVariant = 'action' | 'primary' | 'secondary' | 'tertiary' | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'lg';
/** @deprecated Use `tertiary`. `ghost` still works and renders as `tertiary`. */
export type ButtonVariantDeprecated = 'ghost';

export interface ButtonProps extends Omit<ComponentProps<typeof BaseButton>, 'className'> {
  /**
   * The weight of the action. `primary` (black) is the main next step. `action` (yellow) resolves
   * something that needs you: at most one per view. `secondary` (outline) is an alternative.
   * `tertiary` (text) is navigation. `destructive` removes data. `ghost` is deprecated: use `tertiary`.
   */
  variant?: ButtonVariant | ButtonVariantDeprecated;
  /** `lg` 56 at page level, `md` 44 in cards, `sm` 36 inline in tables and lists. */
  size?: ButtonSize;
  /** The layer the button sits on. `inverse` is a dark panel. */
  on?: On;
  /** Icon before the label. */
  iconStart?: ReactNode;
  /** Icon after the label. */
  iconEnd?: ReactNode;
  /** The arrow of the Figma component, after the label (`right`) or before it (`left`). */
  arrow?: 'left' | 'right';
  /** The button opens a menu: a chevron after the label. It turns and the ring shows while the menu is open. */
  dropdown?: boolean;
  /** @deprecated Use `IconButton`. Still works: a square button whose child is the icon; `aria-label` is required. */
  iconOnly?: boolean;
  className?: string;
}

/**
 * Anatomy: root > icon? + label + (icon | chevron)?
 * Props as data attributes: data-variant, data-size, data-on, data-dropdown, data-icon-only.
 * State from Base UI: data-disabled; data-popup-open and aria-expanded when it is a menu trigger.
 * Focus: :focus-visible.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  on = 'default',
  iconStart,
  iconEnd,
  arrow,
  dropdown = false,
  iconOnly = false,
  className,
  children,
  ...rest
}: ButtonProps) {
  const start = iconStart ?? (arrow === 'left' ? <Icon name="arrow-left" /> : null);
  const end = iconEnd ?? (arrow === 'right' ? <Icon name="arrow-right" /> : null);
  return (
    <BaseButton
      className={join(styles.root, className)}
      data-variant={variant === 'ghost' ? 'tertiary' : variant}
      data-size={size}
      data-on={on}
      data-dropdown={dropdown || undefined}
      data-icon-only={iconOnly || undefined}
      {...rest}
    >
      {start && <span className={styles.icon}>{start}</span>}
      {iconOnly ? (
        <span className={styles.icon}>{children}</span>
      ) : (
        <span className={styles.label}>{children}</span>
      )}
      {dropdown ? (
        <span className={join(styles.icon, styles.chevron)}>
          <Icon name="chevron-down" />
        </span>
      ) : (
        end && <span className={styles.icon}>{end}</span>
      )}
    </BaseButton>
  );
}
