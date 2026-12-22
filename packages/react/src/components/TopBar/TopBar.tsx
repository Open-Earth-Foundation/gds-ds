import { useRender } from '@base-ui/react/use-render';
import { toolNames } from '@open-earth-foundation/gds-tokens';
import type { Tool } from '@open-earth-foundation/gds-tokens';
import { isValidElement } from 'react';
import type { ComponentPropsWithoutRef, ReactElement, ReactNode } from 'react';
import { join } from '../../utils';
import { Icon } from '../Icon/Icon';
import { Logo } from '../Logo/Logo';
import { ToolIcon } from '../ToolIcon/ToolIcon';
import styles from './TopBar.module.css';

export type TopBarType = 'tool' | 'digital-service';

export interface TopBarLink {
  label: ReactNode;
  href: string;
}

export interface TopBarAccount {
  /** The name of the person signed in. */
  name: ReactNode;
  /** Their initials, for the avatar. Two letters. */
  initials: ReactNode;
  /** Where the account lives. With it the name and the avatar are one link. */
  href?: string;
}

export interface TopBarProps extends Omit<ComponentPropsWithoutRef<'header'>, 'children'> {
  /**
   * `tool` is the bar of a tool: the context at the start and the tool's lockup in the centre.
   * `digital-service` is the service's own bar: the logo at the start and no lockup.
   */
  type?: TopBarType;
  /** The tool the bar belongs to, for the symbol in the centre. Needed when `type` is `tool`. */
  tool?: Tool;
  /** The tool's name in the lockup. Without it, the name in `toolNames`. */
  toolName?: ReactNode;
  /** The line under the tool's name. */
  tagline?: ReactNode;
  /** Where the lockup of a tool, or the logo of the service, leads. With it they are a link. */
  homeHref?: string;
  /** The start of the bar, in place of the context (`tool`) or the logo (`digital-service`): a back link, for example. */
  start?: ReactNode;
  /** Where you are: `<TopBar.Context …/>`. Shown at the start of a `tool` bar. */
  context?: ReactNode;
  /** The tool switcher: `<ToolSwitcher …/>`. */
  toolSwitcher?: ReactNode;
  /** Links at the end of the bar, before the tool switcher. Figma draws them on the public bar. */
  links?: TopBarLink[];
  /** The name of the navigation that holds `links`. */
  navLabel?: string;
  /**
   * The person signed in: their name and an avatar with their initials. Pass an element to use your own
   * control, for example the trigger of an account menu. With it the bar is the signed-in bar.
   */
  account?: TopBarAccount | ReactElement;
  /** What the public bar ends with: the sign-in button. Shown when there is no `account`. */
  signIn?: ReactNode;
}

export interface TopBarContextProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  /** The city, in the serif. */
  city: ReactNode;
  /** The first line beside the city: "2027 report". */
  line1?: ReactNode;
  /** The second line: "Open until 30 May". */
  line2?: ReactNode;
  /** The state of the thing you are in: "Working". Not drawn in Figma: it is a third line. */
  status?: ReactNode;
}

export interface TopBarBackLinkProps extends Omit<ComponentPropsWithoutRef<'a'>, 'children'> {
  /** Where the link goes back to: "All cities". */
  children: ReactNode;
  /** Renders the link as another element, for example a router link. */
  render?: useRender.RenderProp;
}

export interface TopBarAvatarProps extends Omit<ComponentPropsWithoutRef<'span'>, 'children'> {
  /** The initials. Two letters. */
  children: ReactNode;
  /** The person's name, when it is not written beside the avatar. Makes the avatar an image with that name. */
  label?: string;
}

/**
 * Anatomy: root (header) > start(context | logo | your own) + centre?(lockup: ToolIcon + words(name, tagline))
 * + end(nav?(list > item* > link), the tool switcher?, account(name, avatar) | sign-in?).
 * Props as data attributes: data-type; data-access is `signed-in` when `account` is given, `public` otherwise.
 * The bar paints no ground: it sits on the tool ground and takes the text colour of that ground.
 */
function TopBarRoot({
  type = 'tool',
  tool,
  toolName,
  tagline = 'part of Digital Service',
  homeHref,
  start,
  context,
  toolSwitcher,
  links,
  navLabel = 'Service',
  account,
  signIn,
  className,
  ...rest
}: TopBarProps) {
  const isTool = type === 'tool';
  const logo = homeHref ? (
    <a className={styles.home} href={homeHref}>
      <Logo size="m" />
    </a>
  ) : (
    <Logo size="m" />
  );
  const lockupContent = isTool && tool && (
    <>
      <ToolIcon tool={tool} tone="light" />
      <span className={styles.words}>
        <span className={styles.name}>{toolName ?? toolNames[tool]}</span>
        {tagline && <span className={styles.tagline}>{tagline}</span>}
      </span>
    </>
  );

  return (
    <header
      {...rest}
      className={join(styles.root, className)}
      data-type={type}
      data-access={account ? 'signed-in' : 'public'}
    >
      <div className={styles.start}>{start ?? (isTool ? context : logo)}</div>
      {lockupContent && (
        <div className={styles.centre}>
          {homeHref ? (
            <a className={join(styles.lockup, styles.home)} href={homeHref}>
              {lockupContent}
            </a>
          ) : (
            <div className={styles.lockup}>{lockupContent}</div>
          )}
        </div>
      )}
      <div className={styles.end}>
        {links && links.length > 0 && (
          <nav className={styles.nav} aria-label={navLabel}>
            <ul className={styles.list}>
              {links.map((link) => (
                <li key={link.href} className={styles.item}>
                  <a className={styles.link} href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {toolSwitcher}
        {account ? isValidElement(account) ? account : <Account {...account} /> : signIn}
      </div>
    </header>
  );
}

function Account({ name, initials, href }: TopBarAccount) {
  const content = (
    <>
      <span className={styles.accountName}>{name}</span>
      <Avatar aria-hidden>{initials}</Avatar>
    </>
  );
  return href ? (
    <a className={styles.account} href={href}>
      {content}
    </a>
  ) : (
    <div className={styles.account}>{content}</div>
  );
}

/** Figma "Top bar / Context". Anatomy: context > city + meta(line*). */
function Context({ city, line1, line2, status, className, ...rest }: TopBarContextProps) {
  const hasMeta = line1 != null || line2 != null || status != null;
  return (
    <div {...rest} className={join(styles.context, className)}>
      <p className={styles.city}>{city}</p>
      {hasMeta && (
        <div className={styles.meta}>
          {line1 != null && <p className={styles.line}>{line1}</p>}
          {line2 != null && <p className={styles.line}>{line2}</p>}
          {status != null && <p className={styles.line}>{status}</p>}
        </div>
      )}
    </div>
  );
}

/** Not in Figma as a layer: Figma has the text "Back link" only. Anatomy: back-link (a) > arrow + label. */
function BackLink({ children, render, className, ...rest }: TopBarBackLinkProps) {
  return useRender({
    render,
    defaultTagName: 'a',
    props: {
      ...rest,
      className: join(styles.backLink, className),
      children: (
        <>
          <Icon name="arrow-left" />
          <span>{children}</span>
        </>
      ),
    },
  });
}

/** The round mark with the initials. */
function Avatar({ children, label, className, ...rest }: TopBarAvatarProps) {
  return (
    <span
      {...(label ? { role: 'img', 'aria-label': label } : {})}
      {...rest}
      className={join(styles.avatar, className)}
    >
      {children}
    </span>
  );
}

export const TopBar = Object.assign(TopBarRoot, { Context, BackLink, Avatar });
