import type { ComponentProps, ReactNode } from 'react';
import { join } from '../../utils';
import styles from './IconObject.module.css';

export type IconObjectSize = 'lg' | 'sm';
export type IconObjectStatus = 'default' | 'pending' | 'empty';

export interface IconObjectProps extends Omit<ComponentProps<'span'>, 'children'> {
  /** `lg` 28 with a 16 icon; `sm` 20 with a 14 icon. */
  size?: IconObjectSize;
  /**
   * `default` is the icon on a circle filled with the tool accent. `pending` is the icon in the tool
   * colour inside a dotted ring. `empty` is the dotted ring alone.
   */
  status?: IconObjectStatus;
  /** The icon, usually `<Icon />`. The circle sets its size and colour. Not shown when `empty`. */
  children?: ReactNode;
  /** Accessible name. Without it the circle is decoration and the text next to it tells the status. */
  label?: string;
}

/**
 * Anatomy: root (span) > the icon.
 * Props as data attributes: data-size, data-status.
 * The fill and the pending icon follow the tool of the region (`data-gds-tool` on an ancestor).
 */
export function IconObject({
  size = 'lg',
  status = 'default',
  label,
  className,
  children,
  ...rest
}: IconObjectProps) {
  return (
    <span
      {...(label ? { role: 'img', 'aria-label': label } : {})}
      {...rest}
      className={join(styles.root, className)}
      data-size={size}
      data-status={status}
    >
      {status === 'empty' ? null : children}
    </span>
  );
}
