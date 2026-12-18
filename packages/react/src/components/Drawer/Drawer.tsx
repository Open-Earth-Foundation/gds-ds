import { Drawer as BaseDrawer } from '@base-ui/react/drawer';
import { createContext, useContext } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { CloseIcon } from '../../icons';
import { join } from '../../utils';
import styles from './Drawer.module.css';

/** The edge the drawer slides in from: `end` is the right in left-to-right pages. */
export type DrawerSide = 'start' | 'end';

const SideContext = createContext<DrawerSide>('end');

type RootProps = Omit<ComponentProps<typeof BaseDrawer.Root>, 'swipeDirection'> & {
  /** Default `end`. Swiping towards that edge closes it. */
  side?: DrawerSide;
};

function Root({ side = 'end', ...rest }: RootProps) {
  return (
    <SideContext.Provider value={side}>
      <BaseDrawer.Root swipeDirection={side === 'start' ? 'left' : 'right'} {...rest} />
    </SideContext.Provider>
  );
}

type PopupProps = Omit<ComponentProps<typeof BaseDrawer.Popup>, 'className' | 'title'> & {
  className?: string;
  title: ReactNode;
  description?: ReactNode;
  /** Buttons, right-aligned and pinned to the bottom. Put the primary action last. */
  footer?: ReactNode;
  /** Hide the corner close button (keep a Close in the footer then). */
  hideClose?: boolean;
  /** Accessible name of the close button, e.g. a translation of "Close". */
  closeLabel?: string;
};

function Popup({
  className,
  title,
  description,
  footer,
  hideClose,
  closeLabel = 'Close',
  children,
  ...rest
}: PopupProps) {
  const side = useContext(SideContext);
  return (
    <BaseDrawer.Portal>
      <BaseDrawer.Backdrop className={styles.backdrop} />
      <BaseDrawer.Viewport className={styles.viewport}>
        <BaseDrawer.Popup className={join(styles.root, className)} data-side={side} {...rest}>
          <header className={styles.header}>
            <div className={styles.heading}>
              <BaseDrawer.Title className={styles.title}>{title}</BaseDrawer.Title>
              {description && (
                <BaseDrawer.Description className={styles.description}>
                  {description}
                </BaseDrawer.Description>
              )}
            </div>
            {!hideClose && (
              <BaseDrawer.Close className={styles.close} aria-label={closeLabel}>
                <CloseIcon />
              </BaseDrawer.Close>
            )}
          </header>
          {children && <BaseDrawer.Content className={styles.body}>{children}</BaseDrawer.Content>}
          {footer && <footer className={styles.footer}>{footer}</footer>}
        </BaseDrawer.Popup>
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  );
}

/**
 * Anatomy: Root > Trigger + Popup(backdrop, viewport > popup[data-side](header(heading(title,
 * description?), close), body?, footer?))
 * State from Base UI: data-open / data-closed, data-starting-style / data-ending-style,
 * data-swiping on the popup; data-popup-open on the trigger. Root, Trigger and Close are Base UI's;
 * Trigger composes any element through `render`.
 * A side panel: contents, filters, details. For a decision that blocks the page, use Dialog.
 */
export const Drawer = {
  Root,
  Trigger: BaseDrawer.Trigger,
  Close: BaseDrawer.Close,
  Popup,
};
export type { RootProps as DrawerProps, PopupProps as DrawerPopupProps };
