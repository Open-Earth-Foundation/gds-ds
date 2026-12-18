import type { ReactNode } from 'react';
import { join } from '../../utils';
import { Icon } from '../Icon/Icon';
import styles from './Citation.module.css';

export interface CitationProps {
  /** The document, e.g. "Climate Action Plan 2020". Long labels end in an ellipsis. */
  label: string;
  /** First page cited. */
  page?: number | null;
  /** Last page, for a range. Ignored when it equals `page`. */
  pageEnd?: number | null;
  /** Replaces the default "p. 12" or "p. 12–14", for translation. */
  pages?: ReactNode;
  /** Makes the citation a link to the document. */
  href?: string;
  /** Makes the citation a button, e.g. to open the document in a side panel. */
  onClick?: () => void;
  className?: string;
}

/** "p. 12", "p. 12–14", or nothing without a page. */
export function formatPages(page?: number | null, pageEnd?: number | null): string | undefined {
  if (page == null) return undefined;
  return pageEnd != null && pageEnd !== page ? `p. ${page}–${pageEnd}` : `p. ${page}`;
}

/**
 * Anatomy: root(span | a | button)[data-interactive] > icon + label + pages?
 * Props match the CRVA contract's Citation (`label`, `page`, `pageEnd`), so a citation from the
 * API spreads straight in: <Citation {...citation} />.
 * Not in Figma. A chip in the shape of Tag on the surface of Card; as a link or a button its label
 * takes the underline of Link.
 */
export function Citation({ label, page, pageEnd, pages, href, onClick, className }: CitationProps) {
  const pageText = pages ?? formatPages(page, pageEnd);
  const content = (
    <>
      <Icon name="file" size="sm" className={styles.icon} />
      <span className={styles.label} title={label}>
        {label}
      </span>
      {pageText ? <span className={styles.pages}>{pageText}</span> : null}
    </>
  );
  const props = { className: join(styles.root, className) };
  if (href) {
    return (
      <a {...props} href={href} data-interactive="">
        {content}
      </a>
    );
  }
  if (onClick) {
    return (
      <button {...props} type="button" onClick={onClick} data-interactive="">
        {content}
      </button>
    );
  }
  return <span {...props}>{content}</span>;
}
