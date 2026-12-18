import type { ComponentProps, ReactNode } from 'react';
import { CriticalIcon, GoodIcon, InfoIcon, WarningIcon } from '../../icons';
import { join } from '../../utils';
import styles from './Alert.module.css';

export type AlertKind = 'info' | 'good' | 'warning' | 'critical';
export type AlertSize = 'regular' | 'small';

export interface AlertProps extends Omit<ComponentProps<'div'>, 'title' | 'className'> {
  /** The status. It sets the colour, the icon and the role. */
  kind?: AlertKind;
  /** What happened, in a few words. */
  title: ReactNode;
  /** A button or link that resolves the alert. */
  action?: ReactNode;
  /** The sizes of the Banner: `small` inside a card, a form or a pane, and the size alerts had in 0.1.2; `regular` for the page. */
  size?: AlertSize;
  className?: string;
}

const icons = { info: InfoIcon, good: GoodIcon, warning: WarningIcon, critical: CriticalIcon };

/**
 * Anatomy: root[role=status|alert] > icon + body(title, text?) + action?
 * Props as data attributes: data-kind, data-size.
 * The Banner's sibling: the same shape, in the colours of a status.
 */
export function Alert({
  kind = 'info',
  title,
  action,
  size = 'small',
  className,
  children,
  ...rest
}: AlertProps) {
  const Icon = icons[kind];
  return (
    <div
      className={join(styles.root, className)}
      data-kind={kind}
      data-size={size}
      role={kind === 'critical' ? 'alert' : 'status'}
      {...rest}
    >
      <span className={styles.icon}>
        <Icon />
      </span>
      <div className={styles.body}>
        <p className={styles.title}>{title}</p>
        {children != null && children !== false ? (
          <div className={styles.text}>{children}</div>
        ) : null}
      </div>
      {action != null && action !== false ? <div className={styles.action}>{action}</div> : null}
    </div>
  );
}
