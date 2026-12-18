import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import type { ComponentProps, ReactNode } from 'react';
import type { Tool } from '@open-earth-foundation/gds-tokens';
import type { On } from '../../on';
import { join } from '../../utils';
import { Icon } from '../Icon/Icon';
import { ToolIcon } from '../ToolIcon/ToolIcon';
import styles from './Dialog.module.css';

/**
 * The width. `modal-sm` 520 and `modal-lg` 1040 are modals; `dialog-sm` 320 and `dialog-md` 400
 * are small dialogs, with tighter padding and a label for a title.
 */
export type DialogSize = 'modal-sm' | 'modal-lg' | 'dialog-sm' | 'dialog-md';

function CloseButton({ on, compact, label }: { on: On; compact?: boolean; label: string }) {
  return (
    <BaseDialog.Close
      className={styles.close}
      aria-label={label}
      data-on={on}
      data-compact={compact || undefined}
    >
      <Icon name="close" size={compact ? 'sm' : 'md'} />
    </BaseDialog.Close>
  );
}

export type DialogPopupProps = Omit<
  ComponentProps<typeof BaseDialog.Popup>,
  'className' | 'title'
> & {
  className?: string;
  /** The name of the dialog. Asks the question or names the task. */
  title: ReactNode;
  description?: ReactNode;
  /** The top band: a `Dialog.Header`. It carries the close button, so the corner one is left out. */
  header?: ReactNode;
  /** Buttons. In a modal they sit at the end, main action last; in a small dialog at the start. */
  footer?: ReactNode;
  size?: DialogSize;
  /** The layer the dialog is. `inverse` is a dark dialog. */
  on?: On;
  /** Hide the corner close button. Keep a `Dialog.Close` in the footer then. */
  hideClose?: boolean;
  /** Accessible name of the corner close button. */
  closeLabel?: string;
};

function Popup({
  className,
  title,
  description,
  header,
  footer,
  size = 'modal-sm',
  on = 'default',
  hideClose,
  closeLabel = 'Close',
  children,
  ...rest
}: DialogPopupProps) {
  const small = size === 'dialog-sm' || size === 'dialog-md';
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className={styles.backdrop} />
      <BaseDialog.Popup
        {...rest}
        className={join(styles.root, className)}
        data-size={size}
        data-on={on}
      >
        {header}
        <div className={styles.content}>
          <div className={styles.header}>
            <BaseDialog.Title className={styles.title}>{title}</BaseDialog.Title>
            {!hideClose && !header && <CloseButton on={on} compact={small} label={closeLabel} />}
          </div>
          {description && (
            <BaseDialog.Description className={styles.description}>
              {description}
            </BaseDialog.Description>
          )}
          {children && <div className={styles.body}>{children}</div>}
          {footer && <div className={styles.footer}>{footer}</div>}
        </div>
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  );
}

export type DialogHeaderProps = Omit<ComponentProps<'div'>, 'className' | 'children'> & {
  className?: string;
  /** The name of the app the dialog belongs to. */
  app: ReactNode;
  /** One line that says where the reader is. */
  context?: ReactNode;
  /** A short label at the end: the kind of content. */
  meta?: ReactNode;
  /** The tool whose symbol leads the band. Without it there is no symbol. */
  tool?: Tool;
  /** The layer the band is. `inverse` is a dark band. */
  on?: On;
  /** The close button. Pass `false` to leave it out. */
  close?: boolean;
  /** Accessible name of the close button. */
  closeLabel?: string;
};

/**
 * The Figma "Dialog header": the top band of a full dialog.
 * Anatomy: band > tool icon? + app + info(context?, meta?) + close?
 * Props as data attributes: data-on.
 */
function Header({
  className,
  app,
  context,
  meta,
  tool,
  on = 'default',
  close = true,
  closeLabel = 'Close',
  ...rest
}: DialogHeaderProps) {
  return (
    <div {...rest} className={join(styles.band, className)} data-on={on}>
      {tool && <ToolIcon tool={tool} tone={on === 'inverse' ? 'light' : 'dark'} />}
      <p className={styles.app}>{app}</p>
      <div className={styles.info}>
        {context && <p className={styles.context}>{context}</p>}
        {meta && <p className={styles.meta}>{meta}</p>}
      </div>
      {close && <CloseButton on={on} label={closeLabel} />}
    </div>
  );
}

/**
 * Anatomy: Root > Trigger + Popup(backdrop, root(band?, content(header(title, close?), description?, body?, footer?)))
 * Props as data attributes: data-size, data-on on the popup; data-on on the band.
 * State from Base UI: data-open / data-closed on popup and backdrop, data-popup-open on the trigger.
 * Root, Trigger and Close are Base UI's; Trigger composes any element through `render`.
 */
export const Dialog = {
  Root: BaseDialog.Root,
  Trigger: BaseDialog.Trigger,
  Close: BaseDialog.Close,
  Popup,
  Header,
};
