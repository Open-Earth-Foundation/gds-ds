import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { toolNames } from '@open-earth-foundation/gds-tokens';
import type { Tool } from '@open-earth-foundation/gds-tokens';
import { useId, useRef } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { join } from '../../utils';
import { Icon } from '../Icon/Icon';
import { IconButton } from '../IconButton/IconButton';
import { ToolIcon } from '../ToolIcon/ToolIcon';
import type { ToolSwitcherHome, ToolSwitcherItem, ToolSwitcherProps } from './ToolSwitcher';
import styles from './ToolSwitcher.module.css';

const HOME = 'digital-service';

/** Props of the list's trigger that the trigger of a dialog has no use for. */
const LIST_ONLY = ['openOnHover', 'delay', 'closeDelay', 'handle', 'payload'];
const buttonProps = (props: object): ComponentProps<'button'> =>
  Object.fromEntries(Object.entries(props).filter(([key]) => !LIST_ONLY.includes(key)));

/**
 * Anatomy: root (Trigger: icon + label + chevron) + Portal > backdrop + panel (Popup) >
 * head(heading(context?, title), close) + nav(cards > entry* > card[data-current](top(tile > ToolIcon, status?),
 * card-label, description?), home?(home-icon, home-text(card-label, description?))).
 * State from Base UI: data-popup-open on the root (Figma State=Open); data-open and data-closed on the
 * backdrop and the panel.
 * Props as data attributes: data-tool and data-compact on the root; data-tool and data-current on a card.
 * The pill sits on the tool ground. The panel is a dialog on the inverse layer; each tile takes the ground
 * of its own tool.
 */
export function ToolSwitcherPanel({
  tool,
  tools = [],
  home,
  onToolChange,
  'aria-label': ariaLabel,
  heading = 'Your apps',
  context,
  closeLabel = 'Close',
  compact = false,
  open,
  defaultOpen,
  onOpenChange,
  className,
  ...rest
}: Omit<ToolSwitcherProps, 'view'>) {
  const id = useId();
  const actions = useRef<BaseDialog.Root.Actions | null>(null);
  const name = (item: ToolSwitcherItem) => item.label ?? toolNames[item.tool];
  const current = tools.find((item) => item.tool === tool);
  const currentName = current ? name(current) : toolNames[tool];
  const cards = tools.filter((item) => item.tool !== HOME);
  const homeItem = tools.find((item) => item.tool === HOME);
  const homeRow: ToolSwitcherHome | undefined = home ?? homeItem;

  /** A link closes the panel and lets the browser go; anything else is a button that reports the tool. */
  const entry = (
    target: Tool,
    href: string | undefined,
    props: { className?: string; children: ReactNode } & Record<
      `aria-${string}`,
      string | undefined
    >,
  ) => {
    const isCurrent = target === tool;
    const shared = {
      ...props,
      'data-tool': target,
      'data-current': isCurrent ? '' : undefined,
    };
    return href ? (
      <a
        {...shared}
        href={href}
        aria-current={isCurrent ? 'page' : undefined}
        onClick={(event) => {
          // A new tab or window leaves this page, and its panel, as they are.
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          actions.current?.close();
        }}
      />
    ) : (
      <BaseDialog.Close
        {...shared}
        aria-current={isCurrent ? 'true' : undefined}
        onClick={() => {
          if (!isCurrent) onToolChange?.(target);
        }}
      />
    );
  };

  return (
    <BaseDialog.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(next, details) =>
        // The same event details as the list, with the reasons of a dialog.
        onOpenChange?.(next, details as Parameters<typeof onOpenChange>[1])
      }
      actionsRef={actions}
    >
      <BaseDialog.Trigger
        {...buttonProps(rest)}
        className={join(styles.root, className)}
        aria-label={`${ariaLabel}: ${currentName}`}
        data-tool={tool}
        data-compact={compact ? '' : undefined}
      >
        <span className={styles.icon}>
          <Icon name="grid" />
        </span>
        {!compact && (
          <>
            <span className={styles.label}>{currentName}</span>
            <span className={styles.chevron}>
              <Icon name="chevron-down" />
            </span>
          </>
        )}
      </BaseDialog.Trigger>
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className={styles.backdrop} />
        <BaseDialog.Popup className={styles.panel}>
          <div className={styles.head}>
            <div className={styles.heading}>
              {context && <p className={styles.context}>{context}</p>}
              <BaseDialog.Title className={styles.title}>{heading}</BaseDialog.Title>
            </div>
            <BaseDialog.Close
              render={
                <IconButton aria-label={closeLabel} variant="secondary" on="inverse">
                  <Icon name="close" />
                </IconButton>
              }
            />
          </div>
          <nav className={styles.nav} aria-label={ariaLabel}>
            <ul className={styles.cards}>
              {cards.map((item) => {
                const part = (key: string) => `${id}-${item.tool}-${key}`;
                const described = [
                  item.status != null && part('status'),
                  item.description != null && part('description'),
                ].filter(Boolean);
                return (
                  <li key={item.tool} className={styles.entry}>
                    {entry(item.tool, item.href, {
                      className: styles.card,
                      // The status stands before the name on screen; the name comes first when read out.
                      'aria-labelledby': part('name'),
                      'aria-describedby': described.length ? described.join(' ') : undefined,
                      children: (
                        <>
                          <span className={styles.top}>
                            <span className={styles.tile} data-gds-tool={item.tool}>
                              <ToolIcon tool={item.tool} tone="light" />
                            </span>
                            {item.status != null && (
                              <span id={part('status')} className={styles.status}>
                                {item.status}
                              </span>
                            )}
                          </span>
                          <span id={part('name')} className={styles.cardLabel}>
                            {name(item)}
                          </span>
                          {item.description != null && (
                            <span id={part('description')} className={styles.description}>
                              {item.description}
                            </span>
                          )}
                        </>
                      ),
                    })}
                  </li>
                );
              })}
            </ul>
            {homeRow && (
              <div className={styles.foot}>
                {entry(HOME, homeRow.href, {
                  className: styles.home,
                  children: (
                    <>
                      <Icon name="home" className={styles.homeIcon} />
                      <span className={styles.homeText}>
                        <span className={styles.cardLabel}>{homeRow.label ?? toolNames[HOME]}</span>
                        {homeRow.description != null && (
                          <span className={styles.description}>{homeRow.description}</span>
                        )}
                      </span>
                    </>
                  ),
                })}
              </div>
            )}
          </nav>
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
