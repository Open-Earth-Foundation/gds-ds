import { Popover as BasePopover } from '@base-ui/react/popover';
import type { ComponentProps, ReactNode } from 'react';
import type { On } from '../../on';
import { join } from '../../utils';
import { Icon } from '../Icon/Icon';
import styles from './Popover.module.css';

/** The width: `sm` 320, `md` 400. */
export type PopoverSize = 'sm' | 'md';

type PositionerProps = ComponentProps<typeof BasePopover.Positioner>;

export type PopoverPopupProps = Omit<
  ComponentProps<typeof BasePopover.Popup>,
  'className' | 'title'
> & {
  className?: string;
  /** A short label that names the popover. Without it, give the popup an `aria-label`. */
  title?: ReactNode;
  /** A quiet line under the actions: where a figure comes from, what happens next. */
  footnote?: ReactNode;
  /** Buttons, main action first. Use small buttons; wrap one in `Popover.Close` to close with it. */
  actions?: ReactNode;
  size?: PopoverSize;
  /** The layer the popover is. `inverse` is a dark popover. */
  on?: On;
  /** Show the close mark in the header. Use it when the popover has no Cancel. */
  close?: boolean;
  /** Accessible name of the close mark. */
  closeLabel?: string;
  /** The side of the trigger the popover opens on. It moves to the other side when there is no room. */
  side?: PositionerProps['side'];
  /** How the popover lines up with the trigger along that side. */
  align?: PositionerProps['align'];
};

/**
 * The Figma "Popover": the floating surface. Portal, positioner and popup in one.
 * Anatomy: positioner > root(header?(title?, close?), body?, actions?, footnote?)
 * Props as data attributes: data-size, data-on.
 */
function Popup({
  className,
  title,
  footnote,
  actions,
  size = 'sm',
  on = 'default',
  close = false,
  closeLabel = 'Close',
  side = 'bottom',
  align = 'start',
  children,
  ...rest
}: PopoverPopupProps) {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner className={styles.positioner} side={side} align={align}>
        <BasePopover.Popup
          {...rest}
          className={join(styles.root, className)}
          data-size={size}
          data-on={on}
        >
          {(title || close) && (
            <div className={styles.header}>
              {title && <BasePopover.Title className={styles.title}>{title}</BasePopover.Title>}
              {close && (
                <BasePopover.Close className={styles.close} aria-label={closeLabel}>
                  <Icon name="close" size="sm" />
                </BasePopover.Close>
              )}
            </div>
          )}
          {children && <div className={styles.body}>{children}</div>}
          {actions && <div className={styles.actions}>{actions}</div>}
          {footnote && <p className={styles.footnote}>{footnote}</p>}
        </BasePopover.Popup>
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
}

/**
 * Anatomy: Root > Trigger + Popup(positioner > root(header?(title?, close?), body?, actions?, footnote?))
 * Props as data attributes: data-size, data-on on the popup.
 * State from Base UI: data-popup-open on the trigger; data-open, data-closed, data-side, data-align on
 * the popup.
 * Root, Trigger and Close are Base UI's; Trigger and Close compose any element through `render`.
 */
export const Popover = {
  Root: BasePopover.Root,
  Trigger: BasePopover.Trigger,
  Close: BasePopover.Close,
  Popup,
};
