import type { ComponentProps, ReactNode } from 'react';
import { join } from '../../utils';
import { Logo } from '../Logo/Logo';
import styles from './Footer.module.css';

export interface FooterLink {
  /** The link text. */
  label: string;
  /** Where it leads. */
  href: string;
}

export interface FooterProps extends Omit<ComponentProps<'footer'>, 'className'> {
  /** The brand at the start of the top row. Without it, the small logo. */
  brand?: ReactNode;
  /** The links of the footer, in order. */
  links?: FooterLink[];
  /** The name of the navigation that holds the links, for assistive technology. */
  navLabel?: string;
  /** The copyright line. A line break in a string is kept. */
  copyright?: ReactNode;
  /** Your own links, in place of `links`: router links, for example. They sit in the navigation. */
  children?: ReactNode;
  className?: string;
}

/**
 * Anatomy: root (footer) > top (brand + nav (list > item* > link, or children)) + copyright?.
 * The footer sits on the tool ground and reads its text colour. It paints no ground of its own.
 */
export function Footer({
  brand = <Logo size="s" />,
  links,
  navLabel = 'Footer',
  copyright,
  children,
  className,
  ...rest
}: FooterProps) {
  const hasLinks = Boolean(children) || Boolean(links?.length);
  return (
    <footer {...rest} className={join(styles.root, className)}>
      <div className={styles.top}>
        <div className={styles.brand}>{brand}</div>
        {hasLinks && (
          <nav className={styles.nav} aria-label={navLabel}>
            {children ?? (
              <ul className={styles.list}>
                {links!.map((link) => (
                  <li key={link.href} className={styles.item}>
                    <a className={styles.link} href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </nav>
        )}
      </div>
      {copyright && <p className={styles.copyright}>{copyright}</p>}
    </footer>
  );
}
