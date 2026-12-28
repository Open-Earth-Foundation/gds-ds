import type { ComponentProps, ReactNode } from 'react';
import { join } from '../../utils';
import styles from './AppShell.module.css';

/*
 * The page frame: the tool ground, the top region (TopBar and Steps), the content pane, the footer.
 * The shell owns the ground and the places; the application passes what goes in them.
 *
 * Anatomy: root > top(TopBar, Steps?) + side-nav?(nav-group*, nav-item*) + main (the pane) + Footer?
 * Props as data attributes: data-sheen on the root, data-joins on main. State: data-current on the current nav item.
 */

type RootProps = Omit<ComponentProps<'div'>, 'className'> & {
  className?: string;
  /**
   * The soft light of the final screens over the tool ground. White text in the light corner drops
   * below 4.5:1 on every tool but Report, so it is off unless asked for.
   * @default false
   */
  sheen?: boolean;
};
const Root = ({ className, sheen = false, ...rest }: RootProps) => (
  <div className={join(styles.root, className)} data-sheen={sheen || undefined} {...rest} />
);

type TopProps = Omit<ComponentProps<'div'>, 'className'> & { className?: string };
/** The top region on the tool ground: `TopBar`, and `Steps` under it. */
const Top = ({ className, ...rest }: TopProps) => (
  <div className={join(styles.top, className)} {...rest} />
);

type TopBarProps = Omit<ComponentProps<'header'>, 'className'> & {
  className?: string;
  /** Logo and service name. */
  brand: ReactNode;
  /** Programme, organisation or city switcher. */
  switcher?: ReactNode;
  /** Right side: help, notifications, account. */
  actions?: ReactNode;
};
const TopBar = ({ className, brand, switcher, actions, ...rest }: TopBarProps) => (
  <header className={join(styles.topBar, className)} {...rest}>
    <div className={styles.brand}>{brand}</div>
    {switcher && <div className={styles.switcher}>{switcher}</div>}
    <div className={styles.spacer} />
    {actions && <div className={styles.actions}>{actions}</div>}
  </header>
);

type SideNavProps = Omit<ComponentProps<'nav'>, 'className'> & { className?: string };
const SideNav = ({ className, ...rest }: SideNavProps) => (
  <nav className={join(styles.sideNav, className)} aria-label="Main" {...rest} />
);

const NavGroup = ({
  className,
  ...rest
}: Omit<ComponentProps<'p'>, 'className'> & { className?: string }) => (
  <p className={join(styles.navGroup, className)} {...rest} />
);

type NavItemProps = Omit<ComponentProps<'a'>, 'className'> & {
  className?: string;
  icon?: ReactNode;
  current?: boolean;
  /** Journey step label, e.g. "1 of 4". */
  step?: ReactNode;
};
const NavItem = ({ className, icon, current, step, children, ...rest }: NavItemProps) => (
  <a
    className={join(styles.navItem, className)}
    data-current={current || undefined}
    aria-current={current ? 'page' : undefined}
    {...rest}
  >
    {icon && <span className={styles.navIcon}>{icon}</span>}
    <span className={styles.navLabel}>{children}</span>
    {step && <span className={styles.navStep}>{step}</span>}
  </a>
);

type MainProps = Omit<ComponentProps<'main'>, 'className'> & {
  className?: string;
  /**
   * The top corner the current step sits over, when it is the first (`start`) or the last (`end`)
   * step of the `Steps` row above. That corner is square, so the tab and the pane read as one shape.
   */
  joins?: 'start' | 'end';
};
/** The content pane: the light surface the page's content sits on. */
const Main = ({ className, joins, ...rest }: MainProps) => (
  <main className={join(styles.main, className)} data-joins={joins} {...rest} />
);

type BreadcrumbProps = Omit<ComponentProps<'nav'>, 'className'> & {
  className?: string;
  items: ReactNode[];
};
const Breadcrumb = ({ className, items, ...rest }: BreadcrumbProps) => (
  <nav className={join(styles.breadcrumb, className)} aria-label="Breadcrumb" {...rest}>
    <ol className={styles.breadcrumbList}>
      {items.map((item, i) => (
        <li
          key={i}
          className={styles.breadcrumbItem}
          aria-current={i === items.length - 1 ? 'page' : undefined}
        >
          {item}
        </li>
      ))}
    </ol>
  </nav>
);

type PageHeaderProps = Omit<ComponentProps<'div'>, 'className' | 'title'> & {
  className?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  actions?: ReactNode;
};
const PageHeader = ({ className, title, subtitle, actions, ...rest }: PageHeaderProps) => (
  <div className={join(styles.pageHeader, className)} {...rest}>
    <div>
      <h1 className={styles.pageTitle}>{title}</h1>
      {subtitle && <p className={styles.pageSubtitle}>{subtitle}</p>}
    </div>
    {actions && <div className={styles.pageActions}>{actions}</div>}
  </div>
);

/** The blank canvas state of a module slot. */
type EmptyProps = Omit<ComponentProps<'div'>, 'className' | 'title'> & {
  className?: string;
  title: ReactNode;
};
const Empty = ({ className, title, children, ...rest }: EmptyProps) => (
  <div className={join(styles.empty, className)} {...rest}>
    <p className={styles.emptyTitle}>{title}</p>
    {children && <div className={styles.emptyText}>{children}</div>}
  </div>
);

export const AppShell = {
  Root,
  Top,
  /** @deprecated Use the `TopBar` component inside `AppShell.Top`. This bar still works and sits on the tool ground. */
  TopBar,
  SideNav,
  NavGroup,
  NavItem,
  Main,
  /** @deprecated Use `context` of the `PageHeader` component. */
  Breadcrumb,
  /** @deprecated Use the `PageHeader` component. */
  PageHeader,
  Empty,
};
