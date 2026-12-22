import { useRender } from '@base-ui/react/use-render';
import { toolNames } from '@open-earth-foundation/gds-tokens';
import type { Tool } from '@open-earth-foundation/gds-tokens';
import { isValidElement } from 'react';
import type { ComponentPropsWithoutRef, ReactElement, ReactNode } from 'react';
import { join, useCurrentStepInView } from '../../utils';
import { ToolIcon } from '../ToolIcon/ToolIcon';
import styles from './CompactHeader.module.css';

export interface CompactHeaderAccount {
  /** The name of the person signed in. It names the avatar. */
  name: string;
  /** Their initials. Two letters. */
  initials: ReactNode;
  /** Where the account lives. With it the avatar is a link. */
  href?: string;
}

export interface CompactHeaderProps extends ComponentPropsWithoutRef<'header'> {
  /** `CompactHeader.Segment` elements: the same steps, in the same order, as the `Steps` row this bar replaces. */
  children: ReactNode;
  /** The tool the bar belongs to, for the symbol. */
  tool: Tool;
  /** The tool's name. Without it, the name in `toolNames`. */
  toolName?: ReactNode;
  /** Where the tool's symbol and name lead. With it they are a link. */
  homeHref?: string;
  /** The name of the step navigation. Give it the name the `Steps` row has. */
  navLabel?: string;
  /** The tool switcher: `<ToolSwitcher …/>`. The bar draws it as a round button with the grid icon only. */
  toolSwitcher?: ReactNode;
  /** The person signed in: an avatar with their initials. Pass an element to use your own control. */
  account?: CompactHeaderAccount | ReactElement;
}

export interface CompactHeaderSegmentProps extends Omit<ComponentPropsWithoutRef<'a'>, 'children'> {
  /** The label: the name of the page. One line; it is cut with an ellipsis when the segment is narrow. */
  children: ReactNode;
  /** The page the user is on. */
  current?: boolean;
  /** Renders the segment as another element, for example a router link. It receives the props and the content. */
  render?: useRender.RenderProp;
}

/**
 * Anatomy: root (header) > brand(ToolIcon, name) + nav > list (ol) > item (li)* > segment (a) > label
 * + utils(the tool switcher?, avatar?).
 * The slim form of TopBar and Steps in one bar. It is the bar only: the application decides when it shows.
 * The steps are pages, so this is navigation: links in a list, the current one with aria-current="step".
 */
function CompactHeaderRoot({
  children,
  tool,
  toolName,
  homeHref,
  navLabel = 'Steps',
  toolSwitcher,
  account,
  className,
  ...rest
}: CompactHeaderProps) {
  const list = useCurrentStepInView<HTMLOListElement>();
  const brand = (
    <>
      <ToolIcon tool={tool} tone="light" size="sm" />
      <span className={styles.name}>{toolName ?? toolNames[tool]}</span>
    </>
  );
  return (
    <header {...rest} className={join(styles.root, className)}>
      {homeHref ? (
        <a className={styles.brand} href={homeHref}>
          {brand}
        </a>
      ) : (
        <div className={styles.brand}>{brand}</div>
      )}
      <nav className={styles.nav} aria-label={navLabel}>
        <ol ref={list} className={styles.list}>
          {children}
        </ol>
      </nav>
      {(toolSwitcher || account) && (
        <div className={styles.utils}>
          {toolSwitcher && <div className={styles.switcher}>{toolSwitcher}</div>}
          {account && (isValidElement(account) ? account : <Avatar {...account} />)}
        </div>
      )}
    </header>
  );
}

function Avatar({ name, initials, href }: CompactHeaderAccount) {
  return href ? (
    <a className={styles.avatar} href={href} aria-label={name}>
      {initials}
    </a>
  ) : (
    <span className={styles.avatar} role="img" aria-label={name}>
      {initials}
    </span>
  );
}

/**
 * Figma "Compact header / Segment". Props as data attributes on the segment: data-current.
 * Hover and focus are CSS.
 */
function Segment({
  children,
  current = false,
  render,
  className,
  ...rest
}: CompactHeaderSegmentProps) {
  const segment = useRender({
    render,
    defaultTagName: 'a',
    props: {
      ...rest,
      className: join(styles.segment, className),
      'aria-current': current ? 'step' : undefined,
      'data-current': current ? '' : undefined,
      children: <span className={styles.label}>{children}</span>,
    },
  });
  return <li className={styles.item}>{segment}</li>;
}

export const CompactHeader = Object.assign(CompactHeaderRoot, { Segment });
